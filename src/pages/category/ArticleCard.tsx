import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Article } from "@/content";
import { thumbnails } from "@/components/thumbnails";
import {
  ARTICLE_INTENT_DESCRIPTIONS,
  inferArticleIntent,
} from "@/content/article-guidance";
import { ARTICLE_EVIDENCE } from "@/content/article-evidence";
import { getArticleReadingPlacement } from "@/content/subcategory-navigation";
import {
  ARTICLE_DEPTH_LABELS,
  type ArticleDepth,
} from "@/content/article-reading-stages";
import { cn } from "@/lib/utils";
import { articleHref } from "@/lib/routes";

interface Props {
  article: Article;
  categorySlug: string;
  index: number;
  /** 전체 읽기 순서의 번호(0부터). 없으면 index를 씁니다. */
  order?: number;
  /** 단계 데이터가 있는 서랍에서만 넘깁니다. */
  depth?: ArticleDepth;
  /** 뼈대로 고른 근거 한 줄 */
  depthNote?: string;
  /** 책 목차가 있는 카테고리에서만 넘깁니다. 절 번호("9.1")나 "더 읽기"·"사례". */
  bookLabel?: string;
}

const DEPTH_BADGE_CLASS: Record<ArticleDepth, string> = {
  backbone: "border-primary bg-primary text-primary-foreground",
  branch: "border-foreground/30 text-foreground/70",
  reference: "border-dashed border-foreground/30 text-muted-foreground",
};

export default function ArticleCard({
  article,
  categorySlug,
  index,
  order,
  depth,
  depthNote,
  bookLabel,
}: Props) {
  const Thumb = thumbnails[article.subcategory];
  const intent = inferArticleIntent(article);
  const evidence = ARTICLE_EVIDENCE[`${categorySlug}/${article.slug}`] ?? [];
  const placement = getArticleReadingPlacement({ slug: categorySlug }, article);
  const paperCount = evidence.filter(
    (item) => item.kind.includes("논문") || item.kind.includes("연구"),
  ).length;
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      viewport={{ once: true }}
    >
      <Link
        to={articleHref(categorySlug, article.slug)}
        data-article-card
        data-article-depth={depth}
        className="group flex min-h-11 items-center gap-3 rounded-lg border px-3 py-3 transition-all hover:border-foreground/20 hover:bg-accent/30 sm:gap-4 sm:px-4"
      >
        {Thumb && (
          <div className="hidden h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border/50 bg-muted/30 p-1.5 sm:flex">
            <div className="max-h-10 max-w-10">
              <Thumb />
            </div>
          </div>
        )}
        <div className="min-w-0 flex-1">
          {/* 좁은 화면: 보조 글자는 14px, 제목 16px. 글 성격 설명과 절 미리보기는 sm 이상에서만 보입니다. */}
          <div className="mb-1.5 flex flex-wrap items-center gap-x-2 gap-y-1.5 sm:mb-1">
            {depth && (
              <span
                className={cn(
                  "rounded border px-1.5 py-0.5 text-sm font-bold sm:text-xs",
                  DEPTH_BADGE_CLASS[depth],
                )}
              >
                {ARTICLE_DEPTH_LABELS[depth]}
              </span>
            )}
            {bookLabel ? (
              // 책 목차가 있는 카테고리는 읽기 번호·선수 깊이 대신 목차의 절 번호만 보여 줍니다.
              <span
                data-card-book-label
                className="rounded border border-primary/40 px-1.5 py-0.5 text-sm font-bold tabular-nums text-primary sm:text-xs"
              >
                {bookLabel}
              </span>
            ) : (
              <>
                <span className="font-mono text-sm font-black text-foreground/55 sm:text-xs">
                  읽기 {String((order ?? index) + 1).padStart(2, "0")}
                </span>
                <span className="rounded border border-border px-1.5 py-0.5 text-sm font-semibold text-muted-foreground sm:text-xs">
                  {/* 단계가 있는 서랍은 단계 제목이 자리를 말해 주므로 선수 깊이만 남깁니다. */}
                  {depth ? `선수 ${placement.depth}단계` : placement.label}
                </span>
              </>
            )}
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-sm font-bold text-primary sm:text-xs">
              {intent}
            </span>
            <span className="hidden text-xs text-muted-foreground sm:inline">
              {ARTICLE_INTENT_DESCRIPTIONS[intent]}
            </span>
            {paperCount > 0 && (
              <span className="rounded bg-violet-500/10 px-1.5 py-0.5 text-sm font-bold text-violet-700 sm:text-xs dark:text-violet-300">
                원 논문 {paperCount}
              </span>
            )}
            {evidence.length > 0 && (
              <span className="rounded bg-muted px-1.5 py-0.5 text-sm font-semibold text-muted-foreground sm:text-xs">
                근거 {evidence.length}
              </span>
            )}
          </div>
          <h3
            data-card-title
            className="mb-1 text-base font-semibold leading-6 transition-colors group-hover:text-foreground sm:text-sm sm:leading-5"
          >
            {article.title}
          </h3>
          {depthNote && (
            <p
              data-card-body
              className="mb-1.5 text-[0.9375rem] leading-6 text-foreground/70 sm:text-xs sm:leading-5"
            >
              {depthNote}
            </p>
          )}
          <p className="text-sm text-muted-foreground sm:hidden">
            {/* 책 목차에서는 "절"이 글 하나를 뜻하므로 글 안의 구획은 소제목이라고 부릅니다. */}
            {bookLabel ? "소제목" : "절"} {article.sections.length}개
          </p>
          <div className="hidden flex-wrap gap-1 sm:flex">
            {article.sections.slice(0, 4).map((sec) => (
              <span
                key={sec.id}
                className="rounded bg-accent px-1.5 py-0.5 text-xs text-muted-foreground"
              >
                {sec.title}
              </span>
            ))}
            {article.sections.length > 4 && (
              <span className="text-xs text-muted-foreground/50">
                +{article.sections.length - 4}
              </span>
            )}
          </div>
        </div>
        <svg
          className="h-3 w-3 shrink-0 text-muted-foreground group-hover:text-foreground transition-transform group-hover:translate-x-0.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    </motion.div>
  );
}
