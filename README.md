# Nimbus — React + Material UI starter template

A production-ready starting point for any React project: an admin dashboard, a SaaS app or an internal tool. It uses **Material UI only**, includes a full design-token theme, light/dark mode and switchable brand colours, and comes with realistic dummy data on every page.

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # serve the production build
```

Requires Node 18+.

## What's inside

| Area | Included |
|---|---|
| **Layouts** | Collapsible sidebar (drawer on mobile), sticky blurred top bar, footer, split-screen auth layout |
| **Pages** | Dashboard, Analytics, Users (list + details), Products (grid/list), Orders (with detail drawer), Kanban (drag & drop), Forms, Components style guide, Profile, Settings, Sign in, Sign up, Forgot password, 404 |
| **Password security** | `PasswordField` (show/hide), `PasswordStrength` (5-segment meter + live rules checklist), `ChangePasswordForm` (current/new/confirm with validation) |
| **Notifications** | Bell popover (latest 5) and a full `/notifications` page: All/Unread tabs, search, category filter, Today/Yesterday/This week groups, mark read/unread, delete, bulk actions, clear all. Both share one list via `useInbox()`, and the sidebar badge stays in sync |
| **Feedback** | Global toasts via `useNotify()` (icon, title, close button, countdown bar that pauses on hover) and a branded full-screen loader via `useLoader()` |
| **Data** | `DataTable` with sorting, pagination, row selection, bulk actions, skeleton loading and empty state |
| **Charts** | Themed `AreaChart`, `BarsChart`, `DonutChart`, `GaugeChart` and sparklines (MUI X Charts) |
| **Resilience** | `ErrorBoundary` around every page: a crash shows a retry card instead of a blank screen |
| **Theme** | Light / dark / system, 6 brand presets, adjustable corner radius, all saved in localStorage |

## Folder structure

```
src/
├── App.jsx                 # all routes (lazy-loaded pages)
├── main.jsx                # entry
├── config/navigation.jsx   # sidebar menu: one place to add pages
├── theme/
│   ├── tokens.js           # colours, fonts, layout sizes (edit here first)
│   ├── index.js            # createAppTheme({ mode, preset, radius })
│   └── components.js       # global MUI component overrides
├── context/                # Settings (theme), Notification (toasts), Loader
├── layouts/                # MainLayout, AuthLayout
├── components/
│   ├── layout/             # Sidebar, Topbar
│   ├── common/             # PageHeader, StatCard, StatusChip, UserAvatar, Toast,
│   │                       # LoadingSpinner, PasswordField, PasswordStrength,
│   │                       # ChangePasswordForm, Logo, misc (SectionCard, SearchField,
│   │                       # EmptyState, ConfirmDialog)
│   ├── data/DataTable.jsx
│   └── charts/Charts.jsx
├── pages/                  # one file (or folder) per screen
├── services/api.js         # API layer (mock now, real backend later)
├── data/mock.js            # all dummy data
├── hooks/                  # useLocalStorage, useDebounce, useAsync
└── utils/                  # format helpers, password rules
```

`@/` is an alias for `src/`.

## Common tasks

**Add a page**
1. Create `src/pages/Reports.jsx` (start from any page, using `PageHeader` + `SectionCard`).
2. Add a route in `App.jsx`: `<Route path="reports" element={<Reports />} />`.
3. Add a menu item in `config/navigation.jsx`.

**Rebrand**
- Colours: edit `colorPresets` / `semantic` / `neutral` in `theme/tokens.js`, or change the default `preset` in `context/SettingsContext.jsx`.
- Logo: replace the SVG in `components/common/Logo.jsx` (used by the sidebar, auth pages, 404 and loader).
- Font: install it (e.g. `@fontsource/inter`), import it in `main.jsx`, and set `fontFamily` in `tokens.js`.

**Show a toast**
```jsx
const notify = useNotify();
notify('Saved!');                                    // success
notify('Upload failed', 'error');                    // error | warning | info
notify('Done', 'success', { title: 'Custom title' });
```

**Push an app notification (bell + inbox)**
```jsx
const { add } = useInbox();
add({ title: 'New order', body: 'Emma ordered 2 items', type: 'success', category: 'Orders', link: '/orders' });
```
Replace the seed list in `context/InboxContext.jsx` with an API call or websocket when you have a backend.

**Block the screen while saving**
```jsx
const { withLoader } = useLoader();
await withLoader(api.save(data), 'Saving');
```

**Change the password policy**
Edit `PASSWORD_RULES` in `utils/password.js`. The checklist, strength bar and form validation all update automatically.

**Connect a real backend**
Set `VITE_API_URL` in a `.env` file (see `.env.example`). `services/api.js` then calls your API instead of the mock data. Add endpoints there, not inside pages.

## Notes
- The toast and loader are your designs rebuilt with MUI `sx` styling, so they follow light/dark mode and the brand colour automatically. No separate CSS files are needed.
- MUI v9 API conventions are used throughout (`slots` / `slotProps`, `Grid size={{…}}`).
