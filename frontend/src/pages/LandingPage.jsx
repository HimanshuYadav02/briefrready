import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  AlertTriangle,
  FileEdit,
  CheckSquare,
  MessageSquareQuote,
  Copy,
  ShieldCheck,
  Database
} from 'lucide-react';
import Navbar from '../components/Navbar';
import BrandLogo from '../components/BrandLogo';

export default function LandingPage() {
  const steps = [
    {
      num: '01',
      title: 'Paste Any Request',
      desc: 'Drop in an unstructured client email, Slack note, or a single vague sentence like "Build a modern website quickly."'
    },
    {
      num: '02',
      title: 'Audit Clarity & Gaps',
      desc: 'Our grounded AI separates explicit facts from vague buzzwords and flags unstated decisions as "To be confirmed".'
    },
    {
      num: '03',
      title: 'Edit, Check & Export',
      desc: 'Refine the structured brief, track deliverables, review prioritised client questions, and copy everything in one click.'
    }
  ];

  const features = [
    {
      icon: <ShieldCheck size={22} />,
      title: 'Zero-Hallucination Grounding',
      desc: 'Never invents deadlines, budgets, or features. Every confirmed item cites its exact source phrase from the request.'
    },
    {
      icon: <FileEdit size={22} />,
      title: 'Fully Editable Brief',
      desc: 'Customize project title, overview, objectives, scope requirements, constraints, deadline, and team responsibilities.'
    },
    {
      icon: <CheckSquare size={22} />,
      title: 'Deliverables Checklist',
      desc: 'Add, edit, delete, and mark deliverables complete with live completion percentage tracking.'
    },
    {
      icon: <MessageSquareQuote size={22} />,
      title: 'Prioritised Client Questions',
      desc: 'Auto-generates high, medium, and low priority discovery questions directly from missing and unclear scope.'
    },
    {
      icon: <Copy size={22} />,
      title: 'One-Click Markdown Export',
      desc: 'Copy the project brief, requirements audit, deliverables checklist, questions, or everything at once.'
    },
    {
      icon: <Database size={22} />,
      title: 'Privacy-First Persistence',
      desc: 'Requests are never saved automatically. Explicitly save briefs to MySQL only when you choose to.'
    }
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--white)' }}>
      <Navbar />

      <main style={{ flex: 1 }}>
        {/* Hero */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="animate-in">
              <span
                className="badge"
                style={{
                  background: 'rgba(20, 184, 166, 0.16)',
                  color: '#5EEAD4',
                  border: '1px solid rgba(45, 212, 191, 0.35)'
                }}
              >
                CodeAstra India 2026 &bull; Grounded AI Brief Engine
              </span>

              <h1 className="hero-title">Turn Vague Ideas Into Clear Project Briefs.</h1>

              <p className="hero-subtitle">
                Stop guessing what clients meant. BriefReady audits ambiguous requests, extracts only verified
                requirements, surfaces missing decisions, and produces an editable, client-ready project brief in seconds.
              </p>

              <div className="hero-actions">
                <Link to="/workspace" className="btn btn-primary btn-lg">
                  Start Analysing <ArrowRight size={18} />
                </Link>
                <a
                  href="#how-it-works"
                  className="btn btn-secondary btn-lg"
                  style={{ background: 'rgba(255,255,255,0.08)', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.25)' }}
                >
                  See How It Works
                </a>
              </div>
            </div>

            {/* Live Example Preview Card */}
            <div className="hero-preview animate-in">
              <div className="hero-preview-card">
                <div
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'var(--text-muted)',
                    marginBottom: 6
                  }}
                >
                  Sample Input
                </div>
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: 10,
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.88rem',
                    color: 'var(--navy-900)',
                    marginBottom: 16
                  }}
                >
                  &ldquo;Build a modern website quickly.&rdquo;
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 10, borderRadius: 10, background: 'var(--emerald-50)' }}>
                    <CheckCircle2 size={18} color="#047857" />
                    <div style={{ fontSize: '0.85rem' }}>
                      <strong style={{ color: '#065F46' }}>Confirmed:</strong> Build a website (Source: &ldquo;website&rdquo;)
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 10, borderRadius: 10, background: 'var(--amber-50)' }}>
                    <HelpCircle size={18} color="#B45309" />
                    <div style={{ fontSize: '0.85rem' }}>
                      <strong style={{ color: '#92400E' }}>Unclear:</strong> &ldquo;modern&rdquo; &amp; &ldquo;quickly&rdquo; need measurable targets
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 10, borderRadius: 10, background: 'var(--rose-50)' }}>
                    <AlertTriangle size={18} color="#BE123C" />
                    <div style={{ fontSize: '0.85rem' }}>
                      <strong style={{ color: '#9F1239' }}>Missing:</strong> Target audience, pages, deadline, budget &rarr; <em>To be confirmed</em>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="section-block" style={{ background: 'var(--bg-page)' }}>
          <div className="container">
            <div className="section-heading">
              <span className="badge badge-teal">Workflow</span>
              <h2>How BriefReady Works</h2>
              <p>From messy client message to structured scope alignment in three transparent steps.</p>
            </div>

            <div className="steps-grid">
              {steps.map((step) => (
                <div key={step.num} className="feature-card">
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 800,
                      fontSize: '1.5rem',
                      color: 'var(--teal-600)',
                      marginBottom: 10
                    }}
                  >
                    {step.num}
                  </div>
                  <h3 style={{ fontSize: '1.12rem', marginBottom: 8 }}>{step.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem' }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="section-block">
          <div className="container">
            <div className="section-heading">
              <span className="badge badge-navy">Capabilities</span>
              <h2>Built for Real Client Discovery</h2>
              <p>Every feature is designed to eliminate scope creep before engineering begins.</p>
            </div>

            <div className="features-grid">
              {features.map((feat) => (
                <div key={feat.title} className="feature-card">
                  <div className="icon-box">{feat.icon}</div>
                  <h3 style={{ fontSize: '1.08rem', marginBottom: 8 }}>{feat.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{feat.desc}</p>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: 48 }}>
              <Link to="/workspace" className="btn btn-primary btn-lg">
                Start Analysing Now <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer
        style={{
          background: 'var(--navy-950)',
          color: '#CBD5E1',
          padding: '36px 0',
          borderTop: '1px solid rgba(255,255,255,0.08)'
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16
          }}
        >
          <BrandLogo variant="light" size={28} />
          <p style={{ fontSize: '0.86rem', color: '#94A3B8' }}>
            BriefReady &bull; CodeAstra India 2026 Round 2 &bull; Built with MERN Stack (MongoDB, Express, React, Node.js) &amp; Gemini AI
          </p>
        </div>
      </footer>
    </div>
  );
}
