import type { ShortExplainerSpec } from "../../../components/viz/short-explainer-types.ts";
import type { ArticleFlowEntry } from "./ai-articles.ts";
import { ARTICLE_FLOWS } from "./article-flows.ts";
import { findBookNeighbors } from "../resolve.ts";
import { getBookFlow } from "./index.ts";
import { withChapterOrigin } from "./article-origin.ts";

/**
 * 글 머리 큰 그림 spec의 글별 동적 import.
 * import.meta.glob(지연 로드)이라 spec 파일마다 별도 chunk가 되고, 글 본문 번들과 책 목차 번들에 섞이지 않는다.
 */
const SPEC_MODULES = import.meta.glob("./*/articles/*.shorts.ts") as Record<string, () => Promise<Record<string, unknown>>>;

export { ARTICLE_FLOWS };

/** route("ai/tokenizer")로 원장 항목을 찾는다. 없으면 undefined(기존 글). */
export function getArticleFlow(route: string): { category: string; slug: string; entry: ArticleFlowEntry } | undefined {
  const [category, slug] = route.split("/");
  const entry = category && slug ? ARTICLE_FLOWS[category]?.[slug] : undefined;
  return entry ? { category, slug, entry } : undefined;
}

const isSpec = (value: unknown): value is ShortExplainerSpec =>
  !!value && typeof value === "object" && typeof (value as ShortExplainerSpec).id === "string" && Array.isArray((value as ShortExplainerSpec).scenes);

/** 글 하나의 큰 그림 spec을 불러온다. 파일이 없거나 spec이 없으면 오류를 던진다. */
export async function loadArticleSpec(category: string, slug: string, entry: ArticleFlowEntry): Promise<ShortExplainerSpec> {
  const loader = entry.load ?? SPEC_MODULES[`./${category}/articles/${slug}.shorts.ts`];
  if (!loader) throw new Error(`글 큰 그림 spec 파일이 없다: ${category}/articles/${slug}.shorts.ts`);
  const module = await loader();
  const spec = Object.values(module).find(isSpec);
  if (!spec) throw new Error(`${slug}: spec을 내보내지 않았다`);
  const route = category + "/" + slug;
  const place = findBookNeighbors(route);
  if (!place) return spec;
  const chapter = getBookFlow(place.book.category, "chapter", place.chapter.id);
  return chapter ? withChapterOrigin(spec, chapter, place.book.category, route) : spec;
}
