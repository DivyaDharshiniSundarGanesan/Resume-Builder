import React from 'react';
import { GripVertical, ArrowUp, ArrowDown, Trash2, Plus } from 'lucide-react';
import { createEmptyCertification } from '../../data/defaultResume.js';
import { useDragReorder } from '../../hooks/useDragReorder.js';
import { validateUrl } from '../../utils/validation.js';

/**
 * Certifications & Achievements section with add, delete, and drag-to-reorder.
 */
export function CertificationsForm({ entries, onChange }) {
  const { dragIndex, overIndex, getDragProps, getHandleProps, moveItem } = useDragReorder(
    entries,
    onChange,
    { handleOnly: true }
  );

  const updateEntry = (id, patch) => {
    onChange(entries.map((entry) => (entry.id === id ? { ...entry, ...patch } : entry)));
  };

  const addEntry = () => {
    onChange([...entries, createEmptyCertification()]);
  };

  const removeEntry = (id) => {
    onChange(entries.filter((entry) => entry.id !== id));
  };

  return (
    <div>
      {entries.length === 0 ? (
        <p className="empty-state-hint">
          No certifications or achievements added yet.
        </p>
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
                      {entry.title.trim() || `Certification / Achievement #${idx + 1}`}
                    </span>
                  </div>

                  <div className="entry-card-actions">
                    <button
                      type="button"
                      className="icon-btn-xs"
                      disabled={idx === 0}
                      aria-label={`Move certification ${idx + 1} up`}
                      title="Move up"
                      onClick={() => moveItem(idx, -1)}
                    >
                      <ArrowUp size={14} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="icon-btn-xs"
                      disabled={idx === entries.length - 1}
                      aria-label={`Move certification ${idx + 1} down`}
                      title="Move down"
                      onClick={() => moveItem(idx, 1)}
                    >
                      <ArrowDown size={14} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="icon-btn-xs is-danger"
                      aria-label={`Delete certification ${idx + 1}`}
                      title="Delete entry"
                      onClick={() => removeEntry(entry.id)}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="form-grid">
                  <div className="field field-full">
                    <label className="field-label" htmlFor={`cert-title-${entry.id}`}>
                      Certification / Award Title
                    </label>
                    <input
                      id={`cert-title-${entry.id}`}
                      type="text"
                      className="input"
                      value={entry.title}
                      placeholder="e.g., AWS Certified Developer – Associate"
                      onChange={(e) => updateEntry(entry.id, { title: e.target.value })}
                    />
                  </div>

                  <div className="field">
                    <label className="field-label" htmlFor={`cert-issuer-${entry.id}`}>
                      Issuer / Organization
                    </label>
                    <input
                      id={`cert-issuer-${entry.id}`}
                      type="text"
                      className="input"
                      value={entry.issuer}
                      placeholder="e.g., Amazon Web Services"
                      onChange={(e) => updateEntry(entry.id, { issuer: e.target.value })}
                    />
                  </div>

                  <div className="field">
                    <label className="field-label" htmlFor={`cert-date-${entry.id}`}>
                      Date
                    </label>
                    <input
                      id={`cert-date-${entry.id}`}
                      type="month"
                      className="input"
                      value={entry.date}
                      onChange={(e) => updateEntry(entry.id, { date: e.target.value })}
                    />
                  </div>

                  <div className="field field-full">
                    <label className="field-label" htmlFor={`cert-link-${entry.id}`}>
                      Credential URL (optional)
                    </label>
                    <input
                      id={`cert-link-${entry.id}`}
                      type="url"
                      className="input"
                      value={entry.link}
                      placeholder="https://credential.example.com/..."
                      aria-invalid={Boolean(linkError)}
                      aria-describedby={linkError ? `cert-link-err-${entry.id}` : undefined}
                      onChange={(e) => updateEntry(entry.id, { link: e.target.value })}
                    />
                    {linkError && (
                      <span id={`cert-link-err-${entry.id}`} className="field-error" role="alert">
                        {linkError}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <button type="button" className="btn add-entry-btn" onClick={addEntry}>
        <Plus size={15} aria-hidden="true" />
        <span>Add Certification / Achievement</span>
      </button>
    </div>
  );
}
