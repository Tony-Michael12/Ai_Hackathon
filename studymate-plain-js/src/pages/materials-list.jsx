import { useState } from 'react';
import { Link } from 'wouter';
import { useMaterials } from '../lib/store.js';
import { FileText, Plus, Search, Trash2, FileUp, Loader2, Sparkles } from 'lucide-react';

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

export function MaterialsList() {
  const { materials, addMaterial, deleteMaterial } = useMaterials();
  const [search, setSearch] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [uploadData, setUploadData] = useState({ title: '', subject: '', content: '' });

  const filtered = materials.filter(m =>
    m.title.toLowerCase().includes(search.toLowerCase()) ||
    m.subject.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpload = async () => {
    if (!uploadData.title) return;
    setIsUploading(true);
    await addMaterial({ title: uploadData.title, subject: uploadData.subject || 'General', type: 'text' });
    setIsUploading(false);
    setIsOpen(false);
    setUploadData({ title: '', subject: '', content: '' });
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <div>
          <h1 className="page-title">Study Materials</h1>
          <p className="page-subtitle">Upload notes, PDFs, or paste text to generate study aids.</p>
        </div>
        <button className="btn btn-primary gap-2 shrink-0" onClick={() => setIsOpen(true)}>
          <Plus size={16} /> New Material
        </button>
      </div>

      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="Add Study Material"
        description="Upload a file or paste your notes. Our AI will summarize it and generate flashcards."
        footer={
          <>
            <button className="btn btn-outline" onClick={() => setIsOpen(false)}>Cancel</button>
            <button className="btn btn-primary gap-2" onClick={handleUpload} disabled={isUploading || !uploadData.title}>
              {isUploading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
              {isUploading ? 'Processing...' : 'Generate Insights'}
            </button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-field">
            <label className="form-label">Title</label>
            <input className="form-input" placeholder="e.g. Chapter 4: Cell Division"
              value={uploadData.title}
              onChange={e => setUploadData({ ...uploadData, title: e.target.value })} />
          </div>
          <div className="form-field">
            <label className="form-label">Subject</label>
            <input className="form-input" placeholder="e.g. Biology 101"
              value={uploadData.subject}
              onChange={e => setUploadData({ ...uploadData, subject: e.target.value })} />
          </div>
          <div className="form-field">
            <label className="form-label">Content / Notes</label>
            <textarea className="form-textarea" placeholder="Paste your notes here..."
              value={uploadData.content}
              onChange={e => setUploadData({ ...uploadData, content: e.target.value })} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid var(--color-border)', fontSize: '0.8125rem', color: 'var(--color-muted-fg)' }}>
              <FileUp size={16} />
              <span>Or <span style={{ color: 'var(--color-primary)', fontWeight: 500, cursor: 'pointer' }}>browse for a file</span> (Mock only)</span>
            </div>
          </div>
        </div>
      </Dialog>

      <div className="search-wrapper" style={{ marginBottom: '1.5rem' }}>
        <span className="search-icon"><Search size={16} /></span>
        <input className="form-input" placeholder="Search materials..."
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {filtered.length > 0 ? (
        <div className="materials-grid">
          {filtered.map(material => (
            <div key={material.id} className="card card-hover material-card">
              <div className="card-header card-header-row">
                <div>
                  <span className="subject-badge">{material.subject}</span>
                  <div className="card-title" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {material.title}
                  </div>
                </div>
                <span className="material-card-icon"><FileText size={20} /></span>
              </div>
              <div className="card-content" style={{ flex: 1, paddingTop: '0.5rem', paddingBottom: '0.5rem' }}>
                <p className="card-meta">Uploaded {new Date(material.uploadedAt).toLocaleDateString()}</p>
                <div className="card-chips">
                  <span>{material.flashcards?.length || 0} Flashcards</span>
                  <span>{material.exam?.length > 0 ? '1 Exam' : 'No Exams'}</span>
                </div>
              </div>
              <div className="card-footer card-footer-actions">
                <Link href={`/materials/${material.id}`}>
                  <button className="btn btn-ghost-primary btn-sm" style={{ marginLeft: '-0.5rem' }}>Open Material</button>
                </Link>
                <button
                  className="btn btn-destructive-ghost btn-icon-sm delete-btn"
                  onClick={e => { e.preventDefault(); deleteMaterial(material.id); }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state" style={{ padding: '5rem 1rem' }}>
          <div className="empty-state-icon" style={{ margin: '0 auto 1rem' }}><FileText size={28} /></div>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.25rem' }}>No materials found</h3>
          <p className="empty-state-text">Try adjusting your search or upload something new.</p>
        </div>
      )}
    </div>
  );
}
