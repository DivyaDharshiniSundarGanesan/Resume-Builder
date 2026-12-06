/**
 * Formatting helpers for dates and external links in resume templates.
 */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Formats "YYYY-MM" into "Mon YYYY" (e.g. "2023-06" -> "Jun 2023"),
 * falling back cleanly to the raw input string.
 */
export function formatYearMonth(value) {
  if (!value) return '';
  const match = /^(\d{4})-(\d{2})$/.exec(value.trim());
  if (!match) return value;
  const year = match[1];
  const monthIdx = Number(match[2]) - 1;
  if (monthIdx < 0 || monthIdx > 11) return value;
  return `${MONTHS[monthIdx]} ${year}`;
}

export function formatDateRange(startDate, endDate, isCurrent = false) {
  const start = formatYearMonth(startDate);
  const end = isCurrent ? 'Present' : formatYearMonth(endDate);
  if (start && end) return `${start} – ${end}`;
  if (start) return start;
  if (end) return end;
  return '';
}

/**
 * Ensures links have an https:// scheme when opened in anchor tags.
 */
export function normalizeHref(rawUrl) {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/**
 * Strips protocol and trailing slashes for cleaner display on printed resumes.
 */
export function displayUrl(rawUrl) {
  return (rawUrl || '')
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/$/, '');
}
