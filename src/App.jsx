import React, { useEffect, useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { createDefaultResume } from './data/defaultResume.js';
import { SAMPLE_RESUME } from './data/sampleResume.js';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { useTheme } from './hooks/useTheme.js';
import { exportResumeJson, importResumeJson, normalizeResumeData } from './utils/jsonIO.js';
import { Header } from './components/Header.jsx';
import { Toolbar } from './components/Toolbar.jsx';
import { MobileTabs } from './components/MobileTabs.jsx';
import { ResumeForm } from './components/ResumeForm.jsx';
import { PreviewPane } from './components/PreviewPane.jsx';
import { ConfirmModal } from './components/ConfirmModal.jsx';

const STORAGE_KEY = 'resume_builder_data_v1';

export default function App() {
  const [resume, setResume] = useLocalStorage(
    STORAGE_KEY,
    createDefaultResume,
    normalizeResumeData
  );
  const { theme, toggleTheme } = useTheme();

  const [mobileTab, setMobileTab] = useState('edit');
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const printRef = useRef(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const documentTitle = resume.personal?.name?.trim()
    ? `${resume.personal.name.trim().replace(/\s+/g, '_')}_Resume`
    : 'Resume';

  const handlePrintPdf = useReactToPrint({
    contentRef: printRef,
    documentTitle,
    onPrintError: () => {
      showToast('Unable to open print dialog. Please try again.', 'error');
    },
  });

  const handleUpdateSettings = (patch) => {
    setResume((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
      },
    }));
  };

  const handleLoadSample = () => {
    setResume((prev) => ({
      ...SAMPLE_RESUME,
      settings: {
        ...SAMPLE_RESUME.settings,
        ...prev.settings,
      },
    }));
    showToast('Sample resume loaded.');
  };

  const handleExportJson = () => {
    exportResumeJson(resume);
    showToast('Resume exported as JSON.');
  };

  const handleImportJson = async (file) => {
    try {
      const imported = await importResumeJson(file);
      setResume(imported);
      showToast('Resume JSON imported successfully.');
    } catch (err) {
      showToast(err.message || 'Failed to import JSON file.', 'error');
    }
  };

  const handleConfirmReset = () => {
    setResume(createDefaultResume());
    setIsResetModalOpen(false);
    showToast('All resume fields have been reset.');
  };

  return (
    <div className="app-shell">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onLoadSample={handleLoadSample}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onPrintPdf={() => handlePrintPdf()}
        onRequestReset={() => setIsResetModalOpen(true)}
      />

      <Toolbar settings={resume.settings} onUpdateSettings={handleUpdateSettings} />

      <MobileTabs activeTab={mobileTab} onChangeTab={setMobileTab} />

      <main className="workspace">
        <div
          id="panel-edit"
          className={`editor-pane ${mobileTab !== 'edit' ? 'is-mobile-hidden' : ''}`}
        >
          <ResumeForm resume={resume} onUpdateResume={setResume} />
        </div>

        <PreviewPane
          resume={resume}
          printRef={printRef}
          isMobileHidden={mobileTab !== 'preview'}
        />
      </main>

      <ConfirmModal
        isOpen={isResetModalOpen}
        title="Reset Resume?"
        message="This will clear all personal info, experience, projects, education, skills, and certifications from your browser storage. Export JSON first if you want a backup."
        confirmLabel="Reset Everything"
        cancelLabel="Cancel"
        onConfirm={handleConfirmReset}
        onCancel={() => setIsResetModalOpen(false)}
      />

      {toast && (
        <div
          className={`toast-banner is-${toast.type}`}
          role="status"
          aria-live="polite"
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}
