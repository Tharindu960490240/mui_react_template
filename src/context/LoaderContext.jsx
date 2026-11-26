import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import LoadingSpinner from '@/components/common/LoadingSpinner';

const LoaderContext = createContext({ show: () => {}, hide: () => {}, withLoader: (p) => p });

/**
 * Global blocking loader.
 *   const { show, hide, withLoader } = useLoader();
 *   await withLoader(api.save(data), 'Saving');
 */
export function LoaderProvider({ children }) {
  const [state, setState] = useState({ count: 0, label: 'Loading' });

  const show = useCallback((label = 'Loading') => setState((s) => ({ count: s.count + 1, label })), []);
  const hide = useCallback(() => setState((s) => ({ ...s, count: Math.max(0, s.count - 1) })), []);
  const withLoader = useCallback(
    async (promise, label) => {
      show(label);
      try {
        return await promise;
      } finally {
        hide();
      }
    },
    [show, hide],
  );

  const value = useMemo(() => ({ show, hide, withLoader }), [show, hide, withLoader]);

  return (
    <LoaderContext.Provider value={value}>
      {children}
      <LoadingSpinner open={state.count > 0} label={state.label} />
    </LoaderContext.Provider>
  );
}

export const useLoader = () => useContext(LoaderContext);
