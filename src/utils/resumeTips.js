import { validateEmail, validatePhone } from './validation.js';

/**
 * Curated list of strong resume action verbs (lowercase for prefix matching).
 */
const ACTION_VERBS = new Set([
  'accelerated', 'achieved', 'adapted', 'administered', 'analyzed', 'architected',
  'assembled', 'assessed', 'automated', 'balanced', 'boosted', 'built',
  'calculated', 'championed', 'collaborated', 'consolidated', 'constructed',
  'coordinated', 'created', 'cut', 'debugged', 'decreased', 'defined',
  'delivered', 'deployed', 'designed', 'developed', 'devised', 'diagnosed',
  'directed', 'discovered', 'documented', 'doubled', 'drove', 'eliminated',
  'enabled', 'engineered', 'enhanced', 'established', 'evaluated', 'executed',
  'expanded', 'expedited', 'facilitated', 'formulated', 'founded', 'generated',
  'guided', 'headed', 'identified', 'implemented', 'improved', 'increased',
  'initiated', 'innovated', 'inspected', 'installed', 'instituted', 'integrated',
  'introduced', 'investigated', 'launched', 'led', 'maintained', 'managed',
  'mapped', 'maximized', 'mentored', 'migrated', 'minimized', 'modeled',
  'modernized', 'monitored', 'negotiated', 'optimized', 'orchestrated', 'organized',
  'outperformed', 'overhauled', 'oversaw', 'partnered', 'pioneered', 'planned',
  'prepared', 'presented', 'prioritized', 'produced', 'programmed', 'projected',
  'proposed', 'prototyped', 'published', 'rebuilt', 'redesigned', 'reduced',
  'refactored', 'refined', 'remediated', 'reorganized', 'replaced', 'resolved',
  'restructured', 'revamped', 'reviewed', 'revised', 'scaled', 'scheduled',
  'secured', 'shaped', 'shipped', 'simplified', 'solved', 'spearheaded',
  'standardized', 'streamlined', 'strengthened', 'structured', 'supervised',
  'supported', 'surpassed', 'sustained', 'tested', 'trained', 'transformed',
  'tripled', 'troubleshot', 'unified', 'upgraded', 'validated', 'verified',
  'visualized',
]);

const NUMBER_OR_METRIC_REGEX = /(\d+%?|\$\d+|x\d+|\d+x)/i;

/**
 * Runs rule-based checks on the resume content and returns a score (0-100) + actionable tips.
 */
export function analyzeResume(resume) {
  const tips = [];
  let passedChecks = 0;
  let totalChecks = 0;

  const { personal, summary, experience, projects, skills, education, sectionVisibility } = resume;

  // 1. Contact Completeness
  totalChecks += 1;
  const hasName = Boolean(personal.name?.trim());
  const hasEmail = Boolean(personal.email?.trim()) && !validateEmail(personal.email);
  const hasPhone = Boolean(personal.phone?.trim()) && !validatePhone(personal.phone);
  if (hasName && hasEmail && hasPhone) {
    passedChecks += 1;
    tips.push({
      id: 'contact-ok',
      status: 'pass',
      message: 'Contact details look complete and valid (name, email, phone).',
    });
  } else {
    tips.push({
      id: 'contact-missing',
      status: 'warning',
      message: 'Add your full name, a valid email, and a valid phone number so recruiters can reach you.',
    });
  }

  // 2. Summary Length Check
  if (sectionVisibility?.summary !== false) {
    totalChecks += 1;
    const summaryLen = (summary || '').trim().length;
    if (summaryLen === 0) {
      tips.push({
        id: 'summary-empty',
        status: 'warning',
        message: 'Add a concise 2–3 sentence summary (120–350 characters) highlighting your core value.',
      });
    } else if (summaryLen < 60) {
      tips.push({
        id: 'summary-short',
        status: 'warning',
        message: `Summary is quite short (${summaryLen} chars). Aim for 120–350 characters with key skills and impact.`,
      });
    } else if (summaryLen > 450) {
      tips.push({
        id: 'summary-long',
        status: 'warning',
        message: `Summary is ${summaryLen} characters. Trim it under 450 characters so recruiters can scan it in seconds.`,
      });
    } else {
      passedChecks += 1;
      tips.push({
        id: 'summary-good',
        status: 'pass',
        message: `Summary length (${summaryLen} chars) is crisp and easy to scan.`,
      });
    }
  }

  // 3. Experience & Project Bullets: Action Verbs + Quantified Numbers
  const expBullets = (experience || []).flatMap((e) => e.bullets || []).map((b) => b.trim()).filter(Boolean);
  const projBullets = (projects || []).flatMap((p) => p.bullets || []).map((b) => b.trim()).filter(Boolean);
  const allBullets = [...expBullets, ...projBullets];

  if (allBullets.length > 0) {
    // Action verb check
    totalChecks += 1;
    const nonActionBullets = allBullets.filter((b) => {
      const firstWord = b.replace(/^[^a-zA-Z]+/, '').split(/\s+/)[0]?.toLowerCase() || '';
      return !ACTION_VERBS.has(firstWord);
    });

    if (nonActionBullets.length === 0) {
      passedChecks += 1;
      tips.push({
        id: 'verbs-good',
        status: 'pass',
        message: 'Every bullet point starts with a strong action verb.',
      });
    } else {
      tips.push({
        id: 'verbs-warn',
        status: 'warning',
        message: `${nonActionBullets.length} bullet${nonActionBullets.length > 1 ? 's' : ''} don't start with a strong action verb (e.g., "Built", "Reduced", "Led", "Automated").`,
      });
    }

    // Quantified metrics check
    totalChecks += 1;
    const quantifiedCount = expBullets.filter((b) => NUMBER_OR_METRIC_REGEX.test(b)).length;
    if (expBullets.length > 0 && quantifiedCount === 0) {
      tips.push({
        id: 'metrics-missing',
        status: 'warning',
        message: 'No numbers or metrics found in Experience bullets. Add measurable results (e.g., "38%", "50k users", "$12k saved").',
      });
    } else if (expBullets.length > 0 && quantifiedCount < Math.ceil(expBullets.length / 2)) {
      tips.push({
        id: 'metrics-partial',
        status: 'info',
        message: `${quantifiedCount} of ${expBullets.length} experience bullets include numbers. Adding metrics to more bullets strengthens impact.`,
      });
      passedChecks += 0.5;
    } else if (expBullets.length > 0) {
      passedChecks += 1;
      tips.push({
        id: 'metrics-good',
        status: 'pass',
        message: 'Strong quantified impact — your experience bullets include concrete numbers.',
      });
    } else {
      passedChecks += 0.5;
    }
  } else {
    totalChecks += 1;
    tips.push({
      id: 'bullets-empty',
      status: 'warning',
      message: 'Add bullet points under Experience or Projects to showcase what you built and achieved.',
    });
  }

  // 4. Skills Check
  if (sectionVisibility?.skills !== false) {
    totalChecks += 1;
    const skillCount = (skills || []).length;
    if (skillCount === 0) {
      tips.push({
        id: 'skills-empty',
        status: 'warning',
        message: 'Add relevant technical and domain skills to improve ATS keyword matching.',
      });
    } else if (skillCount < 4) {
      tips.push({
        id: 'skills-few',
        status: 'info',
        message: `You have ${skillCount} skill${skillCount > 1 ? 's' : ''}. Listing 6–14 targeted skills works best for ATS filters.`,
      });
    } else if (skillCount > 22) {
      tips.push({
        id: 'skills-many',
        status: 'warning',
        message: `You have ${skillCount} skills listed. Consider trimming to your strongest 10–18 skills for focus.`,
      });
    } else {
      passedChecks += 1;
      tips.push({
        id: 'skills-good',
        status: 'pass',
        message: `Skills section has a balanced ${skillCount} keywords.`,
      });
    }
  }

  // 5. Education Check
  if (sectionVisibility?.education !== false) {
    totalChecks += 1;
    if ((education || []).some((e) => e.institution?.trim() || e.degree?.trim())) {
      passedChecks += 1;
    } else {
      tips.push({
        id: 'education-missing',
        status: 'info',
        message: 'Consider adding your Education details (or hide the Education section if not needed).',
      });
    }
  }

  const score = totalChecks > 0 ? Math.round((passedChecks / totalChecks) * 100) : 0;
  return { score, tips };
}
