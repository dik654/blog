/** 본문에 싣는 짧은 파일·명령·출력 조각. caption에 무엇인지(예상 형태, 판 번호)를 적는다. */
export default function CodeBlock({ caption, children }: { caption: string; children: string }) {
  return (
    <figure className="my-6 min-w-0">
      <figcaption className="mb-2 text-sm font-bold text-muted-foreground">{caption}</figcaption>
      <pre className="overflow-x-auto rounded-md border border-border/70 bg-muted/40 p-4 text-sm leading-6">
        <code>{children}</code>
      </pre>
    </figure>
  );
}
