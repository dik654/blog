import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(1절)와 domain(3절)과 order(9절). 같은 규칙 문장이 OWL에서는 통과하고 SHACL에서는 위반이 되는 순서,
 * 그리고 domain이 만든 결론이 추론 뒤 검증에 걸리는 순서. 라인 SO-1099_1과 발주 PO-7731은 본문 실행 확인의 값(모두 설명용 가정).
 */
const RULE: ShortNode = { id: "rule", label: "같은 문장", role: "약속 납기는 하나", x: C[0], y: R[0], w: 284, tone: "accent" };
const OWL: ShortNode = { id: "owl", label: "OWL", role: "추론기", x: C[0], y: R[1] };
const SHACL: ShortNode = { id: "shacl", label: "SHACL", role: "검증기", x: C[1], y: R[1] };
const LINE: ShortNode = { id: "data", label: "납기 없음", role: "SO-1099_1", x: C[0], y: R[0], tone: "warn" };
const PASS: ShortNode = { id: "pass", label: "통과", role: "어딘가 있음", x: C[0], y: R[2], tone: "store" };
const FAIL: ShortNode = { id: "fail", label: "위반 보고", role: "납기 0개", x: C[1], y: R[2], tone: "warn" };

export const OWL_SHACL_SAME_RULE_SHORT: ShortExplainerSpec = {
  id: "owl-shacl-same-rule",
  tag: "OWL · SHACL · 같은 규칙",
  question: "같은 규칙을 OWL과 SHACL에 적으면 빈 값은 어떻게 될까?",
  scenes: [
    {
      label: "같은 문장",
      title: "같은 문장을 두 표준에 적습니다",
      subtitle: "주문 라인에는 약속 납기가 하나 있다",
      diagram: { nodes: [RULE, OWL, SHACL], edges: [{ from: "rule", to: "owl" }, { from: "rule", to: "shacl" }], highlight: ["owl", "shacl"] },
      takeaway: "한 문장을 **둘**에 적습니다",
      narration: "주문 라인에는 약속 납기가 하나 있다는 같은 문장을 OWL의 최소 개수 선언과 SHACL의 최소 개수 조건으로 한 번씩 적었습니다.",
      mentions: ["OWL", "SHACL", "같은 문장"],
    },
    {
      label: "OWL",
      title: "OWL은 빈 칸을 모름으로 둡니다",
      subtitle: "추론기는 오류 없이 끝납니다",
      diagram: { nodes: [LINE, OWL, SHACL, PASS], edges: [{ from: "data", to: "owl", label: "넣음", labelSide: "flip" }, { from: "owl", to: "pass" }], highlight: ["data", "pass"] },
      takeaway: "빈 값이 **통과**합니다",
      narration: "OWL은 안 적힌 것을 거짓이 아니라 모름으로 읽습니다. 납기가 없는 SO-1099_1도 어딘가에 납기가 있겠거니 하고 오류 없이 끝납니다.",
      mentions: ["OWL", "SO-1099_1", "통과"],
    },
    {
      label: "SHACL",
      title: "SHACL은 적힌 것만 세어 판정합니다",
      subtitle: "같은 라인이 위반으로 나옵니다",
      diagram: {
        nodes: [LINE, OWL, SHACL, PASS, FAIL],
        edges: [{ from: "data", to: "owl", dir: "none" }, { from: "owl", to: "pass", dir: "none" }, { from: "data", to: "shacl" }, { from: "shacl", to: "fail" }],
        highlight: ["fail"],
      },
      takeaway: "같은 라인이 **위반**입니다",
      narration: "SHACL은 약속 납기 값이 몇 개인지 세고, 최소 1개를 요구하는 모양에서 SO-1099_1에 대해 위반 보고를 냅니다.",
      mentions: ["SHACL", "SO-1099_1", "위반 보고"],
    },
    {
      label: "domain",
      title: "domain은 제약이 아니라 결론을 만듭니다",
      subtitle: "발주에 주문 라인용 속성을 잘못 달았습니다",
      diagram: {
        nodes: [
          { id: "data", label: "PO-7731", role: "발주", x: C[0], y: R[0], tone: "warn" },
          { id: "dom", label: "domain", role: "OrderLine", x: C[1], y: R[0], tone: "store" },
          OWL,
          { id: "made", label: "라인이 됨", role: "오류 없음", x: C[0], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "data", to: "owl" }, { from: "dom", to: "owl" }, { from: "owl", to: "made" }],
        highlight: ["dom", "made"],
      },
      takeaway: "틀린 속성이 **새 결론**이 됩니다",
      narration: "속성 requestsPart의 domain이 OrderLine이라고 선언돼 있으면, 이 속성을 쓴 PO-7731은 OrderLine이라는 결론이 나옵니다. 틀렸다는 표시 없이 오류 없음으로 끝납니다.",
      mentions: ["PO-7731", "domain", "OrderLine", "오류 없음"],
    },
    {
      label: "추론 뒤",
      title: "추론한 뒤에야 검증에 걸립니다",
      subtitle: "발주가 라인이 되자 납기가 없다는 위반이 나옵니다",
      diagram: {
        nodes: [{ id: "made", label: "라인이 됨", role: "PO-7731", x: C[0], y: R[1], tone: "warn" }, SHACL, FAIL],
        edges: [{ from: "made", to: "shacl", label: "넘김", labelSide: "flip" }, { from: "shacl", to: "fail" }],
        highlight: ["shacl", "fail"],
      },
      takeaway: "라인이 된 **뒤**의 검사가 잡습니다",
      narration: "PO-7731이 라인이 된 뒤에 SHACL을 돌리면, 이 발주에 약속 납기가 없다는 위반 보고가 비로소 나옵니다. 원본만 검사했을 때는 문제가 없었습니다.",
      mentions: ["PO-7731", "SHACL", "위반 보고"],
    },
    {
      label: "순서",
      title: "검사는 추론의 앞과 뒤에 한 번씩입니다",
      subtitle: "앞은 입력의 빈 값, 뒤는 이상한 결론을 잡습니다",
      diagram: {
        nodes: [
          { id: "first", label: "원본 검사", role: "SHACL", x: C[0], y: R[0] },
          { id: "infer", label: "추론", role: "OWL·RDFS", x: C[1], y: R[0], tone: "accent" },
          { id: "shacl", label: "결론 검사", role: "SHACL", x: C[1], y: R[1] },
          { id: "fail", label: "예외 목록", role: "사람이 확인", x: C[0], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "first", to: "infer" }, { from: "infer", to: "shacl" }, { from: "shacl", to: "fail" }],
        highlight: ["first", "infer"],
      },
      takeaway: "검사는 추론 **앞뒤로 두 번**입니다",
      narration: "원본 검사는 입력의 빈 값을 잡고, 추론을 거친 뒤의 결론 검사는 추론이 만든 이상한 결론을 예외 목록으로 보냅니다.",
      mentions: ["원본 검사", "추론", "결론 검사", "예외 목록"],
    },
  ],
};
