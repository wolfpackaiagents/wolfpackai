/**
 * Studio quickstart: start the Studio with one command, then walk through the
 * first account, the AMP connection, the model credential and the security
 * trade-offs of a self-hosted Studio. Commands live in data/quickstart.ts and
 * every sentence in i18n, so the page itself is layout only.
 */
import { Link } from "react-router-dom";
import CodeBlock from "../components/CodeBlock";
import DocCard from "../components/DocCard";
import RichText from "../components/RichText";
import StudioAmpConnection from "../components/studio/StudioAmpConnection";
import { useI18n } from "../i18n/context";
import {
  STUDIO_COMMAND,
  STUDIO_OPTIONAL_ENV,
  STUDIO_PIN_VERSION_COMMAND,
  STUDIO_PORT_COMMAND,
  STUDIO_INSTANCES_STOP_COMMAND,
  STUDIO_STOP_COMMANDS,
} from "../data/quickstart";

const bulletList = "space-y-2.5 text-gray-300 leading-relaxed";

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className={bulletList}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" aria-hidden="true" />
          <span className="min-w-0"><RichText text={item} /></span>
        </li>
      ))}
    </ul>
  );
}

export default function StudioQuickstart() {
  const { t } = useI18n();
  const s = t.studioQuickstart;
  const toc = [
    { id: "requirements", label: s.requirementsTitle },
    { id: "start", label: s.startTitle },
    { id: "first-steps", label: s.firstStepsTitle },
    { id: "connect-amp", label: s.ampTitle },
    { id: "ai-credential", label: s.aiTitle },
    { id: "security", label: s.securityTitle },
    { id: "stop", label: s.stopTitle },
    { id: "update", label: s.updateTitle },
    { id: "troubleshooting", label: s.troubleTitle },
  ];

  return (
    <article className="space-y-8 min-w-0">
      <header>
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-gray-400 mb-4">
          <Link to="/docs" className="hover:text-white">{t.common.documentation}</Link>
          <span aria-hidden="true">/</span>
          <span className="text-amber-400">{t.layout.gettingStarted}</span>
        </nav>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">{s.title}</h1>
        <p className="text-lg text-gray-300 leading-relaxed">{s.intro}</p>
        <nav aria-labelledby="studio-toc-heading" className="mt-6 rounded-xl border border-gray-800 bg-gray-900/60 p-4">
          <h2 id="studio-toc-heading" className="text-xs font-semibold uppercase tracking-[.14em] text-gray-500">{s.onThisPage}</h2>
          <ol className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {toc.map((entry, index) => (
              <li key={entry.id}>
                <a href={`#${entry.id}`} className="text-gray-300 hover:text-amber-300 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400">
                  <span className="font-mono text-gray-500">{String(index + 1).padStart(2, "0")}</span> {entry.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      <DocCard id="requirements" title={s.requirementsTitle}>
        <Bullets items={s.requirements} />
        <Link to="/installation" className="mt-4 inline-flex text-sm font-medium text-amber-400 hover:text-amber-300">{s.ampGuideLink} &rarr;</Link>
      </DocCard>

      <DocCard id="start" title={s.startTitle}>
        <p className="text-gray-400 leading-relaxed"><RichText text={s.startDesc} /></p>
        <CodeBlock code={STUDIO_COMMAND} language="bash" title={s.startTitle} />
        <p className="text-gray-300 leading-relaxed"><RichText text={s.startAfter} /></p>
        <h3 className="mt-6 mb-3 text-lg font-semibold text-white">{s.envTitle}</h3>
        <dl className="grid gap-3 text-sm">
          {STUDIO_OPTIONAL_ENV.map((name) => (
            <div key={name} className="grid gap-1 sm:grid-cols-[14rem_1fr] sm:gap-4">
              <dt><code className="font-mono text-amber-300 [overflow-wrap:anywhere]">{name}</code></dt>
              <dd className="text-gray-400"><RichText text={s.env[name]} /></dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-sm text-gray-400"><RichText text={s.envDesc} /></p>
        <CodeBlock code={STUDIO_PORT_COMMAND} language="bash" title="STUDIO_PORT" />
      </DocCard>

      <DocCard id="first-steps" title={s.firstStepsTitle}>
        <ol className="space-y-3 text-gray-300 leading-relaxed">
          {s.firstSteps.map((step, index) => (
            <li key={step} className="flex gap-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/10 font-mono text-xs text-amber-300" aria-hidden="true">{index + 1}</span>
              <span className="min-w-0 pt-0.5"><RichText text={step} /></span>
            </li>
          ))}
        </ol>
      </DocCard>

      <DocCard id="connect-amp" title={s.ampTitle}>
        <StudioAmpConnection />
      </DocCard>

      <DocCard id="ai-credential" title={s.aiTitle}>
        <p className="text-gray-300 leading-relaxed">{s.aiDesc}</p>
        <p className="mt-3 text-gray-400 leading-relaxed">{s.aiRelease}</p>
      </DocCard>

      <DocCard id="security" title={s.securityTitle}>
        <div className="rounded-xl border border-rose-400/25 bg-rose-400/[.05] p-4">
          <Bullets items={s.security} />
        </div>
      </DocCard>

      <DocCard id="stop" title={s.stopTitle}>
        <CodeBlock code={STUDIO_STOP_COMMANDS} language="bash" title={s.stopTitle} />
        <p className="text-gray-400 leading-relaxed"><RichText text={s.stopDesc} /></p>
        <h3 className="text-lg font-semibold text-white pt-2">{s.stopInstancesTitle}</h3>
        <p className="text-gray-400 leading-relaxed"><RichText text={s.stopInstancesDesc} /></p>
        <CodeBlock code={STUDIO_INSTANCES_STOP_COMMAND} language="bash" title={s.stopInstancesTitle} />
      </DocCard>

      <DocCard id="update" title={s.updateTitle}>
        <p className="text-gray-300 leading-relaxed">{s.updateDesc}</p>
        <p className="mt-3 text-gray-400 leading-relaxed"><RichText text={s.pinDesc} /></p>
        <CodeBlock code={STUDIO_PIN_VERSION_COMMAND} language="bash" title="WOLFPACK_STUDIO_VERSION" />
      </DocCard>

      <DocCard id="troubleshooting" title={s.troubleTitle}>
        <div className="divide-y divide-gray-800">
          {s.troubles.map((item) => (
            <div key={item.problem} className="py-4 first:pt-0 last:pb-0">
              <h3 className="font-semibold text-white"><RichText text={item.problem} /></h3>
              <p className="mt-1.5 text-gray-400 leading-relaxed"><RichText text={item.fix} /></p>
            </div>
          ))}
        </div>
      </DocCard>
    </article>
  );
}
