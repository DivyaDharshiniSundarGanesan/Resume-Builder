import React from 'react';

const RECOMMENDED_MAX_CHARS = 450;

/**
 * Professional summary textarea with live character counter.
 */
export function SummaryForm({ value, onChange }) {
  const length = value.length;
  const isLong = length > RECOMMENDED_MAX_CHARS;

  return (
    <div className="field">
      <div className="field-label-row">
        <label className="field-label" htmlFor="resume-summary">
          Professional Summary
        </label>
        <span
          className={`char-counter ${isLong ? 'is-warn' : ''}`}
          aria-live="polite"
        >
          {length} / {RECOMMENDED_MAX_CHARS} recommended chars
        </span>
      </div>
      <textarea
        id="resume-summary"
        className="textarea"
        rows={4}
        value={value}
        placeholder="Summarize your years of experience, core technical strengths, and 1–2 measurable achievements..."
        onChange={(e) => onChange(e.target.value)}
      />
      <span className="field-hint">
        Aim for 2–3 crisp sentences (120–350 characters) tailored to the role.
      </span>
    </div>
  );
}
