import { useEffect, useState } from 'react'
import { neuralAudio } from '../lib/audio'
import { Icon } from './ui'

export default function SoundToggle() {
  const [on, setOn] = useState(false)

  useEffect(() => {
    const section = (e) => neuralAudio.setSection(e.detail)
    const ping = (e) => neuralAudio.ping(e.detail)
    window.addEventListener('neural:section', section)
    window.addEventListener('neural:ping', ping)

    if (localStorage.getItem('neural-audio') === 'on') {
      setOn(true)
      const enable = async () => {
        await neuralAudio.start()
        neuralAudio.setVolume(0.65)
        window.removeEventListener('pointerdown', enable)
        window.removeEventListener('keydown', enable)
      }
      window.addEventListener('pointerdown', enable, { once: true })
      window.addEventListener('keydown', enable, { once: true })
    }

    return () => {
      window.removeEventListener('neural:section', section)
      window.removeEventListener('neural:ping', ping)
    }
  }, [])

  const toggle = async () => {
    if (on) {
      await neuralAudio.stop()
      localStorage.setItem('neural-audio', 'off')
      setOn(false)
    } else {
      await neuralAudio.start()
      neuralAudio.setVolume(0.65)
      neuralAudio.ping('nav')
      localStorage.setItem('neural-audio', 'on')
      setOn(true)
    }
  }

  return (
    <button
      className={`sound-toggle${on ? ' on' : ''}`}
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? 'SOUND ON — turn sound off' : 'SOUND OFF — turn sound on'}
      title={on ? 'SOUNDTRACK: ON' : 'SOUNDTRACK: OFF'}
    >
      <Icon name={on ? 'volume' : 'volumeOff'} size={14} />
      <span>{on ? 'SOUND ON' : 'SOUND OFF'}</span>
      <i /><i /><i />
    </button>
  )
}
