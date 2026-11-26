/**
 * Dummy data for every page. Replace these exports with API calls
 * (see src/services/api.js) when you connect a real backend.
 */

export const currentUser = {
  name: 'Olivia Bennett',
  email: 'olivia.bennett@nimbus.io',
  role: 'Product Designer',
  location: 'Sydney, Australia',
  phone: '+61 412 345 678',
  joined: '2023-03-14',
  bio: 'Designing calm, useful software. Coffee-powered, detail-obsessed, and always sketching the next idea.',
};

const firstNames = ['Liam', 'Emma', 'Noah', 'Ava', 'Oliver', 'Mia', 'Ethan', 'Isla', 'Lucas', 'Chloe', 'Mason', 'Grace', 'Jack', 'Zoe', 'Henry', 'Ruby', 'Leo', 'Ella', 'James', 'Aria', 'Arjun', 'Priya', 'Kenji', 'Sofia'];
const lastNames = ['Smith', 'Nguyen', 'Patel', 'Williams', 'Brown', 'Chen', 'Taylor', 'Wilson', 'Kim', 'Martin', 'Garcia', 'Singh', 'Lee', 'Walker', 'Hall', 'Young', 'Khan', 'Lopez', 'Clark', 'Scott', 'Sharma', 'Mehta', 'Tanaka', 'Rossi'];
const roles = ['Admin', 'Editor', 'Viewer', 'Manager', 'Developer'];
const teams = ['Design', 'Engineering', 'Marketing', 'Sales', 'Support', 'Finance'];
const statuses = ['Active', 'Active', 'Active', 'Invited', 'Inactive', 'Suspended'];
const countries = ['Australia', 'United States', 'India', 'United Kingdom', 'Japan', 'Germany', 'Canada', 'Singapore'];

// Simple seeded random so the data is the same on every reload.
let seed = 7;
const rand = () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const between = (min, max) => Math.floor(rand() * (max - min + 1)) + min;
const pastDate = (days) => new Date(Date.now() - between(0, days) * 86400000).toISOString();

export const users = Array.from({ length: 48 }, (_, i) => {
  const first = firstNames[i % firstNames.length];
  const last = lastNames[(i * 7) % lastNames.length];
  return {
    id: i + 1,
    name: `${first} ${last}`,
    email: `${first}.${last}@example.com`.toLowerCase(),
    role: pick(roles),
    team: pick(teams),
    status: pick(statuses),
    country: pick(countries),
    projects: between(1, 24),
    lastActive: pastDate(30),
    online: rand() > 0.55,
  };
});

const productNames = [
  ['Aurora Wireless Headphones', 'Audio'], ['Nimbus Smart Watch', 'Wearables'], ['Pulse Fitness Band', 'Wearables'],
  ['Echo Mini Speaker', 'Audio'], ['Lumen Desk Lamp', 'Home'], ['Orbit Phone Stand', 'Accessories'],
  ['Zen Ergonomic Chair', 'Furniture'], ['Vertex Mechanical Keyboard', 'Computing'], ['Glide Wireless Mouse', 'Computing'],
  ['Halo Webcam 4K', 'Computing'], ['Breeze Air Purifier', 'Home'], ['Atlas Travel Backpack', 'Accessories'],
  ['Nova 27" Monitor', 'Computing'], ['Drift Noise-Cancelling Buds', 'Audio'], ['Terra Standing Desk', 'Furniture'],
  ['Spark Charging Dock', 'Accessories'],
];
const productColors = ['#4F6BED', '#7C4DFF', '#00897B', '#E5487A', '#F59E0B', '#0EA5E9', '#22A06B', '#8E24AA'];

export const products = productNames.map(([name, category], i) => {
  const stock = [0, 6, 18, 42, 120, 64, 9, 230][i % 8];
  return {
    id: i + 1,
    sku: `NB-${(1000 + i * 37).toString()}`,
    name,
    category,
    price: [249, 329, 89, 59, 79, 29, 549, 159, 69, 129, 199, 119, 389, 179, 699, 49][i],
    stock,
    status: stock === 0 ? 'Out of stock' : stock < 20 ? 'Low stock' : 'In stock',
    rating: Math.round((3.6 + rand() * 1.4) * 10) / 10,
    reviews: between(12, 980),
    sales: between(80, 2400),
    color: productColors[i % productColors.length],
  };
});

const orderStatuses = ['Delivered', 'Delivered', 'Shipped', 'Processing', 'Pending', 'Cancelled', 'Refunded'];
export const orders = Array.from({ length: 36 }, (_, i) => {
  const customer = users[(i * 5) % users.length];
  const product = products[(i * 3) % products.length];
  const qty = between(1, 4);
  return {
    id: `#ORD-${(48210 + i).toString()}`,
    customer: customer.name,
    email: customer.email,
    product: product.name,
    qty,
    total: product.price * qty,
    status: pick(orderStatuses),
    payment: pick(['Visa', 'Mastercard', 'PayPal', 'Apple Pay']),
    date: pastDate(60),
  };
});

export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const revenueSeries = {
  revenue: [42, 48, 45, 58, 63, 61, 72, 78, 74, 86, 92, 104].map((v) => v * 1000),
  expenses: [28, 30, 31, 34, 36, 38, 40, 43, 42, 46, 49, 52].map((v) => v * 1000),
};

export const kpis = {
  revenue: { value: 824500, change: 12.4, trend: [12, 18, 14, 22, 26, 24, 31, 35] },
  orders: { value: 3842, change: 8.1, trend: [30, 28, 34, 33, 38, 41, 39, 46] },
  customers: { value: 12480, change: 5.6, trend: [20, 22, 21, 25, 27, 29, 31, 32] },
  conversion: { value: 3.42, change: -1.8, trend: [40, 38, 41, 37, 36, 35, 36, 34] },
};

export const trafficSources = [
  { id: 0, label: 'Organic search', value: 42 },
  { id: 1, label: 'Direct', value: 24 },
  { id: 2, label: 'Social', value: 18 },
  { id: 3, label: 'Referral', value: 10 },
  { id: 4, label: 'Email', value: 6 },
];

export const weeklyVisitors = {
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  thisWeek: [3200, 4100, 3800, 4600, 5200, 3900, 3100],
  lastWeek: [2800, 3500, 3600, 3900, 4300, 3500, 2900],
};

export const topCountries = [
  { country: 'Australia', code: 'AU', visitors: 28450, share: 32 },
  { country: 'United States', code: 'US', visitors: 21300, share: 24 },
  { country: 'India', code: 'IN', visitors: 14200, share: 16 },
  { country: 'United Kingdom', code: 'GB', visitors: 9800, share: 11 },
  { country: 'Japan', code: 'JP', visitors: 6100, share: 7 },
];

export const activities = [
  { id: 1, user: 'Emma Nguyen', action: 'placed a new order', target: '#ORD-48231', time: '2 min ago', type: 'order' },
  { id: 2, user: 'Noah Patel', action: 'joined the team', target: 'Engineering', time: '18 min ago', type: 'user' },
  { id: 3, user: 'Ava Williams', action: 'left a 5★ review on', target: 'Aurora Headphones', time: '1 hr ago', type: 'review' },
  { id: 4, user: 'System', action: 'completed backup of', target: 'Production DB', time: '3 hr ago', type: 'system' },
  { id: 5, user: 'Oliver Brown', action: 'requested a refund for', target: '#ORD-48212', time: '5 hr ago', type: 'refund' },
];

// `minutesAgo` keeps the dummy data fresh relative to "now"; real data would carry a timestamp.
const ago = (minutes) => new Date(Date.now() - minutes * 60000).toISOString();
export const notifications = [
  { id: 1, title: 'New order received', body: 'Emma Nguyen ordered 2 × Aurora Headphones', createdAt: ago(2), unread: true, type: 'success', category: 'Orders', link: '/orders' },
  { id: 2, title: 'Server load is high', body: 'API latency above 400ms for 5 minutes', createdAt: ago(25), unread: true, type: 'warning', category: 'System' },
  { id: 3, title: 'Weekly report ready', body: 'Your analytics summary for last week is ready', createdAt: ago(120), unread: true, type: 'info', category: 'Reports', link: '/analytics' },
  { id: 4, title: 'Noah Patel joined the team', body: 'Noah accepted your invite to Engineering', createdAt: ago(190), unread: false, type: 'info', category: 'Team', link: '/users' },
  { id: 5, title: 'Low stock alert', body: 'Glide Wireless Mouse has 6 units left', createdAt: ago(300), unread: true, type: 'warning', category: 'Products', link: '/products' },
  { id: 6, title: 'Payment failed', body: 'Invoice #INV-2041 could not be charged', createdAt: ago(60 * 26), unread: false, type: 'error', category: 'Billing' },
  { id: 7, title: 'Refund requested', body: 'Oliver Brown requested a refund for #ORD-48212', createdAt: ago(60 * 30), unread: false, type: 'warning', category: 'Orders', link: '/orders' },
  { id: 8, title: 'Backup completed', body: 'Production database backup finished in 4m 12s', createdAt: ago(60 * 40), unread: false, type: 'success', category: 'System' },
  { id: 9, title: 'New 5★ review', body: 'Ava Williams reviewed Aurora Wireless Headphones', createdAt: ago(60 * 52), unread: false, type: 'success', category: 'Products', link: '/products' },
  { id: 10, title: 'Password changed', body: 'Your password was changed from a new device in Sydney', createdAt: ago(60 * 24 * 4), unread: false, type: 'info', category: 'Security', link: '/settings' },
  { id: 11, title: 'Card expiring soon', body: 'Your Visa ending 4242 expires next month', createdAt: ago(60 * 24 * 6), unread: false, type: 'warning', category: 'Billing' },
  { id: 12, title: 'Deploy succeeded', body: 'v2.4.0 is live in production', createdAt: ago(60 * 24 * 9), unread: false, type: 'success', category: 'System' },
];

export const tasks = {
  todo: [
    { id: 't1', title: 'Design onboarding flow', tag: 'Design', priority: 'High', due: 'Dec 2', assignees: ['Mia Chen', 'Leo Kim'], progress: 0 },
    { id: 't2', title: 'Write API docs for v2', tag: 'Docs', priority: 'Medium', due: 'Dec 5', assignees: ['Noah Patel'], progress: 0 },
    { id: 't3', title: 'Plan Q1 campaign', tag: 'Marketing', priority: 'Low', due: 'Dec 12', assignees: ['Grace Lee', 'Zoe Hall'], progress: 0 },
  ],
  inProgress: [
    { id: 't4', title: 'Dark mode polish', tag: 'Design', priority: 'Medium', due: 'Nov 29', assignees: ['Olivia Bennett'], progress: 60 },
    { id: 't5', title: 'Payment gateway integration', tag: 'Engineering', priority: 'High', due: 'Nov 30', assignees: ['Ethan Wilson', 'Jack Lee'], progress: 35 },
  ],
  review: [
    { id: 't6', title: 'Checkout A/B test results', tag: 'Analytics', priority: 'Medium', due: 'Nov 28', assignees: ['Ava Williams'], progress: 90 },
  ],
  done: [
    { id: 't7', title: 'Migrate to MUI v9', tag: 'Engineering', priority: 'High', due: 'Nov 20', assignees: ['Lucas Martin'], progress: 100 },
    { id: 't8', title: 'Brand colour refresh', tag: 'Design', priority: 'Low', due: 'Nov 18', assignees: ['Isla Taylor', 'Mia Chen'], progress: 100 },
  ],
};
