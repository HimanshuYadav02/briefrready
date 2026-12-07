import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="landing-nav">
      <div className="container landing-nav-inner">
        <Link to="/" aria-label="BriefReady Home" onClick={() => setMobileOpen(false)}>
          <BrandLogo variant="dark" />
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#how-it-works" className="nav-link">
            How It Works
          </a>
          <a href="#features" className="nav-link">
            Features
          </a>
          <Link to="/projects" className="nav-link">
            Saved Briefs
          </Link>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Link to="/workspace" className="btn btn-primary btn-sm">
            Open Workspace <ArrowRight size={15} />
          </Link>
          <button
            type="button"
            className="btn btn-secondary btn-sm mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="mobile-landing-drawer" aria-label="Mobile navigation">
          <a href="#how-it-works" className="mobile-drawer-link" onClick={() => setMobileOpen(false)}>
            How It Works
          </a>
          <a href="#features" className="mobile-drawer-link" onClick={() => setMobileOpen(false)}>
            Features
          </a>
          <Link to="/projects" className="mobile-drawer-link" onClick={() => setMobileOpen(false)}>
            Saved Briefs
          </Link>
          <Link to="/workspace" className="mobile-drawer-link" onClick={() => setMobileOpen(false)}>
            Start Analysing
          </Link>
        </nav>
      )}
    </header>
  );
}
