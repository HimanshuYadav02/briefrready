import React, { useState } from 'react';
import { HelpCircle, Plus, Trash2, Pencil, Copy, Check, X } from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';
import { formatQuestionsSection } from '../utils/briefFormatter';

export default function ClientQuestionsPanel({ questions = [], onChangeQuestions, onNotify }) {
  const [newQuestion, setNewQuestion] = useState('');
  const [newPriority, setNewPriority] = useState('HIGH');
  const [priorityFilter, setPriorityFilter] = useState('ALL');
  const [editingIndex, setEditingIndex] = useState(null);
  const [editText, setEditText] = useState('');
  const [editPriority, setEditPriority] = useState('HIGH');

  const priorityBadgeClass = (priority) => {
    if (priority === 'HIGH') return 'badge-missing';
    if (priority === 'MEDIUM') return 'badge-unclear';
    return 'badge-navy';
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    const item = {
      id: `q-${Date.now()}`,
      question: newQuestion.trim(),
      priority: newPriority,
      relatedTopic: 'Custom clarification',
      rationale: 'Added manually to clarify client scope'
    };
    onChangeQuestions([...questions, item]);
    setNewQuestion('');
  };

  const handleDelete = (index) => {
    if (editingIndex === index) setEditingIndex(null);
    onChangeQuestions(questions.filter((_, i) => i !== index));
  };

  const startEdit = (index) => {
    setEditingIndex(index);
    setEditText(questions[index].question || '');
    setEditPriority(questions[index].priority || 'MEDIUM');
  };

  const saveEdit = (index) => {
    if (!editText.trim()) return;
    const next = questions.map((q, i) =>
      i === index ? { ...q, question: editText.trim(), priority: editPriority } : q
    );
    onChangeQuestions(next);
    setEditingIndex(null);
  };

  const handleCopySingle = async (q) => {
    try {
      await copyToClipboard(`[${q.priority || 'MEDIUM'}] ${q.question}`);
      onNotify?.('Question copied to clipboard.');
    } catch (err) {
      onNotify?.(err.message || 'Failed to copy question.', 'error');
    }
  };

  const handleCopyAllVisible = async () => {
    try {
      await copyToClipboard(formatQuestionsSection(visibleEntries.map((entry) => entry.q)));
      onNotify?.('Questions copied to clipboard.');
    } catch (err) {
      onNotify?.(err.message || 'Failed to copy questions.', 'error');
    }
  };

  const visibleEntries = questions
    .map((q, originalIndex) => ({ q, originalIndex }))
    .filter(({ q }) => priorityFilter === 'ALL' || (q.priority || 'MEDIUM') === priorityFilter);

  return (
    <section id="client-questions" className="card animate-in" aria-labelledby="questions-heading">
      <div className="card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <HelpCircle size={20} color="var(--teal-600)" />
          <div>
            <h2 id="questions-heading" style={{ fontSize: '1.15rem' }}>
              Prioritised Client Questions
            </h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              Targeted follow-ups generated from unclear and missing requirements.
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span className="badge badge-navy">{questions.length} Questions</span>
          {questions.length > 0 && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleCopyAllVisible}
              aria-label="Copy all visible questions"
            >
              <Copy size={14} /> Copy List
            </button>
          )}
        </div>
      </div>

      <div className="card-body">
        {questions.length > 0 && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }} role="group" aria-label="Filter questions by priority">
            {['ALL', 'HIGH', 'MEDIUM', 'LOW'].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setPriorityFilter(level)}
                className={`btn btn-sm ${priorityFilter === level ? 'btn-navy' : 'btn-secondary'}`}
                style={{ padding: '4px 10px', fontSize: '0.75rem' }}
              >
                {level === 'ALL' ? `All (${questions.length})` : level}
              </button>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 18 }}>
          {visibleEntries.length === 0 ? (
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              {questions.length === 0
                ? 'No client questions yet. Add custom questions below.'
                : `No ${priorityFilter} priority questions.`}
            </p>
          ) : (
            visibleEntries.map(({ q, originalIndex: idx }, visibleIdx) => (
              <div key={q.id || idx} className="req-item-card">
                {editingIndex === idx ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <textarea
                      className="textarea"
                      rows={2}
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') setEditingIndex(null);
                      }}
                      aria-label="Edit client question"
                    />
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                      <select
                        className="select"
                        style={{ width: 130 }}
                        value={editPriority}
                        onChange={(e) => setEditPriority(e.target.value)}
                        aria-label="Edit question priority"
                      >
                        <option value="HIGH">HIGH</option>
                        <option value="MEDIUM">MEDIUM</option>
                        <option value="LOW">LOW</option>
                      </select>
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => saveEdit(idx)}>
                        <Check size={14} /> Save
                      </button>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => setEditingIndex(null)}>
                        <X size={14} /> Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span className={`badge ${priorityBadgeClass(q.priority)}`}>
                          {q.priority || 'MEDIUM'}
                        </span>
                        {q.relatedTopic && (
                          <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                            {q.relatedTopic}
                          </span>
                        )}
                      </div>

                      <div style={{ display: 'flex', gap: 4 }}>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          style={{ padding: 6 }}
                          onClick={() => handleCopySingle(q)}
                          aria-label={`Copy question ${idx + 1}`}
                        >
                          <Copy size={14} />
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          style={{ padding: 6 }}
                          onClick={() => startEdit(idx)}
                          aria-label={`Edit question ${idx + 1}`}
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger-ghost btn-sm"
                          style={{ padding: 6 }}
                          onClick={() => handleDelete(idx)}
                          aria-label={`Delete question ${idx + 1}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <p style={{ fontWeight: 600, fontSize: '0.93rem', color: 'var(--navy-900)', marginTop: 8 }}>
                      {visibleIdx + 1}. {q.question}
                    </p>
                    {q.rationale && (
                      <p style={{ fontSize: '0.81rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                        {q.rationale}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleAdd} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input
            type="text"
            className="input"
            style={{ flex: '1 1 240px' }}
            placeholder="Add a custom question for the client..."
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            aria-label="New client question"
          />
          <select
            className="select"
            style={{ width: 120 }}
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value)}
            aria-label="New question priority"
          >
            <option value="HIGH">HIGH</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="LOW">LOW</option>
          </select>
          <button type="submit" className="btn btn-secondary btn-sm">
            <Plus size={15} /> Add Question
          </button>
        </form>
      </div>
    </section>
  );
}
