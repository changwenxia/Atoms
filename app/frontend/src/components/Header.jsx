import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { externalLinks, homePath, registerPath } from '../lib/links';
import { useI18n } from '../lib/i18n';
import { useAuth } from '../contexts/AuthContext';
import { savePendingPrompt } from '../lib/pendingPrompt';
import LanguageSwitcher from './LanguageSwitcher';

function resolve(href, onHome, links, locale) {
  if (links[href]) return { href: links[href], external: true };
  return { href: onHome ? href : `${homePath(locale)}${href}`, external: false };
}

function MenuLink({ item, onHome, links, onNavigate, className }) {
  const { locale } = useI18n();
  const { href, external } = resolve(item.href, onHome, links, locale);
  return (
    <a
      href={href}
      onClick={onNavigate}
      className={className}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span className="block text-sm font-semibold text-ink-900">{item.label}</span>
      <span className="mt-0.5 block text-xs text-ink-500">{item.desc}</span>
    </a>
  );
}

export function Logo() {
  const { locale, t } = useI18n();
  return (
    <Link to={homePath(locale)} className="flex items-center gap-2" aria-label={t.nav.home}>
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink-900 font-mono text-sm font-medium text-canvas">A</span>
      <span className="text-lg font-semibold tracking-tight">Atoms</span>
    </Link>
  );
}

export default function Header({ onHome = true, sticky = true }) {
  const { locale, t } = useI18n();
  const links = externalLinks(locale);
  const [openMenu, setOpenMenu] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const navRef = useRef(null);
  const { user, loading, login, logout } = useAuth();
  const userLabel = user?.name || user?.email || t.nav.userFallback;
  const pricingHref = onHome ? '#pricing' : `${homePath(locale)}#pricing`;
  const signupPath = registerPath('', locale);

  const handleLogin = () => {
    savePendingPrompt('');
    login();
  };

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setDrawer(false);
      }
    };
    const onClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) setOpenMenu(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawer]);

  const close = () => {
    setOpenMenu(null);
    setDrawer(false);
  };

  return (
    <header className={`${sticky ? 'sticky top-0 z-40' : 'relative'} border-b border-ink-900/5 bg-canvas/80 backdrop-blur`}>
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav ref={navRef} aria-label={t.nav.main} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            <li>
              <a href={links.templates} target="_blank" rel="noopener noreferrer" className="rounded-full px-3 py-2 text-sm text-ink-700 hover:bg-paper">
                {t.nav.templates}
              </a>
            </li>
            {t.menus.map((menu, index) => {
              const isOpen = openMenu === index;
              return (
                <li key={menu.label} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`menu-${index}`}
                    onClick={() => setOpenMenu(isOpen ? null : index)}
                    className="flex items-center gap-1 rounded-full px-3 py-2 text-sm text-ink-700 hover:bg-paper"
                  >
                    {menu.label}
                    <ChevronDown className={`h-4 w-4 transition ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                  {isOpen && (
                    <div id={`menu-${index}`} className="absolute left-0 top-full mt-2 w-72 rounded-2xl border border-ink-900/10 bg-surface p-2 shadow-xl">
                      {menu.items.map((item) => (
                        <MenuLink key={item.label} item={item} onHome={onHome} links={links} onNavigate={close} className="block rounded-xl px-3 py-2.5 hover:bg-paper" />
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
            <li>
              <a href={pricingHref} className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-ink-700 hover:bg-paper">
                {t.nav.pricing}
                <span className="rounded-full bg-brand-500/15 px-1.5 py-0.5 text-[11px] font-semibold text-brand-600">{t.nav.pricingBadge}</span>
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <LanguageSwitcher />
          {loading ? (
            <span className="hidden h-9 w-28 animate-pulse rounded-full bg-paper sm:block" aria-hidden="true" />
          ) : user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-500 text-sm font-semibold text-white" aria-hidden="true">
                {userLabel.charAt(0).toUpperCase()}
              </span>
              <span className="max-w-[10rem] truncate text-sm text-ink-700" title={userLabel}>
                {userLabel}
              </span>
              <button type="button" onClick={logout} className="btn-outline px-3 py-1.5">
                {t.nav.logout}
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={handleLogin}
                className="hidden rounded-full px-3 py-2 text-sm font-medium text-ink-700 hover:bg-paper sm:inline-flex"
              >
                {t.nav.login}
              </button>
              <Link to={signupPath} className="btn-primary hidden px-4 py-2 sm:inline-flex">
                {t.nav.signup}
              </Link>
            </>
          )}
          <button
            type="button"
            className="rounded-full p-2 text-ink-900 hover:bg-paper lg:hidden"
            aria-label={drawer ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={drawer}
            aria-controls="mobile-drawer"
            onClick={() => setDrawer((v) => !v)}
          >
            {drawer ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {drawer && (
        <div
          id="mobile-drawer"
          className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-7rem)] overflow-y-auto border-b border-ink-900/10 bg-surface shadow-2xl lg:hidden"
        >
          <nav aria-label={t.nav.mobile} className="container-page space-y-6 py-6">
            {t.menus.map((menu) => (
              <div key={menu.label}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-500">{menu.label}</p>
                <div className="grid gap-1 sm:grid-cols-2">
                  {menu.items.map((item) => (
                    <MenuLink key={item.label} item={item} onHome={onHome} links={links} onNavigate={close} className="block rounded-xl px-3 py-2.5 hover:bg-paper" />
                  ))}
                </div>
              </div>
            ))}
            <div className="flex flex-col gap-3 border-t border-ink-900/10 pt-6 sm:flex-row">
              <a href={pricingHref} onClick={close} className="btn-outline">
                {t.nav.viewPricing}
              </a>
              {!loading &&
                (user ? (
                  <button type="button" onClick={logout} className="btn-outline">
                    {t.nav.logout} ({userLabel})
                  </button>
                ) : (
                  <button type="button" onClick={handleLogin} className="btn-outline">
                    {t.nav.loginExisting}
                  </button>
                ))}
              <Link to={signupPath} onClick={close} className="btn-primary">
                {t.nav.signup}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
