import { useState } from 'react'
import { skills } from '../data/cosmos'
import { Icon } from './ui'
import { bandFor } from '../lib/skills'

const colors = { CORE: '#22d3ee', SYSTEMS: '#a78bfa', LAB: '#f472b6' }

function pointFor(index, total, level) {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2
  const radius = 18 + level * 0.27
  return { left: `${50 + Math.cos(angle) * radius}%`, top: `${50 + Math.sin(angle) * radius}%` }
}

export default function TechRadar() {
  const [active, setActive] = useState(skills[4])
  const selectedColor = colors[active.group]

  return (
    <div className="radar-panel panel">
      <span className="corner tl" /><span className="corner br" />
      <div className="radar-copy">
        <span className="mini-label">// INTERACTIVE SKILL RADAR</span>
        <h3>Look closer.<br /><em>Every dot is a tool.</em></h3>
        <p>Hover, tap or focus a node to inspect a capability. Distance from the centre reflects depth of practice; colour marks its lane in the system.</p>
        <div className="radar-readout" style={{ '--dot-color': selectedColor }}>
          <div className="radar-readout-top">
            <span>{active.group} MODULE</span>
            <b>{bandFor(active.level)}</b>
          </div>
          <strong>{active.name}</strong>
          <span className="radar-evidence">{active.evidence}</span>
          <span className="radar-hint"><Icon name="spark" size={12} /> SELECT A NODE TO EXPLORE</span>
        </div>
      </div>

      <div className="radar-stage" role="group" aria-label="Interactive skill radar">
        <span className="radar-ring r1" /><span className="radar-ring r2" /><span className="radar-ring r3" />
        <span className="radar-axis x" /><span className="radar-axis y" />
        <span className="radar-core"><i /></span>
        <span className="radar-tag top">CORE</span>
        <span className="radar-tag right">SYSTEMS</span>
        <span className="radar-tag left">LAB</span>
        {skills.map((skill, i) => (
          <button
            key={skill.name}
            type="button"
            className={`radar-dot${active.name === skill.name ? ' active' : ''}`}
            data-name={skill.name}
            style={{ ...pointFor(i, skills.length, skill.level), '--dot-color': colors[skill.group] }}
            onMouseEnter={() => setActive(skill)}
            onFocus={() => setActive(skill)}
            onClick={() => setActive(skill)}
            aria-label={`${skill.name}, ${bandFor(skill.level)} level, ${skill.group} lane`}
          >
            <i />
          </button>
        ))}
      </div>
    </div>
  )
}
