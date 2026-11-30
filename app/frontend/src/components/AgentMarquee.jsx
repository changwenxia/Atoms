import { Link } from 'react-router-dom';
import { useI18n } from '../lib/i18n';
import { registerPath } from '../lib/links';

function AgentCard({ agent, alt }) {
  return (
    <li className="w-72 shrink-0 rounded-3xl border border-ink-900/10 bg-surface p-5">
      <div className="flex items-center gap-3">
        <img src={agent.image} alt={alt} width="56" height="56" loading="lazy" className="h-14 w-14 rounded-2xl object-cover" />
        <div>
          <p className="font-semibold">{agent.name}</p>
          <p className="text-sm text-brand-600">{agent.role}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-ink-500">{agent.desc}</p>
    </li>
  );
}

export default function AgentMarquee() {
  const { locale, t } = useI18n();
  const { agents } = t;

  return (
    <section id="agents" aria-labelledby="agents-title" className="scroll-mt-32 overflow-hidden bg-paper py-16 sm:py-24">
      <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h2 id="agents-title" className="section-title">
            {agents.titleLead}
            <span className="text-brand-500">{agents.titleAccent}</span>
            {agents.titleTail}
          </h2>
          <p className="section-lead">{agents.lead}</p>
        </div>
        <Link to={registerPath('', locale)} className="btn-primary shrink-0">
          {agents.cta}
        </Link>
      </div>

      <div className="group relative mt-12 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
          <ul className="flex gap-4" aria-label={agents.listLabel}>
            {agents.items.map((agent) => (
              <AgentCard key={agent.name} agent={agent} alt={agents.avatarAlt(agent.name)} />
            ))}
          </ul>
          <ul className="flex gap-4" aria-hidden="true" inert="">
            {agents.items.map((agent) => (
              <AgentCard key={`${agent.name}-copy`} agent={agent} alt="" />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
