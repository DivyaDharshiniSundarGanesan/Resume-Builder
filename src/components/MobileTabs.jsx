import React from 'react';
import { Pencil, Eye } from 'lucide-react';

/**
 * Mobile tab bar allowing users on small screens to switch between Edit and Preview.
 */
export function MobileTabs({ activeTab, onChangeTab }) {
  return (
    <div className="mobile-tabs" role="tablist" aria-label="Editor view switcher">
      <button
        type="button"
        role="tab"
        id="tab-edit"
        aria-selected={activeTab === 'edit'}
        aria-controls="panel-edit"
        className={`mobile-tab-btn ${activeTab === 'edit' ? 'is-active' : ''}`}
        onClick={() => onChangeTab('edit')}
      >
        <Pencil size={15} aria-hidden="true" />
        <span>Edit</span>
      </button>

      <button
        type="button"
        role="tab"
        id="tab-preview"
        aria-selected={activeTab === 'preview'}
        aria-controls="panel-preview"
        className={`mobile-tab-btn ${activeTab === 'preview' ? 'is-active' : ''}`}
        onClick={() => onChangeTab('preview')}
      >
        <Eye size={15} aria-hidden="true" />
        <span>Preview</span>
      </button>
    </div>
  );
}
