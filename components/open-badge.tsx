"use client";
import { useEffect, useState } from 'react';
import { openingLabel, type OpeningHours } from '../lib/hours';

/** Neutral static output; browser refreshes in the business zone every minute. */
export function OpenBadge({ hours }: { hours: readonly OpeningHours[] }) {
  const timeZone = process.env.NEXT_PUBLIC_SITE_TIME_ZONE ?? '';
  const [label, setLabel] = useState('See opening hours');
  useEffect(() => {
    if (!timeZone || !hours.length) return;
    const update = () => setLabel(openingLabel(hours, timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours, timeZone]);

  if (!timeZone || !hours.length) return null;

  const isOpen = label.startsWith('Open now');
  return (
    <span className="inline-flex items-center gap-2 border border-line bg-surface px-3 py-1 font-mono text-xs font-semibold text-ink">
      <span
        className={`h-2 w-2 rounded-full ${isOpen ? 'bg-leaf' : 'bg-glow'}`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
