import { Link } from 'react-router-dom';
import { Logo } from './Header';
import LanguageSwitcher from './LanguageSwitcher';
import { externalLinks, homePath, registerPath } from '../lib/links';
import { useI18n } from '../lib/i18n';

/** Link keys map to `footer.links` labels; `hash` links point into the localized homepage, others resolve through externalLinks(). */
const COLUMNS = [
  { key: 'product', links: [{ key: 'features', hash: '#features' }, { key: 'showcase', hash: '#showcase' }, { key: 'pricing', hash: '#pricing' }, { key: 'templates' }] },
  { key: 'resources', links: [{ key: 'blog' }, { key: 'help' }, { key: 'faq', hash: '#faq' }] },
  { key: 'community', links: [{ key: 'discord' }, { key: 'github' }, { key: 'x' }, { key: 'reddit' }] },
  { key: 'legal', links: [{ key: 'privacy' }, { key: 'terms' }] },
];

export default function Footer() {
  const { locale, t } = useI18n();
  const external = externalLinks(locale);

  return (
    <footer className="border-t border-ink-900/10 bg-surface">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.2fr_2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-ink-500">{t.footer.tagline}</p>
          <Link to={registerPath('', locale)} className="btn-primary mt-6">
            {t.footer.signup}
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {COLUMNS.map((col) => (
            <nav key={col.key} aria-label={t.footer.columns[col.key]}>
              <p className="text-sm font-semibold">{t.footer.columns[col.key]}</p>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => {
                  const isExternal = !link.hash;
                  return (
                    <li key={link.key}>
                      <a
                        href={isExternal ? external[link.key] : `${homePath(locale)}${link.hash}`}
                        className="text-sm text-ink-500 hover:text-ink-900"
                        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {t.footer.links[link.key]}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-ink-900/5">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-4">
          <p className="text-xs text-ink-500">
            © {new Date().getFullYear()} Atoms. {t.footer.rights}
          </p>
          <LanguageSwitcher className="-mr-3" />
        </div>
      </div>
    </footer>
  );
}
