import { useEffect, useMemo, useState } from 'react'
import { identities, signalFallback } from '../data/cosmos'
import { Icon, Reveal, SectionHeading } from './ui'

const short = { MrNayekOfficial: 'CORE', TheAdminOne: 'BUILD', TheFriendOfficial: 'LAB' }

function describe(event) {
  const repo = (event.repo?.name || 'repository').split('/').pop()
  const commits = event.payload?.commits?.length || 1
  switch (event.type) {
    case 'PushEvent': return `pushed ${commits} commit${commits === 1 ? '' : 's'} to ${repo}`
    case 'WatchEvent': return `starred ${repo}`
    case 'ForkEvent': return `forked ${repo}`
    case 'CreateEvent': return `created ${event.payload?.ref_type || 'repository'} · ${repo}`
    case 'IssuesEvent': return `${event.payload?.action || 'opened'} an issue in ${repo}`
    case 'PullRequestEvent': return `${event.payload?.action || 'opened'} a pull request in ${repo}`
    case 'IssueCommentEvent': return `commented on ${repo}`
    default: return `activity in ${repo}`
  }
}

function timeAgo(date) {
  const mins = Math.max(1, Math.floor((Date.now() - new Date(date).getTime()) / 60000))
  if (mins < 60) return `${mins}M AGO`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}H AGO`
  return `${Math.floor(hours / 24)}D AGO`
}

export default function SignalFeed() {
  const [events, setEvents] = useState(signalFallback)
  const [live, setLive] = useState(false)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const controller = new AbortController()
    const cacheKey = 'neural-signal-cache'

    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null')
      if (cached?.events?.length && Date.now() - cached.savedAt < 21600000) {
        setEvents(cached.events)
        setLive(true)
      }
    } catch { /* storage may be unavailable */ }

    const load = async () => {
      const limit = await fetch('https://api.github.com/rate_limit', { signal: controller.signal }).then((r) => r.json())
      if (limit.resources?.core?.remaining < identities.length) return
      const results = await Promise.allSettled(
        identities.map((id) =>
          fetch(`https://api.github.com/users/${id.username}/events/public?per_page=6`, { signal: controller.signal })
            .then((res) => {
              if (!res.ok) throw new Error(`GitHub ${res.status}`)
              return res.json()
            })
            .then((rows) => rows.map((e) => ({
              id: e.id,
              account: id.username,
              repo: e.repo?.name || 'repository',
              action: describe(e),
              type: e.type,
              time: timeAgo(e.created_at),
            }))),
        ),
      )
      const rows = results
        .filter((r) => r.status === 'fulfilled')
        .flatMap((r) => r.value)
        .slice(0, 12)
      if (!rows.length) return
      setEvents(rows)
      setLive(true)
      try { localStorage.setItem(cacheKey, JSON.stringify({ events: rows, savedAt: Date.now() })) } catch { /* ignore */ }
    }

    load().catch(() => {})
    return () => controller.abort()
  }, [])

  const counts = useMemo(() => identities.map((id) => ({
    account: id.username,
    label: short[id.username],
    color: id.color,
    count: events.filter((e) => e.account === id.username).length,
  })), [events])
  const max = Math.max(1, ...counts.map((c) => c.count))
  const visible = filter === 'all' ? events : events.filter((e) => e.account === filter)

  return (
    <section id="signal" className="section signal-section">
      <SectionHeading
        index="07"
        eyebrow="LIVE SIGNAL FEED"
        title="THE SYSTEM"
        accent="IS MOVING"
        note="A live window into public GitHub activity across all three orbits. No highlights reel — just the small, steady movements that add up."
      />

      <div className="signal-layout">
        <Reveal className="signal-terminal panel" x={-40} y={0}>
          <span className="corner tl" /><span className="corner br" />
          <div className="signal-bar">
            <div className="signal-title"><Icon name="cpu" size={15} /> ACTIVITY_STREAM.LOG</div>
            <div className={`signal-status${live ? ' live' : ''}`}><i /> {live ? 'LIVE SYNC' : 'SNAPSHOT'}</div>
          </div>
          <div className="signal-filters" role="group" aria-label="Filter activity by orbit">
            {[{ id: 'all', label: 'ALL' }, ...identities.map((id) => ({ id: id.username, label: short[id.username] }))].map((f) => (
              <button
                key={f.id}
                type="button"
                className={filter === f.id ? 'active' : ''}
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="signal-lines">
            {visible.map((e, i) => (
              <div className="signal-line" key={e.id || `${e.account}-${i}`}>
                <span className="signal-idx">{String(i + 1).padStart(2, '0')}</span>
                <span className="signal-time">{e.time}</span>
                <span className="signal-orbit" style={{ color: identities.find((id) => id.username === e.account)?.color }}>{short[e.account] || 'NODE'}</span>
                <span className="signal-action">{e.action}</span>
                <span className="signal-type">{e.type.replace('Event', '')}</span>
              </div>
            ))}
          </div>
          <div className="signal-foot">
            <span>// DATA SOURCE: PUBLIC GITHUB EVENTS</span>
            <span>{visible.length} ENTRIES</span>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="signal-side" x={40} y={0}>
          <div className="pulse-card panel">
            <span className="corner tr" /><span className="corner bl" />
            <span className="mini-label">// ORBIT PULSE</span>
            <h3>Signals per lane</h3>
            <div className="pulse-bars">
              {counts.map((c) => (
                <div className="pulse-row" key={c.account}>
                  <span>{c.label}</span>
                  <div className="pulse-track"><i style={{ width: `${(c.count / max) * 100}%`, background: c.color }} /></div>
                  <b>{String(c.count).padStart(2, '0')}</b>
                </div>
              ))}
            </div>
            <svg className="pulse-graph" viewBox="0 0 240 60" preserveAspectRatio="none" aria-hidden="true">
              <polyline points="0,42 18,38 30,48 48,22 66,34 82,12 102,36 120,30 138,44 156,18 174,28 192,8 210,26 228,20 240,32" />
            </svg>
          </div>
          <div className="signal-note panel">
            <Icon name="spark" size={18} />
            <p><strong>Small commits, long story.</strong> Every line here is a step in the same journey — distributed across three accounts, but never three separate directions.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
