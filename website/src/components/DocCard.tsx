/**
 * Bordered documentation section with an anchored h2, matching the card style
 * the installation and first-steps pages already use.
 */
import type { ReactNode } from "react";

interface DocCardProps {
  id: string;
  title: string;
  children: ReactNode;
}

export default function DocCard({ id, title, children }: DocCardProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="min-w-0 scroll-mt-6 bg-gray-900 border border-gray-800 rounded-2xl">
      <div className="p-5 sm:p-6 min-w-0">
        <h2 id={headingId} className="text-2xl font-bold text-white mb-4">{title}</h2>
        {children}
      </div>
    </section>
  );
}
