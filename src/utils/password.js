/**
 * Password rules — edit this list to change the policy everywhere
 * (checklist, strength bar and form validation all read from it).
 */
export const PASSWORD_RULES = [
  { id: 'length', label: '8 or more characters', test: (v) => v.length >= 8 },
  { id: 'upper', label: 'A capital letter (A–Z)', test: (v) => /[A-Z]/.test(v) },
  { id: 'lower', label: 'A small letter (a–z)', test: (v) => /[a-z]/.test(v) },
  { id: 'number', label: 'A number (0–9)', test: (v) => /\d/.test(v) },
  { id: 'symbol', label: 'A symbol, e.g. @ $ ! % * ? &', test: (v) => /[^A-Za-z0-9\s]/.test(v) },
];

const LEVELS = [
  { label: 'Too weak', color: 'error' },
  { label: 'Too weak', color: 'error' },
  { label: 'Weak', color: 'error' },
  { label: 'Fair', color: 'warning' },
  { label: 'Good', color: 'info' },
  { label: 'Strong', color: 'success' },
];

/** Returns which rules pass, a 0–5 score, and a label/colour for the score. */
export function checkPassword(value = '') {
  const results = PASSWORD_RULES.map((r) => ({ ...r, passed: r.test(value) }));
  const score = results.filter((r) => r.passed).length;
  return {
    results,
    score,
    total: PASSWORD_RULES.length,
    isValid: score === PASSWORD_RULES.length,
    ...LEVELS[score],
  };
}
