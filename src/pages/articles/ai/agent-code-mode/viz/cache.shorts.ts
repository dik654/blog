import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: search-and-cache(3절). 5분 수명 캐시(쓰기 1.25, 읽기 0.1)의 40번 요청 정의 몫이며 모두 가정이다. */
const PREFIX = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "prefix", label: "캐시 앞부분", role, x: C[0], y: R[0], tone });
const BODY = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "body", label: "대화 기록", role, x: C[0], y: R[1], tone });

export const SEARCH_CACHE_SHORT: ShortExplainerSpec = {
  id: "code-mode-cache",
  tag: "7장 · 캐시",
  question: "검색해도 캐시가 남을까?",
  scenes: [
    {
      label: "정의 추가",
      title: "요청의 도구 정의를 바꾸면 캐시를 잃는다",
      subtitle: "6장의 규칙",
      diagram: {
        nodes: [PREFIX("전부 다시 씀", "warn"), BODY("함께 무효"), { id: "add", label: "도구 추가", role: "요청을 고침", x: C[1], y: R[0], tone: "warn" }],
        edges: [{ from: "add", to: "prefix" }, { from: "prefix", to: "body" }],
        pulses: [{ from: "add", to: "prefix", kind: "request" }],
        highlight: ["add"],
      },
      takeaway: "**도구 추가**를 요청에 직접 하면 캐시가 매번 깨진다",
      narration: "도구 정의가 바뀌면 지시와 메시지까지 캐시를 전부 잃는다. 필요할 때마다 도구 추가를 요청에 하면 캐시 앞부분을 매번 다시 써야 한다.",
      mentions: ["도구 추가", "캐시 앞부분"],
    },
    {
      label: "뒤에 붙임",
      title: "찾은 정의는 대화 기록 중간에 붙는다",
      subtitle: "앞부분은 1,104 그대로",
      diagram: {
        nodes: [PREFIX("1,104 그대로"), BODY("찾은 정의 450"), { id: "find", label: "검색 결과", role: "tool_reference", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "prefix", to: "body" }, { from: "find", to: "body" }],
        pulses: [{ from: "find", to: "body", kind: "payload" }],
        highlight: ["find"],
      },
      takeaway: "**캐시 앞부분**이 그대로라 캐시가 유지된다",
      narration: "deferred 도구는 시스템 지시 앞부분에 들어가지 않고, 찾으면 tool_reference 블록이 대화 기록에 붙는다. 캐시 앞부분이 바뀌지 않으니 캐시가 유지된다.",
      mentions: ["캐시 앞부분", "대화 기록", "tool_reference"],
    },
    {
      label: "40번",
      title: "캐시를 써도 전부 싣는 비용이 약 6.4배다",
      subtitle: "정의와 안내 비용을 기본 단가로 환산",
      diagram: {
        nodes: [PREFIX("쓰기 뒤 읽기"), BODY("450도 읽기"), { id: "all", label: "전부 싣기", role: "51,263.1", x: C[1], y: R[0], tone: "warn" }, { id: "few", label: "찾아 싣기", role: "7,958.1", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "prefix", to: "body" }],
        marks: [{ x: 222, y: 160, text: "약 6.4배 차이", anchor: "middle" }],
        highlight: ["few"],
      },
      takeaway: "**찾아 싣기**는 51,263.1을 7,958.1로 줄인다",
      narration: "5분 수명 캐시를 쓴 40번의 요청에서 정의와 안내의 환산 비용은 전부 싣기 51,263.1토큰, 찾아 싣기 7,958.1토큰이다. 전부 싣는 비용이 약 6.4배다. 창에는 8,400토큰만큼 자리가 더 남는다.",
      mentions: ["전부 싣기", "찾아 싣기", "6.4배"],
      textOnly: ["캐시 앞부분"],
    },
  ],
};
