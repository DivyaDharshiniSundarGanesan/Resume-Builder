import React from 'react';
import { GripVertical, ArrowUp, ArrowDown, Trash2, Plus } from 'lucide-react';
import { createEmptyExperience } from '../../data/defaultResume.js';
import { useDragReorder } from '../../hooks/useDragReorder.js';
import { BulletListEditor } from './BulletListEditor.jsx';

/**
 * Experience & Internships section with add, delete, drag-to-reorder,
 * and nested reorderable bullet points per entry.
 */
export function ExperienceForm({ entries, onChange }) {
  const { dragIndex, overIndex, getDragProps, getHandleProps, moveItem } = useDragReorder(
    entries,
    onChange,
    { handleOnly: true }
  );

  const updateEntry = (id, patch) => {
    onChange(entries.map((entry) => (entry.id === id ? { ...entry, ...patch } : entry)));
  };

  const addEntry = () => {
    onChange([...entries, createEmptyExperience()]);
  };

  const removeEntry = (id) => {
    onChange(entries.filter((entry) => entry.id !== id));
  };

  return (
    <div>
      {entries.length === 0 ? (
        <p className="empty-state-hint">No experience or internships added yet.</p>
      ) : (
        <div className="entries-list">
          {entries.map((entry, idx) => (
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
                    {entry.role.trim() || entry.company.trim()
                      ? `${entry.role || 'Role'}${entry.company ? ` @ ${entry.company}` : ''}`
                      : `Experience #${idx + 1}`}
                  </span>
                </div>

                <div className="entry-card-actions">
                  <button
                    type="button"
                    className="icon-btn-xs"
                    disabled={idx === 0}
                    aria-label={`Move experience entry ${idx + 1} up`}
                    title="Move up"
                    onClick={() => moveItem(idx, -1)}
                  >
                    <ArrowUp size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-btn-xs"
                    disabled={idx === entries.length - 1}
                    aria-label={`Move experience entry ${idx + 1} down`}
                    title="Move down"
                    onClick={() => moveItem(idx, 1)}
                  >
                    <ArrowDown size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-btn-xs is-danger"
                    aria-label={`Delete experience entry ${idx + 1}`}
                    title="Delete entry"
                    onClick={() => removeEntry(entry.id)}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="form-grid">
                <div className="field">
                  <label className="field-label" htmlFor={`exp-role-${entry.id}`}>
                    Job Title / Role
                  </label>
                  <input
                    id={`exp-role-${entry.id}`}
                    type="text"
                    className="input"
                    value={entry.role}
                    placeholder="e.g., Software Engineering Intern"
                    onChange={(e) => updateEntry(entry.id, { role: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor={`exp-company-${entry.id}`}>
                    Company / Organization
                  </label>
                  <input
                    id={`exp-company-${entry.id}`}
                    type="text"
                    className="input"
                    value={entry.company}
                    placeholder="e.g., NovaCloud Systems"
                    onChange={(e) => updateEntry(entry.id, { company: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor={`exp-type-${entry.id}`}>
                    Type
                  </label>
                  <select
                    id={`exp-type-${entry.id}`}
                    className="input"
                    value={entry.employmentType || 'Full-time'}
                    onChange={(e) => updateEntry(entry.id, { employmentType: e.target.value })}
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Internship">Internship</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Freelance">Freelance</option>
                  </select>
                </div>

                <div className="field">
                  <label className="field-label" htmlFor={`exp-loc-${entry.id}`}>
                    Location
                  </label>
                  <input
                    id={`exp-loc-${entry.id}`}
                    type="text"
                    className="input"
                    value={entry.location}
                    placeholder="e.g., Remote or San Francisco, CA"
                    onChange={(e) => updateEntry(entry.id, { location: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor={`exp-start-${entry.id}`}>
                    Start Date
                  </label>
                  <input
                    id={`exp-start-${entry.id}`}
                    type="month"
                    className="input"
                    value={entry.startDate}
                    onChange={(e) => updateEntry(entry.id, { startDate: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor={`exp-end-${entry.id}`}>
                    End Date
                  </label>
                  <input
                    id={`exp-end-${entry.id}`}
                    type="month"
                    className="input"
                    disabled={entry.current}
                    value={entry.current ? '' : entry.endDate}
                    onChange={(e) => updateEntry(entry.id, { endDate: e.target.value })}
                  />
                  <label className="checkbox-inline">
                    <input
                      type="checkbox"
                      checked={entry.current}
                      onChange={(e) =>
                        updateEntry(entry.id, {
                          current: e.target.checked,
                          endDate: e.target.checked ? '' : entry.endDate,
                        })
                      }
                    />
                    <span>I currently work here</span>
                  </label>
                </div>
              </div>

              <BulletListEditor
                idPrefix={entry.id}
                bullets={entry.bullets}
                onChange={(bullets) => updateEntry(entry.id, { bullets })}
                label="Key Achievements & Responsibilities"
              />
            </div>
          ))}
        </div>
      )}

      <button type="button" className="btn add-entry-btn" onClick={addEntry}>
        <Plus size={15} aria-hidden="true" />
        <span>Add Experience / Internship</span>
      </button>
    </div>
  );
}
