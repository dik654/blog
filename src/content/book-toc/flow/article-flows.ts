import { AI_ARTICLE_FLOW, type ArticleFlowEntry } from "./ai-articles.ts";
import { CLOUD_ARTICLE_FLOW } from "./cloud-articles.ts";
import { GPU_ARTICLE_FLOW } from "./gpu-articles.ts";

// 브라우저와 첫 화면 검사가 같은 목록을 쓴다. 그림 파일은 앱에서만 필요할 때 불러온다.
export const ARTICLE_FLOWS: Readonly<Record<string, Readonly<Record<string, ArticleFlowEntry>>>> = {
  ai: AI_ARTICLE_FLOW,
  gpu: GPU_ARTICLE_FLOW,
  cloud: CLOUD_ARTICLE_FLOW,
};
