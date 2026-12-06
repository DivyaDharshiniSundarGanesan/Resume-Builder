import React from 'react';
import { displayUrl, normalizeHref } from '../utils/formatting.js';
import {
  CertificationsList,
  EducationList,
  EmptyResumePlaceholder,
  ExperienceList,
  hasResumeContent,
  ProjectsList,
} from './TemplateSections.jsx';

/**
 * Minimal Template: generous whitespace, airy two-column section labels, and understated typography.
 */
export function MinimalTemplate({ resume }) {
  if (!hasResumeContent(resume)) {
    return <EmptyResumePlaceholder />;
  }

  const { personal, summary, experience, projects, education, skills, certifications, sectionVisibility: vis } = resume;

  const contactItems = [
    personal.email && { label: personal.email, href: `mailto:${personal.email}` },
    personal.phone && { label: personal.phone, href: `tel:${personal.phone}` },
    personal.city && { label: personal.city },
    personal.linkedin && { label: displayUrl(personal.linkedin), href: normalizeHref(personal.linkedin) },
    personal.github && { label: displayUrl(personal.github), href: normalizeHref(personal.github) },
  ].filter(Boolean);

  return (
    <div className="tpl-minimal">
      <header className="minimal-header">
        {personal.name && <h1 className="minimal-name">{personal.name}</h1>}
        {personal.title && <p className="minimal-role">{personal.title}</p>}
        {contactItems.length > 0 && (
          <div className="minimal-contact">
            {contactItems.map((item, idx) => (
              <span key={idx}>
                {item.href ? (
                  <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                    {item.label}
                  </a>
                ) : (
                  item.label
                )}
              </span>
            ))}
          </div>
        )}
      </header>

      {vis.summary && summary.trim() && (
        <section className="resume-section minimal-section-row">
          <h2 className="resume-section-title">About</h2>
          <p className="resume-summary-text">{summary}</p>
        </section>
      )}

      {vis.experience && experience.length > 0 && (
        <section className="resume-section minimal-section-row">
          <h2 className="resume-section-title">Experience</h2>
          <div>
            <ExperienceList entries={experience} />
          </div>
        </section>
      )}

      {vis.projects && projects.length > 0 && (
        <section className="resume-section minimal-section-row">
          <h2 className="resume-section-title">Projects</h2>
          <div>
            <ProjectsList entries={projects} />
          </div>
        </section>
      )}

      {vis.education && education.length > 0 && (
        <section className="resume-section minimal-section-row">
          <h2 className="resume-section-title">Education</h2>
          <div>
            <EducationList entries={education} />
          </div>
        </section>
      )}

      {vis.skills && skills.length > 0 && (
        <section className="resume-section minimal-section-row">
          <h2 className="resume-section-title">Skills</h2>
          <p className="minimal-skills-text">{skills.join(' · ')}</p>
        </section>
      )}

      {vis.certifications && certifications.length > 0 && (
        <section className="resume-section minimal-section-row">
          <h2 className="resume-section-title">Recognition</h2>
          <div>
            <CertificationsList entries={certifications} />
          </div>
        </section>
      )}
    </div>
  );
}
