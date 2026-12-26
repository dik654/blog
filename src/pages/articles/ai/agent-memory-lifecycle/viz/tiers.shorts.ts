import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: layers(3절). Anthropic 메모리 글의 네 층을 아래에서 위로 쌓는다. */
const LOG: ShortNode = { id: "log", label: "기록", role: "8턴 대화 전부", x: C[0], y: R[3], tone: "store" };
const MEMO: ShortNode = { id: "memo", label: "메모", role: "한 줄 60 token", x: C[0], y: R[2], tone: "store" };
const WIKI: ShortNode = { id: "wiki", label: "정리 표현", role: "환경 준비 문서", x: C[0], y: R[1] };
const INDEX: ShortNode = { id: "index", label: "주입 색인", role: "줄당 25 token", x: C[0], y: R[0], tone: "accent" };
const READER = (role: string, y: number): ShortNode => ({ id: "who", label: "읽는 쪽", role, x: C[1], y, tone: "base" });

export const MEMORY_TIERS_SHORT: ShortExplainerSpec = {
  id: "memory-four-tiers",
  tag: "8장 · 네 층",
  question: "층은 누가 읽을까?",
  scenes: [
    {
      label: "기록",
      title: "맨 아래는 검색할 수 있는 작업 기록이다",
      subtitle: "양이 많고 거의 안 읽힌다",
      diagram: {
        nodes: [LOG, READER("검색", R[3]), { id: "sweeper", label: "정리 작업", role: "기록을 읽음", x: C[1], y: R[2] }],
        edges: [{ from: "log", to: "who" }, { from: "log", to: "sweeper", dir: "none" }],
        pulses: [{ from: "log", to: "who", kind: "payload" }],
        highlight: ["log"],
      },
      takeaway: "**기록**은 정리 작업과 검색이 읽는다",
      narration: "8턴의 대화와 도구 결과 전부가 기록에 남고, 검색하거나 정리 작업이 읽는다.",
      mentions: ["기록", "정리 작업", "검색"],
    },
    {
      label: "메모",
      title: "그 위에 눈에 띈 것을 적은 메모가 있다",
      subtitle: "필요하다고 판단한 세션이 읽음",
      diagram: {
        nodes: [LOG, MEMO, READER("필요한 세션", R[2])],
        edges: [{ from: "log", to: "memo" }, { from: "memo", to: "who" }],
        pulses: [{ from: "memo", to: "who", kind: "payload" }],
        highlight: ["memo"],
      },
      takeaway: "**메모**는 필요하다고 판단한 세션만 읽는다",
      narration: "DB를 먼저 띄운다는 약 60 token의 메모는 필요하다고 판단한 세션이 읽는다.",
      mentions: ["메모", "세션"],
    },
    {
      label: "표현",
      title: "메모를 정리해 주제별 문서를 만든다",
      subtitle: "관련 질문이 나온 세션이 읽음",
      diagram: {
        nodes: [LOG, MEMO, WIKI, READER("관련 질문 세션", R[1])],
        edges: [{ from: "log", to: "memo" }, { from: "memo", to: "wiki" }, { from: "wiki", to: "who" }],
        pulses: [{ from: "wiki", to: "who", kind: "payload" }],
        highlight: ["wiki"],
      },
      takeaway: "**정리 표현**은 관련 질문이 나올 때 읽는다",
      narration: "테스트 환경 준비를 한 쪽에 모은 정리 표현은 관련 질문이 나온 세션이 읽는다.",
      mentions: ["정리 표현", "세션"],
    },
    {
      label: "색인",
      title: "맨 위 색인은 모든 세션이 처음부터 읽는다",
      subtitle: "위로 갈수록 작다",
      diagram: {
        nodes: [LOG, MEMO, WIKI, INDEX, READER("모든 세션", R[0])],
        edges: [{ from: "log", to: "memo" }, { from: "memo", to: "wiki" }, { from: "wiki", to: "index" }, { from: "index", to: "who" }],
        pulses: [{ from: "index", to: "who", kind: "payload" }],
        highlight: ["index"],
      },
      takeaway: "**주입 색인**은 모든 세션이 처음부터 읽는다",
      narration: "메모 한 줄마다 제목과 힌트 약 25 token을 적은 주입 색인은 모든 세션이 처음부터 읽는다. 층은 자주 읽히는 정도로 나뉜다.",
      mentions: ["주입 색인", "모든 세션"],
    },
  ],
};
