import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { registerPath } from '../lib/links';
import { useI18n } from '../lib/i18n';

export default function Showcase() {
  const { locale, t } = useI18n();
  const items = t.showcase.items;
  const [activeId, setActiveId] = useState(items[0].id);
  const tabRefs = useRef([]);
  const active = items.find((item) => item.id === activeId) ?? items[0];

  const onKeyDown = (event, index) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + items.length) % items.length;
    setActiveId(items[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="showcase" className="scroll-mt-32 bg-paper py-16 sm:py-24">
      <div className="container-page">
        <div className="text-center">
          <h2 className="section-title">{t.showcase.title}</h2>
          <p className="section-lead">{t.showcase.lead}</p>
        </div>

        <div role="tablist" aria-label={t.showcase.tabsLabel} className="no-scrollbar -mx-4 mt-10 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {items.map((item, index) => {
            const selected = item.id === active.id;
            return (
              <button
                key={item.id}
                ref={(el) => (tabRefs.current[index] = el)}
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={selected}
                aria-controls="showcase-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(item.id)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                  selected ? 'bg-ink-900 text-canvas' : 'bg-surface text-ink-700 hover:bg-ink-900/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div id="showcase-panel" role="tabpanel" aria-labelledby={`tab-${active.id}`} className="mt-8 grid items-center gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="overflow-hidden rounded-2xl border border-ink-900/10 bg-surface shadow-xl">
            <div className="flex items-center gap-1.5 border-b border-ink-900/5 px-4 py-2.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <img
              key={active.id}
              src={active.image}
              alt={t.showcase.alt(active.label)}
              width="1280"
              height="800"
              className="aspect-[16/10] w-full object-cover"
              fetchpriority={active.id === items[0].id ? 'high' : 'auto'}
            />
          </div>
          <div>
            <h3 className="text-2xl font-semibold">{active.label}</h3>
            <p className="mt-3 text-ink-500">{active.desc}</p>
            <p className="mt-6 rounded-2xl bg-surface p-4 text-sm leading-relaxed text-ink-700">
              <span className="mb-1 block font-mono text-xs text-brand-600">{t.showcase.promptLabel}</span>
              {active.prompt}
            </p>
            <Link to={registerPath(active.prompt, locale)} className="btn-primary mt-6">
              {t.showcase.cta(active.label)}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
