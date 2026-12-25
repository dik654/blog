import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: two-axes(6절). 해오름부품 승인이 1월 12일에 정해졌는데 시스템에는 1월 14일에 기록됐을 때,
 * 1월 13일 화면과 1월 20일의 질문이 서로 다른 답을 하는 이유. 날짜와 값은 설명용 가정이다.
 */
const REAL: ShortNode = { id: "real", label: "현실", role: "1/12 승인", x: C[0], y: R[0], tone: "accent" };
const REC: ShortNode = { id: "rec", label: "기록", role: "1/14 입력", x: C[0], y: R[1], tone: "store" };
const SCREEN: ShortNode = { id: "screen", label: "1/13 화면", role: "심사중", x: C[1], y: R[1] };
const ASK: ShortNode = { id: "ask", label: "1/20 질문", role: "1/13은?", x: C[0], y: R[2] };
const THEN: ShortNode = { id: "then", label: "그때 안 것", role: "심사중", x: C[1], y: R[2] };
const NOW: ShortNode = { id: "now", label: "지금 아는 것", role: "승인", x: C[0], y: R[3], tone: "accent" };

export const TWO_TIME_AXES_SHORT: ShortExplainerSpec = {
  id: "valid-time-and-record-time",
  tag: "시간 두 축 · 유효와 기록",
  question: "같은 날의 값을 물어도 언제 묻느냐에 따라 답이 달라지는 까닭은?",
  scenes: [
    {
      label: "현실",
      title: "1월 12일에 위원회가 승인했습니다",
      subtitle: "현실에서 값이 참이 된 날입니다",
      diagram: { nodes: [REAL], marks: [{ x: 144, y: 110, text: "유효 시작 1/12", anchor: "middle" }], highlight: ["real"] },
      takeaway: "현실에서 참이 된 날은 **1/12**입니다",
      narration: "해오름부품은 1/12 승인으로 정해졌습니다. 현실에서 이 값이 참이 된 날이 유효 시간의 시작입니다.",
      mentions: ["현실", "1/12 승인"],
    },
    {
      label: "기록",
      title: "시스템에는 이틀 뒤에 입력됩니다",
      subtitle: "우리가 알게 된 날은 1월 14일입니다",
      diagram: { nodes: [REAL, REC], edges: [{ from: "real", to: "rec", label: "2일 늦음" }], pulses: [{ from: "real", to: "rec", kind: "payload" }], highlight: ["rec"] },
      takeaway: "기록한 날은 **1/14**입니다",
      narration: "엑셀을 고친 1/14 입력은 현실보다 이틀 늦게 기록됩니다. 시스템이 알게 된 시각이 기록 시간입니다.",
      mentions: ["기록", "1/14 입력"],
    },
    {
      label: "화면",
      title: "1월 13일 화면은 심사중이라고 보여 줍니다",
      subtitle: "그날 기록에는 아직 승인이 없습니다",
      diagram: { nodes: [REAL, REC, SCREEN], edges: [{ from: "real", to: "rec", dir: "none" }, { from: "rec", to: "screen", label: "읽음" }], pulses: [{ from: "rec", to: "screen", kind: "payload" }], highlight: ["screen"] },
      takeaway: "1/13 화면은 **심사중**이었습니다",
      narration: "1/13 화면은 기록이 아직 바뀌기 전이라 구매 담당자에게 심사중이라고 보여 주었습니다. 그날 화면은 틀리지 않았습니다.",
      mentions: ["1/13 화면", "심사중"],
    },
    {
      label: "질문",
      title: "1월 20일에 1월 13일의 상태를 묻습니다",
      subtitle: "그날 실제로는 어땠나, 그날 우리는 무엇을 알았나",
      diagram: { nodes: [REAL, REC, SCREEN, ASK], edges: [{ from: "real", to: "rec", dir: "none" }, { from: "rec", to: "screen", dir: "none" }, { from: "ask", to: "rec", label: "묻기" }], highlight: ["ask"] },
      takeaway: "묻는 말이 두 가지로 갈립니다",
      narration: "1/20 질문은 1/13의 상태를 묻습니다. 그날 실제로 어땠는지와 그날 우리가 무엇을 알고 있었는지는 서로 다른 질문입니다.",
      mentions: ["1/20 질문"],
      textOnly: ["두 가지"], // 다음 두 장면의 상자로 풀림
    },
    {
      label: "그때",
      title: "그날 우리가 알던 것은 심사중입니다",
      subtitle: "기록 시간을 1월 13일에 맞춰 읽습니다",
      diagram: { nodes: [REAL, REC, SCREEN, ASK, THEN], edges: [{ from: "real", to: "rec", dir: "none" }, { from: "rec", to: "screen", dir: "none" }, { from: "ask", to: "then", label: "그때" }], pulses: [{ from: "ask", to: "then", kind: "request" }], highlight: ["then"] },
      takeaway: "그때 안 것은 **심사중**입니다",
      narration: "그날 우리가 알던 것을 물으면 기록 시간을 1월 13일에 맞춰 읽으므로 심사중입니다. 그날 한 판단이 왜 그랬는지 따질 때 쓰는 답입니다.",
      mentions: ["그때 안 것", "심사중", "그때"],
    },
    {
      label: "지금",
      title: "지금 아는 1월 13일은 승인입니다",
      subtitle: "기록 시간을 오늘에 맞춰 읽습니다",
      diagram: { nodes: [REAL, REC, SCREEN, ASK, THEN, NOW], edges: [{ from: "real", to: "rec", dir: "none" }, { from: "rec", to: "screen", dir: "none" }, { from: "ask", to: "then", dir: "none" }, { from: "ask", to: "now", label: "지금", labelSide: "flip" }], pulses: [{ from: "ask", to: "now", kind: "request" }], highlight: ["now"] },
      takeaway: "지금 아는 것은 **승인**입니다",
      narration: "오늘의 기록으로 1월 13일을 읽으면 승인입니다. 현실에서는 이미 승인된 날이었기 때문입니다.",
      mentions: ["지금 아는 것", "승인", "지금"],
    },
  ],
};
