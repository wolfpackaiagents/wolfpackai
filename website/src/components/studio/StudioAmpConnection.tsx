/**
 * The "Connect the AMP" block of the Studio quickstart: the three form fields
 * the Studio asks for, shown as a definition list that mirrors the settings form,
 * plus the command that prints the AMP admin key.
 */
import CodeBlock from "../CodeBlock";
import RichText from "../RichText";
import { useI18n } from "../../i18n/context";
import { AMP_ADMIN_KEY_COMMAND, STUDIO_AMP_URL } from "../../data/quickstart";

export default function StudioAmpConnection() {
  const { t } = useI18n();
  const s = t.studioQuickstart;
  const fields = [
    { label: s.ampUrlLabel, value: <code className="font-mono text-sm sm:text-base text-amber-300 [overflow-wrap:anywhere]">{STUDIO_AMP_URL}</code>, note: s.ampUrlNote },
    { label: s.ampKeyTypeLabel, value: <span className="font-medium text-white">{s.ampKeyTypeValue}</span>, note: null },
    { label: s.ampKeyLabel, value: <span className="text-gray-300">{s.ampKeyNote}</span>, note: null },
  ];

  return (
    <>
      <p className="text-gray-400 leading-relaxed">{s.ampDesc}</p>
      <dl className="mt-4 overflow-hidden rounded-xl border border-gray-800 divide-y divide-gray-800">
        {fields.map((field) => (
          <div key={field.label} className="grid gap-1 bg-gray-800/30 p-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
            <dt className="text-xs font-semibold uppercase tracking-[.12em] text-gray-500 sm:pt-0.5">{field.label}</dt>
            <dd className="min-w-0">
              {field.value}
              {field.note && <p className="mt-2 text-sm text-gray-400 leading-relaxed"><RichText text={field.note} /></p>}
            </dd>
          </div>
        ))}
      </dl>
      <CodeBlock code={AMP_ADMIN_KEY_COMMAND} language="bash" title={s.ampKeyCommandTitle} />
      <p className="text-gray-400 leading-relaxed">{s.ampKeyExplain}</p>
    </>
  );
}
