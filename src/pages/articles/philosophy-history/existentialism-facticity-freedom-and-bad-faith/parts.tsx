export function Prose({ paragraphs, lead = false }: { paragraphs: readonly string[]; lead?: boolean }) {
  return (
    <div className="prose prose-neutral max-w-none dark:prose-invert">
      {paragraphs.map((paragraph) => <p key={paragraph} className={lead ? "text-lg leading-8" : "leading-8"}>{paragraph}</p>)}
    </div>
  );
}

export function Bridge({ id, children }: { id: string; children: string }) {
  return <p data-stage-bridge={id} className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{children}</p>;
}
