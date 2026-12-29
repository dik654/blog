import { Link } from "react-router-dom";
import { bookVolumeHref, findBookNeighbors } from "@/content/book-toc/resolve";
import { defiArticles } from "@/content/blockchain/articlesDeFi";

const PARENT_HREF = "/cs/blockchain?sub=defi-dex";
const dexArticles = defiArticles.filter((article) => article.subcategory === "defi-dex");

export default function DefiDexLocator({
  currentSlug,
  question,
  region,
}: {
  currentSlug: string;
  question: string;
  region: string;
}) {
  const currentIndex = dexArticles.findIndex((article) => article.slug === currentSlug);

  return (
    <aside
      className="not-prose mb-8 border-y border-border py-4 sm:py-5"
      aria-label="탈중앙화 거래소 학습 지도에서 현재 글의 위치"
      data-learning-track="concept"
    >
      <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-5 text-muted-foreground">
        <Link to="/cs/blockchain" className="hover:text-primary">블록체인</Link>
        <span aria-hidden>›</span>
        <Link to={PARENT_HREF} className="hover:text-primary">탈중앙화 거래소</Link>
        <span aria-hidden>›</span>
        <strong className="text-foreground" aria-current="page">
          {dexArticles[currentIndex]?.title ?? currentSlug}
        </strong>
      </nav>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="border border-primary/40 px-2 py-1 text-[10px] font-bold text-primary">개념</span>
            <span className="text-[11px] text-muted-foreground">현재 영역 · {region}</span>
          </div>
          <p className="mt-3 max-w-3xl break-keep text-base font-bold leading-7">{question}</p>
        </div>
        <div className="border-l-2 border-primary/45 pl-3">
          <p className="text-[10px] font-bold text-muted-foreground">같은 주제의 글</p>
          <Link to={PARENT_HREF} className="mt-1 block text-sm font-bold leading-6 hover:text-primary">
            탈중앙화 거래소 ↗
          </Link>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto">
        <ol
          className="grid gap-px bg-border p-px"
          style={{ width: `max(100%, ${dexArticles.length * 180}px)`, gridTemplateColumns: `repeat(${dexArticles.length}, minmax(0, 1fr))` }}
          aria-label="탈중앙화 거래소 글 순서"
        >
          {dexArticles.map((article, index) => {
            const active = article.slug === currentSlug;
            return (
              <li key={article.slug} className="min-w-0 bg-background">
                <Link
                  to={`/cs/blockchain/${article.slug}`}
                  aria-current={active ? "step" : undefined}
                  className={`block min-h-20 px-3 py-3 ${active ? "ring-2 ring-inset ring-primary" : "text-muted-foreground hover:text-primary"}`}
                >
                  <span className="font-mono text-[9px] font-black text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="mt-1 block break-keep text-[10px] leading-5">{article.title}</strong>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </aside>
  );
}

export function DefiDexMapReturn({
  currentSlug,
  closure,
}: {
  currentSlug: string;
  closure: string;
}) {
  const location = findBookNeighbors(`blockchain/${currentSlug}`);

  return (
    <aside id="return-map" aria-labelledby="dex-summary" className="not-prose scroll-mt-20 border-y border-border py-6">
      <p id="dex-summary" className="text-sm font-bold text-primary">이 글에서 확인한 것</p>
      <p className="mt-2 max-w-3xl break-keep text-base font-bold leading-7">{closure}</p>
      <nav aria-label="목차와 앞뒤 글" className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {location && (
          <Link
            to={bookVolumeHref(location.book.category, location.volume.id, location.chapter.id)}
            className="inline-flex min-h-11 items-center font-bold hover:text-primary hover:underline"
          >
            {location.volume.number}권 {location.chapter.number}장 · {location.chapter.title} 목차
          </Link>
        )}
        {location?.previous && (
          <Link to={location.previous.href} className="inline-flex min-h-11 items-center hover:text-primary hover:underline">
            ← {location.previous.title}
          </Link>
        )}
        {location?.next && (
          <Link to={location.next.href} className="inline-flex min-h-11 items-center hover:text-primary hover:underline">
            {location.next.title} →
          </Link>
        )}
        <Link to={PARENT_HREF} className="inline-flex min-h-11 items-center text-muted-foreground hover:text-primary hover:underline">
          탈중앙화 거래소 글 모아 보기 ↗
        </Link>
      </nav>
    </aside>
  );
}
