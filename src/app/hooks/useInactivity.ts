/**
 * Inactivity detection hook
 * Detects when user is inactive for a specified duration
 */

import { useState, useEffect, useCallback } from 'react';

export function useInactivity(timeoutMs: number = 180000) {
  const [isInactive, setIsInactive] = useState(false);
  const [lastActivity, setLastActivity] = useState(Date.now());

  const recordActivity = useCallback(() => {
    setLastActivity(Date.now());
    setIsInactive(false);
  }, []);

  useEffect(() => {
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];

    const handleActivity = () => {
      recordActivity();
    };

    events.forEach(event => {
      document.addEventListener(event, handleActivity);
    });

    const interval = setInterval(() => {
      const elapsed = Date.now() - lastActivity;
      if (elapsed >= timeoutMs) {
        setIsInactive(true);
      }
    }, 1000);

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleActivity);
      });
      clearInterval(interval);
    };
  }, [lastActivity, timeoutMs, recordActivity]);

  return { isInactive, recordActivity };
}
