import {
  createDefaultResume,
  createId,
  DEFAULT_SECTION_VISIBILITY,
  DEFAULT_SETTINGS,
} from '../data/defaultResume.js';

/**
 * Safely normalizes an arbitrary parsed resume object against the expected schema.
 */
export function normalizeResumeData(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('Invalid resume JSON format.');
  }

  const base = createDefaultResume();

  const personal = {
    ...base.personal,
    ...(raw.personal && typeof raw.personal === 'object' ? raw.personal : {}),
  };

  const education = Array.isArray(raw.education)
    ? raw.education.map((item) => ({
        id: item?.id || createId('edu'),
        institution: String(item?.institution || ''),
        degree: String(item?.degree || ''),
        field: String(item?.field || ''),
        location: String(item?.location || ''),
        startDate: String(item?.startDate || ''),
        endDate: String(item?.endDate || ''),
        gpa: String(item?.gpa || ''),
      }))
    : [];

  const experience = Array.isArray(raw.experience)
    ? raw.experience.map((item) => ({
        id: item?.id || createId('exp'),
        role: String(item?.role || ''),
        company: String(item?.company || ''),
        location: String(item?.location || ''),
        employmentType: String(item?.employmentType || 'Full-time'),
        startDate: String(item?.startDate || ''),
        endDate: String(item?.endDate || ''),
        current: Boolean(item?.current),
        bullets: Array.isArray(item?.bullets) && item.bullets.length > 0
          ? item.bullets.map((b) => String(b || ''))
          : [''],
      }))
    : [];

  const projects = Array.isArray(raw.projects)
    ? raw.projects.map((item) => ({
        id: item?.id || createId('proj'),
        name: String(item?.name || ''),
        tech: String(item?.tech || ''),
        link: String(item?.link || ''),
        bullets: Array.isArray(item?.bullets) && item.bullets.length > 0
          ? item.bullets.map((b) => String(b || ''))
          : [''],
      }))
    : [];

  const skills = Array.isArray(raw.skills)
    ? raw.skills.map((s) => String(s || '').trim()).filter(Boolean)
    : [];

  const certifications = Array.isArray(raw.certifications)
    ? raw.certifications.map((item) => ({
        id: item?.id || createId('cert'),
        title: String(item?.title || ''),
        issuer: String(item?.issuer || ''),
        date: String(item?.date || ''),
        link: String(item?.link || ''),
      }))
    : [];

  const sectionVisibility = {
    ...DEFAULT_SECTION_VISIBILITY,
    ...(raw.sectionVisibility && typeof raw.sectionVisibility === 'object' ? raw.sectionVisibility : {}),
  };

  const settings = {
    ...DEFAULT_SETTINGS,
    ...(raw.settings && typeof raw.settings === 'object' ? raw.settings : {}),
  };

  return {
    personal,
    summary: typeof raw.summary === 'string' ? raw.summary : '',
    education,
    experience,
    projects,
    skills,
    certifications,
    sectionVisibility,
    settings,
  };
}

/**
 * Triggers a browser download of the resume state as formatted JSON.
 */
export function exportResumeJson(resume) {
  const safeName = (resume.personal?.name || 'resume')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'resume';

  const blob = new Blob([JSON.stringify(resume, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${safeName}-resume.json`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

/**
 * Reads and validates an uploaded JSON file into normalized resume data.
 */
export async function importResumeJson(file) {
  const text = await file.text();
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('The selected file is not valid JSON.');
  }
  return normalizeResumeData(parsed);
}
