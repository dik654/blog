import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: compaction(9절). 압축은 같은 세션 안의 일이고, 검색은 기록 층에서 꺼내는 수단이다. */
const NOW = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "now", label: "지금 세션", role, x: C[0], y: R[0], tone });
const SUM = (role: string): ShortNode => ({ id: "sum", label: "압축 요약", role, x: C[1], y: R[0], tone: "muted" });
const NEXT: ShortNode = { id: "next", label: "다음 세션", role: "요약은 못 받음", x: C[0], y: R[1], tone: "warn" };
const STORE: ShortNode = { id: "store", label: "메모·기록", role: "세션 뒤에도 남음", x: C[1], y: R[1], tone: "store" };

export const MEMORY_COMPACTION_SHORT: ShortExplainerSpec = {
  id: "memory-compaction",
  tag: "8장 · 압축과 검색",
  question: "요약은 다음 날에 갈까?",
  scenes: [
    {
      label: "압축",
      title: "창이 차면 오래된 대화를 요약한다",
      subtitle: "같은 세션을 이어 간다",
      diagram: {
        nodes: [NOW("창이 가득 참", "warn"), SUM("대화를 줄임"), { id: "old", label: "오래된 대화", role: "요약할 대상", x: C[0], y: R[1] }],
        edges: [{ from: "now", to: "sum", dir: "both" }, { from: "old", to: "now", dir: "none" }],
        pulses: [{ from: "now", to: "sum", kind: "payload" }],
        highlight: ["sum"],
      },
      takeaway: "**압축 요약**은 같은 세션의 일이다",
      narration: "압축은 창이 찰 때 오래된 대화를 압축 요약으로 바꿔 지금 세션을 이어 가는 일이다.",
      mentions: ["압축 요약", "지금 세션"],
    },
    {
      label: "끝남",
      title: "세션이 끝나면 요약도 사라진다",
      subtitle: "그래서 메모리가 아니다",
      diagram: {
        nodes: [NOW("세션이 끝남", "muted"), SUM("함께 사라짐"), NEXT],
        edges: [{ from: "now", to: "sum", dir: "none" }, { from: "now", to: "next", dashed: true }],
        pulses: [{ from: "now", to: "next", kind: "request" }],
        highlight: ["next"],
      },
      takeaway: "**다음 세션**은 요약을 받지 못한다",
      narration: "압축 요약은 그 세션과 함께 사라지고 다음 세션에 전해지지 않는다.",
      mentions: ["압축 요약", "다음 세션"],
    },
    {
      label: "남기기",
      title: "살아남아야 할 것은 메모리에 적는다",
      subtitle: "검색은 기록에서 꺼냄",
      diagram: {
        nodes: [NOW("필요한 것을 적음", "accent"), SUM("창을 작게"), { id: "next", label: "다음 세션", role: "찾아 읽음", x: C[0], y: R[1] }, STORE],
        edges: [{ from: "now", to: "store" }, { from: "store", to: "next" }],
        pulses: [{ from: "now", to: "store", kind: "payload" }, { from: "store", to: "next", kind: "payload", delay: 0.8 }],
        marks: [{ x: 2, y: 160, text: "검색으로 조각 찾기", anchor: "start" }],
        highlight: ["store"],
      },
      takeaway: "**메모·기록**에서 다음 세션이 꺼내 읽는다",
      narration: "압축은 창을 작게 유지하고 메모리는 살아남을 정보를 맡는다. 메모·기록에 색인을 두고 질문에 맞는 조각을 찾는 검색은 기록 층에서 꺼내는 수단이다.",
      mentions: ["메모·기록", "검색"],
    },
  ],
};
