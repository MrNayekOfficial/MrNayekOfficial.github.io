import { profile, navLinks } from '../data/cosmos'
import { Icon } from './ui'
import { scrollToId } from '../lib/scroll'
import { asset } from '../lib/assets'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="eyebrow">END OF TRANSMISSION</span>
            <p>
              Built with human intent, machine precision and a slight obsession for details.
              Three orbits. One developer. Many builds ahead.
            </p>
          </div>
          <div className="footer-links">
            {navLinks.slice(0, 6).map((link) => (
              <a key={link.id} href={`#${link.id}`} onClick={(e) => { e.preventDefault(); scrollToId(link.id) }}>
                {link.label}
              </a>
            ))}
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href} target={s.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">{s.label.toUpperCase()}</a>
            ))}
            <a href={asset(profile.resume)} target="_blank" rel="noreferrer">RÉSUMÉ</a>
          </div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">BISWAJIT</div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name.toUpperCase()} · ALL SYSTEMS RESERVED</span>
          <span>HUMAN INTENT + MACHINE PRECISION <Icon name="spark" size={11} /></span>
          <span>{profile.location.toUpperCase()} / EARTH</span>
        </div>
      </div>
    </footer>
  )
}
