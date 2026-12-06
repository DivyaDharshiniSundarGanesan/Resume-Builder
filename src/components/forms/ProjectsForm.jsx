import React from 'react';
import { GripVertical, ArrowUp, ArrowDown, Trash2, Plus } from 'lucide-react';
import { createEmptyProject } from '../../data/defaultResume.js';
import { useDragReorder } from '../../hooks/useDragReorder.js';
import { validateUrl } from '../../utils/validation.js';
import { BulletListEditor } from './BulletListEditor.jsx';

/**
 * Projects section: project name, technologies used, link, and reorderable bullets.
 */
export function ProjectsForm({ entries, onChange }) {
  const { dragIndex, overIndex, getDragProps, getHandleProps, moveItem } = useDragReorder(
    entries,
    onChange,
    { handleOnly: true }
  );

  const updateEntry = (id, patch) => {
    onChange(entries.map((entry) => (entry.id === id ? { ...entry, ...patch } : entry)));
  };

  const addEntry = () => {
    onChange([...entries, createEmptyProject()]);
  };

  const removeEntry = (id) => {
    onChange(entries.filter((entry) => entry.id !== id));
  };

  return (
    <div>
      {entries.length === 0 ? (
        <p className="empty-state-hint">No projects added yet. Showcase personal or academic builds.</p>
      ) : (
        <div className="entries-list">
          {entries.map((entry, idx) => {
            const linkError = entry.link ? validateUrl(entry.link) : '';
            return (
              <div
                key={entry.id}
                className={`entry-card ${dragIndex === idx ? 'is-dragging' : ''} ${overIndex === idx ? 'is-drag-over' : ''}`}
                {...getDragProps(idx)}
              >
                <div className="entry-card-header">
                  <div className="entry-card-title-group">
                    <span
                      className="drag-handle"
                      title="Drag to reorder"
                      aria-hidden="true"
                      {...getHandleProps(idx)}
                    >
                      <GripVertical size={15} />
                    </span>
                    <span className="entry-card-title">
                      {entry.name.trim() || `Project #${idx + 1}`}
                    </span>
                  </div>

                  <div className="entry-card-actions">
                    <button
                      type="button"
                      className="icon-btn-xs"
                      disabled={idx === 0}
                      aria-label={`Move project ${idx + 1} up`}
                      title="Move up"
                      onClick={() => moveItem(idx, -1)}
                    >
                      <ArrowUp size={14} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="icon-btn-xs"
                      disabled={idx === entries.length - 1}
                      aria-label={`Move project ${idx + 1} down`}
                      title="Move down"
                      onClick={() => moveItem(idx, 1)}
                    >
                      <ArrowDown size={14} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="icon-btn-xs is-danger"
                      aria-label={`Delete project ${idx + 1}`}
                      title="Delete project"
                      onClick={() => removeEntry(entry.id)}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="form-grid">
                  <div className="field">
                    <label className="field-label" htmlFor={`proj-name-${entry.id}`}>
                      Project Name
                    </label>
                    <input
                      id={`proj-name-${entry.id}`}
                      type="text"
                      className="input"
                      value={entry.name}
                      placeholder="e.g., PulseBoard — Incident Dashboard"
                      onChange={(e) => updateEntry(entry.id, { name: e.target.value })}
                    />
                  </div>

                  <div className="field">
                    <label className="field-label" htmlFor={`proj-link-${entry.id}`}>
                      Project Link (optional)
                    </label>
                    <input
                      id={`proj-link-${entry.id}`}
                      type="url"
                      className="input"
                      value={entry.link}
                      placeholder="https://github.com/user/project"
                      aria-invalid={Boolean(linkError)}
                      aria-describedby={linkError ? `proj-link-err-${entry.id}` : undefined}
                      onChange={(e) => updateEntry(entry.id, { link: e.target.value })}
                    />
                    {linkError && (
                      <span id={`proj-link-err-${entry.id}`} className="field-error" role="alert">
                        {linkError}
                      </span>
                    )}
                  </div>

                  <div className="field field-full">
                    <label className="field-label" htmlFor={`proj-tech-${entry.id}`}>
                      Technologies Used
                    </label>
                    <input
                      id={`proj-tech-${entry.id}`}
                      type="text"
                      className="input"
                      value={entry.tech}
                      placeholder="e.g., React, TypeScript, WebSockets, Vite"
                      onChange={(e) => updateEntry(entry.id, { tech: e.target.value })}
                    />
                  </div>
                </div>

                <BulletListEditor
                  idPrefix={entry.id}
                  bullets={entry.bullets}
                  onChange={(bullets) => updateEntry(entry.id, { bullets })}
                  label="Highlights & Impact"
                  placeholder="e.g., Built live telemetry filtering handling 200+ events/sec"
                />
              </div>
            );
          })}
        </div>
      )}

      <button type="button" className="btn add-entry-btn" onClick={addEntry}>
        <Plus size={15} aria-hidden="true" />
        <span>Add Project</span>
      </button>
    </div>
  );
}
