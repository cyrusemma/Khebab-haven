import { useSyncExternalStore } from 'react';

/** Hash routes, so the phone's back button and shared links work without any server setup. */
export type Route =
  | { page: 'menu' }
  | { page: 'checkout' }
  | { page: 'orders' }
  | { page: 'order'; id: string }
  | { page: 'staff'; section: 'orders' | 'menu' | 'sales' | 'settings' };

export function parseRoute(hash: string): Route {
  const [first, second] = hash.replace(/^#\/?/, '').split('/');
  if (first === 'checkout') return { page: 'checkout' };
  if (first === 'orders') return second ? { page: 'order', id: decodeURIComponent(second) } : { page: 'orders' };
  if (first === 'staff') {
    const section = second === 'menu' || second === 'sales' || second === 'settings' ? second : 'orders';
    return { page: 'staff', section };
  }
  return { page: 'menu' };
}

export function navigate(path: string, { replace = false } = {}) {
  if (replace) window.location.replace(`#${path}`);
  else window.location.hash = path;
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

export function useHash(): string {
  return useSyncExternalStore(subscribe, () => window.location.hash);
}
