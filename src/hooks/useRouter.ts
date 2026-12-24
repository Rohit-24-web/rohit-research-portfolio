import { useEffect, useState, useCallback } from 'react';

export interface ParsedRoute {
  pathname: string;
  hash: string;
  kind: 'home' | 'project' | 'research' | 'note' | 'not-found';
  slug?: string;
}

export function normalizePathname(raw: string): string {
  if (!raw || raw === '/') return '/';
  const cleaned = raw.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function parseRoute(pathname: string, hash = ''): ParsedRoute {
  const normalized = normalizePathname(pathname);

  if (normalized === '/') {
    return { pathname: '/', hash, kind: 'home' };
  }

  if (normalized === '/research') {
    return { pathname: '/research', hash, kind: 'research' };
  }

  const projectMatch = normalized.match(/^\/projects\/([a-z0-9-]+)$/i);
  if (projectMatch && projectMatch[1]) {
    return { pathname: normalized, hash, kind: 'project', slug: projectMatch[1].toLowerCase() };
  }

  const noteMatch = normalized.match(/^\/notes\/([a-z0-9-]+)$/i);
  if (noteMatch && noteMatch[1]) {
    return { pathname: normalized, hash, kind: 'note', slug: noteMatch[1].toLowerCase() };
  }

  return { pathname: normalized, hash, kind: 'not-found' };
}

export function useRouter() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    parseRoute(window.location.pathname, window.location.hash),
  );

  useEffect(() => {
    const handlePop = () => {
      setRoute(parseRoute(window.location.pathname, window.location.hash));
    };
    window.addEventListener('popstate', handlePop);
    window.addEventListener('hashchange', handlePop);
    return () => {
      window.removeEventListener('popstate', handlePop);
      window.removeEventListener('hashchange', handlePop);
    };
  }, []);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    const nextPath = normalizePathname(url.pathname);
    const nextHash = url.hash;
    const currentFull = `${normalizePathname(window.location.pathname)}${window.location.hash}`;
    const targetFull = `${nextPath}${nextHash}`;

    if (currentFull !== targetFull) {
      window.history.pushState({}, '', `${nextPath}${nextHash}`);
      setRoute(parseRoute(nextPath, nextHash));
    }

    if (nextHash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(nextHash.slice(1));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return { route, navigate };
}
