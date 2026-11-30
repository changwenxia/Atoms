import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import AuthCallback from './pages/AuthCallback';
import CookieBanner from './components/CookieBanner';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { I18nProvider, isLocale, useI18n } from './lib/i18n';
import { takePendingPrompt } from './lib/pendingPrompt';
import { homePath, registerPath } from './lib/links';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

/** After the login callback lands on "/", bring the user back to the idea they started with. */
function PendingPromptRedirect() {
  const { user, loading } = useAuth();
  const { locale } = useI18n();
  const navigate = useNavigate();
  useEffect(() => {
    if (loading || !user) return;
    const prompt = takePendingPrompt();
    if (prompt) navigate(registerPath(prompt, locale), { replace: true });
  }, [loading, user, locale, navigate]);
  return null;
}

/** Redirects legacy or language-less URLs to the localized route, keeping query and hash. */
function LocalizedRedirect({ to }) {
  const { locale } = useI18n();
  const { search, hash } = useLocation();
  const params = new URLSearchParams(search);
  params.delete('lang');
  const query = params.toString();
  return <Navigate to={`${to(locale)}${query ? `?${query}` : ''}${hash}`} replace />;
}

/** Validates the :lang segment and keeps the active language in sync with the URL. */
function LocaleRoute({ children }) {
  const { lang } = useParams();
  const { locale, setLocale } = useI18n();
  const valid = isLocale(lang);
  useEffect(() => {
    if (valid && lang !== locale) setLocale(lang);
  }, [valid, lang, locale, setLocale]);
  if (!valid) return <LocalizedRedirect to={homePath} />;
  return lang === locale ? children : null;
}

export default function App() {
  return (
    <I18nProvider>
      <AuthProvider>
        <BrowserRouter>
          <ScrollManager />
          <PendingPromptRedirect />
          <Routes>
            <Route path="/:lang/homepage" element={<LocaleRoute><Home /></LocaleRoute>} />
            <Route path="/:lang/register" element={<LocaleRoute><Register /></LocaleRoute>} />
            <Route path="/:lang" element={<LocaleRoute><Navigate to="homepage" replace /></LocaleRoute>} />
            <Route path="/auth/callback" element={<AuthCallback />} />
            <Route path="/register" element={<LocalizedRedirect to={(l) => registerPath('', l)} />} />
            <Route path="*" element={<LocalizedRedirect to={homePath} />} />
          </Routes>
          <CookieBanner />
        </BrowserRouter>
      </AuthProvider>
    </I18nProvider>
  );
}
