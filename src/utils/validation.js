/**
 * Validation helpers for form fields (email, phone, URLs).
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(email) {
  const trimmed = (email || '').trim();
  if (!trimmed) return '';
  if (!EMAIL_REGEX.test(trimmed)) {
    return 'Enter a valid email address (e.g., name@domain.com).';
  }
  return '';
}

export function validatePhone(phone) {
  const trimmed = (phone || '').trim();
  if (!trimmed) return '';
  const digits = trimmed.replace(/\D/g, '');
  if (!/^[+\d\s().-]+$/.test(trimmed) || digits.length < 7 || digits.length > 15) {
    return 'Enter a valid phone number (7–15 digits).';
  }
  return '';
}

export function validateUrl(url) {
  const trimmed = (url || '').trim();
  if (!trimmed) return '';
  // Allow shorthand like linkedin.com/in/user or full https:// URLs
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (!parsed.hostname.includes('.')) {
      return 'Enter a valid web link (e.g., https://github.com/username).';
    }
    return '';
  } catch {
    return 'Enter a valid web link (e.g., https://github.com/username).';
  }
}
