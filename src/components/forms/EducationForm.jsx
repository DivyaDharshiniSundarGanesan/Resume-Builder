import React from 'react';
import { GripVertical, ArrowUp, ArrowDown, Trash2, Plus } from 'lucide-react';
import { createEmptyEducation } from '../../data/defaultResume.js';
import { useDragReorder } from '../../hooks/useDragReorder.js';

/**
 * Repeatable education entries with add, delete, and drag-to-reorder.
 */
export function EducationForm({ entries, onChange }) {
  const { dragIndex, overIndex, getDragProps, getHandleProps, moveItem } = useDragReorder(
    entries,
    onChange,
    { handleOnly: true }
  );

  const updateEntry = (id, patch) => {
    onChange(entries.map((entry) => (entry.id === id ? { ...entry, ...patch } : entry)));
  };

  const addEntry = () => {
    onChange([...entries, createEmptyEducation()]);
  };

  const removeEntry = (id) => {
    onChange(entries.filter((entry) => entry.id !== id));
  };

  return (
    <div>
      {entries.length === 0 ? (
        <p className="empty-state-hint">No education entries yet. Add your degree or coursework.</p>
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
                    {entry.institution.trim() || `Education #${idx + 1}`}
                  </span>
                </div>

                <div className="entry-card-actions">
                  <button
                    type="button"
                    className="icon-btn-xs"
                    disabled={idx === 0}
                    aria-label={`Move education entry ${idx + 1} up`}
                    title="Move up"
                    onClick={() => moveItem(idx, -1)}
                  >
                    <ArrowUp size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-btn-xs"
                    disabled={idx === entries.length - 1}
                    aria-label={`Move education entry ${idx + 1} down`}
                    title="Move down"
                    onClick={() => moveItem(idx, 1)}
                  >
                    <ArrowDown size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-btn-xs is-danger"
                    aria-label={`Delete education entry ${idx + 1}`}
                    title="Delete entry"
                    onClick={() => removeEntry(entry.id)}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="form-grid">
                <div className="field field-full">
                  <label className="field-label" htmlFor={`edu-inst-${entry.id}`}>
                    School / University
                  </label>
                  <input
                    id={`edu-inst-${entry.id}`}
                    type="text"
                    className="input"
                    value={entry.institution}
                    placeholder="e.g., University of California, Davis"
                    onChange={(e) => updateEntry(entry.id, { institution: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor={`edu-degree-${entry.id}`}>
                    Degree
                  </label>
                  <input
                    id={`edu-degree-${entry.id}`}
                    type="text"
                    className="input"
                    value={entry.degree}
                    placeholder="e.g., B.S."
                    onChange={(e) => updateEntry(entry.id, { degree: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor={`edu-field-${entry.id}`}>
                    Field of Study
                  </label>
                  <input
                    id={`edu-field-${entry.id}`}
                    type="text"
                    className="input"
                    value={entry.field}
                    placeholder="e.g., Computer Science"
                    onChange={(e) => updateEntry(entry.id, { field: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor={`edu-start-${entry.id}`}>
                    Start Date
                  </label>
                  <input
                    id={`edu-start-${entry.id}`}
                    type="month"
                    className="input"
                    value={entry.startDate}
                    onChange={(e) => updateEntry(entry.id, { startDate: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor={`edu-end-${entry.id}`}>
                    Graduation / End Date
                  </label>
                  <input
                    id={`edu-end-${entry.id}`}
                    type="month"
                    className="input"
                    value={entry.endDate}
                    onChange={(e) => updateEntry(entry.id, { endDate: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor={`edu-loc-${entry.id}`}>
                    Location
                  </label>
                  <input
                    id={`edu-loc-${entry.id}`}
                    type="text"
                    className="input"
                    value={entry.location}
                    placeholder="e.g., Davis, CA"
                    onChange={(e) => updateEntry(entry.id, { location: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor={`edu-gpa-${entry.id}`}>
                    GPA / Grade (optional)
                  </label>
                  <input
                    id={`edu-gpa-${entry.id}`}
                    type="text"
                    className="input"
                    value={entry.gpa}
                    placeholder="e.g., 3.84 / 4.0"
                    onChange={(e) => updateEntry(entry.id, { gpa: e.target.value })}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <button type="button" className="btn add-entry-btn" onClick={addEntry}>
        <Plus size={15} aria-hidden="true" />
        <span>Add Education</span>
      </button>
    </div>
  );
}
