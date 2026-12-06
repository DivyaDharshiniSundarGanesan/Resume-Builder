import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Eye, EyeOff } from 'lucide-react';
import { TipsPanel } from './TipsPanel.jsx';
import { PersonalInfoForm } from './forms/PersonalInfoForm.jsx';
import { SummaryForm } from './forms/SummaryForm.jsx';
import { EducationForm } from './forms/EducationForm.jsx';
import { ExperienceForm } from './forms/ExperienceForm.jsx';
import { ProjectsForm } from './forms/ProjectsForm.jsx';
import { SkillsForm } from './forms/SkillsForm.jsx';
import { CertificationsForm } from './forms/CertificationsForm.jsx';

/**
 * Accordion card wrapper for each resume section with optional show/hide visibility toggle.
 */
function SectionCard({
  id,
  title,
  count,
  isOpen,
  onToggleOpen,
  canToggleVisibility = true,
  isVisible = true,
  onToggleVisibility,
  children,
}) {
  return (
    <section
      className={`section-card ${canToggleVisibility && !isVisible ? 'is-hidden-section' : ''}`}
      aria-labelledby={`heading-${id}`}
    >
      <div className="section-header">
        <button
          id={`heading-${id}`}
          type="button"
          className="section-toggle-btn"
          aria-expanded={isOpen}
          aria-controls={`section-body-${id}`}
          onClick={onToggleOpen}
        >
          {isOpen ? <ChevronDown size={17} aria-hidden="true" /> : <ChevronRight size={17} aria-hidden="true" />}
          <span>{title}</span>
          {typeof count === 'number' && (
            <span className="section-count-badge">{count}</span>
          )}
        </button>

        {canToggleVisibility && (
          <div className="section-header-controls">
            <button
              type="button"
              className={`visibility-btn ${!isVisible ? 'is-off' : ''}`}
              aria-pressed={isVisible}
              title={isVisible ? `Hide ${title} from resume` : `Show ${title} on resume`}
              onClick={onToggleVisibility}
            >
              {isVisible ? <Eye size={13} aria-hidden="true" /> : <EyeOff size={13} aria-hidden="true" />}
              <span>{isVisible ? 'Shown' : 'Hidden'}</span>
            </button>
          </div>
        )}
      </div>

      {isOpen && (
        <div id={`section-body-${id}`} className="section-body">
          {children}
        </div>
      )}
    </section>
  );
}

/**
 * Main left-hand resume editor containing tips and all 7 form sections.
 */
export function ResumeForm({ resume, onUpdateResume }) {
  const [openSections, setOpenSections] = useState({
    personal: true,
    summary: true,
    experience: true,
    projects: false,
    education: true,
    skills: true,
    certifications: false,
  });

  const toggleOpen = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleVisibility = (key) => {
    onUpdateResume((prev) => ({
      ...prev,
      sectionVisibility: {
        ...prev.sectionVisibility,
        [key]: !prev.sectionVisibility[key],
      },
    }));
  };

  const vis = resume.sectionVisibility;

  return (
    <div className="editor-stack">
      <TipsPanel resume={resume} />

      <SectionCard
        id="personal"
        title="1. Personal Information"
        isOpen={openSections.personal}
        onToggleOpen={() => toggleOpen('personal')}
        canToggleVisibility={false}
      >
        <PersonalInfoForm
          data={resume.personal}
          onChange={(personal) => onUpdateResume((prev) => ({ ...prev, personal }))}
        />
      </SectionCard>

      <SectionCard
        id="summary"
        title="2. Summary"
        isOpen={openSections.summary}
        onToggleOpen={() => toggleOpen('summary')}
        isVisible={vis.summary}
        onToggleVisibility={() => toggleVisibility('summary')}
      >
        <SummaryForm
          value={resume.summary}
          onChange={(summary) => onUpdateResume((prev) => ({ ...prev, summary }))}
        />
      </SectionCard>

      <SectionCard
        id="education"
        title="3. Education"
        count={resume.education.length}
        isOpen={openSections.education}
        onToggleOpen={() => toggleOpen('education')}
        isVisible={vis.education}
        onToggleVisibility={() => toggleVisibility('education')}
      >
        <EducationForm
          entries={resume.education}
          onChange={(education) => onUpdateResume((prev) => ({ ...prev, education }))}
        />
      </SectionCard>

      <SectionCard
        id="experience"
        title="4. Experience & Internships"
        count={resume.experience.length}
        isOpen={openSections.experience}
        onToggleOpen={() => toggleOpen('experience')}
        isVisible={vis.experience}
        onToggleVisibility={() => toggleVisibility('experience')}
      >
        <ExperienceForm
          entries={resume.experience}
          onChange={(experience) => onUpdateResume((prev) => ({ ...prev, experience }))}
        />
      </SectionCard>

      <SectionCard
        id="projects"
        title="5. Projects"
        count={resume.projects.length}
        isOpen={openSections.projects}
        onToggleOpen={() => toggleOpen('projects')}
        isVisible={vis.projects}
        onToggleVisibility={() => toggleVisibility('projects')}
      >
        <ProjectsForm
          entries={resume.projects}
          onChange={(projects) => onUpdateResume((prev) => ({ ...prev, projects }))}
        />
      </SectionCard>

      <SectionCard
        id="skills"
        title="6. Skills"
        count={resume.skills.length}
        isOpen={openSections.skills}
        onToggleOpen={() => toggleOpen('skills')}
        isVisible={vis.skills}
        onToggleVisibility={() => toggleVisibility('skills')}
      >
        <SkillsForm
          skills={resume.skills}
          onChange={(skills) => onUpdateResume((prev) => ({ ...prev, skills }))}
        />
      </SectionCard>

      <SectionCard
        id="certifications"
        title="7. Certifications & Achievements"
        count={resume.certifications.length}
        isOpen={openSections.certifications}
        onToggleOpen={() => toggleOpen('certifications')}
        isVisible={vis.certifications}
        onToggleVisibility={() => toggleVisibility('certifications')}
      >
        <CertificationsForm
          entries={resume.certifications}
          onChange={(certifications) => onUpdateResume((prev) => ({ ...prev, certifications }))}
        />
      </SectionCard>
    </div>
  );
}
