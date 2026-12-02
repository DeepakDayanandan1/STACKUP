/**
 * Format a numeric fee amount into USD currency string.
 * @param {number|string} amount
 * @returns {string}
 */
export function formatCurrency(amount) {
  const numeric = Number(amount);
  if (Number.isNaN(numeric)) return '$0';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(numeric);
}

/**
 * Format an ISO date string (YYYY-MM-DD) into a readable date.
 * @param {string} dateStr
 * @returns {string}
 */
export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed);
}

/**
 * Extract up to 2 uppercase initials from a full name.
 * @param {string} name
 * @returns {string}
 */
export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Generate the next sequential ID like STU-1013 or CRS-106.
 * @param {string} prefix
 * @param {Array<Object>} items
 * @param {string} idKey
 * @param {number} startNum
 * @returns {string}
 */
export function generateNextId(prefix, items, idKey, startNum = 1001) {
  const pattern = new RegExp(`^${prefix}-(\\d+)$`, 'i');
  let maxNum = startNum - 1;

  for (const item of items) {
    const value = String(item?.[idKey] || '');
    const match = value.match(pattern);
    if (match) {
      const parsed = Number.parseInt(match[1], 10);
      if (!Number.isNaN(parsed) && parsed > maxNum) {
        maxNum = parsed;
      }
    }
  }

  return `${prefix}-${maxNum + 1}`;
}
