/**
 * Generates a lightweight unique ID for repeatable resume entries.
 */
export function createId(prefix = 'item') {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export const TEMPLATE_OPTIONS = [
  { id: 'classic', label: 'Classic', description: 'Single column, ATS-friendly' },
  { id: 'modern', label: 'Modern', description: 'Colored header & skills sidebar' },
  { id: 'minimal', label: 'Minimal', description: 'Generous whitespace & clean type' },
];

export const ACCENT_COLORS = [
  { name: 'Cobalt Blue', value: '#2563eb' },
  { name: 'Teal', value: '#0d9488' },
  { name: 'Emerald', value: '#059669' },
  { name: 'Slate', value: '#334155' },
  { name: 'Burgundy', value: '#9f1239' },
  { name: 'Indigo', value: '#4f46e5' },
];

export const FONT_OPTIONS = [
  { id: 'inter', label: 'Inter (Sans)', stack: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" },
  { id: 'source', label: 'Source Sans 3', stack: "'Source Sans 3', 'Segoe UI', sans-serif" },
  { id: 'merriweather', label: 'Merriweather (Serif)', stack: "'Merriweather', Georgia, serif" },
];

export const DEFAULT_SECTION_VISIBILITY = {
  summary: true,
  experience: true,
  projects: true,
  education: true,
  skills: true,
  certifications: true,
};

export const DEFAULT_SETTINGS = {
  template: 'classic',
  accentColor: '#2563eb',
  fontFamily: 'inter',
  fontSize: 10,
};

/**
 * Creates a fresh empty resume state.
 */
export function createDefaultResume() {
  return {
    personal: {
      name: '',
      title: '',
      email: '',
      phone: '',
      city: '',
      linkedin: '',
      github: '',
    },
    summary: '',
    education: [],
    experience: [],
    projects: [],
    skills: [],
    certifications: [],
    sectionVisibility: { ...DEFAULT_SECTION_VISIBILITY },
    settings: { ...DEFAULT_SETTINGS },
  };
}

export function createEmptyEducation() {
  return {
    id: createId('edu'),
    institution: '',
    degree: '',
    field: '',
    location: '',
    startDate: '',
    endDate: '',
    gpa: '',
  };
}

export function createEmptyExperience() {
  return {
    id: createId('exp'),
    role: '',
    company: '',
    location: '',
    employmentType: 'Full-time',
    startDate: '',
    endDate: '',
    current: false,
    bullets: [''],
  };
}

export function createEmptyProject() {
  return {
    id: createId('proj'),
    name: '',
    tech: '',
    link: '',
    bullets: [''],
  };
}

export function createEmptyCertification() {
  return {
    id: createId('cert'),
    title: '',
    issuer: '',
    date: '',
    link: '',
  };
}
