import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { identities } from '../data/cosmos'
import { asset } from '../lib/assets'
import { palette } from '../lib/palette'
import { Icon, SectionHeading, Reveal } from './ui'

const nodePositions = {
  core: { x: 250, y: 46, r: 88 },
  systems: { x: 385, y: 328, r: 152 },
  creative: { x: 74, y: 350, r: 208 },
}

export default function IdentitySystem() {
  const reduce = useReducedMotion()
  const [activeId, setActiveId] = useState('core')
  const [accounts, setAccounts] = useState(identities)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    const cacheKey = 'neural-identity-cache-v2'

    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null')
      if (cached?.accounts?.length && Date.now() - cached.savedAt < 21600000) {
        setAccounts(cached.accounts)
        setLive(true)
      }
    } catch { /* storage may be unavailable */ }

    const load = async () => {
      const limit = await fetch('https://api.github.com/rate_limit', { signal: controller.signal }).then((r) => r.json())
      if ((limit.resources?.core?.remaining ?? 0) < identities.length) return
      const results = await Promise.allSettled(
        identities.map(async (account) => {
          const response = await fetch(`https://api.github.com/users/${account.username}`, { signal: controller.signal })
          if (!response.ok) throw new Error('GitHub unavailable')
          const data = await response.json()
          return { ...account, repos: data.public_repos }
        }),
      )
      const fresh = results.filter((r) => r.status === 'fulfilled').map((r) => r.value)
      if (!fresh.length) return
      const next = identities.map((base) => fresh.find((f) => f.id === base.id) || base)
      setAccounts(next)
      setLive(true)
      try { localStorage.setItem(cacheKey, JSON.stringify({ accounts: next, savedAt: Date.now() })) } catch { /* ignore */ }
    }

    load().catch(() => { /* static snapshot stays visible */ })
    return () => controller.abort()
  }, [])

  const active = accounts.find((a) => a.id === activeId) || accounts[0]

  return (
    <section id="identity" className="section">
      <SectionHeading
        index="02"
        eyebrow="IDENTITY SYSTEM"
        title="THREE ORBITS"
        accent="ONE MIND"
        note="Not three separate people — three specialized modes of one development journey. Select a node to inspect its signal."
      />

      <div className="orbit-layout">
        <Reveal className="orbit-visual panel" x={-50} y={0} blur={8}>
          <span className="corner tl" /><span className="corner tr" />
          <span className="corner bl" /><span className="corner br" />
          <svg viewBox="0 0 500 500" role="group" aria-label="Interactive diagram of three GitHub identity orbits">
            <title>Three GitHub accounts: MrNayekOfficial, TheAdminOne and TheFriendOfficial</title>
            <defs>
              <radialGradient id="coreGlow">
                <stop offset="0%" stopColor={palette.cyan} stopOpacity="0.8" />
                <stop offset="100%" stopColor={palette.cyan} stopOpacity="0" />
              </radialGradient>
              <linearGradient id="linkGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={palette.cyan} stopOpacity="0.05" />
                <stop offset="50%" stopColor={palette.cyan} stopOpacity="0.5" />
                <stop offset="100%" stopColor={palette.violet} stopOpacity="0.05" />
              </linearGradient>
            </defs>

            <g className={reduce ? '' : 'orbit-ring-anim'} style={{ transformOrigin: '250px 250px' }}>
              {accounts.map((a) => {
                const p = nodePositions[a.id]
                return (
                  <circle
                    key={a.id}
                    cx="250" cy="250" r={p.r}
                    fill="none"
                    stroke={a.color}
                    strokeOpacity={activeId === a.id ? 0.55 : 0.17}
                    strokeWidth="1"
                    className={reduce ? '' : 'orbit-dash'}
                    style={{ transition: 'stroke-opacity .4s ease' }}
                  />
                )
              })}
            </g>

            {accounts.map((a) => {
              const p = nodePositions[a.id]
              return (
                <line key={`l-${a.id}`} x1="250" y1="250" x2={p.x} y2={p.y} stroke="url(#linkGradient)" strokeWidth="1" />
              )
            })}

            <circle cx="250" cy="250" r="66" fill="url(#coreGlow)" className={reduce ? '' : 'orbit-core-glow'} style={{ transformOrigin: '250px 250px' }} />
            <circle cx="250" cy="250" r="38" fill={palette.panel} stroke={palette.cyan} strokeOpacity="0.7" strokeWidth="1" />
            <circle cx="250" cy="250" r="30" fill="none" stroke={palette.violet} strokeOpacity="0.5" strokeWidth="1" strokeDasharray="3 5" />
            <text x="250" y="256" textAnchor="middle" fill={palette.warm} fontFamily="Space Grotesk, sans-serif" fontSize="20" fontWeight="700">BN</text>
            <text x="250" y="302" textAnchor="middle" fill={palette.mutedDim} fontFamily="IBM Plex Mono, monospace" fontSize="8" letterSpacing="2">CENTRAL CORE</text>

            {accounts.map((a) => {
              const p = nodePositions[a.id]
              const isActive = activeId === a.id
              const labelX = a.id === 'systems' ? p.x + 32 : a.id === 'creative' ? p.x - 32 : p.x
              const anchor = a.id === 'creative' ? 'end' : a.id === 'systems' ? 'start' : 'middle'
              return (
                <g
                  key={a.id}
                  className="orbit-node"
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${a.username}`}
                  onClick={() => setActiveId(a.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setActiveId(a.id)
                    }
                  }}
                  style={{ color: a.color }}
                >
                  <circle cx={p.x} cy={p.y} r={isActive ? 28 : 22} fill="none" stroke={a.color} strokeOpacity={isActive ? 0.9 : 0.4} strokeWidth="1" />
                  <circle cx={p.x} cy={p.y} r={isActive ? 20 : 16} fill="#081426" stroke={a.color} strokeWidth="1.5" />
                  <image href={asset(a.avatar)} x={p.x - 14} y={p.y - 14} width="28" height="28" clipPath={`url(#clip-${a.id})`} />
                  <defs>
                    <clipPath id={`clip-${a.id}`}><circle cx={p.x} cy={p.y} r="14" /></clipPath>
                  </defs>
                  <text x={labelX} y={p.y + 4} textAnchor={anchor} fill={isActive ? a.color : '#8fa3c4'} fontFamily="IBM Plex Mono, monospace" fontSize="8" letterSpacing="1.2">
                    {a.username.toUpperCase()}
                  </text>
                </g>
              )
            })}
          </svg>
          <div className="orbit-legend">
            <span>◈ SELECT NODE</span>
            <span>{live ? '◉ LIVE GITHUB SYNC' : '◌ STATIC SNAPSHOT'}</span>
          </div>
        </Reveal>

        <div>
          <div className="identity-tabs" role="group" aria-label="GitHub identities">
            {accounts.map((a) => (
              <button
                key={a.id}
                className={`identity-tab${activeId === a.id ? ' active' : ''}`}
                style={{ '--tab-color': a.color }}
                onClick={() => setActiveId(a.id)}
                aria-pressed={activeId === a.id}
              >
                {a.codename} · {a.username}
              </button>
            ))}
          </div>

          <motion.div
            key={active.id}
            className="identity-detail panel"
            style={{ '--identity-color': active.color }}
            initial={reduce ? false : { opacity: 0, x: 24, filter: 'blur(6px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="corner tl" /><span className="corner tr" />
            <span className="corner bl" /><span className="corner br" />
            <div className="identity-detail-head">
              <div className="identity-avatar"><img src={asset(active.avatar)} alt={`${active.username} avatar`} loading="lazy" /></div>
              <div>
                <span className="eyebrow" style={{ color: active.color }}>{active.accentLabel}</span>
                <h3>{active.title}</h3>
                <p>@{active.username} · {active.role}</p>
              </div>
            </div>

            <p className="identity-bio">{active.bio}</p>

            <div className="identity-metrics">
              <div className="identity-metric"><b>{active.repos}</b><span>PUBLIC REPOS</span></div>
              <div className="identity-metric"><b>{String(active.highlights.length).padStart(2, '0')}</b><span>FEATURED BUILDS</span></div>
              <div className="identity-metric"><b>ON</b><span>STATUS</span></div>
            </div>

            <div className="focus-list">
              {active.focus.map((item) => <span key={item}>{item}</span>)}
            </div>

            <div className="repo-chips">
              {active.highlights.map((repo) => <span key={repo}>{repo}</span>)}
            </div>

            <a className="btn" href={active.url} target="_blank" rel="noreferrer" style={{ marginTop: 26 }}>
              OPEN @{active.username.toUpperCase()} <Icon name="arrow" size={13} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
