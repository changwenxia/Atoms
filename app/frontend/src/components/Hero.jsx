import PromptBox from './PromptBox';
import { useI18n } from '../lib/i18n';

export default function Hero() {
  const { t } = useI18n();
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-[520px] max-w-5xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(66,103,255,0.18),transparent_65%)]"
      />
      <div className="container-page relative pb-16 pt-14 text-center sm:pb-20 sm:pt-20 lg:pt-28">
        <h1 className="mx-auto max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
          {t.hero.titleLead}
          <span className="bg-gradient-to-r from-brand-500 to-violet-500 bg-clip-text text-transparent">{t.hero.titleAccent}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-ink-500 sm:text-xl">{t.hero.lead}</p>
        <div className="mx-auto mt-10 max-w-3xl">
          <PromptBox id="hero-prompt" showSuggestions />
        </div>
      </div>
    </section>
  );
}
