export const formatCurrency = (value, currency = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(value);

export const formatNumber = (value) => new Intl.NumberFormat('en-US').format(value);

export const formatCompact = (value) =>
  new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(value);

export const formatDate = (date) =>
  new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(date));

export const getInitials = (name = '') =>
  name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

/** Deterministic colour for avatars based on a string. */
export const stringToColor = (str = '') => {
  const colors = ['#4F6BED', '#7C4DFF', '#00897B', '#E5487A', '#F59E0B', '#0EA5E9', '#22A06B', '#8E24AA'];
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) hash = str.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
};

const calendarDaysAgo = (date) => {
  const d = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((today - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000);
};

/** "2m", "3h", "Yesterday", "4d", "Nov 20" — compact relative time for feeds (calendar-day based). */
export const timeAgo = (date) => {
  const mins = Math.round((Date.now() - new Date(date)) / 60000);
  const days = calendarDaysAgo(date);
  if (days <= 0) {
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m`;
    return `${Math.round(mins / 60)}h`;
  }
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days}d`;
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(new Date(date));
};

/** Group key for feeds: Today / Yesterday / This week / Older. */
export const dayGroup = (date) => {
  const diff = calendarDaysAgo(date);
  if (diff <= 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  if (diff < 7) return 'This week';
  return 'Older';
};
