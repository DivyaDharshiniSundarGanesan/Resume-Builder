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
 * Classic Template: clean single-column, ATS-friendly layout.
 */
export function ClassicTemplate({ resume }) {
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
    <div className="tpl-classic">
      <header className="classic-header">
        {personal.name && <h1 className="classic-name">{personal.name}</h1>}
        {personal.title && <p className="classic-role">{personal.title}</p>}
        {contactItems.length > 0 && (
          <div className="classic-contact">
            {contactItems.map((item, idx) => (
              <span key={idx} className="classic-contact-item">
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
        <section className="resume-section">
          <h2 className="resume-section-title">Summary</h2>
          <p className="resume-summary-text">{summary}</p>
        </section>
      )}

      {vis.experience && experience.length > 0 && (
        <section className="resume-section">
          <h2 className="resume-section-title">Experience</h2>
          <ExperienceList entries={experience} />
        </section>
      )}

      {vis.projects && projects.length > 0 && (
        <section className="resume-section">
          <h2 className="resume-section-title">Projects</h2>
          <ProjectsList entries={projects} />
        </section>
      )}

      {vis.education && education.length > 0 && (
        <section className="resume-section">
          <h2 className="resume-section-title">Education</h2>
          <EducationList entries={education} />
        </section>
      )}

      {vis.skills && skills.length > 0 && (
        <section className="resume-section">
          <h2 className="resume-section-title">Skills</h2>
          <div className="classic-skills-line">
            {skills.map((skill, idx) => (
              <span key={`${skill}-${idx}`} className="classic-skill-chip">
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {vis.certifications && certifications.length > 0 && (
        <section className="resume-section">
          <h2 className="resume-section-title">Certifications &amp; Achievements</h2>
          <CertificationsList entries={certifications} />
        </section>
      )}
    </div>
  );
}
