/**
 * Landing section that announces the two one-command quickstarts (AMP and Studio).
 *
 * The two cards reuse the hero's colour semantics: amber is "build" (Studio) and
 * emerald is "operate" (AMP), so the section reads as the same system as the
 * 01 / 02 / 03 runtime panel above it. Commands come from data/quickstart.ts.
 */
import { Link } from "react-router-dom";
import CodeBlock from "./CodeBlock";
import RichText from "./RichText";
import { useI18n } from "../i18n/context";
import { AMP_COMMAND, AMP_UI_URL, STUDIO_COMMAND, STUDIO_UI_URL } from "../data/quickstart";

type Tone = "operate" | "build";

const toneClasses: Record<Tone, { card: string; label: string; dot: string; link: string }> = {
  operate: {
    card: "border-emerald-300/20 bg-emerald-300/[.035] hover:border-emerald-300/40",
    label: "text-emerald-300",
    dot: "bg-emerald-300",
    link: "text-emerald-200 hover:text-emerald-100 focus-visible:outline-emerald-300",
  },
  build: {
    card: "border-amber-300/25 bg-amber-300/[.045] hover:border-amber-300/45",
    label: "text-amber-200",
    dot: "bg-amber-300",
    link: "text-amber-200 hover:text-amber-100 focus-visible:outline-amber-300",
  },
};

interface PlatformCardProps {
  id: string;
  tone: Tone;
  copy: { label: string; name: string; fullName: string; pitch: string; bullets: string[]; docs: string };
  command: string;
  url: string;
  docsPath: string;
}

function Arrow() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function PlatformCard({ id, tone, copy, command, url, docsPath }: PlatformCardProps) {
  const { t } = useI18n();
  const classes = toneClasses[tone];
  const headingId = `quickstart-${id}-heading`;
  return (
    <article aria-labelledby={headingId} className={`min-w-0 flex flex-col rounded-2xl border p-5 sm:p-7 transition-colors ${classes.card}`}>
      <div className={`text-xs font-medium uppercase tracking-[.16em] ${classes.label}`}>{copy.label}</div>
      <h3 id={headingId} className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-3xl md:text-4xl font-semibold tracking-[-.045em] text-white">{copy.name}</span>
        <span className="text-sm text-zinc-500">{copy.fullName}</span>
      </h3>
      <p className="mt-4 text-lg md:text-xl leading-snug text-zinc-200">{copy.pitch}</p>
      <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-zinc-400">
        {copy.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3">
            <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${classes.dot}`} aria-hidden="true" />
            <span className="min-w-0"><RichText text={bullet} /></span>
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
        <CodeBlock code={command} language="bash" title={t.quickstart.commandTitle} />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-sm">
          <p className="text-zinc-500">
            {t.quickstart.opensAt} <code className="font-mono text-zinc-200">{url}</code>
          </p>
          <Link to={docsPath} className={`inline-flex items-center gap-2 whitespace-nowrap font-medium rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${classes.link}`}>
            {copy.docs} <Arrow />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function QuickstartSection() {
  const { t } = useI18n();
  return (
    <section id="quickstart" aria-labelledby="quickstart-heading" className="pb-24 scroll-mt-6">
      <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-6 lg:gap-10 items-end">
        <div>
          <p className="text-sm font-medium text-amber-200">{t.quickstart.eyebrow}</p>
          <h2 id="quickstart-heading" className="mt-3 text-4xl md:text-5xl font-semibold tracking-[-.05em] leading-tight text-white">{t.quickstart.title}</h2>
        </div>
        <p className="max-w-xl text-zinc-400 leading-relaxed">{t.quickstart.subtitle}</p>
      </div>
      <div className="mt-10 grid lg:grid-cols-2 gap-4">
        <PlatformCard id="amp" tone="operate" copy={t.quickstart.amp} command={AMP_COMMAND} url={AMP_UI_URL} docsPath="/installation" />
        <PlatformCard id="studio" tone="build" copy={t.quickstart.studio} command={STUDIO_COMMAND} url={STUDIO_UI_URL} docsPath="/studio/quickstart" />
      </div>
    </section>
  );
}
