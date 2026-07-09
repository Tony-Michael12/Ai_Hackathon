import { useState } from 'react';
import { Link } from 'wouter';
import { useRoadmaps } from '../lib/store.js';
import { ArrowLeft, CheckCircle2, Circle, ChevronDown, ChevronRight } from 'lucide-react';

function ProgressBar({ value, large }) {
  return (
    <div className={`progress-bar${large ? ' progress-bar-lg' : ''}`}>
      <div className="progress-bar-fill" style={{ width: `${value || 0}%` }} />
    </div>
  );
}

function TreeNode({ node, roadmapId, toggleNode, depth }) {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="tree-node">
      {depth > 0 && <div className="tree-connector-v" />}

      <div className={`tree-node-row${depth === 0 ? ' root-row' : ''}`}>
        {depth > 0 && <div className="tree-connector-h" />}

        <button className="tree-toggle-btn" onClick={() => toggleNode(roadmapId, node.id)}>
          {node.completed
            ? <CheckCircle2 size={24} color="var(--color-primary)" />
            : <Circle size={24} color="rgba(107,114,128,0.35)" />
          }
        </button>

        <div className={`tree-node-content${node.completed ? ' completed' : ''}`}>
          <div
            className="tree-node-inner"
            style={{ cursor: hasChildren ? 'pointer' : 'default' }}
            onClick={() => hasChildren && setExpanded(!expanded)}
          >
            <div>
              <h3 className={`tree-node-title${node.completed ? ' completed' : ''}`}>{node.title}</h3>
              <p className="tree-node-desc">{node.description}</p>
            </div>
            {hasChildren && (
              <button className="btn btn-ghost btn-icon-sm" onClick={e => { e.stopPropagation(); setExpanded(!expanded); }}>
                {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </button>
            )}
          </div>
        </div>
      </div>

      {hasChildren && expanded && (
        <div className="tree-children">
          {node.children.map(child => (
            <TreeNode key={child.id} node={child} roadmapId={roadmapId} toggleNode={toggleNode} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export function RoadmapDetail({ id }) {
  const { roadmaps, toggleNode } = useRoadmaps();
  const roadmap = roadmaps.find(r => r.id === id);

  if (!roadmap) return <div style={{ padding: '2rem' }}>Roadmap not found</div>;

  return (
    <div className="animate-fade-in" style={{ maxWidth: '56rem', margin: '0 auto', paddingBottom: '5rem' }}>
      <Link href="/roadmaps">
        <button className="btn btn-ghost btn-sm gap-2" style={{ marginLeft: '-0.75rem', marginBottom: '1rem' }}>
          <ArrowLeft size={16} /> Back to Roadmaps
        </button>
      </Link>

      <div className="roadmap-detail-card">
        <div className="roadmap-detail-header" style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <span className="subject-badge">{roadmap.field}</span>
            <h1 className="page-title" style={{ marginTop: '0.5rem', marginBottom: '0.5rem' }}>{roadmap.title}</h1>
            <p style={{ color: 'var(--color-muted-fg)' }}>{roadmap.description}</p>
          </div>
          <div className="completion-block">
            <div className="completion-label-row">
              <span className="completion-label">Completion</span>
              <span className="completion-pct">{roadmap.progress}%</span>
            </div>
            <ProgressBar value={roadmap.progress} large />
          </div>
        </div>

        <div className="tree-section">
          <h2 className="tree-section-title">Learning Path</h2>
          <div className="tree-root">
            <TreeNode node={roadmap.root} roadmapId={roadmap.id} toggleNode={toggleNode} depth={0} />
          </div>
        </div>
      </div>
    </div>
  );
}
