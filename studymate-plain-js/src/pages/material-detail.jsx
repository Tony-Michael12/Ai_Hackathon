import { useState } from 'react';
import { Link } from 'wouter';
import { useMaterials } from '../lib/store.js';
import { ArrowLeft, Sparkles, LayoutGrid, PenTool, RotateCw, Loader2, MessageSquare } from 'lucide-react';
import logo from '../assets/logo.png';

function renderSummary(text) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export function MaterialDetail({ id }) {
  const { materials } = useMaterials();
  const material = materials.find(m => m.id === id);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [isExplaining, setIsExplaining] = useState(false);

  if (!material) {
    return <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-muted-fg)' }}>Material not found.</div>;
  }

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    await new Promise(r => setTimeout(r, 1500));
    setIsRegenerating(false);
  };

  const handleExplain = async () => {
    setIsExplaining(true);
    setExplanation('');
    await new Promise(r => setTimeout(r, 1500));
    setExplanation("Sure! Cellular respiration is like a power plant for cells. It takes fuel (glucose from food) and oxygen, and turns them into usable energy (ATP). Without it, our cells wouldn't have the energy to function, move, or grow. The process has three main stages, each extracting a bit more energy along the way.");
    setIsExplaining(false);
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '56rem', margin: '0 auto' }}>
      <Link href="/materials">
        <button className="btn btn-ghost btn-sm gap-2" style={{ marginLeft: '-0.75rem', marginBottom: '1rem' }}>
          <ArrowLeft size={16} /> Back to Materials
        </button>
      </Link>

      <div className="detail-header">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <span className="subject-badge">{material.subject}</span>
          <h1 className="page-title">{material.title}</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--color-muted-fg)' }}>
            Uploaded {new Date(material.uploadedAt).toLocaleDateString()}
          </p>
        </div>
        <div className="detail-actions">
          <Link href={`/materials/${material.id}/flashcards`}>
            <button className="btn btn-outline gap-2">
              <LayoutGrid size={16} color="var(--color-primary)" /> Flashcards
            </button>
          </Link>
          <Link href={`/materials/${material.id}/exam`}>
            <button className="btn btn-primary gap-2">
              <PenTool size={16} /> Take Exam
            </button>
          </Link>
        </div>
      </div>

      <div className="detail-layout">
        {/* Summary */}
        <div>
          <div className="summary-section-header">
            <h2 className="summary-title">
              <Sparkles size={20} color="var(--color-primary)" /> AI Summary
            </h2>
            <button className="btn btn-ghost btn-sm gap-2" onClick={handleRegenerate} disabled={isRegenerating}
              style={{ color: 'var(--color-muted-fg)' }}>
              <RotateCw size={16} className={isRegenerating ? 'animate-spin' : ''} /> Regenerate
            </button>
          </div>

          <div className="card card-gradient">
            <div className="card-content" style={{ padding: '2rem' }}>
              {isRegenerating ? (
                <div className="regen-loading">
                  <div style={{ position: 'relative' }}>
                    <img src={logo} alt="Bot" />
                  </div>
                  <p>Analyzing text and rewriting summary...</p>
                </div>
              ) : (
                <div className="summary-text">{renderSummary(material.summary)}</div>
              )}
            </div>
          </div>
        </div>

        {/* Tutor Bot */}
        <div>
          <div className="card">
            <div className="card-content" style={{ padding: '1.5rem' }}>
              <div className="tutor-card-title">
                <div className="tutor-avatar">
                  <img src={logo} alt="Tutor" />
                </div>
                Ask Tutor Bot
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-muted-fg)', marginBottom: '1rem' }}>
                Confused about a concept? Ask me to explain it differently.
              </p>
              <button className="btn btn-secondary btn-full gap-2" onClick={handleExplain} disabled={isExplaining}>
                {isExplaining ? <Loader2 size={16} className="animate-spin" /> : <MessageSquare size={16} />}
                Explain this topic
              </button>
              {explanation && (
                <div className="explanation-box">{explanation}</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
