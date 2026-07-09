import { Link } from 'wouter';
import { useMockStore } from '../lib/store.js';
import { BookOpen, Map, PlayCircle, Plus, FileText, ArrowRight } from 'lucide-react';
import logo from '../assets/logo.png';

function ProgressBar({ value, className }) {
  return (
    <div className={`progress-bar${className ? ' ' + className : ''}`}>
      <div className="progress-bar-fill" style={{ width: `${value || 0}%` }} />
    </div>
  );
}

export function Dashboard() {
  const { user, materials, roadmaps } = useMockStore();
  const recentMaterials = materials.slice(0, 3);
  const activeRoadmaps = roadmaps.filter(r => r.progress > 0 && r.progress < 100);

  return (
    <div className="animate-fade-in">
      <div className="page-header" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <h1 className="page-title">Welcome back, {user?.name.split(' ')[0]}</h1>
          <p className="page-subtitle">Ready to crush your study goals today?</p>
        </div>
        <Link href="/materials">
          <button className="btn btn-primary gap-2">
            <Plus size={16} />
            Upload Material
          </button>
        </Link>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="card card-primary">
          <div className="card-header">
            <div className="card-title-lg flex items-center gap-2 text-primary">
              <BookOpen size={20} color="var(--color-primary)" style={{display:'inline',marginRight:'0.5rem'}} />
              Materials
            </div>
          </div>
          <div className="card-content">
            <p className="stats-number">{materials.length}</p>
            <p className="stats-label">Saved study resources</p>
          </div>
        </div>

        <div className="card card-secondary">
          <div className="card-header">
            <div className="card-title-lg flex items-center gap-2" style={{color:'var(--color-secondary-fg)'}}>
              <Map size={20} style={{display:'inline',marginRight:'0.5rem'}} />
              Roadmaps
            </div>
          </div>
          <div className="card-content">
            <p className="stats-number">{roadmaps.length}</p>
            <p className="stats-label">Active learning paths</p>
          </div>
        </div>

        <div className="card card-accent">
          <div className="card-header">
            <div className="card-title-lg flex items-center gap-2" style={{color:'var(--color-accent-fg)'}}>
              <PlayCircle size={20} style={{display:'inline',marginRight:'0.5rem'}} />
              Study Streak
            </div>
          </div>
          <div className="card-content">
            <p className="stats-number">4 Days</p>
            <p className="stats-label">Keep it up!</p>
          </div>
        </div>
      </div>

      {/* Two columns */}
      <div className="two-col">
        {/* Recent Materials */}
        <div>
          <div className="section-header">
            <h2 className="section-title">Recent Materials</h2>
            <Link href="/materials">
              <span className="section-link">View all <ArrowRight size={12} /></span>
            </Link>
          </div>

          {recentMaterials.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {recentMaterials.map(m => (
                <Link key={m.id} href={`/materials/${m.id}`}>
                  <div className="card card-hover">
                    <div className="material-item">
                      <div className="material-item-icon">
                        <FileText size={20} />
                      </div>
                      <div className="material-item-info">
                        <div className="material-item-title">{m.title}</div>
                        <div className="material-item-subject">{m.subject}</div>
                      </div>
                      <span style={{ color: 'var(--color-muted-fg)', display: 'flex' }}>
                        <ArrowRight size={16} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">
                <img src={logo} alt="Bot" style={{ width: '1.5rem', height: '1.5rem', opacity: 0.5 }} />
              </div>
              <p className="empty-state-text">No materials yet. Upload your first document to generate summaries and flashcards.</p>
            </div>
          )}
        </div>

        {/* Active Roadmaps */}
        <div>
          <div className="section-header">
            <h2 className="section-title">Active Roadmaps</h2>
            <Link href="/roadmaps">
              <span className="section-link">View all <ArrowRight size={12} /></span>
            </Link>
          </div>

          {activeRoadmaps.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {activeRoadmaps.map(r => (
                <Link key={r.id} href={`/roadmaps/${r.id}`}>
                  <div className="card card-hover">
                    <div className="card-content" style={{ padding: '1.25rem 1.5rem' }}>
                      <div className="roadmap-item-header">
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--color-fg)' }}>{r.title}</div>
                          <div style={{ fontSize: '0.8125rem', color: 'var(--color-muted-fg)' }}>{r.field}</div>
                        </div>
                        <span className="roadmap-progress-badge">{r.progress}%</span>
                      </div>
                      <ProgressBar value={r.progress} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Map size={24} />
              </div>
              <p className="empty-state-text" style={{ marginBottom: '1rem' }}>Generate a personalized learning roadmap to guide your studies.</p>
              <Link href="/roadmaps">
                <button className="btn btn-outline">Create Roadmap</button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
