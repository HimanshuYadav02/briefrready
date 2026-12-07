import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  FileText,
  FolderKanban,
  Home,
  Sparkles,
  CheckSquare,
  HelpCircle,
  ClipboardList,
  ShieldCheck,
  X
} from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Sidebar({
  isOpen,
  onClose,
  hasBrief,
  health,
  onJumpToSection
}) {
  const aiReady = health?.aiConfigured;

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Workspace navigation">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '4px 8px 18px',
            borderBottom: '1px solid rgba(255,255,255,0.1)'
          }}
        >
          <Link to="/" onClick={onClose}>
            <BrandLogo variant="light" size={32} />
          </Link>
          <button
            type="button"
            className="btn btn-ghost btn-sm mobile-menu-btn"
            style={{ color: '#CBD5E1', padding: 6 }}
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-section-label">Navigation</div>
        <NavLink
          to="/workspace"
          onClick={onClose}
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          <Sparkles size={17} />
          <span>Analysis Workspace</span>
        </NavLink>
        <NavLink
          to="/projects"
          onClick={onClose}
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          <FolderKanban size={17} />
          <span>Saved Briefs</span>
        </NavLink>
        <Link to="/" onClick={onClose} className="sidebar-link">
          <Home size={17} />
          <span>Landing Page</span>
        </Link>

        {hasBrief && onJumpToSection && (
          <>
            <div className="sidebar-section-label">Brief Sections</div>
            <button
              type="button"
              className="sidebar-link"
              onClick={() => {
                onJumpToSection('analysis-results');
                onClose();
              }}
            >
              <ClipboardList size={17} />
              <span>Requirements Audit</span>
            </button>
            <button
              type="button"
              className="sidebar-link"
              onClick={() => {
                onJumpToSection('editable-brief');
                onClose();
              }}
            >
              <FileText size={17} />
              <span>Editable Brief</span>
            </button>
            <button
              type="button"
              className="sidebar-link"
              onClick={() => {
                onJumpToSection('deliverables-checklist');
                onClose();
              }}
            >
              <CheckSquare size={17} />
              <span>Deliverables Checklist</span>
            </button>
            <button
              type="button"
              className="sidebar-link"
              onClick={() => {
                onJumpToSection('client-questions');
                onClose();
              }}
            >
              <HelpCircle size={17} />
              <span>Client Questions</span>
            </button>
          </>
        )}

        <div
          style={{
            marginTop: 'auto',
            padding: '14px 12px',
            borderRadius: 12,
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.1)',
            fontSize: '0.8rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, color: '#F8FAFC' }}>
            <ShieldCheck size={16} color={aiReady ? '#2DD4BF' : '#FBBF24'} />
            <span>{aiReady ? 'Gemini AI Connected' : 'Demo Engine Ready'}</span>
          </div>
          <p style={{ color: '#94A3B8', marginTop: 6, lineHeight: 1.45, fontSize: '0.76rem' }}>
            {aiReady
              ? `Live backend model: ${health?.model || 'gemini-3.8-flash'}. Requests are never auto-stored.`
              : 'No GEMINI_API_KEY detected on backend. Demo mode uses deterministic NLP heuristics.'}
          </p>
        </div>
      </aside>
    </>
  );
}
