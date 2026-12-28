import React, { useState } from 'react';
import { Check, Copy, Plus } from 'lucide-react';

type TaskStatus = 'shipped' | 'progress' | 'queued';

interface DemoTask {
  id: number;
  title: string;
  tag: string;
  status: TaskStatus;
}

const INITIAL_TASKS: DemoTask[] = [
  { id: 1, title: 'Hero spotlight & silhouette blend', tag: 'UI', status: 'shipped' },
  { id: 2, title: 'Word-by-word scroll bio reveal', tag: 'Motion', status: 'shipped' },
  { id: 3, title: 'Case study drawer transitions', tag: 'UX', status: 'progress' },
  { id: 4, title: 'Swap demo data for real projects', tag: 'Content', status: 'queued' },
];

const STATUS_ORDER: TaskStatus[] = ['queued', 'progress', 'shipped'];
const STATUS_LABEL: Record<TaskStatus, string> = {
  shipped: 'Shipped',
  progress: 'In Progress',
  queued: 'Queued',
};

export const SprintPulseDemo: React.FC = () => {
  const [tasks, setTasks] = useState<DemoTask[]>(INITIAL_TASKS);
  const [filter, setFilter] = useState<'all' | TaskStatus>('all');
  const [draft, setDraft] = useState('');

  const shippedCount = tasks.filter((t) => t.status === 'shipped').length;
  const pct = Math.round((shippedCount / Math.max(tasks.length, 1)) * 100);
  const ringCircumference = 2 * Math.PI * 19;

  const cycleStatus = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const next = STATUS_ORDER[(STATUS_ORDER.indexOf(t.status) + 1) % STATUS_ORDER.length];
        return { ...t, status: next };
      }),
    );
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      { id: Date.now(), title: trimmed, tag: 'Idea', status: 'queued' },
      ...prev,
    ]);
    setDraft('');
  };

  const visibleTasks = filter === 'all' ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <div className="demo-panel" data-cursor="TRY IT">
      <span className="demo-panel__badge">TRY IT</span>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1.25rem',
          paddingTop: '0.35rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <svg width="48" height="48" viewBox="0 0 48 48" aria-label={`${pct}% shipped`}>
            <circle cx="24" cy="24" r="19" fill="none" stroke="rgba(143,155,255,0.18)" strokeWidth="4.5" />
            <circle
              cx="24"
              cy="24"
              r="19"
              fill="none"
              stroke="#1f30ff"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringCircumference - (pct / 100) * ringCircumference}
              transform="rotate(-90 24 24)"
              style={{ transition: 'stroke-dashoffset 0.4s ease' }}
            />
            <text
              x="24"
              y="28"
              textAnchor="middle"
              fill="#f4f2ee"
              fontSize="11"
              fontWeight="700"
              fontFamily="Inter, sans-serif"
            >
              {pct}%
            </text>
          </svg>
          <div>
            <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-white)' }}>
              Sprint Velocity
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {shippedCount} of {tasks.length} items shipped
            </div>
          </div>
        </div>

        <span
          style={{
            padding: '0.32rem 0.72rem',
            borderRadius: '999px',
            background: 'var(--text)',
            color: 'var(--bg)',
            fontSize: '0.7rem',
            fontWeight: 700,
          }}
        >
          Click any badge ↻
        </span>
      </div>

      <div className="demo-panel__tabs">
        {(['all', 'queued', 'progress', 'shipped'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            className={`demo-panel__tab ${filter === tab ? 'is-active' : ''}`}
            onClick={() => setFilter(tab)}
          >
            {tab === 'all' ? 'All' : STATUS_LABEL[tab]}
          </button>
        ))}
      </div>

      <div className="demo-panel__rows">
        {visibleTasks.map((t) => (
          <div key={t.id} className="demo-panel__row">
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  color: t.status === 'shipped' ? 'var(--text-muted)' : 'var(--text-white)',
                  textDecoration: t.status === 'shipped' ? 'line-through' : 'none',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {t.title}
              </div>
              <span style={{ fontSize: '0.72rem', color: 'var(--accent-soft)' }}>{t.tag}</span>
            </div>
            <button
              type="button"
              className={`demo-panel__status demo-panel__status--${t.status}`}
              onClick={() => cycleStatus(t.id)}
              title="Click to cycle status"
            >
              {STATUS_LABEL[t.status]}
            </button>
          </div>
        ))}
      </div>

      <form
        onSubmit={addTask}
        style={{
          display: 'flex',
          gap: '0.5rem',
          marginTop: '1rem',
        }}
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a sprint item..."
          style={{
            flex: 1,
            padding: '0.6rem 0.9rem',
            borderRadius: '999px',
            border: '1px solid rgba(143,155,255,0.22)',
            background: 'rgba(5, 7, 26, 0.72)',
            color: 'var(--text-white)',
            fontSize: '0.86rem',
            outline: 'none',
          }}
        />
        <button
          type="submit"
          aria-label="Add task"
          style={{
            width: 38,
            height: 38,
            borderRadius: '50%',
            background: 'var(--accent)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Plus size={18} />
        </button>
      </form>
    </div>
  );
};

const PRESETS = [
  { name: 'Cobalt Core', accent: '#1f30ff', soft: '#8f9bff' },
  { name: 'Cyan Signal', accent: '#00a3ff', soft: '#7ce0ff' },
  { name: 'Violet Pulse', accent: '#6d28ff', soft: '#bda3ff' },
  { name: 'Emerald Grid', accent: '#10b981', soft: '#6ee7b7' },
];

export const TokenTunerDemo: React.FC = () => {
  const [selected, setSelected] = useState(PRESETS[0]);
  const [copied, setCopied] = useState(false);

  const cssSnippet = `--accent: ${selected.accent};\n--accent-soft: ${selected.soft};`;

  const copySnippet = () => {
    navigator.clipboard?.writeText(cssSnippet).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="demo-panel" data-cursor="TUNE">
      <span className="demo-panel__badge">TOKEN LAB</span>

      <div
        style={{
          borderRadius: '14px',
          padding: '1.5rem',
          marginBottom: '1.15rem',
          border: `1px solid ${selected.soft}44`,
          background: `radial-gradient(85% 90% at 85% 15%, ${selected.accent}88 0%, rgba(10,14,42,0.92) 72%)`,
          transition: 'all 0.35s ease',
        }}
      >
        <div
          style={{
            fontSize: '0.7rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: selected.soft,
            marginBottom: '0.35rem',
          }}
        >
          Live Surface Preview
        </div>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.4rem',
            lineHeight: 0.95,
            color: '#fff',
          }}
        >
          {selected.name.toUpperCase()}
        </div>
        <span
          style={{
            display: 'inline-block',
            marginTop: '0.9rem',
            padding: '0.35rem 0.9rem',
            borderRadius: '999px',
            background: selected.accent,
            color: '#fff',
            fontSize: '0.74rem',
            fontWeight: 600,
          }}
        >
          Accent Button
        </span>
      </div>

      <div className="demo-panel__tabs" style={{ marginBottom: '1rem' }}>
        {PRESETS.map((p) => (
          <button
            key={p.name}
            type="button"
            className={`demo-panel__tab ${selected.name === p.name ? 'is-active' : ''}`}
            style={
              selected.name === p.name
                ? { background: p.accent, borderColor: p.accent }
                : undefined
            }
            onClick={() => setSelected(p)}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          padding: '0.8rem 1rem',
          borderRadius: '12px',
          background: 'rgba(5, 7, 26, 0.85)',
          border: '1px solid rgba(143,155,255,0.16)',
        }}
      >
        <code
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            color: selected.soft,
            whiteSpace: 'pre-line',
          }}
        >
          {cssSnippet}
        </code>
        <button
          type="button"
          onClick={copySnippet}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.45rem 0.8rem',
            borderRadius: '999px',
            border: '1px solid rgba(143,155,255,0.28)',
            fontSize: '0.74rem',
            color: '#fff',
            whiteSpace: 'nowrap',
          }}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Copied' : 'Copy CSS'}
        </button>
      </div>
    </div>
  );
};

