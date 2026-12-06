import React, { useState } from 'react';
import { GripVertical, X, Plus, ArrowLeft, ArrowRight } from 'lucide-react';
import { useDragReorder } from '../../hooks/useDragReorder.js';

/**
 * Tag-style skills input supporting comma/Enter entry, deletion, and drag-to-reorder.
 */
export function SkillsForm({ skills, onChange }) {
  const [draft, setDraft] = useState('');
  const { dragIndex, overIndex, getDragProps, moveItem } = useDragReorder(skills, onChange);

  const commitSkills = (rawText) => {
    const candidates = rawText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (candidates.length === 0) return;

    const existingLower = new Set(skills.map((s) => s.toLowerCase()));
    const next = [...skills];
    for (const item of candidates) {
      if (!existingLower.has(item.toLowerCase())) {
        existingLower.add(item.toLowerCase());
        next.push(item);
      }
    }
    onChange(next);
    setDraft('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      commitSkills(draft);
    }
  };

  const removeSkill = (index) => {
    onChange(skills.filter((_, i) => i !== index));
  };

  return (
    <div>
      <label className="field-label" htmlFor="skills-tag-input">
        Add Skills (press Enter or comma, or paste a comma-separated list)
      </label>

      <div className="skill-input-row" style={{ marginTop: 6 }}>
        <input
          id="skills-tag-input"
          type="text"
          className="input"
          value={draft}
          placeholder="e.g., React, TypeScript, CSS Grid..."
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          type="button"
          className="btn"
          disabled={!draft.trim()}
          onClick={() => commitSkills(draft)}
        >
          <Plus size={15} aria-hidden="true" />
          <span>Add</span>
        </button>
      </div>

      {skills.length === 0 ? (
        <p className="empty-state-hint" style={{ marginTop: 10 }}>
          No skills added yet. Drag tags to prioritize your strongest skills first.
        </p>
      ) : (
        <div className="skills-tags" role="list" aria-label="Added skills">
          {skills.map((skill, idx) => (
            <div
              key={`${skill}-${idx}`}
              role="listitem"
              className={`skill-tag ${dragIndex === idx ? 'is-dragging' : ''} ${overIndex === idx ? 'is-drag-over' : ''}`}
              title="Drag to reorder skill"
              {...getDragProps(idx)}
            >
              <GripVertical size={13} aria-hidden="true" style={{ opacity: 0.6 }} />
              <span>{skill}</span>
              <button
                type="button"
                className="skill-tag-btn"
                disabled={idx === 0}
                aria-label={`Move ${skill} left`}
                title="Move left"
                onClick={() => moveItem(idx, -1)}
              >
                <ArrowLeft size={11} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="skill-tag-btn"
                disabled={idx === skills.length - 1}
                aria-label={`Move ${skill} right`}
                title="Move right"
                onClick={() => moveItem(idx, 1)}
              >
                <ArrowRight size={11} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="skill-tag-btn"
                aria-label={`Remove ${skill}`}
                title={`Remove ${skill}`}
                onClick={() => removeSkill(idx)}
              >
                <X size={13} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
