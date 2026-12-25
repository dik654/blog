import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: open-world(4절). 발주 하나에 공급사 S-203과 S-311을 함수형 속성으로 함께 적으면 owlrl이 둘을 같은 회사로 결론 내고,
 * 그 결론이 "현재가 아닌 쪽의 공급 조건" 질의에 번지는 과정. 값은 본문 실행 결과(마루씰 조건 하나가 청솔정밀 20일 조건까지 늘어남)와 같은 설명용 가정.
 */
const S203: ShortNode = { id: "s203", label: "S-203", role: "청솔정밀", x: C[0], y: R[0] };
const S311: ShortNode = { id: "s311", label: "S-311", role: "마루씰", x: C[1], y: R[0] };
const PO: ShortNode = { id: "po", label: "발주 7731", role: "공급사 둘", x: C[0], y: R[1], tone: "warn" };
const FUNC: ShortNode = { id: "func", label: "함수형 속성", role: "값은 하나뿐", x: C[1], y: R[1], tone: "accent" };
const SAME: ShortNode = { id: "same", label: "같은 회사", role: "sameAs", x: C[1], y: R[2], tone: "warn" };
const Q: ShortNode = { id: "q", label: "대안 질의", role: "조건이 늘어남", x: C[1], y: R[3], tone: "warn" };
const CHK: ShortNode = { id: "chk", label: "SHACL", role: "maxCount 1", x: C[0], y: R[2], tone: "store" };

export const SAME_SUPPLIER_SHORT: ShortExplainerSpec = {
  id: "owl-functional-same-supplier",
  tag: "OWL · 이름 합치기",
  question: "발주 하나에 공급사를 둘 적으면 OWL은 오류를 내지 않고 무엇을 할까?",
  scenes: [
    {
      label: "둘",
      title: "한 발주에 공급사가 둘 적혔습니다",
      subtitle: "S-203과 S-311입니다",
      diagram: { nodes: [S203, S311, PO], edges: [{ from: "po", to: "s203" }, { from: "po", to: "s311" }], highlight: ["po"] },
      takeaway: "같은 **발주 7731**에 공급사가 둘입니다",
      narration: "발주 7731에 현재 공급사 S-203 청솔정밀과 대안 공급사 S-311 마루씰이 함께 적혔습니다. 사람이 보면 입력 실수입니다.",
      mentions: ["발주 7731", "S-203", "S-311"],
    },
    {
      label: "함수형",
      title: "그 속성이 함수형이라고 선언돼 있습니다",
      subtitle: "발주마다 값이 하나뿐이라는 뜻입니다",
      diagram: { nodes: [S203, S311, PO, FUNC], edges: [{ from: "po", to: "s203" }, { from: "po", to: "s311" }, { from: "func", to: "po", label: "선언" }], highlight: ["func"] },
      takeaway: "값이 하나뿐이라는 **선언**입니다",
      narration: "공급사를 적는 속성이 함수형 속성이라서 발주 하나에는 값이 하나뿐이어야 하는데, 지금은 둘이 들어와 있습니다.",
      mentions: ["함수형 속성"],
    },
    {
      label: "결론",
      title: "OWL은 둘이 같은 회사라고 결론 냅니다",
      subtitle: "다른 이름이 다른 개체라는 가정이 없습니다",
      diagram: { nodes: [PO, FUNC, SAME], edges: [{ from: "func", to: "po", dir: "none" }, { from: "func", to: "same", label: "추론" }], pulses: [{ from: "func", to: "same", kind: "payload" }], highlight: ["same"] },
      takeaway: "오류 대신 **같은 회사**라는 결론이 나옵니다",
      narration: "OWL은 이름이 다르다고 다른 개체라고 가정하지 않으므로 값이 둘이면 둘이 같은 회사라고 결론을 냅니다. 오류는 나지 않습니다.",
      mentions: ["같은 회사"],
      textOnly: ["OWL"],
    },
    {
      label: "번짐",
      title: "결론이 질의 결과에 번집니다",
      subtitle: "청솔정밀의 20일 조건이 대안으로 나옵니다",
      diagram: { nodes: [FUNC, SAME, Q], edges: [{ from: "same", to: "q", label: "번짐" }], pulses: [{ from: "same", to: "q", kind: "payload" }], highlight: ["q"] },
      takeaway: "대안이 **하나 더** 늘어납니다",
      narration: "현재가 아닌 쪽의 공급 조건을 묻는 대안 질의는 합치기 전에 마루씰의 조건 하나였는데, 합친 뒤에는 청솔정밀 자신의 20일 조건까지 나옵니다.",
      mentions: ["대안 질의"],
      textOnly: ["청솔정밀", "마루씰"],
    },
    {
      label: "검사",
      title: "입력 점검은 SHACL이 원본에서 합니다",
      subtitle: "발주 하나에 공급사가 둘이면 바로 위반입니다",
      diagram: { nodes: [PO, FUNC, SAME, CHK], edges: [{ from: "chk", to: "po", label: "원본 검사" }, { from: "func", to: "po", dir: "none" }, { from: "func", to: "same", dir: "none" }], pulses: [{ from: "chk", to: "po", kind: "request" }], highlight: ["chk"] },
      takeaway: "추론 **전에** 막습니다",
      narration: "maxCount 1을 SHACL로 적으면 원본에서 공급사가 둘이라는 사실이 바로 위반으로 나옵니다. 같은 회사인지는 추론기가 아니라 대응표가 정합니다.",
      mentions: ["SHACL", "maxCount 1"],
      textOnly: ["대응표"],
    },
  ],
};
