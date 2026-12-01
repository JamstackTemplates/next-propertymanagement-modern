import { business } from '../content/business';
import { TimeZoneNote } from './time-zone-note';

export function OfficeHours({ className }: { className: string }) {
  if (!business.hours.length) return null;

  return (
    <div className={className}>
      <dl className="divide-y divide-line font-mono">
        {business.hours.map(({ day, opens, closes }) => (
          <div key={day} className="flex justify-between gap-3 py-1.5">
            <dt className="text-muted">{day}</dt>
            <dd className="font-semibold text-ink">{opens && closes ? `${opens}–${closes}` : 'Closed'}</dd>
          </div>
        ))}
      </dl>
      <TimeZoneNote />
    </div>
  );
}
