import type { ArticleFlowEntry } from "./ai-articles.ts";

/** philosophy-topics 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `philosophy-topics/articles/<slug>.shorts.ts`에 둔다. */
export const PHILOSOPHY_TOPICS_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "consciousness-pain-and-other-minds": { scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }] },
  "aesthetic-taste-judgment-and-context": { scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }] },
  "identity-through-change": { scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }] },
  "free-will-control-and-responsibility": { scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }] },
  "meaning-in-life-attraction-worth-and-commitment": { scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }] },
  "reference-context-and-speech-acts": { scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }] },
};
