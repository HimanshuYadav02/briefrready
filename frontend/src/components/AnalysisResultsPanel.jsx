import React from 'react';
import { CheckCircle2, HelpCircle, AlertTriangle, Quote } from 'lucide-react';

export default function AnalysisResultsPanel({
  originalRequest,
  confirmedRequirements = [],
  unclearRequirements = [],
  missingRequirements = [],
  deliverablesCount = 0,
  questionsCount = 0,
  mode,
  modelUsed
}) {
  return (
    <section id="analysis-results" className="animate-in" aria-labelledby="results-heading">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 14,
          gap: 12,
          flexWrap: 'wrap'
        }}
      >
        <div>
          <h2 id="results-heading" style={{ fontSize: '1.25rem' }}>
            Requirement Clarity Audit
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Grounded breakdown separating explicit facts from ambiguities and unstated decisions.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span className="badge badge-confirmed">{confirmedRequirements.length} Confirmed</span>
          <span className="badge badge-unclear">{unclearRequirements.length} Unclear</span>
          <span className="badge badge-missing">{missingRequirements.length} Missing</span>
          <span className="badge badge-navy">{deliverablesCount} Deliverables</span>
          <span className="badge badge-teal">{questionsCount} Questions</span>
          {mode && (
            <span className={`badge ${mode === 'DEMO' ? 'badge-unclear' : 'badge-teal'}`}>
              {mode === 'DEMO' ? 'Demo Heuristic' : `AI: ${modelUsed || 'Gemini'}`}
            </span>
          )}
        </div>
      </div>

      {originalRequest && (
        <div
          className="card"
          style={{
            marginBottom: 18,
            padding: '14px 18px',
            background: 'var(--bg-subtle)',
            borderLeft: '4px solid var(--navy-900)'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: '0.78rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--navy-800)',
              marginBottom: 4
            }}
          >
            <Quote size={14} /> Original Project Request
          </div>
          <p style={{ fontSize: '0.94rem', color: 'var(--text-primary)', whiteSpace: 'pre-wrap' }}>
            {originalRequest}
          </p>
        </div>
      )}

      <div className="requirements-grid">
        {/* Confirmed Requirements */}
        <div className="req-column" data-testid="confirmed-requirements-section">
          <div className="req-column-header confirmed">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CheckCircle2 size={18} color="#047857" />
              <h3 style={{ fontSize: '0.98rem', color: '#065F46' }}>Confirmed Requirements</h3>
            </div>
            <span className="badge badge-confirmed">{confirmedRequirements.length}</span>
          </div>
          <div className="req-list">
            {confirmedRequirements.length === 0 ? (
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                No explicit, unambiguous requirements were confirmed in this request.
              </p>
            ) : (
              confirmedRequirements.map((item, idx) => (
                <div key={item.id || idx} className="req-item-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'flex-start' }}>
                    <strong style={{ fontSize: '0.92rem', color: 'var(--navy-900)' }}>
                      {item.requirement}
                    </strong>
                    {item.category && (
                      <span className="badge badge-navy" style={{ fontSize: '0.7rem' }}>
                        {item.category}
                      </span>
                    )}
                  </div>
                  {item.sourcePhrase && (
                    <div className="source-quote">Source: &ldquo;{item.sourcePhrase}&rdquo;</div>
                  )}
                  {item.explanation && (
                    <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', marginTop: 8 }}>
                      {item.explanation}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Unclear Requirements */}
        <div className="req-column" data-testid="unclear-requirements-section">
          <div className="req-column-header unclear">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <HelpCircle size={18} color="#B45309" />
              <h3 style={{ fontSize: '0.98rem', color: '#92400E' }}>Unclear Requirements</h3>
            </div>
            <span className="badge badge-unclear">{unclearRequirements.length}</span>
          </div>
          <div className="req-list">
            {unclearRequirements.length === 0 ? (
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                No ambiguous terms detected.
              </p>
            ) : (
              unclearRequirements.map((item, idx) => (
                <div key={item.id || idx} className="req-item-card">
                  <strong style={{ fontSize: '0.92rem', color: 'var(--navy-900)' }}>
                    {item.requirement}
                  </strong>
                  {item.sourcePhrase && (
                    <div className="source-quote" style={{ borderLeftColor: '#D97706' }}>
                      Source: &ldquo;{item.sourcePhrase}&rdquo;
                    </div>
                  )}
                  {(item.ambiguityReason || item.explanation) && (
                    <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', marginTop: 8 }}>
                      {item.ambiguityReason || item.explanation}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Missing Information */}
        <div className="req-column" data-testid="missing-requirements-section">
          <div className="req-column-header missing">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <AlertTriangle size={18} color="#BE123C" />
              <h3 style={{ fontSize: '0.98rem', color: '#9F1239' }}>Missing Information</h3>
            </div>
            <span className="badge badge-missing">{missingRequirements.length}</span>
          </div>
          <div className="req-list">
            {missingRequirements.length === 0 ? (
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                No critical missing details flagged.
              </p>
            ) : (
              missingRequirements.map((item, idx) => (
                <div key={item.id || idx} className="req-item-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                    <strong style={{ fontSize: '0.92rem', color: 'var(--navy-900)' }}>
                      {item.topic}
                    </strong>
                    <span className="badge badge-missing" style={{ fontSize: '0.68rem' }}>
                      {item.priority || 'HIGH'}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                    {item.description}
                  </p>
                  {item.impact && (
                    <p style={{ fontSize: '0.79rem', color: 'var(--text-muted)', marginTop: 6 }}>
                      <strong>Impact:</strong> {item.impact}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
