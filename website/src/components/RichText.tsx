/**
 * Renders a translated sentence where `backtick` spans become inline code.
 *
 * Translations stay plain strings (so en.ts and ptBR.ts share one shape), while
 * commands, paths and variable names inside them keep their code styling.
 */
interface RichTextProps {
  text: string;
  codeClassName?: string;
}

export default function RichText({ text, codeClassName = "rounded bg-white/[.06] px-1.5 py-0.5 font-mono text-[.85em] text-amber-200 [overflow-wrap:anywhere]" }: RichTextProps) {
  const parts = text.split("`");
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <code key={index} className={codeClassName}>{part}</code>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}
