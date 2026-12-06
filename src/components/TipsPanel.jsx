import React, { useMemo, useState } from 'react';
import {
  Lightbulb,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertTriangle,
  Info,
} from 'lucide-react';
import { analyzeResume } from '../utils/resumeTips.js';

/**
 * Collapsible panel showing live rule-based ATS and content quality checks.
 */
export function TipsPanel({ resume }) {
  const [open, setOpen] = useState(false);
  const { score, tips } = useMemo(() => analyzeResume(resume), [resume]);

  const pillClass = score >= 80 ? 'is-good' : score >= 50 ? 'is-ok' : 'is-low';
  const warningCount = tips.filter((t) => t.status === 'warning').length;

  return (
    <section className="tips-card" aria-label="Resume quality tips">
      <button
        type="button"
        className="tips-header"
        aria-expanded={open}
        aria-controls="resume-tips-body"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="tips-title-row">
          <Lightbulb size={17} aria-hidden="true" />
          <span>Resume Tips &amp; Checks</span>
          <span className={`score-pill ${pillClass}`}>{score}% Ready</span>
          {warningCount > 0 && (
            <span className="section-count-badge">
              {warningCount} suggestion{warningCount > 1 ? 's' : ''}
            </span>
          )}
        </span>
        {open ? <ChevronUp size={17} aria-hidden="true" /> : <ChevronDown size={17} aria-hidden="true" />}
      </button>

      {open && (
        <div id="resume-tips-body" className="tips-body">
          <ul className="tips-list">
            {tips.map((tip) => (
              <li key={tip.id} className={`tip-item is-${tip.status}`}>
                <span className="tip-icon" aria-hidden="true">
                  {tip.status === 'pass' && <CheckCircle2 size={15} />}
                  {tip.status === 'warning' && <AlertTriangle size={15} />}
                  {tip.status === 'info' && <Info size={15} />}
                </span>
                <span>{tip.message}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
