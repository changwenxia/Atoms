import { useState } from 'react';
import { CONSENT, readConsent, saveConsent } from '../lib/analytics';
import { externalLinks } from '../lib/links';
import { useI18n } from '../lib/i18n';

export default function CookieBanner() {
  const { locale, t } = useI18n();
  const [visible, setVisible] = useState(() => !readConsent());
  if (!visible) return null;

  const choose = (value) => {
    saveConsent(value);
    setVisible(false);
  };

  return (
    <div role="dialog" aria-live="polite" aria-label={t.cookie.aria} className="fixed inset-x-3 bottom-3 z-50 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:max-w-md">
      <div className="rounded-2xl border border-ink-900/10 bg-surface p-5 shadow-2xl">
        <p className="text-sm font-semibold">{t.cookie.title}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">
          {t.cookie.bodyBefore}
          <a href={externalLinks(locale).privacy} target="_blank" rel="noopener noreferrer" className="mx-1 font-medium text-brand-600 underline-offset-2 hover:underline">
            {t.cookie.privacy}
          </a>
          {t.cookie.bodyAfter}
        </p>
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={() => choose(CONSENT.denied)} className="btn-outline flex-1 py-2">
            {t.cookie.deny}
          </button>
          <button type="button" onClick={() => choose(CONSENT.granted)} className="btn-primary flex-1 py-2">
            {t.cookie.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
