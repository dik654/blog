import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { domains } from "@/content";
import { domainHref } from "@/lib/routes";
import CategoryItem from "./sidebar/CategoryItem";

export default function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { category: activeCategory, article: activeArticle } = useParams();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container || !activeArticle) return;
    const frame = requestAnimationFrame(() => {
      const current = container.querySelector<HTMLElement>(
        '[aria-current="page"]',
      );
      if (!current) return;
      const containerBox = container.getBoundingClientRect();
      const currentBox = current.getBoundingClientRect();
      if (
        currentBox.top < containerBox.top + 72 ||
        currentBox.bottom > containerBox.bottom - 24
      ) {
        container.scrollTo({
          top:
            container.scrollTop +
            currentBox.top -
            containerBox.top -
            container.clientHeight * 0.3,
          behavior: "smooth",
        });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [activeArticle, activeCategory]);

  const toggle = (key: string) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div
      ref={scrollRef}
      className="h-full overflow-y-auto bg-background"
      onClickCapture={(event) => {
        if (
          onNavigate &&
          event.target instanceof Element &&
          event.target.closest("a[href]")
        ) {
          onNavigate();
        }
      }}
    >
      <nav className="px-3 py-4">
        <Link
          to="/"
          className="mb-2 flex items-center justify-between rounded-xl px-3 py-2 text-[10px] font-black uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground"
        >
          <span>전체 카테고리</span>
          <span aria-hidden="true">↗</span>
        </Link>

        {domains.map((domain) => (
          <section key={domain.slug} className="mb-1">
            <h2 className="px-3 pb-1 pt-3 text-[10px] font-black uppercase tracking-[0.12em] text-muted-foreground/70">
              {onNavigate ? (
                <Link
                  to={domainHref(domain.slug)}
                  className="flex min-h-11 items-center justify-between text-sm font-bold tracking-normal text-foreground hover:underline"
                >
                  {domain.name} 전체
                  <span aria-hidden="true">→</span>
                </Link>
              ) : domain.name}
            </h2>
            {domain.categories.map((cat) => (
              <CategoryItem
                key={cat.slug}
                category={cat}
                isActive={activeCategory === cat.slug}
                isExpanded={expanded[cat.slug] ?? activeCategory === cat.slug}
                activeArticle={activeArticle}
                expanded={expanded}
                onToggle={toggle}
              />
            ))}
          </section>
        ))}
      </nav>
    </div>
  );
}
