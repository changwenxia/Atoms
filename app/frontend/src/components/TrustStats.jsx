import { useEffect, useRef, useState } from 'react';
import { BookOpen, Trophy } from 'lucide-react';
import { STAT_VALUES, TRUSTED_BY } from '../content/site';
import { externalLinks } from '../lib/links';
import { useI18n } from '../lib/i18n';

const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Visual count-up only; screen readers and no-JS states always get the final value. */
function CountUp({ value, suffix = '', display, numberLocale }) {
  const formatter = new Intl.NumberFormat(numberLocale);
  const finalText = display ?? `${formatter.format(value)}${suffix}`;
  const ref = useRef(null);
  const [text, setText] = useState(finalText);

  useEffect(() => {
    setText(finalText);
    const node = ref.current;
    if (!node || prefersReducedMotion() || !('IntersectionObserver' in window)) return undefined;
    const format = new Intl.NumberFormat(numberLocale);
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min(1, (now - start) / 1400);
          const eased = 1 - Math.pow(1 - progress, 3);
          setText(progress < 1 ? `${format.format(Math.round(value * eased))}${suffix}` : finalText);
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, suffix, finalText, numberLocale]);

  return (
    <>
      <span className="sr-only">{finalText}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {text}
      </span>
    </>
  );
}

export default function TrustStats() {
  const { locale, t } = useI18n();
  const links = externalLinks(locale);

  return (
    <section aria-labelledby="trust-title" className="py-16 sm:py-24">
      <div className="container-page">
        <h2 id="trust-title" className="section-title text-center">
          {t.trust.title}
        </h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STAT_VALUES.map((stat, index) => {
            const copy = t.trust.stats[index];
            return (
              <article key={copy.label} className="rounded-3xl border border-ink-900/10 p-6 sm:p-8">
                <p className="text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
                  <CountUp value={stat.value} suffix={stat.suffix} display={copy.display} numberLocale={t.meta.numberLocale} />
                </p>
                <p className="mt-2 text-ink-500">{copy.label}</p>
              </article>
            );
          })}

          <article className="rounded-3xl border border-ink-900/10 bg-paper p-6 text-white sm:col-span-2 sm:p-8">
            <div className="flex items-center gap-2 text-brand-200">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-semibold">{t.trust.papersTitle}</h3>
            </div>
            <ul className="mt-5 grid gap-2 text-sm text-white/80 sm:grid-cols-2">
              {t.trust.papers.map((paper) => (
                <li key={paper} className="rounded-xl bg-white/5 px-3 py-2">
                  {paper}
                </li>
              ))}
            </ul>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm font-semibold text-brand-200 hover:underline">
              {t.trust.githubCta}
            </a>
          </article>

          <article className="flex flex-col justify-between rounded-3xl bg-brand-500/15 p-6 sm:p-8">
            <div className="flex items-center gap-2 text-brand-700">
              <Trophy className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-semibold">{t.trust.phTitle}</h3>
            </div>
            <a href={links.youtube} target="_blank" rel="noopener noreferrer" className="mt-6 text-sm font-semibold text-brand-700 hover:underline">
              {t.trust.videoCta}
            </a>
          </article>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-ink-500">{t.trust.trustedLead}</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {TRUSTED_BY.map((name) => (
              <li key={name} className="text-base font-semibold text-ink-300 sm:text-lg">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
