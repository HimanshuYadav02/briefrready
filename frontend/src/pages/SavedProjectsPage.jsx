import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, FolderOpen, Trash2, ArrowRight, Loader2, RefreshCw } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import ToastNotification from '../components/ToastNotification';
import { briefReadyApi, extractApiError } from '../services/api';

export default function SavedProjectsPage() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [health, setHealth] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    setError('');
    try {
      const [healthData, list] = await Promise.all([
        briefReadyApi.getHealth().catch(() => null),
        briefReadyApi.listProjects()
      ]);
      if (healthData) setHealth(healthData);
      setProjects(Array.isArray(list) ? list : []);
    } catch (err) {
      setError(extractApiError(err).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async (id) => {
    try {
      await briefReadyApi.deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      addToast('Saved project deleted.');
    } catch (err) {
      addToast(extractApiError(err).message, 'error');
    }
  };

  const handleOpen = (project) => {
    navigate('/workspace', { state: { loadedProject: project } });
  };

  return (
    <div className="app-shell">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        hasBrief={false}
        health={health}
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
              <h1 style={{ fontSize: '1.1rem' }}>Saved Project Briefs</h1>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Only briefs you explicitly saved appear here.
              </p>
            </div>
          </div>

          <button type="button" className="btn btn-secondary btn-sm" onClick={fetchProjects}>
            <RefreshCw size={14} /> Refresh
          </button>
        </header>

        <main className="workspace-content">
          {loading ? (
            <div className="card" style={{ padding: 36, textAlign: 'center', color: 'var(--text-secondary)' }}>
              <Loader2 size={24} className="spin" style={{ marginBottom: 10 }} />
              <div>Loading saved briefs...</div>
            </div>
          ) : error ? (
            <div className="alert-banner alert-error">{error}</div>
          ) : projects.length === 0 ? (
            <div className="card" style={{ padding: 42, textAlign: 'center' }}>
              <FolderOpen size={36} color="var(--teal-600)" style={{ marginBottom: 12 }} />
              <h2 style={{ fontSize: '1.15rem', marginBottom: 6 }}>No Saved Briefs Yet</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
                Analyse a project request in the workspace and click &ldquo;Save Brief&rdquo; to store it here.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate('/workspace')}
              >
                Go to Analysis Workspace <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
              {projects.map((p) => (
                <div key={p.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div className="card-body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                      <span className={`badge ${p.mode === 'DEMO' ? 'badge-unclear' : 'badge-teal'}`}>
                        {p.mode === 'DEMO' ? 'Demo Mode' : 'Live AI'}
                      </span>
                      <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                        {p.updatedAt ? new Date(p.updatedAt).toLocaleDateString() : ''}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.08rem', marginBottom: 8 }}>{p.projectTitle}</h3>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: 12 }}>
                      {p.overview}
                    </p>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                      Deadline: <strong>{p.deadline || 'To be confirmed'}</strong>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: '12px 22px',
                      borderTop: '1px solid var(--border)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <button
                      type="button"
                      className="btn btn-danger-ghost btn-sm"
                      onClick={() => handleDelete(p.id)}
                    >
                      <Trash2 size={14} /> Delete
                    </button>

                    <button
                      type="button"
                      className="btn btn-navy btn-sm"
                      onClick={() => handleOpen(p)}
                    >
                      Open Brief <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      <ToastNotification toasts={toasts} />
    </div>
  );
}
