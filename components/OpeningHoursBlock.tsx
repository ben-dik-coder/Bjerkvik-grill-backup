import { OPENING_WEEK } from "@/lib/constants";

export function OpeningHoursBlock() {
  return (
    <div className="space-y-1.5">
      <p className="font-medium text-white/95">Åpningstider</p>
      <ul className="space-y-1 text-[13px] leading-snug text-white/75">
        {OPENING_WEEK.map((row) => (
          <li key={row.day} className="flex justify-between gap-6">
            <span className="text-white/55">{row.day}</span>
            <span className="text-right font-medium tabular-nums text-white/90">
              {row.hours}
            </span>
          </li>
        ))}
      </ul>
      <p className="text-[11px] text-white/45">
        Tider kan avvike på helligdager (f.eks. Kristi himmelfartsdag og
        grunnlovsdag).
      </p>
    </div>
  );
}
