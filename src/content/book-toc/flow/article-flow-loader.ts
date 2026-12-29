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

// 같은 모듈 주소의 실패가 남아 있는 WebKit에서도 사용자가 그림을 다시 받을 수 있게 한다.
// 현재 배포의 목록에서 해당 글과 일치하는 파일만 고른다. 다른 경로나 외부 URL은 읽지 않는다.
async function retryPicture(category: string, slug: string, signal: AbortSignal): Promise<Record<string, unknown>> {
  const base = new URL(import.meta.env.BASE_URL, location.origin);
  const script = document.querySelector<HTMLScriptElement>('script[type="module"][src]');
  const js = script && new URL(script.src);
  if (!js || js.origin !== base.origin || !js.pathname.startsWith(base.pathname + "assets/") || !js.pathname.endsWith(".js")) {
    throw new Error("현재 배포의 시작 파일을 확인할 수 없다");
  }
  const list = new URL(js.pathname.slice(0, -3) + ".pictures.json", base);
  const response = await fetch(list, { signal, redirect: "error" });
  if (!response.ok) throw new Error("큰 그림 목록을 읽을 수 없다");
  const file: unknown = (await response.json())[category + "/" + slug];
  if (typeof file !== "string" || !/^assets\/[\w-]+\.shorts-[\w-]+\.js$/.test(file) || !file.startsWith("assets/" + slug + ".shorts-")) {
    throw new Error("이 글의 큰 그림 주소를 확인할 수 없다");
  }
  const url = new URL(file, base);
  signal.throwIfAborted();
  url.searchParams.set("__picture", String(Date.now()));
  return import(/* @vite-ignore */ url.href);
}

/** 글 하나의 큰 그림 spec을 불러온다. 파일이 없거나 spec이 없으면 오류를 던진다. */
export async function loadArticleSpec(category: string, slug: string, entry: ArticleFlowEntry, retry?: AbortSignal): Promise<ShortExplainerSpec> {
  const loader = entry.load ?? SPEC_MODULES[`./${category}/articles/${slug}.shorts.ts`];
  if (!loader) throw new Error(`글 큰 그림 spec 파일이 없다: ${category}/articles/${slug}.shorts.ts`);
  const module = retry && import.meta.env.PROD ? await retryPicture(category, slug, retry) : await loader();
  const spec = Object.values(module).find(isSpec);
  if (!spec) throw new Error(`${slug}: spec을 내보내지 않았다`);
  if (spec.scenes.length !== entry.scenes.length || !spec.scenes.every((scene) => scene?.title && scene.diagram)) {
    throw new Error("그림과 글의 목차가 일치하지 않는다");
  }
  const route = category + "/" + slug;
  const place = findBookNeighbors(route);
  if (!place) return spec;
  const chapter = getBookFlow(place.book.category, "chapter", place.chapter.id);
  return chapter ? withChapterOrigin(spec, chapter, place.book.category, route) : spec;
}
