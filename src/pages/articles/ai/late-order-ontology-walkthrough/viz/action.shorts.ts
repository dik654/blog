import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: actions(6절). directAlternateSupply가 돌아가는 순서. */
const MAN = (w = false): ShortNode => ({ id: "man", label: "구매 담당", role: "지시 제출", x: C[0], y: R[0], w: w ? 284 : undefined, tone: "accent" });
const ACT = (w = false): ShortNode => (w ? { id: "act", label: "대체 지시", role: "제출 기준 확인", x: C[0], y: R[1], w: 284 } : { id: "act", label: "대체 지시", role: "제출 기준 확인", x: C[1], y: R[0] });
const PUR: ShortNode = { id: "pur", label: "구매 시스템", role: "원 시스템", x: C[1], y: R[1], tone: "store" };
const NEW: ShortNode = { id: "new", label: "새 발주", role: "REQUESTED", x: C[1], y: R[2] };
const OLD: ShortNode = { id: "old", label: "옛 발주", role: "SUPERSEDED", x: C[0], y: R[2] };
const LOG: ShortNode = { id: "log", label: "행위 로그", role: "누가·언제·조건", x: C[0], y: R[3], tone: "store" };

export const LATE_ORDER_ACTION_SHORT: ShortExplainerSpec = {
  id: "late-order-action",
  tag: "예제 · 대체 발주 지시",
  question: "지시 한 번이 어떤 순서로 시스템에 반영될까?",
  scenes: [
    {
      label: "제출",
      title: "담당자가 대체 지시를 제출합니다",
      subtitle: "그룹·승인·부품·수량·상태를 먼저 따집니다",
      diagram: { nodes: [MAN(true), ACT(true)], edges: [{ from: "man", to: "act", label: "제출" }], pulses: [{ from: "man", to: "act", kind: "request" }], highlight: ["act"] },
      takeaway: "기준을 통과해야 **실행**됩니다",
      narration: "대체 지시는 제출자가 구매 담당 그룹이고, 공급 조건이 승인됐고, 부품과 수량과 발주 상태가 맞아야 지시가 실행됩니다.",
      mentions: ["대체 지시", "구매 담당"],
    },
    {
      label: "원 시스템",
      title: "구매 시스템에 요청부터 보냅니다",
      subtitle: "성공해야 다음 변경으로 갑니다",
      diagram: { nodes: [MAN(), ACT(), PUR], edges: [{ from: "man", to: "act", dir: "none" }, { from: "act", to: "pur", label: "요청 먼저", labelSide: "flip" }], pulses: [{ from: "act", to: "pur", kind: "request" }], highlight: ["pur"] },
      takeaway: "원 시스템 호출이 **먼저**입니다",
      narration: "구매 시스템의 구매 요청 API를 먼저 부릅니다. 실패하면 온톨로지는 아무것도 바꾸지 않습니다.",
      mentions: ["구매 시스템"],
    },
    {
      label: "새 발주",
      title: "돌려받은 요청 번호로 새 발주를 만듭니다",
      subtitle: "입고 예정일은 오늘 + 리드타임입니다",
      diagram: { nodes: [MAN(), ACT(), PUR, NEW], edges: [{ from: "man", to: "act", dir: "none" }, { from: "act", to: "pur", dir: "none" }, { from: "pur", to: "new", label: "요청번호" }], pulses: [{ from: "pur", to: "new", kind: "payload" }], highlight: ["new"] },
      takeaway: "새 발주의 상태는 **REQUESTED**입니다",
      narration: "구매 시스템이 돌려준 요청 번호를 새 발주에 적고, 입고 예정일은 오늘 + 7일로 둡니다.",
      mentions: ["새 발주", "요청번호"],
    },
    {
      label: "옛 발주",
      title: "옛 발주는 대체됨으로 바뀝니다",
      subtitle: "할당도 새 발주로 옮깁니다",
      diagram: { nodes: [MAN(), ACT(), PUR, NEW, OLD], edges: [{ from: "man", to: "act", dir: "none" }, { from: "act", to: "pur", dir: "none" }, { from: "pur", to: "new", dir: "none" }, { from: "new", to: "old" }], highlight: ["old"] },
      takeaway: "옛 발주는 **SUPERSEDED**입니다",
      narration: "새 발주가 옛 발주를 대체함이라는 링크를 걸고, 할당을 새 발주로 옮기고, 옛 발주는 SUPERSEDED로 바꿉니다.",
      mentions: ["옛 발주"],
    },
    {
      label: "로그",
      title: "누가 어떤 조건에서 했는지 남깁니다",
      subtitle: "Q5에 답하는 재료입니다",
      diagram: { nodes: [MAN(), ACT(), PUR, NEW, OLD, LOG], edges: [{ from: "man", to: "act", dir: "none" }, { from: "act", to: "pur", dir: "none" }, { from: "pur", to: "new", dir: "none" }, { from: "new", to: "old", dir: "none" }, { from: "old", to: "log", label: "기록" }], pulses: [{ from: "old", to: "log", kind: "payload" }], highlight: ["log"] },
      takeaway: "지난 분기 결과는 **로그**로 답합니다",
      narration: "행위 로그에 누가, 언제, 그때 본 지연 일수와 조건을 남깁니다. 지난 분기에 누가 어떤 대체를 했는지는 이 로그로만 알 수 있습니다.",
      mentions: ["행위 로그"],
    },
  ],
};
