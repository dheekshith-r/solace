import { useEffect } from 'react';
import { AppState } from 'react-native';
import { fetchHealth } from '../../lib/api';
import { accessTokenStale, hasStoredSession, refreshSession, useSession } from './session';

const REFRESH_AHEAD_MS = 2 * 60 * 1000;

/** On every return to the foreground: wake the API, and renew a missing or soon-ending access token quietly. */
export function useResumeWarmup(): void {
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'active') return;
      void fetchHealth().catch(() => undefined);
      if (!accessTokenStale(useSession.getState().accessToken, REFRESH_AHEAD_MS)) return;
      void hasStoredSession()
        .then((has) => (has ? refreshSession() : undefined))
        .catch(() => undefined);
    });
    return () => sub.remove();
  }, []);
}
