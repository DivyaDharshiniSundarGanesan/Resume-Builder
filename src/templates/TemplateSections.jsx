import React from 'react';
import { displayUrl, formatDateRange, formatYearMonth, normalizeHref } from '../utils/formatting.js';

/**
 * Checks whether a resume contains any non-empty visible data.
 */
export function hasResumeContent(resume) {
  const { personal, summary, experience, projects, education, skills, certifications } = resume;
  return Boolean(
    personal.name?.trim() ||
      personal.title?.trim() ||
      personal.email?.trim() ||
      personal.phone?.trim() ||
      summary?.trim() ||
      experience.length > 0 ||
      projects.length > 0 ||
      education.length > 0 ||
      skills.length > 0 ||
      certifications.length > 0
  );
}

export function ExperienceList({ entries }) {
  return entries.map((exp) => {
    const dateRange = formatDateRange(exp.startDate, exp.endDate, exp.current);
    const bullets = (exp.bullets || []).map((b) => b.trim()).filter(Boolean);
    const showType = exp.employmentType && exp.employmentType !== 'Full-time';

    return (
      <article key={exp.id} className="resume-entry">
        <div className="resume-entry-top">
          <h3 className="resume-entry-title">
            {exp.role || 'Role'}
            {showType ? ` (${exp.employmentType})` : ''}
          </h3>
          {dateRange && <span className="resume-entry-date">{dateRange}</span>}
        </div>
        {(exp.company || exp.location) && (
          <div className="resume-entry-sub">
            <span>{exp.company}</span>
            {exp.location && <span>{exp.location}</span>}
          </div>
        )}
        {bullets.length > 0 && (
          <ul className="resume-bullets">
            {bullets.map((bullet, idx) => (
              <li key={idx}>{bullet}</li>
            ))}
          </ul>
        )}
      </article>
    );
  });
}

export function ProjectsList({ entries }) {
  return entries.map((proj) => {
    const bullets = (proj.bullets || []).map((b) => b.trim()).filter(Boolean);

    return (
      <article key={proj.id} className="resume-entry">
        <div className="resume-entry-top">
          <h3 className="resume-entry-title">{proj.name || 'Untitled Project'}</h3>
          {proj.link && (
            <a
              className="resume-entry-date"
              href={normalizeHref(proj.link)}
              target="_blank"
              rel="noreferrer"
            >
              {displayUrl(proj.link)}
            </a>
          )}
        </div>
        {proj.tech && (
          <div className="resume-entry-sub">
            <span>{proj.tech}</span>
          </div>
        )}
        {bullets.length > 0 && (
          <ul className="resume-bullets">
            {bullets.map((bullet, idx) => (
              <li key={idx}>{bullet}</li>
            ))}
          </ul>
        )}
      </article>
    );
  });
}

export function EducationList({ entries }) {
  return entries.map((edu) => {
    const dateRange = formatDateRange(edu.startDate, edu.endDate, false);
    const degreeLine = [edu.degree, edu.field].filter(Boolean).join(' in ');

    return (
      <article key={edu.id} className="resume-entry">
        <div className="resume-entry-top">
          <h3 className="resume-entry-title">{edu.institution || 'Institution'}</h3>
          {dateRange && <span className="resume-entry-date">{dateRange}</span>}
        </div>
        {(degreeLine || edu.location || edu.gpa) && (
          <div className="resume-entry-sub">
            <span>
              {degreeLine}
              {edu.gpa ? `${degreeLine ? ' • ' : ''}GPA: ${edu.gpa}` : ''}
            </span>
            {edu.location && <span>{edu.location}</span>}
          </div>
        )}
      </article>
    );
  });
}

export function CertificationsList({ entries }) {
  return entries.map((cert) => {
    const formattedDate = formatYearMonth(cert.date);

    return (
      <article key={cert.id} className="resume-entry">
        <div className="resume-entry-top">
          <h3 className="resume-entry-title">
            {cert.link ? (
              <a href={normalizeHref(cert.link)} target="_blank" rel="noreferrer">
                {cert.title || 'Certification'}
              </a>
            ) : (
              cert.title || 'Certification'
            )}
          </h3>
          {formattedDate && <span className="resume-entry-date">{formattedDate}</span>}
        </div>
        {cert.issuer && (
          <div className="resume-entry-sub">
            <span>{cert.issuer}</span>
          </div>
        )}
      </article>
    );
  });
}

export function EmptyResumePlaceholder() {
  return (
    <div className="resume-empty-placeholder">
      Start typing in the editor on the left, or click <strong>Load Sample</strong> in the header to preview a full resume.
    </div>
  );
}
