import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: overview(1절). 지금 하는 방식: 세 곳의 값이 사람 손으로 모인다. 숫자는 ../data.ts. */
const ERP: ShortNode = { id: "erp", label: "ERP", role: "미출고 주문", x: C[0], y: R[0], tone: "store" };
const PUR: ShortNode = { id: "pur", label: "구매 시스템", role: "미입고 발주", x: C[1], y: R[0], tone: "store" };
const XLS: ShortNode = { id: "xls", label: "엑셀", role: "공급사 조건", x: C[0], y: R[1], tone: "store" };
const MAN: ShortNode = { id: "man", label: "구매 담당", role: "손으로 맞춤", x: C[1], y: R[1], tone: "accent" };
const ORD: ShortNode = { id: "ord", label: "대체 발주", role: "지시", x: C[1], y: R[2] };

export const LATE_ORDER_TODAY_SHORT: ShortExplainerSpec = {
  id: "late-order-today",
  tag: "예제 · 지금 하는 방식",
  question: "납기를 못 맞출 주문을 지금은 어떻게 찾을까?",
  scenes: [
    {
      label: "두 시스템",
      title: "주문과 발주는 서로 다른 시스템에 있습니다",
      subtitle: "ERP는 주문, 구매 시스템은 발주를 압니다",
      diagram: { nodes: [ERP, PUR], marks: [{ x: 144, y: 110, text: "서로 모르는 두 목록", anchor: "middle" }], highlight: ["erp", "pur"] },
      takeaway: "주문과 발주는 **따로** 삽니다",
      narration: "ERP에는 아직 나가지 않은 주문이, 구매 시스템에는 아직 들어오지 않은 발주가 있습니다. 두 시스템은 서로를 모릅니다.",
      mentions: ["ERP", "구매 시스템"],
    },
    {
      label: "엑셀",
      title: "담당자가 엑셀에서 손으로 맞춥니다",
      subtitle: "품번 형식이 달라 직접 고칩니다",
      diagram: {
        nodes: [ERP, PUR, XLS, MAN],
        edges: [{ from: "erp", to: "man" }, { from: "pur", to: "man" }, { from: "xls", to: "man" }],
        pulses: [{ from: "erp", to: "man", kind: "payload" }, { from: "pur", to: "man", kind: "payload" }, { from: "xls", to: "man", kind: "payload" }],
        highlight: ["man"],
      },
      takeaway: "세 곳의 값이 **사람 손**에 모입니다",
      narration: "담당자가 주문 목록과 발주 목록을 내려받아 품번으로 맞춥니다. 대체 공급사는 구매팀 공유 엑셀에서 찾습니다.",
      mentions: ["엑셀"],
    },
    {
      label: "지시",
      title: "찾아낸 건에만 대체 발주를 지시합니다",
      subtitle: "하루 40분, 놓치는 건이 주 2~3건입니다(가정)",
      diagram: {
        nodes: [ERP, PUR, XLS, MAN, ORD],
        edges: [{ from: "erp", to: "man", dir: "none" }, { from: "pur", to: "man", dir: "none" }, { from: "xls", to: "man", dir: "none" }, { from: "man", to: "ord", label: "지시", labelSide: "flip" }],
        pulses: [{ from: "man", to: "ord", kind: "request" }],
        highlight: ["ord"],
      },
      takeaway: "맞추는 데 **40분**, 놓치는 건 주 2~3건입니다",
      narration: "맞추는 데 하루 40분이 들고, 그래도 주에 두세 건은 놓칩니다. 찾아낸 건에 대체 발주를 지시하는데, 이 맞추는 일을 모델로 옮기는 것이 출발점입니다.",
      mentions: ["대체 발주"],
    },
  ],
};
