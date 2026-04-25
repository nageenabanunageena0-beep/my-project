import { useEffect, useState } from "react";
import { events as baseEvents, type FestEvent } from "@/data/festData";

/**
 * Anchor time = when the very first event began. Persisted in localStorage so the
 * sequence keeps progressing across page reloads instead of restarting.
 */
const STORAGE_KEY = "festos:sequence-start";

const getAnchor = (): number => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return parseInt(raw, 10);
  } catch {
    /* ignore */
  }
  const now = Date.now();
  try {
    localStorage.setItem(STORAGE_KEY, String(now));
  } catch {
    /* ignore */
  }
  return now;
};

export interface LiveEvent extends FestEvent {
  /** 0–1 progress through the currently live event (0 if not live) */
  progress: number;
  /** seconds remaining if live, else 0 */
  secondsRemaining: number;
}

export const useEventStatuses = (): LiveEvent[] => {
  const [now, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const anchor = getAnchor();
  const ordered = [...baseEvents].sort((a, b) => a.order - b.order);

  // Build cumulative start offsets (ms) per event
  let cursor = 0;
  const schedule = ordered.map((e) => {
    const startsAt = anchor + cursor;
    const endsAt = startsAt + e.durationMinutes * 60_000;
    cursor += e.durationMinutes * 60_000;
    return { event: e, startsAt, endsAt };
  });

  return schedule.map(({ event, startsAt, endsAt }) => {
    let status: FestEvent["status"];
    let progress = 0;
    let secondsRemaining = 0;
    if (now >= endsAt) {
      status = "completed";
    } else if (now >= startsAt) {
      status = "live";
      progress = (now - startsAt) / (endsAt - startsAt);
      secondsRemaining = Math.max(0, Math.ceil((endsAt - now) / 1000));
    } else {
      status = "upcoming";
    }
    return { ...event, status, progress, secondsRemaining };
  });
};
