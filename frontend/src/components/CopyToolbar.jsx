import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';
import {
  formatBriefSection,
  formatRequirementsSection,
  formatChecklistSection,
  formatQuestionsSection,
  formatEverything
} from '../utils/briefFormatter';

export default function CopyToolbar({ brief, onNotify }) {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (key, label, formatter) => {
    try {
      const text = formatter(brief);
      await copyToClipboard(text);
      setCopiedKey(key);
      onNotify?.(`${label} copied to clipboard.`);
      setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch (err) {
      onNotify?.(err.message || `Could not copy ${label}.`, 'error');
    }
  };

  const buttons = [
    { key: 'brief', label: 'Copy Project Brief', fn: () => formatBriefSection(brief) },
    { key: 'requirements', label: 'Copy Requirements', fn: () => formatRequirementsSection(brief) },
    { key: 'checklist', label: 'Copy Checklist', fn: () => formatChecklistSection(brief.deliverables) },
    { key: 'questions', label: 'Copy Questions', fn: () => formatQuestionsSection(brief.clientQuestions) },
    { key: 'everything', label: 'Copy Everything', fn: () => formatEverything(brief), primary: true }
  ];

  return (
    <div className="copy-toolbar animate-in" role="region" aria-label="Export and copy controls">
      <div>
        <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>Export &amp; Share Brief</div>
        <div style={{ fontSize: '0.8rem', color: '#CBD5E1' }}>
          Copy formatted Markdown directly into Slack, Notion, Jira, or client emails.
        </div>
      </div>

      <div className="copy-btn-group">
        {buttons.map((btn) => {
          const isCopied = copiedKey === btn.key;
          return (
            <button
              key={btn.key}
              type="button"
              className={`copy-btn ${btn.primary ? 'primary-copy' : ''}`}
              onClick={() => handleCopy(btn.key, btn.label, btn.fn)}
            >
              {isCopied ? <Check size={15} /> : <Copy size={15} />}
              <span>{isCopied ? 'Copied!' : btn.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
