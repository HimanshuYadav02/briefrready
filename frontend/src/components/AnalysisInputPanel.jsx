import React, { useState } from 'react';
import { Sparkles, Trash2, FileInput, Loader2, AlertCircle } from 'lucide-react';
import { SAMPLE_REQUESTS } from '../utils/sampleRequests';

export default function AnalysisInputPanel({
  requestText,
  onChangeText,
  onAnalyse,
  onClear,
  isLoading,
  validationError,
  analysisMode,
  onChangeMode,
  aiConfigured,
  hasBrief = false
}) {
  const [sampleIndex, setSampleIndex] = useState(0);

  const handleLoadSample = () => {
    const sample = SAMPLE_REQUESTS[sampleIndex % SAMPLE_REQUESTS.length];
    onChangeText(sample.text);
    setSampleIndex((prev) => (prev + 1) % SAMPLE_REQUESTS.length);
  };

  const handleSelectSample = (e) => {
    const chosen = SAMPLE_REQUESTS.find((s) => s.id === e.target.value);
    if (chosen) {
      onChangeText(chosen.text);
    }
  };

  const charCount = requestText.length;

  return (
    <section className="card animate-in" aria-labelledby="input-panel-title">
      <div className="card-header">
        <div>
          <h2 id="input-panel-title" style={{ fontSize: '1.15rem' }}>
            Client Project Request
          </h2>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 2 }}>
            Paste any raw email, chat message, or vague idea. BriefReady extracts only what is explicitly stated and flags everything else.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <select
            aria-label="Choose a sample project request"
            className="select"
            style={{ width: 'auto', minWidth: 195, padding: '7px 12px', fontSize: '0.84rem' }}
            value=""
            onChange={handleSelectSample}
            disabled={isLoading}
          >
            <option value="" disabled>
              Quick samples...
            </option>
            {SAMPLE_REQUESTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleLoadSample}
            disabled={isLoading}
          >
            <FileInput size={15} />
            Load Sample Request
          </button>
        </div>
      </div>

      <div className="card-body">
        <label htmlFor="project-request-textarea" className="field-label">
          Project Request Input
        </label>
        <textarea
          id="project-request-textarea"
          className="textarea"
          rows={6}
          value={requestText}
          onChange={(e) => onChangeText(e.target.value)}
          placeholder='Example: "Build a modern website quickly."'
          disabled={isLoading}
          maxLength={8000}
        />

        {validationError && (
          <div
            role="alert"
            style={{
              marginTop: 10,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              color: 'var(--rose-700)',
              fontSize: '0.87rem',
              fontWeight: 500
            }}
          >
            <AlertCircle size={16} />
            <span>{validationError}</span>
          </div>
        )}

        <div
          style={{
            marginTop: 16,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            flexWrap: 'wrap'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {charCount} / 8000 characters
            </span>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                padding: '4px 6px'
              }}
            >
              <button
                type="button"
                onClick={() => onChangeMode('ai')}
                disabled={isLoading}
                style={{
                  border: 'none',
                  borderRadius: 6,
                  padding: '4px 10px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: analysisMode === 'ai' ? 'var(--navy-900)' : 'transparent',
                  color: analysisMode === 'ai' ? 'var(--white)' : 'var(--text-secondary)'
                }}
              >
                Live Gemini AI {!aiConfigured ? '(No Key)' : ''}
              </button>
              <button
                type="button"
                onClick={() => onChangeMode('demo')}
                disabled={isLoading}
                style={{
                  border: 'none',
                  borderRadius: 6,
                  padding: '4px 10px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: analysisMode === 'demo' ? 'var(--teal-600)' : 'transparent',
                  color: analysisMode === 'demo' ? 'var(--white)' : 'var(--text-secondary)'
                }}
              >
                Demo Mode
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClear}
              disabled={isLoading || (!requestText && !validationError && !hasBrief)}
            >
              <Trash2 size={16} />
              Clear
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={onAnalyse}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 size={17} className="spin" />
                  Analysing Request...
                </>
              ) : (
                <>
                  <Sparkles size={17} />
                  Analyse Request
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
