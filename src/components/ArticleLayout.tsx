import { useRef, type ReactNode } from "react";
import { useAutoSections } from "@/hooks/useAutoSections";
import TableOfContents from "./TableOfContents";

interface Props {
  title: string;
  children: ReactNode;
}

export default function ArticleLayout({ title, children }: Props) {
  const articleRef = useRef<HTMLElement>(null);
  const sections = useAutoSections(articleRef);

  return (
    <div className="flex @container/article">
      <article ref={articleRef} className="min-w-0 flex-1">
        <h1 className="mb-8 max-sm:has-[+[data-book-position]]:mb-2 break-words text-2xl font-bold tracking-tight [overflow-wrap:anywhere] sm:break-keep sm:text-3xl sm:[overflow-wrap:normal]">
          {title.split(/([·:—/])/g).map((part, index) =>
            /[·:—/]/.test(part) ? (
              <span key={`${part}-${index}`}>
                {part}
                <wbr />
              </span>
            ) : part,
          )}
        </h1>
        <div>{children}</div>
      </article>
      <aside className="hidden w-64 shrink-0 ml-10 xl:@min-[46.5rem]/article:block">
        <div className="sticky top-20">
          {sections.length > 0 && <TableOfContents sections={sections} />}
        </div>
      </aside>
    </div>
  );
}
