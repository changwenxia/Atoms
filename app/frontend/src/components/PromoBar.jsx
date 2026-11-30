import { useEffect, useState } from 'react';
import { ArrowRight, Sparkles, X } from 'lucide-react';
import { PROMO_ENDS_AT } from '../content/site';
import { useI18n } from '../lib/i18n';

const END = new Date(PROMO_ENDS_AT).getTime();
const UNIT_SIZES = [86400000, 3600000, 60000, 1000];

function split(ms) {
  let rest = Math.max(0, ms);
  return UNIT_SIZES.map((size) => {
    const amount = Math.floor(rest / size);
    rest -= amount * size;
    return amount;
  });
}

function TimeCell({ value, unit }) {
  return (
    <span className="flex items-baseline gap-1">
      <span className="grid h-7 min-w-[2rem] place-items-center overflow-hidden rounded-md bg-white/10 px-1 font-mono text-sm font-semibold tabular-nums text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ring-1 ring-white/10 sm:h-8 sm:min-w-[2.25rem] sm:text-base">
        <span key={value} className="block motion-safe:animate-[tick_0.35s_ease-out]">
          {String(value).padStart(2, '0')}
        </span>
      </span>
      <span className="text-[11px] text-white/60 sm:text-xs">{unit}</span>
    </span>
  );
}

export default function PromoBar() {
  const { t } = useI18n();
  const [now, setNow] = useState(() => Date.now());
  const [dismissed, setDismissed] = useState(false);
  const remaining = END - now;

  useEffect(() => {
    if (remaining <= 0 || dismissed) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [remaining, dismissed]);

  if (remaining <= 0 || dismissed) return null;
  const parts = split(remaining);
  const spoken = parts.map((amount, index) => `${amount}${t.promo.units[index]}`).join(' ');

  return (
    <section
      aria-label={`${t.promo.label}: ${t.promo.title}`}
      className="relative overflow-hidden border-b border-white/10 bg-gradient-to-r from-[#1b2a8f] via-[#4a2bb8] to-[#8a2fa8] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_-40%,rgba(255,255,255,0.25),transparent_45%)]"
      />
      <div className="container-page relative flex items-center justify-center gap-3 py-2 pr-10 sm:gap-5">
        <p className="flex shrink-0 items-center gap-2 text-xs font-semibold sm:text-sm">
          <Sparkles className="h-4 w-4 text-amber-300" aria-hidden="true" />
          <span className="sm:hidden">{t.promo.short}</span>
          <span className="hidden sm:inline">
            <span className="mr-2 rounded-full bg-amber-300 px-2 py-0.5 text-[11px] font-bold text-[#1b1b1b]">{t.promo.label}</span>
            {t.promo.title}
          </span>
        </p>

        <div role="timer" aria-live="off" aria-label={`${t.promo.remaining} ${spoken}`} className="flex items-center gap-1.5 sm:gap-2">
          <span className="hidden text-xs text-white/70 md:inline" aria-hidden="true">
            {t.promo.remaining}
          </span>
          <span className="flex items-center gap-1.5 sm:gap-2" aria-hidden="true">
            {parts.map((amount, index) => (
              <TimeCell key={t.promo.units[index]} value={amount} unit={t.promo.units[index]} />
            ))}
          </span>
        </div>

        <a
          href="#pricing"
          className="hidden shrink-0 items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#2a1f7a] shadow-sm transition hover:bg-amber-200 sm:inline-flex sm:text-sm"
        >
          {t.promo.cta}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-white/70 transition hover:bg-white/10 hover:text-white"
        aria-label={t.promo.close}
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </section>
  );
}
