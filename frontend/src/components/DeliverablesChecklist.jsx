import React, { useState } from 'react';
import { CheckSquare, Plus, Trash2, Pencil, Check, X } from 'lucide-react';

export default function DeliverablesChecklist({ deliverables = [], onChangeDeliverables }) {
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [editingIndex, setEditingIndex] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const total = deliverables.length;
  const completedCount = deliverables.filter((d) => d.completed).length;
  const percentage = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  const handleToggle = (index) => {
    const next = deliverables.map((item, i) =>
      i === index ? { ...item, completed: !item.completed } : item
    );
    onChangeDeliverables(next);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const item = {
      id: `del-${Date.now()}`,
      title: newTitle.trim(),
      description: newDescription.trim(),
      sourceRequirement: 'Added by user',
      completed: false
    };
    onChangeDeliverables([...deliverables, item]);
    setNewTitle('');
    setNewDescription('');
  };

  const handleDelete = (index) => {
    if (editingIndex === index) setEditingIndex(null);
    onChangeDeliverables(deliverables.filter((_, i) => i !== index));
  };

  const startEdit = (index) => {
    setEditingIndex(index);
    setEditTitle(deliverables[index].title || '');
    setEditDescription(deliverables[index].description || '');
  };

  const saveEdit = (index) => {
    if (!editTitle.trim()) return;
    const next = deliverables.map((item, i) =>
      i === index
        ? { ...item, title: editTitle.trim(), description: editDescription.trim() }
        : item
    );
    onChangeDeliverables(next);
    setEditingIndex(null);
  };

  return (
    <section
      id="deliverables-checklist"
      className="card animate-in"
      aria-labelledby="deliverables-heading"
    >
      <div className="card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <CheckSquare size={20} color="var(--teal-600)" />
          <div>
            <h2 id="deliverables-heading" style={{ fontSize: '1.15rem' }}>
              Deliverables Checklist
            </h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Track milestones derived from confirmed scope.
            </p>
          </div>
        </div>

        <span className="badge badge-teal" data-testid="completion-percentage">
          {completedCount}/{total} Completed ({percentage}%)
        </span>
      </div>

      <div className="card-body">
        <div style={{ marginBottom: 18 }}>
          <div className="progress-track" role="progressbar" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}>
            <div className="progress-fill" style={{ width: `${percentage}%` }} />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
          {deliverables.length === 0 ? (
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              No deliverables yet. Add one below once requirements are confirmed.
            </p>
          ) : (
            deliverables.map((item, idx) => (
              <div
                key={item.id || idx}
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '12px 14px',
                  background: item.completed ? 'var(--teal-50)' : 'var(--bg-subtle)',
                  transition: 'background var(--transition-fast)'
                }}
              >
                {editingIndex === idx ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <input
                      type="text"
                      className="input"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          saveEdit(idx);
                        } else if (e.key === 'Escape') {
                          setEditingIndex(null);
                        }
                      }}
                      aria-label="Edit deliverable title"
                    />
                    <input
                      type="text"
                      className="input"
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          saveEdit(idx);
                        } else if (e.key === 'Escape') {
                          setEditingIndex(null);
                        }
                      }}
                      placeholder="Description (optional)"
                      aria-label="Edit deliverable description"
                    />
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => saveEdit(idx)}
                      >
                        <Check size={14} /> Save
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => setEditingIndex(null)}
                      >
                        <X size={14} /> Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                    <label
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 10,
                        cursor: 'pointer',
                        flex: 1
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(item.completed)}
                        onChange={() => handleToggle(idx)}
                        style={{ marginTop: 4, width: 17, height: 17, accentColor: '#0D9488' }}
                      />
                      <div>
                        <div
                          style={{
                            fontWeight: 600,
                            fontSize: '0.93rem',
                            color: 'var(--navy-900)',
                            textDecoration: item.completed ? 'line-through' : 'none',
                            opacity: item.completed ? 0.72 : 1
                          }}
                        >
                          {item.title}
                        </div>
                        {item.description && (
                          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                            {item.description}
                          </p>
                        )}
                      </div>
                    </label>

                    <div style={{ display: 'flex', gap: 4 }}>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ padding: 6 }}
                        onClick={() => startEdit(idx)}
                        aria-label={`Edit deliverable ${item.title}`}
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger-ghost btn-sm"
                        style={{ padding: 6 }}
                        onClick={() => handleDelete(idx)}
                        aria-label={`Delete deliverable ${item.title}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <input
            type="text"
            className="input"
            placeholder="New deliverable title..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            aria-label="New deliverable title"
          />
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              type="text"
              className="input"
              placeholder="Short description (optional)..."
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              aria-label="New deliverable description"
            />
            <button type="submit" className="btn btn-secondary btn-sm">
              <Plus size={15} /> Add Item
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
