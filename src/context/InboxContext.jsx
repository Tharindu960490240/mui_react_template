import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { notifications as seed } from '@/data/mock';

/**
 * App notifications (the bell + /notifications page) share this one list,
 * so reading or deleting in one place updates the other.
 * Not to be confused with toasts (useNotify), which are short-lived pop-ups.
 *
 * Swap `seed` for an API call / websocket subscription when you have a backend.
 */
const InboxContext = createContext(null);

export function InboxProvider({ children }) {
  const [items, setItems] = useState(seed);

  const markRead = useCallback((id, read = true) => setItems((all) => all.map((n) => (n.id === id ? { ...n, unread: !read } : n))), []);
  const markAllRead = useCallback(() => setItems((all) => all.map((n) => ({ ...n, unread: false }))), []);
  const remove = useCallback((ids) => {
    const list = [].concat(ids);
    setItems((all) => all.filter((n) => !list.includes(n.id)));
  }, []);
  const clearAll = useCallback(() => setItems([]), []);
  const add = useCallback(
    (n) => setItems((all) => [{ id: Date.now(), unread: true, type: 'info', category: 'General', createdAt: new Date().toISOString(), ...n }, ...all]),
    [],
  );

  const value = useMemo(
    () => ({ items, unreadCount: items.filter((n) => n.unread).length, markRead, markAllRead, remove, clearAll, add }),
    [items, markRead, markAllRead, remove, clearAll, add],
  );

  return <InboxContext.Provider value={value}>{children}</InboxContext.Provider>;
}

export function useInbox() {
  const ctx = useContext(InboxContext);
  if (!ctx) throw new Error('useInbox must be used inside <InboxProvider>');
  return ctx;
}
