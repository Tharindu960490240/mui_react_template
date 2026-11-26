import { createContext, useCallback, useContext, useState } from 'react';
import Toast from '@/components/common/Toast';

const NotificationContext = createContext(() => {});

/**
 * Global toasts.
 *   const notify = useNotify();
 *   notify('Profile saved');                                  // success
 *   notify('Upload failed', 'error');
 *   notify('Heads up', 'warning', { title: 'Custom title' });
 */
export function NotificationProvider({ children }) {
  const [toast, setToast] = useState({ open: false, key: 0, message: '', severity: 'success' });

  const notify = useCallback((message, severity = 'success', options = {}) => {
    // new key re-mounts the toast so the progress bar restarts for each message
    setToast({ open: true, key: Date.now(), message, severity, ...options });
  }, []);

  const { key: _key, ...toastProps } = toast;

  return (
    <NotificationContext.Provider value={notify}>
      {children}
      <Toast key={toast.key} {...toastProps} onClose={() => setToast((t) => ({ ...t, open: false }))} />
    </NotificationContext.Provider>
  );
}

export const useNotify = () => useContext(NotificationContext);
