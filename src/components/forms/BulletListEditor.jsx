import React from 'react';
import { GripVertical, ArrowUp, ArrowDown, Trash2, Plus } from 'lucide-react';
import { useDragReorder } from '../../hooks/useDragReorder.js';

/**
 * Reusable bullet list editor with add, delete, drag-to-reorder, and keyboard move controls.
 */
export function BulletListEditor({
  bullets,
  onChange,
  label = 'Bullet Points',
  placeholder = 'e.g., Reduced page load time by 42% by lazy-loading route chunks',
  idPrefix,
}) {
  const { dragIndex, overIndex, getDragProps, getHandleProps, moveItem } = useDragReorder(
    bullets,
    onChange,
    { handleOnly: true }
  );

  const updateBullet = (index, value) => {
    const next = bullets.map((b, i) => (i === index ? value : b));
    onChange(next);
  };

  const addBullet = () => {
    onChange([...bullets, '']);
  };

  const removeBullet = (index) => {
    if (bullets.length === 1) {
      onChange(['']);
      return;
    }
    onChange(bullets.filter((_, i) => i !== index));
  };

  return (
    <div className="bullets-section">
      <div className="field-label-row">
        <span className="field-label">{label}</span>
        <span className="field-hint">Start with action verbs + numbers</span>
      </div>

      <div className="bullets-list">
        {bullets.map((bullet, idx) => (
          <div
            key={`${idPrefix}-bullet-${idx}`}
            className={`bullet-row ${dragIndex === idx ? 'is-dragging' : ''} ${overIndex === idx ? 'is-drag-over' : ''}`}
            {...getDragProps(idx)}
          >
            <span
              className="drag-handle"
              title="Drag to reorder bullet"
              aria-hidden="true"
              {...getHandleProps(idx)}
            >
              <GripVertical size={14} />
            </span>

            <label className="sr-only" htmlFor={`${idPrefix}-bullet-input-${idx}`}>
              Bullet {idx + 1}
            </label>
            <input
              id={`${idPrefix}-bullet-input-${idx}`}
              type="text"
              className="input"
              value={bullet}
              placeholder={placeholder}
              onChange={(e) => updateBullet(idx, e.target.value)}
            />

            <button
              type="button"
              className="icon-btn-xs"
              disabled={idx === 0}
              aria-label={`Move bullet ${idx + 1} up`}
              title="Move up"
              onClick={() => moveItem(idx, -1)}
            >
              <ArrowUp size={13} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-btn-xs"
              disabled={idx === bullets.length - 1}
              aria-label={`Move bullet ${idx + 1} down`}
              title="Move down"
              onClick={() => moveItem(idx, 1)}
            >
              <ArrowDown size={13} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-btn-xs is-danger"
              aria-label={`Delete bullet ${idx + 1}`}
              title="Delete bullet"
              onClick={() => removeBullet(idx)}
            >
              <Trash2 size={13} aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>

      <button type="button" className="btn btn-sm" style={{ marginTop: 8 }} onClick={addBullet}>
        <Plus size={14} aria-hidden="true" />
        <span>Add Bullet</span>
      </button>
    </div>
  );
}
