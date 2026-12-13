// Ambient score engine.
// Primary path: an optional locally hosted MP3 at public/audio/the-grid-instrumental.mp3.
// Fallback path: an original procedural Web Audio pad/shimmer/noise score (no external asset).
// The optional MP3 is never bundled by this repo — only add a file you have rights to use.

const TRACK_URL = `${import.meta.env.BASE_URL}audio/the-grid-instrumental.mp3`

const palettes = {
  home: [55, 82.41, 110, 164.81],
  identity: [58.27, 87.31, 116.54, 174.61],
  about: [65.41, 98, 130.81, 196],
  skills: [73.42, 110, 146.83, 220],
  protocol: [49, 73.42, 98, 146.83],
  projects: [61.74, 92.5, 123.47, 185],
  signal: [69.3, 103.83, 138.59, 207.65],
  journey: [53.25, 79.99, 106.25, 160],
  contact: [65.41, 98, 130.81, 196],
}

class NeuralAudio {
  constructor() {
    this.ctx = null
    this.master = null
    this.bus = null
    this.filter = null
    this.oscillators = []
    this.timer = null
    this.step = 0
    this.started = false
    this.volume = 0.65
    this.section = 'home'
    this.track = null
    this.trackSource = null
    this.trackChecked = false
    this.useTrack = false
  }

  makeImpulse(duration, decay) {
    const { ctx } = this
    const length = Math.floor(ctx.sampleRate * duration)
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate)
    for (let channel = 0; channel < 2; channel += 1) {
      const data = impulse.getChannelData(channel)
      for (let i = 0; i < length; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay)
      }
    }
    return impulse
  }

  async setupGraph() {
    if (this.ctx) return
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    this.ctx = new AudioCtx()
    await this.ctx.resume()
    const ctx = this.ctx

    this.master = ctx.createGain()
    this.master.gain.value = 0
    this.master.connect(ctx.destination)

    const convolver = ctx.createConvolver()
    convolver.buffer = this.makeImpulse(3.4, 2.6)
    const wet = ctx.createGain()
    wet.gain.value = 0.34
    convolver.connect(wet)
    wet.connect(this.master)

    this.bus = ctx.createGain()
    this.bus.gain.value = 0.72
    this.bus.connect(this.master)
    this.bus.connect(convolver)

    this.filter = ctx.createBiquadFilter()
    this.filter.type = 'lowpass'
    this.filter.frequency.value = 820
    this.filter.Q.value = 0.7
    this.filter.connect(this.bus)
  }

  async loadTrack() {
    if (this.track) return true
    if (this.trackChecked || !this.ctx || !this.filter) return false
    this.trackChecked = true
    try {
      const response = await fetch(TRACK_URL, { method: 'HEAD' })
      const type = response.headers.get('content-type') || ''
      if (!response.ok || !type.startsWith('audio/')) return false

      const audio = new Audio(TRACK_URL)
      audio.loop = true
      audio.preload = 'auto'
      await new Promise((resolve, reject) => {
        audio.addEventListener('canplaythrough', resolve, { once: true })
        audio.addEventListener('error', reject, { once: true })
      })

      const source = this.ctx.createMediaElementSource(audio)
      source.connect(this.filter)
      this.track = audio
      this.trackSource = source
      this.useTrack = true
      return true
    } catch {
      this.useTrack = false
      return false
    }
  }

  buildProcedural() {
    const ctx = this.ctx
    if (!ctx || !this.filter) return
    this.useTrack = false

    const padGain = ctx.createGain()
    padGain.gain.value = 0.11
    padGain.connect(this.filter)

    const chord = palettes[this.section]
    chord.forEach((frequency, i) => {
      const osc = ctx.createOscillator()
      osc.type = i % 2 ? 'sine' : 'triangle'
      osc.frequency.value = frequency
      osc.detune.value = i % 2 ? 4 : -4
      const voice = ctx.createGain()
      voice.gain.value = i === 0 ? 0.5 : 0.34
      osc.connect(voice)
      voice.connect(padGain)
      osc.start()
      this.oscillators.push(osc)
    })

    // Filtered noise bed, slowly breathing.
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
    const noise = noiseBuffer.getChannelData(0)
    for (let i = 0; i < noise.length; i += 1) noise[i] = Math.random() * 2 - 1
    const noiseSource = ctx.createBufferSource()
    noiseSource.buffer = noiseBuffer
    noiseSource.loop = true
    const noiseFilter = ctx.createBiquadFilter()
    noiseFilter.type = 'bandpass'
    noiseFilter.frequency.value = 520
    noiseFilter.Q.value = 0.6
    const noiseGain = ctx.createGain()
    noiseGain.gain.value = 0.014
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 0.07
    const lfoDepth = ctx.createGain()
    lfoDepth.gain.value = 0.01
    lfo.connect(lfoDepth)
    lfoDepth.connect(noiseGain.gain)
    noiseSource.connect(noiseFilter)
    noiseFilter.connect(noiseGain)
    noiseGain.connect(this.bus)
    noiseSource.start()
    lfo.start()

    this.timer = setInterval(() => this.shimmer(), 680)
  }

  async start() {
    if (this.started) {
      await this.ctx?.resume()
      if (this.track) {
        try { await this.track.play() } catch { /* user gesture still required */ }
      }
      this.fadeTo(this.volume)
      return
    }
    await this.setupGraph()
    if (!this.ctx) return
    const hasTrack = await this.loadTrack()
    if (!hasTrack) this.buildProcedural()
    this.started = true
    if (this.track) {
      try { await this.track.play() } catch { /* user gesture still required */ }
    }
    this.fadeTo(this.volume)
  }

  shimmer() {
    if (!this.ctx || this.ctx.state !== 'running' || this.useTrack) return
    const ctx = this.ctx
    const chord = palettes[this.section] || palettes.home
    const frequency = chord[this.step % chord.length] * (this.step % 3 === 0 ? 6 : 4)
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = frequency
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.04)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9)
    const panner = ctx.createStereoPanner?.() || null
    if (panner) {
      panner.pan.value = Math.sin(this.step * 0.7) * 0.6
      osc.connect(gain)
      gain.connect(panner)
      panner.connect(this.bus)
    } else {
      osc.connect(gain)
      gain.connect(this.bus)
    }
    osc.start(now)
    osc.stop(now + 0.95)
    this.step += 1
  }

  setSection(id) {
    if (!this.started || !this.ctx || !palettes[id] || id === this.section) return
    this.section = id
    const now = this.ctx.currentTime
    if (!this.useTrack) {
      const chord = palettes[id]
      this.oscillators.forEach((osc, i) => {
        osc.frequency.setTargetAtTime(chord[i % chord.length], now, 1.1)
      })
    }
    const brightness = id === 'signal' || id === 'projects' ? 1200 : id === 'journey' ? 620 : 860
    this.filter?.frequency.setTargetAtTime(brightness, now, 1.4)
  }

  ping(kind = 'nav') {
    if (!this.started || !this.ctx || this.ctx.state !== 'running') return
    const ctx = this.ctx
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(kind === 'warp' ? 320 : 720, now)
    osc.frequency.exponentialRampToValueAtTime(kind === 'warp' ? 980 : 1080, now + 0.18)
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.05, now + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28)
    osc.connect(gain)
    gain.connect(this.bus)
    osc.start(now)
    osc.stop(now + 0.3)
  }

  setVolume(value) {
    this.volume = Math.max(0, Math.min(1, value))
    this.fadeTo(this.volume)
  }

  fadeTo(value) {
    if (!this.master || !this.ctx) return
    const gain = this.master.gain
    const now = this.ctx.currentTime
    gain.cancelScheduledValues(now)
    gain.setTargetAtTime(value * 0.5, now, 0.4)
  }

  async stop() {
    if (!this.ctx) return
    this.fadeTo(0)
    if (this.track) this.track.pause()
    if (this.timer) clearInterval(this.timer)
    this.timer = null
    const ctx = this.ctx
    setTimeout(() => { if (ctx.state === 'running') ctx.suspend() }, 700)
  }
}

export const neuralAudio = new NeuralAudio()
