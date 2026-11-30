import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronDown } from 'lucide-react';
import { ANNUAL_DISCOUNT, PLAN_ORDER, PLAN_PRICING } from '../content/site';
import { externalLinks, registerPath } from '../lib/links';
import { useI18n } from '../lib/i18n';

function priceFor(pricing, creditIndex, annual) {
  const multiplier = pricing.credits ? pricing.credits[creditIndex] / pricing.credits[0] : 1;
  const base = pricing.monthly * multiplier;
  return { now: annual ? base * ANNUAL_DISCOUNT : base, original: base };
}

function PlanCard({ id, annual }) {
  const { locale, t } = useI18n();
  const copy = t.pricing.plans[id];
  const pricing = PLAN_PRICING[id];
  const [creditIndex, setCreditIndex] = useState(0);
  const isEnterprise = pricing.monthly === undefined;
  const price = isEnterprise ? null : priceFor(pricing, creditIndex, annual);
  const selectId = `credits-${id}`;

  return (
    <li
      className={`relative flex flex-col rounded-3xl border p-6 ${
        pricing.highlight ? 'border-brand-500 bg-surface shadow-[0_20px_60px_-30px_rgba(66,103,255,0.6)]' : 'border-ink-900/10 bg-surface'
      }`}
    >
      {pricing.highlight && (
        <span className="absolute -top-3 left-6 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">{t.pricing.popular}</span>
      )}
      <h3 className="text-lg font-semibold">{copy.name}</h3>
      <p className="mt-1 text-sm text-ink-500">{copy.tagline}</p>

      <div className="mt-6 min-h-[64px]">
        {isEnterprise ? (
          <p className="text-3xl font-semibold">{t.pricing.custom}</p>
        ) : (
          <>
            <p className="flex items-baseline gap-2">
              <span className="text-4xl font-semibold tabular-nums">${price.now}</span>
              <span className="text-sm text-ink-500">{t.pricing.perMonth}</span>
              {annual && price.original > 0 && <span className="text-sm text-ink-300 line-through">${price.original}</span>}
            </p>
            {price.original > 0 && (
              <p className="mt-1 text-xs text-ink-500">{annual ? t.pricing.billedAnnually(price.now * 12) : t.pricing.billedMonthly}</p>
            )}
          </>
        )}
      </div>

      {pricing.credits ? (
        <div className="mt-5">
          <label htmlFor={selectId} className="text-xs font-medium text-ink-500">
            {t.pricing.creditsLabel}
          </label>
          <div className="relative mt-1">
            <select
              id={selectId}
              value={creditIndex}
              onChange={(event) => setCreditIndex(Number(event.target.value))}
              className="soft-focus w-full appearance-none rounded-xl border border-ink-900/10 bg-paper px-3 py-2.5 pr-9 text-sm font-medium"
            >
              {pricing.credits.map((amount, index) => (
                <option key={amount} value={index}>
                  {t.pricing.creditsOption(amount.toLocaleString(t.meta.numberLocale))}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" aria-hidden="true" />
          </div>
        </div>
      ) : (
        copy.creditNote && <p className="mt-5 rounded-xl bg-paper px-3 py-2.5 text-sm font-medium">{copy.creditNote}</p>
      )}

      <ul className="mt-6 flex-1 space-y-2.5 text-sm">
        {copy.features.map((feature) => (
          <li key={feature} className="flex gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {isEnterprise ? (
        <a href={externalLinks(locale).pricing} target="_blank" rel="noopener noreferrer" className="btn-outline mt-8">
          {copy.cta}
        </a>
      ) : (
        <Link to={registerPath('', locale)} className={`${pricing.highlight ? 'btn-brand' : 'btn-primary'} mt-8`}>
          {copy.cta}
        </Link>
      )}
    </li>
  );
}

export default function Pricing() {
  const { t } = useI18n();
  const [annual, setAnnual] = useState(true);
  const [showUnits, setShowUnits] = useState(false);
  const cycles = [
    { value: false, label: t.pricing.monthly },
    { value: true, label: t.pricing.annual },
  ];

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-32 bg-paper py-16 sm:py-24">
      <div className="container-page">
        <div className="text-center">
          <h2 id="pricing-title" className="section-title">
            {t.pricing.title}
          </h2>
          <p className="section-lead">{t.pricing.lead}</p>

          <div role="radiogroup" aria-label={t.pricing.cycleLabel} className="mx-auto mt-8 inline-flex rounded-full border border-ink-900/10 bg-surface p-1">
            {cycles.map((option) => (
              <button
                key={String(option.value)}
                type="button"
                role="radio"
                aria-checked={annual === option.value}
                onClick={() => setAnnual(option.value)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  annual === option.value ? 'bg-ink-900 text-canvas' : 'text-ink-700 hover:text-ink-900'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PLAN_ORDER.map((id) => (
            <PlanCard key={id} id={id} annual={annual} />
          ))}
        </ul>

        <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-ink-900/10 bg-surface">
          <button
            type="button"
            aria-expanded={showUnits}
            aria-controls="unit-prices"
            onClick={() => setShowUnits((v) => !v)}
            className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold"
          >
            {t.pricing.unitsToggle}
            <ChevronDown className={`h-4 w-4 transition ${showUnits ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
          {showUnits && (
            <div id="unit-prices" className="border-t border-ink-900/5 px-5 pb-5 pt-3">
              <table className="w-full text-sm">
                <caption className="sr-only">{t.pricing.unitsCaption}</caption>
                <tbody>
                  {t.pricing.units.map((row) => (
                    <tr key={row.item} className="border-b border-ink-900/5 last:border-0">
                      <th scope="row" className="py-2.5 text-left font-normal text-ink-700">
                        {row.item}
                      </th>
                      <td className="py-2.5 text-right font-mono tabular-nums">{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-xs text-ink-500">{t.pricing.unitsNote}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
