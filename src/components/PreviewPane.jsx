import React, { useEffect, useRef, useState } from 'react';
import { FileCheck2 } from 'lucide-react';
import { FONT_OPTIONS } from '../data/defaultResume.js';
import { ClassicTemplate } from '../templates/ClassicTemplate.jsx';
import { ModernTemplate } from '../templates/ModernTemplate.jsx';
import { MinimalTemplate } from '../templates/MinimalTemplate.jsx';

/**
 * Live A4 preview stage:
 * - Scales the 210mm A4 sheet responsively to fit any viewport without horizontal overflow.
 * - Measures inner content height to compute multi-page A4 page count and page-break guides.
 * - Attaches `printRef` directly to the `.resume-sheet` for text-based A4 PDF export.
 */
export function PreviewPane({ resume, printRef, isMobileHidden }) {
  const stageRef = useRef(null);
  const contentMeasureRef = useRef(null);

  const [scale, setScale] = useState(1);
  const [pageCount, setPageCount] = useState(1);
  const [sheetSize, setSheetSize] = useState({ width: 794, height: 1123 });

  const { template, accentColor, fontFamily, fontSize } = resume.settings;
  const fontStack =
    FONT_OPTIONS.find((f) => f.id === fontFamily)?.stack || FONT_OPTIONS[0].stack;

  useEffect(() => {
    const stageEl = stageRef.current;
    const sheetEl = printRef.current;
    const innerEl = contentMeasureRef.current;
    if (!stageEl || !sheetEl || !innerEl) return;

    const recalcLayout = () => {
      const a4WidthPx = sheetEl.offsetWidth || 794;
      const a4HeightPx = a4WidthPx * (297 / 210);
      const availableWidth = stageEl.clientWidth;

      if (availableWidth > 0) {
        setScale(Math.min(1, availableWidth / a4WidthPx));
      }

      const computed = window.getComputedStyle(sheetEl);
      const padTop = parseFloat(computed.paddingTop) || 0;
      const padBottom = parseFloat(computed.paddingBottom) || 0;
      const neededHeight = innerEl.offsetHeight + padTop + padBottom;
      const pages = Math.max(1, Math.ceil((neededHeight - 2) / a4HeightPx));

      setPageCount(pages);
      setSheetSize({
        width: a4WidthPx,
        height: pages * a4HeightPx,
      });
    };

    recalcLayout();

    const observer = new ResizeObserver(recalcLayout);
    observer.observe(stageEl);
    observer.observe(innerEl);

    return () => observer.disconnect();
  }, [printRef, resume]);

  const renderTemplate = () => {
    switch (template) {
      case 'modern':
        return <ModernTemplate resume={resume} />;
      case 'minimal':
        return <MinimalTemplate resume={resume} />;
      case 'classic':
      default:
        return <ClassicTemplate resume={resume} />;
    }
  };

  const singlePageHeightPx = sheetSize.width * (297 / 210);

  return (
    <section
      id="panel-preview"
      className={`preview-pane ${isMobileHidden ? 'is-mobile-hidden' : ''}`}
      aria-label="Live A4 Resume Preview"
    >
      <div className="preview-controls">
        <span className="preview-meta">
          <FileCheck2 size={14} aria-hidden="true" />
          <span>
            A4 Live Preview • {pageCount} {pageCount === 1 ? 'Page' : 'Pages'}
          </span>
        </span>
        <span className="preview-meta">Zoom: {Math.round(scale * 100)}%</span>
      </div>

      <div
        ref={stageRef}
        className="preview-stage-wrapper"
        style={{
          height: `${Math.ceil(sheetSize.height * scale)}px`,
        }}
      >
        <div
          className="preview-scale-box"
          style={{
            width: `${sheetSize.width}px`,
            transform: `scale(${scale})`,
          }}
        >
          <div
            ref={printRef}
            className="resume-sheet"
            style={{
              '--accent-color': accentColor,
              '--resume-font': fontStack,
              '--resume-font-size': `${fontSize}pt`,
              minHeight: `${pageCount * 297}mm`,
            }}
          >
            {/* Visual page-break markers on screen for multi-page resumes */}
            {Array.from({ length: Math.max(0, pageCount - 1) }).map((_, idx) => (
              <div
                key={idx}
                className="page-break-guide"
                style={{ top: `${(idx + 1) * singlePageHeightPx}px` }}
                aria-hidden="true"
              >
                <span className="page-break-label">Page {idx + 2}</span>
              </div>
            ))}

            <div ref={contentMeasureRef}>{renderTemplate()}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
