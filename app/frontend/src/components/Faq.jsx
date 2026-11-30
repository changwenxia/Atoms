import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { useI18n } from '../lib/i18n';

export default function Faq() {
  const { t } = useI18n();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-32 py-16 sm:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 id="faq-title" className="section-title">
            {t.faq.title}
          </h2>
          <p className="section-lead">{t.faq.lead}</p>
        </div>
        <ul className="divide-y divide-ink-900/10 border-y border-ink-900/10">
          {t.faq.items.map((faq, index) => {
            const open = openIndex === index;
            return (
              <li key={faq.q}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${index}`}
                    aria-expanded={open}
                    aria-controls={`faq-a-${index}`}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold sm:text-lg"
                  >
                    {faq.q}
                    {open ? <Minus className="h-5 w-5 shrink-0" aria-hidden="true" /> : <Plus className="h-5 w-5 shrink-0" aria-hidden="true" />}
                  </button>
                </h3>
                <div id={`faq-a-${index}`} role="region" aria-labelledby={`faq-q-${index}`} hidden={!open} className="pb-5 leading-relaxed text-ink-500">
                  {faq.a}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
