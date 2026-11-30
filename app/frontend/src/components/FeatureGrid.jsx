import { Link } from 'react-router-dom';
import { ArrowRight, Database, Megaphone, Microscope, MousePointerClick, Plug, Search, Swords } from 'lucide-react';
import { FEATURE_ICONS } from '../content/site';
import { useI18n } from '../lib/i18n';
import { registerPath } from '../lib/links';

const ICONS = { Database, Megaphone, Microscope, MousePointerClick, Plug, Search, Swords };

export default function FeatureGrid() {
  const { locale, t } = useI18n();

  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-32 border-y border-ink-900/10 bg-paper py-16 text-white sm:py-24">
      <div className="container-page">
        <div className="max-w-2xl">
          <h2 id="features-title" className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {t.features.title}
          </h2>
          <p className="mt-4 text-base text-white/60 sm:text-lg">{t.features.lead}</p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((feature, index) => {
            const Icon = ICONS[FEATURE_ICONS[index]];
            return (
              <li
                key={feature.title}
                className={`flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-brand-500/60 ${
                  index === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-500/15 text-brand-200">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">{feature.desc}</p>
                <Link to={registerPath('', locale)} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-200 hover:text-white">
                  {feature.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
