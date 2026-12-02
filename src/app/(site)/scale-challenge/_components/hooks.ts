'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

import { consultationLink } from '@/constants';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(cb: () => void): () => void {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}

/**
 * The media query is an external store, not React state: reading it through
 * useSyncExternalStore keeps the server snapshot false (no motion assumptions
 * during SSR) without the effect-then-setState cascade.
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

/** Campaign parameters carried from the landing URL onto the booking link. */
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_id'] as const;

// The query string never changes while the builder is open, so there is
// nothing to subscribe to.
const noSubscribe = () => () => {};

/**
 * The Calendly booking link with the visit's UTM parameters appended, so an
 * ad click stays attributed through to the booked call. The server renders
 * the bare link and the client fills the parameters in.
 */
export function useCalendlyHref(): string {
  const search = useSyncExternalStore(
    noSubscribe,
    () => window.location.search,
    () => '',
  );
  if (!search) return consultationLink;
  const from = new URLSearchParams(search);
  const url = new URL(consultationLink);
  for (const key of UTM_KEYS) {
    const value = from.get(key);
    if (value) url.searchParams.set(key, value);
  }
  return url.toString();
}

const COUNT_MS = 350;

/**
 * A number that travels to its new value instead of jumping: the one piece of
 * motion in the game, and it only runs in response to a click. Pass `from`
 * to make it count up on first paint. Reduced motion gets the finished number
 * at once.
 */
export function useCountTo(target: number, reduced: boolean, from: number = target): number {
  const [shown, setShown] = useState(from);
  const current = useRef(from);

  useEffect(() => {
    if (reduced) {
      current.current = target;
      return;
    }
    const from = current.current;
    if (from === target) return;
    const t0 = performance.now();
    let id = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / COUNT_MS);
      const value = from + (target - from) * (1 - Math.pow(1 - p, 3));
      current.current = value;
      setShown(value);
      if (p < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [target, reduced]);

  return reduced ? target : shown;
}
