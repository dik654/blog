import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: sources(4절). 같은 부품 P-00417이 세 곳에서 세 가지 표기로 나온다. */
const ERP: ShortNode = { id: "erp", label: "P-00417", role: "ERP", x: C[0], y: R[0], tone: "store" };
const PUR: ShortNode = { id: "pur", label: "417", role: "구매 시스템", x: C[1], y: R[0], tone: "store" };
const XLS: ShortNode = { id: "xls", label: "P-417", role: "엑셀", x: C[0], y: R[1], tone: "store" };
const RULE: ShortNode = { id: "rule", label: "정규화", role: "접두어·0 채움", x: C[1], y: R[1], tone: "accent" };
const KEY: ShortNode = { id: "key", label: "P-00417", role: "정본 키", x: C[0], y: R[2], w: 284 };

export const LATE_ORDER_KEYS_SHORT: ShortExplainerSpec = {
  id: "late-order-keys",
  tag: "예제 · 키 맞추기",
  question: "세 가지로 적힌 품번은 어떻게 하나가 될까?",
  scenes: [
    {
      label: "두 표기",
      title: "ERP와 구매 시스템은 품번을 다르게 적습니다",
      subtitle: "같은 부품입니다",
      diagram: { nodes: [ERP, PUR], marks: [{ x: 144, y: 110, text: "같은 부품, 다른 글자", anchor: "middle" }], highlight: ["erp", "pur"] },
      takeaway: "같은 부품이 **두 글자**로 적혔습니다",
      narration: "ERP는 P-00417, 구매 시스템은 417이라고 적습니다. 글자가 다르니 그대로는 합쳐지지 않습니다.",
      mentions: ["P-00417", "417"],
    },
    {
      label: "규칙",
      title: "엑셀의 P-417까지 하나의 규칙에 넣습니다",
      subtitle: "접두어를 붙이고 다섯 자리로 채웁니다",
      diagram: {
        nodes: [ERP, PUR, XLS, RULE],
        edges: [{ from: "erp", to: "rule" }, { from: "pur", to: "rule" }, { from: "xls", to: "rule" }],
        pulses: [{ from: "pur", to: "rule", kind: "payload" }, { from: "xls", to: "rule", kind: "payload" }],
        highlight: ["rule"],
      },
      takeaway: "세 표기를 **한 규칙**에 통과시킵니다",
      narration: "엑셀에는 P-417이 있습니다. 세 표기를 같은 정규화 규칙에 통과시킵니다.",
      mentions: ["P-417", "정규화"],
    },
    {
      label: "정본",
      title: "규칙을 지나면 정본 키 하나가 됩니다",
      subtitle: "개정 접미사 -A는 따로 떼어 둡니다",
      diagram: {
        nodes: [ERP, PUR, XLS, RULE, KEY],
        edges: [{ from: "erp", to: "rule", dir: "none" }, { from: "pur", to: "rule", dir: "none" }, { from: "xls", to: "rule", dir: "none" }, { from: "rule", to: "key" }],
        pulses: [{ from: "rule", to: "key", kind: "payload" }],
        highlight: ["key"],
      },
      takeaway: "정본 키는 **P-00417** 하나입니다",
      narration: "규칙을 지난 값이 정본 키 P-00417입니다. 00310-A의 -A는 개정이라 부품 키에서 떼어 발주의 속성으로 둡니다.",
      mentions: ["정본 키", "P-00417"],
    },
  ],
};
