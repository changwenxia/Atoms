import { Globe } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { isLocale, useI18n } from '../lib/i18n';

const LOCALE_HTML_LANG = { zh: 'zh-CN', en: 'en' };

export default function LanguageSwitcher({ className = '' }) {
  const { locale, setLocale, t } = useI18n();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const next = locale === 'zh' ? 'en' : 'zh';

  const switchLanguage = () => {
    setLocale(next);
    const segments = pathname.split('/');
    if (isLocale(segments[1])) {
      segments[1] = next;
      navigate(`${segments.join('/')}${search}${hash}`, { replace: true });
    }
  };

  return (
    <button
      type="button"
      onClick={switchLanguage}
      aria-label={t.switchTo.aria}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-ink-700 transition hover:bg-paper hover:text-ink-900 ${className}`}
    >
      <Globe className="h-4 w-4" aria-hidden="true" />
      <span lang={LOCALE_HTML_LANG[next]}>{t.switchTo.label}</span>
    </button>
  );
}
