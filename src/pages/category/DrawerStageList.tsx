import { useState } from "react";
import { Link } from "react-router-dom";
import type { Article } from "@/content";
import {
  ARTICLE_DEPTH_LABELS,
  DRAWER_STAGE_KIND_LABELS,
  type ArticleDepth,
  type DrawerHierarchy,
  type DrawerPracticeEntry,
} from "@/content/article-reading-stages";
import { articleHref } from "@/lib/routes";
import { cn } from "@/lib/utils";
import ArticleCard from "./ArticleCard";

/** 서랍마다 따로 두지 않습니다. 한 번 고른 보기 방식이 다른 서랍에도 이어집니다. */
const STORAGE_KEY = "blog:drawer-backbone-only";

const ENTRY_STATUS_LABELS: Record<DrawerPracticeEntry["status"], string> = {
  sufficient: "실무 글로 시작",
  partial: "실무 글 일부",
  none: "실무 글 없음",
};

const DEPTH_ORDER: readonly ArticleDepth[] = ["backbone", "branch", "reference"];

function readStoredChoice(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    // 저장소를 막아 둔 브라우저에서는 기본값(전체 보기)으로 둡니다.
    return false;
  }
}

function storeChoice(value: boolean) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value ? "1" : "0");
  } catch {
    // 저장에 실패해도 이번 화면의 선택은 그대로 적용됩니다.
  }
}

interface Props {
  hierarchy: DrawerHierarchy;
  /** 이미 읽기 순서로 정렬된 이 서랍의 글 */
  articles: readonly Article[];
  categorySlug: string;
}

/**
 * 서랍 한 곳을 단계(제목·질문) 묶음으로 보여 줍니다. 순서는 원장의 단계 순서와
 * 같고, 글 번호는 전체 읽기 순서의 번호를 그대로 써서 뼈대만 볼 때도 바뀌지 않습니다.
 */
export default function DrawerStageList({
  hierarchy,
  articles,
  categorySlug,
}: Props) {
  const [backboneOnly, setBackboneOnly] = useState(readStoredChoice);

  const articleBySlug = new Map(articles.map((article) => [article.slug, article]));
  const orderBySlug = new Map(articles.map((article, index) => [article.slug, index]));
  const counts: Record<ArticleDepth, number> = { backbone: 0, branch: 0, reference: 0 };
  for (const stage of hierarchy.stages) {
    for (const item of stage.articles) {
      if (articleBySlug.has(item.slug)) counts[item.depth] += 1;
    }
  }
  const entry = hierarchy.practiceEntry;

  const toggle = () => {
    setBackboneOnly((current) => {
      storeChoice(!current);
      return !current;
    });
  };

  return (
    <div data-drawer-stages className="min-w-0">
      <div className="mb-6 rounded-lg border border-border/70 bg-card px-4 py-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <button
            type="button"
            role="switch"
            aria-checked={backboneOnly}
            onClick={toggle}
            data-backbone-toggle
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-3 text-sm font-bold text-foreground transition-colors hover:bg-accent/50 sm:text-xs"
          >
            <span
              aria-hidden
              className={cn(
                "relative h-4 w-7 shrink-0 rounded-full transition-colors",
                backboneOnly ? "bg-primary" : "bg-muted-foreground/30",
              )}
            >
              <span
                className={cn(
                  "absolute top-0.5 h-3 w-3 rounded-full bg-background transition-[left]",
                  backboneOnly ? "left-3.5" : "left-0.5",
                )}
              />
            </span>
            뼈대만 보기
          </button>
          <p className="min-w-0 text-sm leading-5 text-muted-foreground sm:text-xs">
            {DEPTH_ORDER.filter((depth) => counts[depth] > 0)
              .map((depth) => `${ARTICLE_DEPTH_LABELS[depth]} ${counts[depth]}편`)
              .join(" · ")}
          </p>
        </div>
        <p
          data-drawer-note
          className="mt-2 text-[0.9375rem] leading-6 text-foreground/70 sm:text-xs sm:leading-5"
        >
          뼈대는 이 서랍을 이해하려면 꼭 읽을 글, 가지는 뼈대 뒤에 골라 읽는 글,
          사례·참조는 특정 제품·모델을 다루는 글입니다.
        </p>
        <div className="mt-3 border-t border-border/60 pt-3">
          <p
            data-drawer-note
            className="text-[0.9375rem] leading-6 text-foreground/75 sm:text-xs sm:leading-5"
          >
            <span className="mr-2 inline-block rounded border border-border px-1.5 py-0.5 text-sm font-bold text-foreground/70 sm:text-xs">
              {ENTRY_STATUS_LABELS[entry.status]}
            </span>
            {entry.note}
          </p>
          {entry.links && entry.links.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-0 sm:gap-x-3">
              {entry.links.map((link) => (
                <li key={`${link.category}/${link.slug}`} className="min-w-0">
                  <Link
                    to={articleHref(link.category, link.slug)}
                    className="inline-flex min-h-11 items-center text-[0.9375rem] font-semibold text-primary underline-offset-2 hover:underline sm:min-h-8 sm:text-xs"
                  >
                    {link.label} →
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <ol className="space-y-8">
        {hierarchy.stages.map((stage, stageIndex) => {
          const items = stage.articles.filter((item) => articleBySlug.has(item.slug));
          const visible = backboneOnly
            ? items.filter((item) => item.depth === "backbone")
            : items;
          const hidden = items.length - visible.length;
          return (
            <li key={stage.id} data-drawer-stage={stage.id} className="min-w-0">
              <div className="mb-3 border-l-2 border-primary/50 pl-3">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-bold text-muted-foreground sm:text-xs">
                  <span className="font-mono text-foreground/60">
                    {String(stageIndex + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "rounded px-1.5 py-0.5",
                      stage.kind === "practice"
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {DRAWER_STAGE_KIND_LABELS[stage.kind]}
                  </span>
                </p>
                <h2
                  data-stage-title
                  className="mt-1 text-lg font-bold leading-7 text-foreground sm:text-base sm:leading-6"
                >
                  {stage.title}
                </h2>
                <p
                  data-stage-question
                  className="mt-0.5 text-base leading-7 text-foreground/75 sm:text-sm sm:leading-6"
                >
                  {stage.question}
                </p>
              </div>
              {visible.length > 0 && (
                <div className="space-y-2">
                  {visible.map((item, index) => {
                    const article = articleBySlug.get(item.slug);
                    if (!article) return null;
                    return (
                      <ArticleCard
                        key={item.slug}
                        article={article}
                        categorySlug={categorySlug}
                        index={index}
                        order={orderBySlug.get(item.slug)}
                        depth={item.depth}
                        depthNote={
                          item.neededOnly
                            ? `필요한 만큼만 · ${item.reason ?? ""}`
                            : item.reason
                        }
                      />
                    );
                  })}
                </div>
              )}
              {backboneOnly && hidden > 0 && (
                <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-xs sm:leading-5">
                  {visible.length === 0
                    ? `이 단계에는 뼈대 글이 없습니다. 골라 읽을 글 ${hidden}편이 접혀 있습니다.`
                    : `골라 읽을 글 ${hidden}편이 접혀 있습니다.`}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
