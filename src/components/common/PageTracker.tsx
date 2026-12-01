import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import apiClient from '../../services/apiClient';

const VISITOR_KEY = 'dedibor_visitor_id';

function getOrCreateVisitorId(): string {
  try {
    const existing = localStorage.getItem(VISITOR_KEY);
    if (existing) return existing;
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(VISITOR_KEY, generated);
    return generated;
  } catch {
    return `${Date.now()}`;
  }
}

/**
 * Automatically records public page visits for the Admin Analytics menu.
 */
export const PageTracker: React.FC = () => {
  const { pathname } = useLocation();
  const lastTrackedRef = useRef<{ path: string; time: number } | null>(null);

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;

    const now = Date.now();
    if (
      lastTrackedRef.current &&
      lastTrackedRef.current.path === pathname &&
      now - lastTrackedRef.current.time < 2000
    ) {
      return;
    }
    lastTrackedRef.current = { path: pathname, time: now };

    apiClient
      .post('/public/track', {
        path: pathname,
        visitor_id: getOrCreateVisitorId(),
        referrer: document.referrer || undefined,
      })
      .catch(() => {
        // Ignore tracking errors so user experience is never interrupted
      });
  }, [pathname]);

  return null;
};
