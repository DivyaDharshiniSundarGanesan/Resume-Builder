import React from 'react';
import { ACCENT_COLORS, FONT_OPTIONS, TEMPLATE_OPTIONS } from '../data/defaultResume.js';

/**
 * Live styling toolbar: template switcher, accent color swatches + custom picker,
 * font family selector, and font-size slider.
 */
export function Toolbar({ settings, onUpdateSettings }) {
  return (
    <section className="toolbar" aria-label="Resume appearance controls">
      {/* Template Switcher */}
      <div className="toolbar-group">
        <span className="toolbar-label" id="tpl-label">
          Template
        </span>
        <div className="segmented-control" role="group" aria-labelledby="tpl-label">
          {TEMPLATE_OPTIONS.map((tpl) => {
            const active = settings.template === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                className={`segmented-btn ${active ? 'is-active' : ''}`}
                aria-pressed={active}
                title={tpl.description}
                onClick={() => onUpdateSettings({ template: tpl.id })}
              >
                {tpl.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Accent Color Picker */}
      <div className="toolbar-group">
        <span className="toolbar-label" id="color-label">
          Accent
        </span>
        <div className="color-swatches" role="group" aria-labelledby="color-label">
          {ACCENT_COLORS.map((swatch) => {
            const active = settings.accentColor.toLowerCase() === swatch.value.toLowerCase();
            return (
              <button
                key={swatch.value}
                type="button"
                className={`color-swatch ${active ? 'is-active' : ''}`}
                style={{ backgroundColor: swatch.value }}
                aria-label={`Select ${swatch.name} accent color`}
                aria-pressed={active}
                title={swatch.name}
                onClick={() => onUpdateSettings({ accentColor: swatch.value })}
              />
            );
          })}
          <label className="sr-only" htmlFor="custom-accent-color">
            Custom accent color
          </label>
          <input
            id="custom-accent-color"
            type="color"
            className="color-picker-native"
            value={settings.accentColor}
            title="Pick a custom accent color"
            onChange={(e) => onUpdateSettings({ accentColor: e.target.value })}
          />
        </div>
      </div>

      {/* Font Family & Size */}
      <div className="toolbar-group">
        <label className="toolbar-label" htmlFor="font-family-select">
          Font
        </label>
        <select
          id="font-family-select"
          className="toolbar-select"
          value={settings.fontFamily}
          onChange={(e) => onUpdateSettings({ fontFamily: e.target.value })}
        >
          {FONT_OPTIONS.map((font) => (
            <option key={font.id} value={font.id}>
              {font.label}
            </option>
          ))}
        </select>

        <div className="font-size-control">
          <label className="toolbar-label" htmlFor="font-size-slider">
            Size
          </label>
          <input
            id="font-size-slider"
            type="range"
            min="8.5"
            max="12"
            step="0.5"
            value={settings.fontSize}
            aria-valuetext={`${settings.fontSize} points`}
            onChange={(e) => onUpdateSettings({ fontSize: Number(e.target.value) })}
          />
          <span>{settings.fontSize}pt</span>
        </div>
      </div>
    </section>
  );
}
