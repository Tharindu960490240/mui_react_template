import DashboardRounded from '@mui/icons-material/DashboardRounded';
import InsightsRounded from '@mui/icons-material/InsightsRounded';
import PeopleAltRounded from '@mui/icons-material/PeopleAltRounded';
import Inventory2Rounded from '@mui/icons-material/Inventory2Rounded';
import ReceiptLongRounded from '@mui/icons-material/ReceiptLongRounded';
import ViewKanbanRounded from '@mui/icons-material/ViewKanbanRounded';
import DynamicFormRounded from '@mui/icons-material/DynamicFormRounded';
import WidgetsRounded from '@mui/icons-material/WidgetsRounded';
import PersonRounded from '@mui/icons-material/PersonRounded';
import SettingsRounded from '@mui/icons-material/SettingsRounded';
import LockRounded from '@mui/icons-material/LockRounded';
import NotificationsRounded from '@mui/icons-material/NotificationsRounded';

/**
 * Sidebar menu. Add a page: create it, add a <Route> in App.jsx, add an entry here.
 * `children` creates a collapsible group; `badge` shows a counter (use 'unread' for the live notification count).
 */
const navigation = [
  {
    heading: 'Overview',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: <DashboardRounded /> },
      { label: 'Analytics', path: '/analytics', icon: <InsightsRounded /> },
    ],
  },
  {
    heading: 'Management',
    items: [
      { label: 'Users', path: '/users', icon: <PeopleAltRounded />, badge: 12 },
      { label: 'Products', path: '/products', icon: <Inventory2Rounded /> },
      { label: 'Orders', path: '/orders', icon: <ReceiptLongRounded />, badge: 4 },
      { label: 'Kanban', path: '/kanban', icon: <ViewKanbanRounded /> },
    ],
  },
  {
    heading: 'UI',
    items: [
      { label: 'Forms', path: '/forms', icon: <DynamicFormRounded /> },
      { label: 'Components', path: '/components', icon: <WidgetsRounded /> },
      {
        label: 'Authentication',
        icon: <LockRounded />,
        children: [
          { label: 'Sign in', path: '/auth/login' },
          { label: 'Sign up', path: '/auth/register' },
          { label: 'Forgot password', path: '/auth/forgot-password' },
          { label: '404 page', path: '/404' },
        ],
      },
    ],
  },
  {
    heading: 'Account',
    items: [
      { label: 'Profile', path: '/profile', icon: <PersonRounded /> },
      { label: 'Notifications', path: '/notifications', icon: <NotificationsRounded />, badge: 'unread' },
      { label: 'Settings', path: '/settings', icon: <SettingsRounded /> },
    ],
  },
];

export default navigation;
