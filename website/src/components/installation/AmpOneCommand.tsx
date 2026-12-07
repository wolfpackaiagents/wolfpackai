/**
 * "AMP in one command" section of the installation guide: start, addresses,
 * admin key, stop, the three admin calls that onboard a Python SDK user on an
 * empty AMP, and the optional variables of the hosted Compose file.
 */
import { Link } from "react-router-dom";
import CodeBlock from "../CodeBlock";
import DocCard from "../DocCard";
import RichText from "../RichText";
import { useI18n } from "../../i18n/context";
import {
  AMP_ADMIN_KEY_COMMAND,
  AMP_API_URL,
  AMP_COMMAND,
  AMP_OPTIONAL_ENV,
  AMP_SDK_ENV,
  AMP_SDK_ONBOARDING,
  AMP_STOP_COMMANDS,
  AMP_UI_URL,
} from "../../data/quickstart";

export default function AmpOneCommand() {
  const { t } = useI18n();
  const i = t.installation;
  const addresses = [
    { label: i.oneCommandUi, url: AMP_UI_URL },
    { label: i.oneCommandApi, url: AMP_API_URL },
  ];

  return (
    <DocCard id="amp-one-command" title={i.oneCommandTitle}>
      <p className="text-gray-400 leading-relaxed"><RichText text={i.oneCommandDesc} /></p>
      <CodeBlock code={AMP_COMMAND} language="bash" title={i.oneCommandStart} />

      <dl className="grid gap-3 sm:grid-cols-2">
        {addresses.map((address) => (
          <div key={address.url} className="rounded-xl border border-emerald-400/20 bg-emerald-400/[.05] p-4">
            <dt className="text-xs font-semibold uppercase tracking-[.12em] text-emerald-300">{address.label}</dt>
            <dd className="mt-1.5"><code className="font-mono text-gray-100 [overflow-wrap:anywhere]">{address.url}</code></dd>
          </div>
        ))}
      </dl>

      <p className="mt-5 text-gray-400 leading-relaxed">{i.oneCommandKeys}</p>
      <CodeBlock code={AMP_ADMIN_KEY_COMMAND} language="bash" title={i.adminKeyTitle} />
      <CodeBlock code={AMP_STOP_COMMANDS} language="bash" title={i.stopTitle} />

      <h3 className="mt-8 mb-3 text-xl font-semibold text-white">{i.sdkTitle}</h3>
      <p className="text-gray-400 leading-relaxed"><RichText text={i.sdkDesc} /></p>
      <CodeBlock code={AMP_SDK_ONBOARDING} language="bash" title={i.sdkCallsTitle} />
      <p className="text-gray-400 leading-relaxed">{i.sdkEnvDesc}</p>
      <CodeBlock code={AMP_SDK_ENV} language="bash" title={i.sdkEnvTitle} />
      <p className="text-sm text-gray-400">
        {i.sdkStudioNote}{" "}
        <Link to="/studio/quickstart" className="font-medium text-amber-400 hover:text-amber-300">{i.sdkStudioLink} &rarr;</Link>
      </p>

      <h3 className="mt-8 mb-3 text-xl font-semibold text-white">{i.optionalEnvTitle}</h3>
      <dl className="grid gap-3 text-sm">
        {AMP_OPTIONAL_ENV.map((name) => (
          <div key={name} className="grid gap-1 sm:grid-cols-[18rem_1fr] sm:gap-4">
            <dt><code className="font-mono text-amber-300 [overflow-wrap:anywhere]">{name}</code></dt>
            <dd className="text-gray-400"><RichText text={i.env[name]} /></dd>
          </div>
        ))}
      </dl>
    </DocCard>
  );
}
