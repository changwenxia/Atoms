import { useEffect } from 'react';
import PromoBar from '../components/PromoBar';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Showcase from '../components/Showcase';
import TrustStats from '../components/TrustStats';
import AgentMarquee from '../components/AgentMarquee';
import Stories from '../components/Stories';
import FeatureGrid from '../components/FeatureGrid';
import Testimonial from '../components/Testimonial';
import Pricing from '../components/Pricing';
import Faq from '../components/Faq';
import PromptBox from '../components/PromptBox';
import Footer from '../components/Footer';
import { useI18n } from '../lib/i18n';

export default function Home() {
  const { t } = useI18n();

  useEffect(() => {
    document.title = t.meta.title;
  }, [t]);

  return (
    <>
      <div className="sticky top-0 z-40">
        <PromoBar />
        <Header sticky={false} />
      </div>
      <main>
        <Hero />
        <Showcase />
        <TrustStats />
        <AgentMarquee />
        <Stories />
        <FeatureGrid />
        <Testimonial />
        <Pricing />
        <Faq />
        <section aria-labelledby="cta-title" className="border-y border-ink-900/10 bg-paper py-16 text-white sm:py-24">
          <div className="container-page max-w-3xl text-center">
            <h2 id="cta-title" className="text-3xl font-semibold tracking-tight sm:text-5xl">
              {t.cta.title}
            </h2>
            <p className="mt-4 text-white/60 sm:text-lg">{t.cta.lead}</p>
            <div className="mt-8">
              <PromptBox id="footer-prompt" dark />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
