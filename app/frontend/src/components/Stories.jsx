import { Fragment } from 'react';
import { useI18n } from '../lib/i18n';

export default function Stories() {
  const { t } = useI18n();
  const [firstLine, secondLine] = t.stories.titleLines;

  return (
    <section aria-labelledby="stories-title" className="py-16 sm:py-24">
      <div className="container-page">
        <div className="max-w-3xl">
          <h2 id="stories-title" className="section-title">
            <Fragment>
              {firstLine}
              <br className="hidden sm:block" /> {secondLine}
            </Fragment>
          </h2>
        </div>
        <div className="mt-12 space-y-14 sm:space-y-20">
          {t.stories.items.map((story, index) => (
            <article key={story.title} className="grid items-center gap-8 md:grid-cols-2 lg:gap-16">
              <div className={index % 2 ? 'md:order-2' : ''}>
                <span className="font-mono text-sm text-brand-600">0{index + 1}</span>
                <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">{story.title}</h3>
                <p className="mt-4 leading-relaxed text-ink-500 sm:text-lg">{story.desc}</p>
              </div>
              <div className="rounded-[1.75rem] bg-gradient-to-br from-brand-500 via-violet-500 to-fuchsia-400 p-3 shadow-xl sm:p-5">
                <div className="overflow-hidden rounded-2xl bg-surface shadow-lg">
                  <div className="flex items-center gap-1.5 border-b border-ink-900/10 bg-paper px-4 py-2.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <img src={story.image} alt="" width="1280" height="800" decoding="async" className="aspect-[16/10] w-full bg-paper object-cover" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
