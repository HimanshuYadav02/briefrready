import React, { useEffect, useState, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, AlertTriangle, Info, Sparkles } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import AnalysisInputPanel from '../components/AnalysisInputPanel';
import AnalysisResultsPanel from '../components/AnalysisResultsPanel';
import EditableBriefPanel from '../components/EditableBriefPanel';
import DeliverablesChecklist from '../components/DeliverablesChecklist';
import ClientQuestionsPanel from '../components/ClientQuestionsPanel';
import CopyToolbar from '../components/CopyToolbar';
import ToastNotification from '../components/ToastNotification';
import { briefReadyApi, extractApiError } from '../services/api';

export default function WorkspacePage() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [health, setHealth] = useState(null);
  const [requestText, setRequestText] = useState('');
  const [analysisMode, setAnalysisMode] = useState('ai');
  const [validationError, setValidationError] = useState('');
  const [apiError, setApiError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [brief, setBrief] = useState(null);
  const [savedProjectId, setSavedProjectId] = useState(null);
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const refreshHealth = useCallback(async () => {
    try {
      const data = await briefReadyApi.getHealth();
      setHealth(data);
      if (!data.aiConfigured) {
        setAnalysisMode('demo');
      }
      return data;
    } catch {
      setHealth({ status: 'DOWN', aiConfigured: false });
      return null;
    }
  }, []);

  useEffect(() => {
    refreshHealth();
  }, [refreshHealth]);

  useEffect(() => {
    const incoming = location.state?.loadedProject;
    if (incoming) {
      setBrief(incoming);
      setRequestText(incoming.originalRequest || '');
      setSavedProjectId(incoming.id || null);
      setApiError(null);
      setValidationError('');
    }
  }, [location.state]);

  const validateInput = (text) => {
    const trimmed = text.trim();
    if (!trimmed) {
      return 'Please paste or enter a project request before analysing.';
    }
    if (trimmed.length < 10) {
      return 'Please enter at least 10 characters so BriefReady has enough context to audit.';
    }
    if (trimmed.length > 8000) {
      return 'Project request cannot exceed 8,000 characters.';
    }
    return '';
  };

  const runAnalysis = async (forcedMode = null) => {
    const modeToUse = forcedMode || analysisMode;
    const errMsg = validateInput(requestText);
    if (errMsg) {
      setValidationError(errMsg);
      return;
    }

    setValidationError('');
    setApiError(null);
    setIsLoading(true);
    setSavedProjectId(null);

    try {
      const result =
        modeToUse === 'demo'
          ? await briefReadyApi.analyseDemo(requestText.trim())
          : await briefReadyApi.analyseRequest(requestText.trim());

      setBrief(result);
      addToast(
        result.mode === 'DEMO'
          ? 'Demo heuristic analysis complete (not live AI).'
          : 'AI brief analysis complete.'
      );
    } catch (err) {
      const parsed = extractApiError(err);
      setApiError(parsed);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setRequestText('');
    setValidationError('');
    setApiError(null);
    setBrief(null);
    setSavedProjectId(null);
  };

  const handleSaveProject = async () => {
    if (!brief) return;
    setIsSaving(true);
    try {
      const safeTitle = (brief.projectTitle || '').trim() || 'Untitled Project Brief';
      const safeRequest = (brief.originalRequest || requestText || '').trim();
      if (!safeRequest) {
        addToast('Original project request is required before saving.', 'error');
        setIsSaving(false);
        return;
      }

      const payload = {
        projectTitle: safeTitle,
        originalRequest: safeRequest,
        overview: (brief.overview || '').trim() || 'To be confirmed',
        deadline: (brief.deadline || '').trim() || 'To be confirmed',
        responsibilities: (brief.responsibilities || '').trim() || 'To be confirmed',
        mode: brief.mode || 'DEMO',
        modelUsed: brief.modelUsed || '',
        objectives: brief.objectives || [],
        constraints: brief.constraints || [],
        confirmedRequirements: brief.confirmedRequirements || [],
        unclearRequirements: brief.unclearRequirements || [],
        missingRequirements: brief.missingRequirements || [],
        deliverables: brief.deliverables || [],
        clientQuestions: brief.clientQuestions || []
      };

      const saved = savedProjectId
        ? await briefReadyApi.updateProject(savedProjectId, payload)
        : await briefReadyApi.createProject(payload);

      setSavedProjectId(saved.id);
      setBrief((prev) => ({ ...prev, ...saved }));
      addToast(savedProjectId ? 'Saved brief updated.' : 'Brief saved to database.');
    } catch (err) {
      const parsed = extractApiError(err);
      addToast(parsed.message, 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const jumpToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="app-shell">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        hasBrief={Boolean(brief)}
        health={health}
        onJumpToSection={jumpToSection}
      />

      <div className="main-area">
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={18} />
            </button>
            <div>
              <h1 style={{ fontSize: '1.1rem' }}>Project Brief Workspace</h1>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Requests remain private and are not persisted unless you click Save Brief.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {health?.status === 'DOWN' ? (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={refreshHealth}
                title="Retry backend connection"
              >
                Backend Offline — Retry
              </button>
            ) : (
              <span className={`badge ${health?.aiConfigured ? 'badge-teal' : 'badge-unclear'}`}>
                <Sparkles size={13} />
                {health?.aiConfigured ? `Live AI: ${health.model}` : 'Demo Mode (No API Key)'}
              </span>
            )}
          </div>
        </header>

        <main className="workspace-content">
          {analysisMode === 'demo' && (
            <div className="alert-banner alert-demo" role="status">
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>Demo Mode Active (Deterministic Heuristic Analyzer):</strong>{' '}
                  {health?.aiConfigured
                    ? 'You selected Demo Mode manually. Switch to "Live Gemini AI" to use Gemini.'
                    : 'No GEMINI_API_KEY is configured on the Express backend. Demo results are clearly labelled and never claim to be live AI.'}
                </div>
              </div>
            </div>
          )}

          <AnalysisInputPanel
            requestText={requestText}
            onChangeText={(text) => {
              setRequestText(text);
              if (validationError) setValidationError('');
            }}
            onAnalyse={() => runAnalysis()}
            onClear={handleClear}
            isLoading={isLoading}
            validationError={validationError}
            analysisMode={analysisMode}
            onChangeMode={setAnalysisMode}
            aiConfigured={Boolean(health?.aiConfigured)}
            hasBrief={Boolean(brief)}
          />

          {apiError && (
            <div className="alert-banner alert-error" role="alert">
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>{apiError.code}:</strong> {apiError.message}
                </div>
              </div>

              {apiError.demoAvailable && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setAnalysisMode('demo');
                    runAnalysis('demo');
                  }}
                >
                  Run Clearly Labelled Demo Mode
                </button>
              )}
            </div>
          )}

          {isLoading && (
            <div className="card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="skeleton" style={{ height: 24, width: '38%' }} />
              <div className="skeleton" style={{ height: 18, width: '75%' }} />
              <div className="requirements-grid" style={{ marginTop: 8 }}>
                <div className="skeleton" style={{ height: 140 }} />
                <div className="skeleton" style={{ height: 140 }} />
                <div className="skeleton" style={{ height: 140 }} />
              </div>
            </div>
          )}

          {!isLoading && brief && (
            <>
              {brief.mode === 'DEMO' && (
                <div className="alert-banner alert-info" data-testid="demo-result-banner">
                  <div>
                    <strong>DEMO MODE RESULT:</strong> Generated by{' '}
                    <code>{brief.modelUsed || 'demo-heuristic-engine-v1'}</code>. Review and refine before sharing with clients.
                  </div>
                </div>
              )}

              <CopyToolbar brief={brief} onNotify={addToast} />

              <AnalysisResultsPanel
                originalRequest={brief.originalRequest}
                confirmedRequirements={brief.confirmedRequirements}
                unclearRequirements={brief.unclearRequirements}
                missingRequirements={brief.missingRequirements}
                deliverablesCount={(brief.deliverables || []).length}
                questionsCount={(brief.clientQuestions || []).length}
                mode={brief.mode}
                modelUsed={brief.modelUsed}
              />

              <div className="workspace-two-col">
                <EditableBriefPanel
                  brief={brief}
                  onUpdateBrief={setBrief}
                  onSaveProject={handleSaveProject}
                  isSaving={isSaving}
                  savedProjectId={savedProjectId}
                />

                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                  <DeliverablesChecklist
                    deliverables={brief.deliverables || []}
                    onChangeDeliverables={(nextDeliverables) =>
                      setBrief((prev) => ({ ...prev, deliverables: nextDeliverables }))
                    }
                  />

                  <ClientQuestionsPanel
                    questions={brief.clientQuestions || []}
                    onChangeQuestions={(nextQuestions) =>
                      setBrief((prev) => ({ ...prev, clientQuestions: nextQuestions }))
                    }
                    onNotify={addToast}
                  />
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      <ToastNotification toasts={toasts} />
    </div>
  );
}
