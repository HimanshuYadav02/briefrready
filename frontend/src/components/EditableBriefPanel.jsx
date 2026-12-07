import React, { useState } from 'react';
import { FileText, Plus, Trash2, Save, Check } from 'lucide-react';

export default function EditableBriefPanel({
  brief,
  onUpdateBrief,
  onSaveProject,
  isSaving,
  savedProjectId
}) {
  const [newObjective, setNewObjective] = useState('');
  const [newRequirement, setNewRequirement] = useState('');
  const [newConstraint, setNewConstraint] = useState('');
  const [newDeliverable, setNewDeliverable] = useState('');

  const updateField = (field, value) => {
    onUpdateBrief((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddObjective = () => {
    if (!newObjective.trim()) return;
    const current = (brief.objectives || []).filter((o) => o !== 'To be confirmed');
    updateField('objectives', [...current, newObjective.trim()]);
    setNewObjective('');
  };

  const handleEditObjective = (index, val) => {
    const next = [...(brief.objectives || [])];
    next[index] = val;
    updateField('objectives', next);
  };

  const handleDeleteObjective = (index) => {
    const next = (brief.objectives || []).filter((_, i) => i !== index);
    updateField('objectives', next);
  };

  const handleAddRequirement = () => {
    if (!newRequirement.trim()) return;
    const item = {
      id: `req-${Date.now()}`,
      requirement: newRequirement.trim(),
      sourcePhrase: 'Added manually by user',
      category: 'Manual',
      explanation: 'Edited in project brief workspace'
    };
    updateField('confirmedRequirements', [...(brief.confirmedRequirements || []), item]);
    setNewRequirement('');
  };

  const handleEditRequirement = (index, val) => {
    const next = [...(brief.confirmedRequirements || [])];
    next[index] = { ...next[index], requirement: val };
    updateField('confirmedRequirements', next);
  };

  const handleDeleteRequirement = (index) => {
    const next = (brief.confirmedRequirements || []).filter((_, i) => i !== index);
    updateField('confirmedRequirements', next);
  };

  const handleAddConstraint = () => {
    if (!newConstraint.trim()) return;
    const current = (brief.constraints || []).filter((c) => c !== 'To be confirmed');
    updateField('constraints', [...current, newConstraint.trim()]);
    setNewConstraint('');
  };

  const handleEditConstraint = (index, val) => {
    const next = [...(brief.constraints || [])];
    next[index] = val;
    updateField('constraints', next);
  };

  const handleDeleteConstraint = (index) => {
    const next = (brief.constraints || []).filter((_, i) => i !== index);
    updateField('constraints', next);
  };

  const handleAddBriefDeliverable = () => {
    if (!newDeliverable.trim()) return;
    const item = {
      id: `del-${Date.now()}`,
      title: newDeliverable.trim(),
      description: '',
      sourceRequirement: 'Added in brief editor',
      completed: false
    };
    updateField('deliverables', [...(brief.deliverables || []), item]);
    setNewDeliverable('');
  };

  const handleEditBriefDeliverable = (index, val) => {
    const next = (brief.deliverables || []).map((item, i) =>
      i === index ? { ...item, title: val } : item
    );
    updateField('deliverables', next);
  };

  const handleDeleteBriefDeliverable = (index) => {
    const next = (brief.deliverables || []).filter((_, i) => i !== index);
    updateField('deliverables', next);
  };

  return (
    <section id="editable-brief" className="card animate-in" aria-labelledby="editable-brief-heading">
      <div className="card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <FileText size={20} color="var(--teal-600)" />
          <div>
            <h2 id="editable-brief-heading" style={{ fontSize: '1.15rem' }}>
              Editable Project Brief
            </h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Refine every section directly. Unconfirmed fields remain marked &ldquo;To be confirmed&rdquo;.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-navy btn-sm"
          onClick={onSaveProject}
          disabled={isSaving}
        >
          {savedProjectId ? <Check size={15} /> : <Save size={15} />}
          {isSaving ? 'Saving...' : savedProjectId ? 'Update Saved Brief' : 'Save Brief'}
        </button>
      </div>

      <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div>
          <label htmlFor="brief-title-input" className="field-label">
            Project Title
          </label>
          <input
            id="brief-title-input"
            type="text"
            className="input"
            value={brief.projectTitle || ''}
            onChange={(e) => updateField('projectTitle', e.target.value)}
            placeholder="Project title..."
          />
        </div>

        <div>
          <label htmlFor="brief-overview-input" className="field-label">
            Project Overview
          </label>
          <textarea
            id="brief-overview-input"
            className="textarea"
            rows={3}
            value={brief.overview || ''}
            onChange={(e) => updateField('overview', e.target.value)}
            placeholder="Concise, grounded summary..."
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          <div>
            <label htmlFor="brief-deadline-input" className="field-label">
              Deadline
            </label>
            <input
              id="brief-deadline-input"
              type="text"
              className="input"
              value={brief.deadline || ''}
              onChange={(e) => updateField('deadline', e.target.value)}
              placeholder="To be confirmed"
            />
          </div>

          <div>
            <label htmlFor="brief-responsibilities-input" className="field-label">
              Responsibilities
            </label>
            <input
              id="brief-responsibilities-input"
              type="text"
              className="input"
              value={brief.responsibilities || ''}
              onChange={(e) => updateField('responsibilities', e.target.value)}
              placeholder="To be confirmed"
            />
          </div>
        </div>

        {/* Objectives */}
        <div>
          <span className="field-label">Objectives</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {(brief.objectives || []).map((obj, idx) => (
              <div key={idx} style={{ display: 'flex', gap: 8 }}>
                <input
                  type="text"
                  className="input"
                  aria-label={`Objective ${idx + 1}`}
                  value={obj}
                  onChange={(e) => handleEditObjective(idx, e.target.value)}
                />
                <button
                  type="button"
                  className="btn btn-danger-ghost btn-sm"
                  onClick={() => handleDeleteObjective(idx)}
                  aria-label={`Delete objective ${idx + 1}`}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                className="input"
                placeholder="Add an objective..."
                value={newObjective}
                onChange={(e) => setNewObjective(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddObjective())}
              />
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddObjective}>
                <Plus size={15} /> Add
              </button>
            </div>
          </div>
        </div>

        {/* Confirmed Requirements inside Brief */}
        <div>
          <span className="field-label">Scope Requirements</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {(brief.confirmedRequirements || []).map((req, idx) => (
              <div key={req.id || idx} style={{ display: 'flex', gap: 8 }}>
                <input
                  type="text"
                  className="input"
                  aria-label={`Requirement ${idx + 1}`}
                  value={req.requirement}
                  onChange={(e) => handleEditRequirement(idx, e.target.value)}
                />
                <button
                  type="button"
                  className="btn btn-danger-ghost btn-sm"
                  onClick={() => handleDeleteRequirement(idx)}
                  aria-label={`Delete requirement ${idx + 1}`}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                className="input"
                placeholder="Add a confirmed requirement..."
                value={newRequirement}
                onChange={(e) => setNewRequirement(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddRequirement())}
              />
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddRequirement}>
                <Plus size={15} /> Add
              </button>
            </div>
          </div>
        </div>

        {/* Constraints */}
        <div>
          <span className="field-label">Constraints</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {(brief.constraints || []).map((con, idx) => (
              <div key={idx} style={{ display: 'flex', gap: 8 }}>
                <input
                  type="text"
                  className="input"
                  aria-label={`Constraint ${idx + 1}`}
                  value={con}
                  onChange={(e) => handleEditConstraint(idx, e.target.value)}
                />
                <button
                  type="button"
                  className="btn btn-danger-ghost btn-sm"
                  onClick={() => handleDeleteConstraint(idx)}
                  aria-label={`Delete constraint ${idx + 1}`}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                className="input"
                placeholder="Add a constraint (budget, compliance, tech)..."
                value={newConstraint}
                onChange={(e) => setNewConstraint(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddConstraint())}
              />
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddConstraint}>
                <Plus size={15} /> Add
              </button>
            </div>
          </div>
        </div>

        {/* Deliverables (Synced with Checklist) */}
        <div>
          <span className="field-label">Deliverables (Synced with Checklist)</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {(brief.deliverables || []).map((del, idx) => (
              <div key={del.id || idx} style={{ display: 'flex', gap: 8 }}>
                <input
                  type="text"
                  className="input"
                  aria-label={`Brief deliverable ${idx + 1}`}
                  value={del.title}
                  onChange={(e) => handleEditBriefDeliverable(idx, e.target.value)}
                />
                <button
                  type="button"
                  className="btn btn-danger-ghost btn-sm"
                  onClick={() => handleDeleteBriefDeliverable(idx)}
                  aria-label={`Delete brief deliverable ${idx + 1}`}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                className="input"
                placeholder="Add a deliverable..."
                value={newDeliverable}
                onChange={(e) => setNewDeliverable(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddBriefDeliverable())}
              />
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddBriefDeliverable}>
                <Plus size={15} /> Add
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
