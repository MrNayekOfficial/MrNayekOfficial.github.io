import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/cosmos'
import { Icon, SectionHeading, Reveal } from './ui'
import { asset } from '../lib/assets'

export default function Contact() {
  const reduce = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Neural transmission from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="section">
      <SectionHeading
        index="09"
        eyebrow="OPEN CHANNEL"
        title="SEND A"
        accent="TRANSMISSION"
        note="Have a project, a question or a half-formed idea? Open a channel — the signal reaches a real human, not a ticket queue."
      />

      <div className="contact-grid">
        <Reveal className="contact-copy" x={-40} y={0}>
          <span className="eyebrow">CHANNEL // 001</span>
          <h3>Let's build<br />something <span className="text-gradient">unusual.</span></h3>
          <p>
            I'm always interested in collaborations, freelance builds and conversations about the place where
            human creativity meets intelligent tooling. Tell me what you're imagining.
          </p>

          <div className="contact-details">
            <a className="contact-detail" href={`mailto:${profile.email}`}>
              <Icon name="mail" size={16} /> <span>{profile.email}</span>
            </a>
            <button className="contact-detail" onClick={copy} style={{ width: '100%', textAlign: 'left' }} aria-describedby="copy-status">
              <Icon name={copied ? 'check' : 'copy'} size={16} />
              <span>{copied ? 'EMAIL COPIED TO CLIPBOARD' : 'COPY EMAIL ADDRESS'}</span>
            </button>
            <span id="copy-status" className="sr-only" role="status">{copied ? 'Email address copied' : ''}</span>
            <div className="contact-detail"><Icon name="pin" size={16} /><span>{profile.location}</span></div>
            <a className="contact-detail" href={asset(profile.resume)} target="_blank" rel="noreferrer">
              <Icon name="download" size={16} /><span>Résumé · one page, PDF</span>
            </a>
          </div>

          <p className="contact-availability">
            <i /> Open to internships, freelance builds and collaborations.
          </p>

          <div className="contact-socials" aria-label="Social links">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href} target={s.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" className="contact-social">
                <Icon name={s.name} size={15} /> {s.label}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12} x={40} y={0}>
          <motion.div
            className="terminal panel"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <span className="corner tl" /><span className="corner br" />
            <div className="terminal-bar">
              <i /><i /><i />
              <span>transmission.sh — bash</span>
            </div>
            <div className="terminal-body">
              <div className="terminal-line">&gt; initiate_contact <b>--secure</b></div>
              <form onSubmit={submit}>
                <div className="form-field">
                  <label htmlFor="c-name">01 / Your name</label>
                  <input id="c-name" required maxLength={80} autoComplete="name" value={form.name} onChange={update('name')} placeholder="Ada Lovelace" />
                </div>
                <div className="form-field">
                  <label htmlFor="c-email">02 / Your email</label>
                  <input id="c-email" type="email" required maxLength={120} autoComplete="email" value={form.email} onChange={update('email')} placeholder="ada@example.com" />
                </div>
                <div className="form-field">
                  <label htmlFor="c-message">03 / Your message</label>
                  <textarea id="c-message" required maxLength={2000} value={form.message} onChange={update('message')} placeholder="I have an idea that..." />
                </div>
                <button className="btn btn-primary" type="submit">
                  TRANSMIT MESSAGE <Icon name="send" size={14} />
                </button>
              </form>
              <p className="form-note">
                // Static site: this opens your email app with the message pre-filled. No data is stored here.
              </p>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  )
}
