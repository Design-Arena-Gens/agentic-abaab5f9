'use client';

import { useState } from 'react';
import { SparklesIcon, ArrowPathIcon, BeakerIcon } from '@heroicons/react/24/outline';
import type { AgentInput, Platform, ViralBlueprint } from '@/lib/viral-agent';
import { BlueprintView } from './BlueprintView';

type FormState = {
  topic: string;
  platform: Platform;
  tone: AgentInput['tone'];
  objective: string;
  audience: string;
  duration: AgentInput['duration'];
  ctaPreference: string;
  brandVoice: string;
};

const toneOptions = ['High-Energy', 'Educator', 'Hype-Mentor', 'Storyteller'];

const initialState: FormState = {
  topic: 'Turn everyday desk setups into a cinematic workspace transformation in 30 seconds.',
  platform: 'TikTok',
  tone: 'High-Energy',
  objective: 'Drive newsletter sign-ups for the productivity community.',
  audience: 'Ambitious creators building their desk setup',
  duration: 45,
  ctaPreference: '',
  brandVoice: 'Bold, tech-positive, community-first.'
};

export function AgentWorkbench() {
  const [form, setForm] = useState<FormState>(initialState);
  const [blueprint, setBlueprint] = useState<ViralBlueprint | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, duration: Number(form.duration) })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error ?? 'Failed to generate blueprint');
      }

      const data = (await response.json()) as ViralBlueprint;
      setBlueprint(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unexpected error';
      setError(message);
      setBlueprint(null);
    } finally {
      setLoading(false);
    }
  };

  const handlePreset = (preset: Partial<FormState>) => {
    setForm((prev) => ({ ...prev, ...preset }));
  };

  const handleReset = () => {
    setForm(initialState);
    setBlueprint(null);
    setError(null);
  };

  return (
    <div className="grid">
      <section className="panel">
        <div className="panel-header">
          <h2>Briefing Console</h2>
          <span>Train the agent with hyper-specific prompts</span>
        </div>
        <form onSubmit={handleSubmit} className="grid" style={{ gridTemplateColumns: '1fr' }}>
          <label>
            Topic / Concept
            <textarea
              value={form.topic}
              onChange={(event) => handleChange('topic', event.target.value)}
              placeholder="What is the idea, product, or story arc?"
              required
            />
          </label>
          <label>
            Objective
            <input
              type="text"
              value={form.objective}
              onChange={(event) => handleChange('objective', event.target.value)}
              placeholder="e.g. Capture emails, drive purchases, land meetings"
              required
            />
          </label>
          <label>
            Primary Audience
            <input
              type="text"
              value={form.audience}
              onChange={(event) => handleChange('audience', event.target.value)}
              placeholder="Who should feel compelled to watch?"
              required
            />
          </label>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            <label>
              Platform
              <select value={form.platform} onChange={(event) => handleChange('platform', event.target.value as Platform)}>
                <option value="TikTok">TikTok</option>
                <option value="YouTube Shorts">YouTube Shorts</option>
                <option value="Instagram Reels">Instagram Reels</option>
                <option value="LinkedIn Pulse">LinkedIn Pulse</option>
              </select>
            </label>
            <label>
              Tone
              <select value={form.tone} onChange={(event) => handleChange('tone', event.target.value)}>
                {toneOptions.map((tone) => (
                  <option key={tone} value={tone}>
                    {tone}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Duration Target
              <select
                value={form.duration}
                onChange={(event) => handleChange('duration', Number(event.target.value) as FormState['duration'])}
              >
                <option value={30}>30 seconds</option>
                <option value={45}>45 seconds</option>
                <option value={60}>60 seconds</option>
                <option value={90}>90 seconds</option>
              </select>
            </label>
          </div>
          <label>
            CTA Preference (optional)
            <input
              type="text"
              value={form.ctaPreference}
              onChange={(event) => handleChange('ctaPreference', event.target.value)}
              placeholder="What action should viewers take?"
            />
          </label>
          <label>
            Brand Voice Detail (optional)
            <textarea
              value={form.brandVoice}
              onChange={(event) => handleChange('brandVoice', event.target.value)}
              placeholder="Tone ingredients, adjectives, taglines"
            />
          </label>
          {error ? <p style={{ color: '#fca5a5', margin: 0 }}>{error}</p> : null}
          <div className="actions">
            <button type="submit" className="primary-btn" disabled={loading}>
              <SparklesIcon width={20} />
              {loading ? 'Spinning up...' : 'Generate Viral Blueprint'}
            </button>
            <button
              type="button"
              className="secondary-btn"
              disabled={loading}
              onClick={() => handlePreset({
                topic: 'Unlock the cheat codes for making AI study notes 10x faster.',
                platform: 'YouTube Shorts',
                tone: 'Educator',
                objective: 'Push viewers to download the Notion template.',
                audience: 'Students and lifelong learners embracing AI',
                duration: 60,
                brandVoice: 'Smart, helpful, slightly cheeky.'
              })}
            >
              <BeakerIcon width={18} />
              Load Inspiration Brief
            </button>
            <button type="button" className="secondary-btn" onClick={handleReset} disabled={loading}>
              <ArrowPathIcon width={18} />
              Reset
            </button>
          </div>
        </form>
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2>Agent Output</h2>
          <span>Hooks, script beats, storyboards & deploy play</span>
        </div>
        <div className="output">
          {blueprint ? (
            <BlueprintView blueprint={blueprint} />
          ) : (
            <div className="output-section">
              <h3>Awaiting Brief</h3>
              <p style={{ margin: 0, color: 'rgba(226,232,240,0.72)', lineHeight: 1.7 }}>
                Feed the agent above with a punchy prompt. You will receive a viral script with camera moves,
                story-driven beats, a CTA, retention gambits, and optimization tactics curated for your platform.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
