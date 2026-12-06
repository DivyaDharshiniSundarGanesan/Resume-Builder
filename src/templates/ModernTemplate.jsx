import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';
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
 * Modern Template: colored header banner with a dedicated sidebar for contact, skills, and certifications.
 */
export function ModernTemplate({ resume }) {
  if (!hasResumeContent(resume)) {
    return <EmptyResumePlaceholder />;
  }

  const { personal, summary, experience, projects, education, skills, certifications, sectionVisibility: vis } = resume;

  const hasContact =
    personal.email || personal.phone || personal.city || personal.linkedin || personal.github;

  return (
    <div className="tpl-modern">
      <header className="modern-header">
        <h1 className="modern-name">{personal.name || 'Your Name'}</h1>
        {personal.title && <p className="modern-role">{personal.title}</p>}
      </header>

      <div className="modern-body">
        <aside className="modern-sidebar">
          {hasContact && (
            <section className="resume-section">
              <h2 className="resume-section-title">Contact</h2>
              <ul className="modern-contact-list">
                {personal.email && (
                  <li>
                    <Mail size={12} style={{ marginTop: 3, flexShrink: 0 }} aria-hidden="true" />
                    <a href={`mailto:${personal.email}`}>{personal.email}</a>
                  </li>
                )}
                {personal.phone && (
                  <li>
                    <Phone size={12} style={{ marginTop: 3, flexShrink: 0 }} aria-hidden="true" />
                    <a href={`tel:${personal.phone}`}>{personal.phone}</a>
                  </li>
                )}
                {personal.city && (
                  <li>
                    <MapPin size={12} style={{ marginTop: 3, flexShrink: 0 }} aria-hidden="true" />
                    <span>{personal.city}</span>
                  </li>
                )}
                {personal.linkedin && (
                  <li>
                    <Linkedin size={12} style={{ marginTop: 3, flexShrink: 0 }} aria-hidden="true" />
                    <a href={normalizeHref(personal.linkedin)} target="_blank" rel="noreferrer">
                      {displayUrl(personal.linkedin)}
                    </a>
                  </li>
                )}
                {personal.github && (
                  <li>
                    <Globe size={12} style={{ marginTop: 3, flexShrink: 0 }} aria-hidden="true" />
                    <a href={normalizeHref(personal.github)} target="_blank" rel="noreferrer">
                      {displayUrl(personal.github)}
                    </a>
                  </li>
                )}
              </ul>
            </section>
          )}

          {vis.skills && skills.length > 0 && (
            <section className="resume-section">
              <h2 className="resume-section-title">Skills</h2>
              <div className="modern-skills-grid">
                {skills.map((skill, idx) => (
                  <span key={`${skill}-${idx}`} className="modern-skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {vis.certifications && certifications.length > 0 && (
            <section className="resume-section">
              <h2 className="resume-section-title">Certifications</h2>
              <CertificationsList entries={certifications} />
            </section>
          )}
        </aside>

        <div className="modern-main">
          {vis.summary && summary.trim() && (
            <section className="resume-section">
              <h2 className="resume-section-title">Profile</h2>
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
        </div>
      </div>
    </div>
  );
}
