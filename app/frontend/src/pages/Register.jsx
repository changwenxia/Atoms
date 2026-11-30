import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Copy, ExternalLink, LogIn } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useAuth } from '../contexts/AuthContext';
import { MAX_PROMPT_LENGTH, PROMPT_PARAM, atomsBuildUrl } from '../lib/links';
import { savePendingPrompt } from '../lib/pendingPrompt';
import { trackEvent } from '../lib/analytics';
import { useI18n } from '../lib/i18n';

export default function Register() {
  const { locale, t } = useI18n();
  const copy = t.register;
  const [params, setParams] = useSearchParams();
  const [prompt, setPrompt] = useState(() => (params.get(PROMPT_PARAM) || '').slice(0, MAX_PROMPT_LENGTH));
  const [copied, setCopied] = useState(false);
  const { user, loading, login } = useAuth();
  const userLabel = user?.name || user?.email || t.nav.userFallback;
  const hasPrompt = Boolean(prompt.trim());

  useEffect(() => {
    document.title = copy.docTitle;
  }, [copy]);

  const updatePrompt = (value) => {
    setPrompt(value);
    setParams(value.trim() ? { [PROMPT_PARAM]: value } : {}, { replace: true });
  };

  const startLogin = () => {
    savePendingPrompt(prompt);
    trackEvent('login_start', { source: 'register', has_prompt: hasPrompt });
    login();
  };

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <Header onHome={false} />
      <main className="bg-paper py-12 sm:py-20">
        <div className="container-page max-w-2xl">
          <div className="rounded-[2rem] border border-ink-900/10 bg-surface p-6 shadow-sm sm:p-10">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{user ? copy.titleUser : copy.titleGuest}</h1>
            <p className="mt-3 text-ink-500">{user ? copy.leadUser(userLabel) : copy.leadGuest}</p>

            <label htmlFor="register-prompt" className="mt-8 block text-sm font-semibold">
              {copy.promptLabel}
            </label>
            <textarea
              id="register-prompt"
              rows={5}
              maxLength={MAX_PROMPT_LENGTH}
              value={prompt}
              onChange={(event) => updatePrompt(event.target.value)}
              placeholder={t.hero.placeholder}
              className="soft-focus mt-2 w-full resize-y rounded-2xl border border-ink-900/10 bg-paper p-4 leading-relaxed outline-none placeholder:text-ink-300"
            />
            <div className="mt-2 flex items-center justify-between text-xs text-ink-500">
              <span>{hasPrompt ? copy.hintWithPrompt : copy.hintEmpty}</span>
              <span className="tabular-nums">
                {prompt.length} / {MAX_PROMPT_LENGTH}
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {loading ? (
                <span className="btn-brand flex-1 py-3 opacity-60" aria-busy="true">
                  {copy.checking}
                </span>
              ) : user ? (
                <a
                  href={atomsBuildUrl(prompt, locale)}
                  onClick={() => trackEvent('build_redirect', { has_prompt: hasPrompt })}
                  className="btn-brand flex-1 py-3"
                >
                  {copy.goBuild}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <button type="button" onClick={startLogin} className="btn-brand flex-1 py-3">
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  {copy.loginCta}
                </button>
              )}
              <button type="button" onClick={copyPrompt} disabled={!hasPrompt} className="btn-outline py-3">
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {copied ? copy.copied : copy.copy}
              </button>
            </div>
            {!loading && !user && <p className="mt-6 text-center text-sm text-ink-500">{copy.sameEntry}</p>}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
