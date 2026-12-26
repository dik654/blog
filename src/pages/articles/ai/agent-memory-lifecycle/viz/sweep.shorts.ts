import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: lifecycle(5절). 고치기·합치기·줄이기의 방향을 보인다. */
const LOG: ShortNode = { id: "log", label: "기록", role: "원문", x: C[0], y: R[0], tone: "store" };
const MEMO = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "memo", label: "메모", role, x: C[1], y: R[0], tone });
const WIKI = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "wiki", label: "정리 표현", role, x: C[1], y: R[1], tone });
const INDEX = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "index", label: "색인", role, x: C[0], y: R[1], tone });

export const MEMORY_SWEEP_SHORT: ShortExplainerSpec = {
  id: "memory-sweep",
  tag: "8장 · 정리",
  question: "층 사이는 누가 옮길까?",
  scenes: [
    {
      label: "고치기",
      title: "원문 기록과 맞춰 틀린 메모를 고친다",
      subtitle: "세션이 없는 시간에",
      diagram: {
        nodes: [LOG, MEMO("틀린 포트", "warn")],
        edges: [{ from: "log", to: "memo" }],
        pulses: [{ from: "log", to: "memo", kind: "payload" }],
        marks: [{ x: 144, y: 118, text: "본 작업과 창을 나누지 않음", anchor: "middle" }],
        highlight: ["memo"],
      },
      takeaway: "**기록**과 맞춰 보면 메모의 검증이 된다",
      narration: "메모는 그 순간 눈에 띈 것을 적은 글이다. 오프라인 정리는 기록과 메모를 맞춰 볼 수 있어, 메모만 읽는 세션이 못 하는 검증을 해낸다.",
      mentions: ["기록", "메모"],
    },
    {
      label: "합치기",
      title: "DB 메모 열두 개를 한 문서로 합친다",
      subtitle: "메모 → 정리 표현",
      diagram: {
        nodes: [LOG, MEMO("DB 메모 12개"), WIKI("한 문서로", "accent")],
        edges: [{ from: "memo", to: "wiki" }, { from: "log", to: "memo" }],
        pulses: [{ from: "memo", to: "wiki", kind: "payload" }],
        highlight: ["wiki"],
      },
      takeaway: "**정리 표현**이 흩어진 메모를 한 곳에 모은다",
      narration: "같은 주제의 메모 열두 개를 위키 같은 정리 표현 한 문서로 엮는다.",
      mentions: ["정리 표현", "메모"],
    },
    {
      label: "줄이기",
      title: "맨 위 색인 300줄을 90줄로 줄인다",
      subtitle: "상세는 아래로 내림",
      diagram: {
        nodes: [LOG, MEMO("DB 메모 12개"), WIKI("한 문서로"), INDEX("300줄 → 90줄")],
        edges: [{ from: "wiki", to: "index" }, { from: "memo", to: "wiki" }],
        pulses: [{ from: "wiki", to: "index", kind: "payload" }],
        highlight: ["index"],
      },
      takeaway: "**색인**은 상세를 내리고 링크만 남긴다",
      narration: "맨 위 층에서 하는 일은 줄이기다. 상세를 정리 표현으로 내리고 색인에는 링크만 남겨 300줄을 90줄로 만든다(가정).",
      mentions: ["색인", "정리 표현", "90줄"],
    },
  ],
};
