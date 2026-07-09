import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useRoadmaps } from '../lib/store.js';
import { Map, Plus, Search, Loader2, Sparkles } from 'lucide-react';

function Dialog({ open, onClose, title, description, children, footer }) {
  if (!open) return null;
  return (
    <div className="dialog-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dialog-box">
        <div className="dialog-header">
          <div className="dialog-title">{title}</div>
          {description && <div className="dialog-description">{description}</div>}
        </div>
        <div className="dialog-body">{children}</div>
        {footer && <div className="dialog-footer">{footer}</div>}
      </div>
    </div>
  );
}

function ProgressBar({ value }) {
  return (
    <div className="progress-bar">
      <div className="progress-bar-fill" style={{ width: `${value || 0}%` }} />
    </div>
  );
}

export function RoadmapsList() {
  const { roadmaps, generateRoadmap } = useRoadmaps();
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [field, setField] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [, setLocation] = useLocation();

  const filtered = roadmaps.filter(r =>
    r.title.toLowerCase().includes(search.toLowerCase()) ||
    r.field.toLowerCase().includes(search.toLowerCase())
  );

  const handleGenerate = async () => {
    if (!field) return;
    setIsGenerating(true);
    const newRoadmap = await generateRoadmap(field);
    setIsGenerating(false);
    setIsOpen(false);
    setLocation(`/roadmaps/${newRoadmap.id}`);
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <h1 className="page-title">Learning Roadmaps</h1>
          <p className="page-subtitle">Structured, step-by-step guides for mastering any topic.</p>
        </div>
        <button className="btn btn-secondary gap-2 shrink-0" onClick={() => setIsOpen(true)}>
          <Plus size={16} /> New Roadmap
        </button>
      </div>

      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="Generate Learning Roadmap"
        description="What do you want to learn? Our AI will break it down into a structured, step-by-step path."
        footer={
          <>
            <button className="btn btn-outline" onClick={() => setIsOpen(false)}>Cancel</button>
            <button className="btn btn-primary gap-2" onClick={handleGenerate} disabled={isGenerating || !field}>
              {isGenerating ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
              {isGenerating ? 'Building Path...' : 'Generate Roadmap'}
            </button>
          </>
        }
      >
        <input
          className="form-input form-input-tall"
          placeholder="e.g. Cybersecurity, Machine Learning, UI Design"
          value={field}
          onChange={e => setField(e.target.value)}
        />
      </Dialog>

      <div className="search-wrapper" style={{ marginBottom: '1.5rem' }}>
        <span className="search-icon"><Search size={16} /></span>
        <input className="form-input" placeholder="Search roadmaps..."
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="roadmaps-grid">
        {filtered.map(roadmap => (
          <Link key={roadmap.id} href={`/roadmaps/${roadmap.id}`}>
            <div className="card card-hover roadmap-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
              <div className="roadmap-icon"><Map size={24} /></div>
              <span className="roadmap-field">{roadmap.field}</span>
              <h3 className="roadmap-title">{roadmap.title}</h3>
              <p className="roadmap-desc">{roadmap.description}</p>
              <div className="roadmap-progress-section">
                <div className="progress-row">
                  <span className="progress-label">Progress</span>
                  <span className="progress-pct">{roadmap.progress}%</span>
                </div>
                <ProgressBar value={roadmap.progress} />
              </div>
            </div>
          </Link>
        ))}

        {/* CTA card */}
        <div className="card card-dashed add-roadmap-card" onClick={() => setIsOpen(true)}>
          <div className="add-roadmap-icon"><Plus size={24} /></div>
          <h3 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Create Custom Path</h3>
          <p style={{ fontSize: '0.8125rem', color: 'var(--color-muted-fg)' }}>Ask the AI tutor to build a curriculum for anything.</p>
        </div>
      </div>
    </div>
  );
}
