import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: model(3절). 개체 여섯과 관계. 할당 수량 40은 ../data.ts의 SO-1042/2. */
const ORD = (wide = false): ShortNode => ({ id: "ord", label: "주문", role: "SO-1042", x: C[0], y: R[0], w: wide ? 284 : undefined });
const LINE = (wide = false): ShortNode => ({ id: "line", label: "주문 라인", role: "SO-1042/2", x: C[0], y: R[1], w: wide ? 284 : undefined, tone: "accent" });
const PART: ShortNode = { id: "part", label: "부품", role: "P-00417", x: C[1], y: R[1] };
const PO: ShortNode = { id: "po", label: "발주", role: "PO-7731", x: C[0], y: R[2] };
const SUP: ShortNode = { id: "sup", label: "공급사", role: "S-203", x: C[0], y: R[3] };
const OFFER: ShortNode = { id: "offer", label: "공급 조건", role: "S-311", x: C[1], y: R[2], tone: "store" };
const E1 = { from: "ord", to: "line", label: "1:N", labelSide: "flip" as const };

export const LATE_ORDER_MODEL_SHORT: ShortExplainerSpec = {
  id: "late-order-model",
  tag: "예제 · 개체와 관계",
  question: "개체 여섯은 어떻게 이어지나?",
  scenes: [
    {
      label: "주문 라인",
      title: "결정의 단위는 주문 라인이다",
      subtitle: "주문 하나에 라인이 여러 개다",
      diagram: { nodes: [ORD(true), LINE(true)], edges: [{ ...E1, labelSide: undefined }], highlight: ["line"] },
      takeaway: "주문 하나에 **라인 N개**가 달린다",
      narration: "약속 납기는 주문이 아니라 라인마다 있다. 그래서 지연 여부도 주문 라인 단위로 판단한다.",
      mentions: ["주문 라인", "주문"],
    },
    {
      label: "부품",
      title: "라인은 부품 하나를 요청한다",
      subtitle: "품번은 두 시스템의 표기를 맞춘 결과다",
      diagram: { nodes: [ORD(), LINE(), PART], edges: [E1, { from: "line", to: "part" }], highlight: ["part"] },
      takeaway: "라인이 요청하는 부품은 **하나**다",
      narration: "주문 라인은 부품 하나를 요청한다. 다음 장면부터 나오는 것들은 이 부품을 고리로 이어진다.",
      mentions: ["부품"],
    },
    {
      label: "발주",
      title: "발주가 부품을 들여와 라인을 채운다",
      subtitle: "라인과 발주 사이에 수량이 붙는다",
      diagram: {
        nodes: [ORD(), LINE(), PART, PO],
        edges: [{ ...E1, dir: "none" }, { from: "line", to: "part", dir: "none" }, { from: "line", to: "po", label: "할당 40", dir: "both", labelSide: "flip" }, { from: "po", to: "part" }],
        highlight: ["po"],
      },
      takeaway: "관계에 **할당 수량 40**이 붙는다",
      narration: "발주 PO-7731이 같은 부품을 들여오고, 라인과 발주 사이에는 할당 40이라는 수량이 붙는다. 관계가 속성을 가지는 자리다.",
      mentions: ["발주", "할당 40"],
    },
    {
      label: "공급사",
      title: "발주는 한 공급사에서 온다",
      subtitle: "공급사 키는 대응표가 발급한다",
      diagram: {
        nodes: [ORD(), LINE(), PART, PO, SUP],
        edges: [{ ...E1, dir: "none" }, { from: "line", to: "part", dir: "none" }, { from: "line", to: "po", dir: "both" }, { from: "po", to: "part", dir: "none" }, { from: "po", to: "sup", label: "공급", labelSide: "flip" }],
        highlight: ["sup"],
      },
      takeaway: "현재 공급사는 **S-203**이다",
      narration: "PO-7731은 공급사 S-203에서 온다. 엑셀에는 이름뿐이고 구매 시스템에는 코드뿐이라 대응표로 키를 맞춘다.",
      mentions: ["공급사", "S-203"],
    },
    {
      label: "공급 조건",
      title: "공급사와 부품 사이에 공급 조건이 놓인다",
      subtitle: "리드타임과 단가가 여기 있다",
      diagram: {
        nodes: [ORD(), LINE(), PART, PO, SUP, OFFER],
        edges: [{ ...E1, dir: "none", label: undefined }, { from: "line", to: "part", dir: "none" }, { from: "line", to: "po", dir: "none" }, { from: "po", to: "part", dir: "none" }, { from: "po", to: "sup", dir: "none" }, { from: "offer", to: "part", label: "공급", labelSide: "flip" }, { from: "offer", to: "sup", dir: "none" }],
        highlight: ["offer"],
      },
      takeaway: "대체 후보는 **공급 조건**에서 고른다",
      narration: "공급 조건은 공급사와 부품을 잇는 연결 개체이며 리드타임·단가·승인 여부가 붙는다. 대체 공급사는 승인된 공급 조건 중에서 고른다.",
      mentions: ["공급 조건"],
    },
  ],
};
