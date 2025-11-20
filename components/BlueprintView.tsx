import { ClockIcon, MegaphoneIcon, MusicalNoteIcon, QueueListIcon } from '@heroicons/react/24/outline';
import type { ViralBlueprint } from '@/lib/viral-agent';

interface BlueprintViewProps {
  blueprint: ViralBlueprint;
}

export function BlueprintView({ blueprint }: BlueprintViewProps) {
  return (
    <div className="output">
      <div className="output-section pulse">
        <h3>Blueprint Snapshot</h3>
        <pre>
{`${blueprint.title}\n${blueprint.synopsis}`}
        </pre>
      </div>

      <div className="output-section">
        <h3>Hook & Narrative</h3>
        <pre>
{`Hook: ${blueprint.hook}\nArc: ${blueprint.narrativeArc}`}
        </pre>
      </div>

      <div className="output-section">
        <h3>Script Beats</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {blueprint.script.map((beat, index) => (
            <div key={index} className="storyboard-card" style={{ background: 'rgba(30, 41, 59, 0.72)' }}>
              <span>
                <ClockIcon width={16} style={{ marginRight: 8, verticalAlign: 'middle' }} /> {beat.timestamp}
              </span>
              <h4>{beat.headline}</h4>
              <p>{beat.dialogue}</p>
              <p style={{ color: 'rgba(148,163,184,0.9)', fontSize: '0.85rem' }}>
                Camera: {beat.camera} • B-roll: {beat.broll} • Energy: {beat.energy}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="output-section">
        <h3>Storyboard & Transitions</h3>
        <div className="storyboard-grid">
          {blueprint.storyboard.map((cell, index) => (
            <div key={index} className="storyboard-card">
              <span>{cell.label}</span>
              <h4>{cell.focus}</h4>
              <p>{cell.description}</p>
              <p style={{ color: 'rgba(94,234,212,0.75)', fontSize: '0.8rem' }}>Transition: {cell.transition}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="output-section">
        <h3>Soundtrack & CTA</h3>
        <pre>
{`${String.fromCodePoint(0x1f3b5)} Soundtrack: ${blueprint.soundtrack}\n${String.fromCodePoint(0x1f4e3)} CTA: ${blueprint.callToAction}`}
        </pre>
      </div>

      <div className="output-section">
        <h3>Amplify & Retain</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
          <div className="storyboard-card" style={{ background: 'rgba(21, 128, 61, 0.18)' }}>
            <span><QueueListIcon width={16} style={{ marginRight: 6, verticalAlign: 'middle' }} /> Retention Plays</span>
            <ul style={{ margin: 0, paddingLeft: '18px', color: 'rgba(226,232,240,0.86)', lineHeight: 1.5 }}>
              {blueprint.retentionGambits.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="storyboard-card" style={{ background: 'rgba(37, 99, 235, 0.18)' }}>
            <span><MegaphoneIcon width={16} style={{ marginRight: 6, verticalAlign: 'middle' }} /> Algorithm Boost</span>
            <ul style={{ margin: 0, paddingLeft: '18px', color: 'rgba(226,232,240,0.86)', lineHeight: 1.5 }}>
              {blueprint.boostTactics.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="storyboard-card" style={{ background: 'rgba(129, 140, 248, 0.18)' }}>
            <span><MusicalNoteIcon width={16} style={{ marginRight: 6, verticalAlign: 'middle' }} /> Optimization Stack</span>
            <ul style={{ margin: 0, paddingLeft: '18px', color: 'rgba(226,232,240,0.86)', lineHeight: 1.5 }}>
              {blueprint.optimizationNotes.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="output-section">
        <h3>Hashtag Pack</h3>
        <pre>{blueprint.hashtags.join(' ')}</pre>
      </div>
    </div>
  );
}
