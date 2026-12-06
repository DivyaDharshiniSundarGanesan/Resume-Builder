import React, { useRef } from 'react';
import {
  FileText,
  Sparkles,
  Download,
  Upload,
  Printer,
  RotateCcw,
  Sun,
  Moon,
} from 'lucide-react';

/**
 * Top application bar with sample data loader, JSON export/import,
 * editor light/dark toggle, text-based A4 PDF export, and reset action.
 */
export function Header({
  theme,
  onToggleTheme,
  onLoadSample,
  onExportJson,
  onImportJson,
  onPrintPdf,
  onRequestReset,
}) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportJson(file);
    }
    // Reset input so re-uploading the same file triggers onChange
    e.target.value = '';
  };

  return (
    <header className="app-header">
      <div className="brand">
        <div className="brand-icon" aria-hidden="true">
          <FileText size={18} />
        </div>
        <h1 className="brand-title">ResumeCraft</h1>
        <span className="autosave-badge" title="All edits are automatically saved in localStorage">
          Auto-saved
        </span>
      </div>

      <div className="header-actions">
        <button
          type="button"
          className="btn"
          onClick={onLoadSample}
          title="Load sample resume data"
        >
          <Sparkles size={15} aria-hidden="true" />
          <span className="btn-label-hide-sm">Load Sample</span>
        </button>

        <button
          type="button"
          className="btn"
          onClick={onExportJson}
          title="Export resume data as JSON"
        >
          <Download size={15} aria-hidden="true" />
          <span className="btn-label-hide-sm">Export JSON</span>
        </button>

        <button
          type="button"
          className="btn"
          onClick={() => fileInputRef.current?.click()}
          title="Import resume data from JSON"
        >
          <Upload size={15} aria-hidden="true" />
          <span className="btn-label-hide-sm">Import JSON</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          aria-label="Import resume JSON file"
          onChange={handleFileChange}
        />

        <button
          type="button"
          className="btn btn-icon"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch editor to light mode' : 'Switch editor to dark mode'}
          title={theme === 'dark' ? 'Light mode (editor)' : 'Dark mode (editor)'}
        >
          {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
        </button>

        <button
          type="button"
          className="btn btn-danger-outline"
          onClick={onRequestReset}
          title="Reset all resume fields"
        >
          <RotateCcw size={15} aria-hidden="true" />
          <span className="btn-label-hide-sm">Reset</span>
        </button>

        <button
          type="button"
          className="btn btn-primary"
          onClick={onPrintPdf}
          title="Export text-based A4 PDF (choose Save as PDF in print dialog)"
        >
          <Printer size={15} aria-hidden="true" />
          <span>Export PDF</span>
        </button>
      </div>
    </header>
  );
}
