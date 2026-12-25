import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview~links(1~6절). 지어낸 부품 유통사의 요구 메모에서 명사 14개를 적었더니 질문 다섯이 쓰는 말은 7개였다는 숫자
 * (노트 2.5절 예제, .ops-logs/l_example_names.md의 예제 회사 이름). 14개 중 7개는 표로 따진 값이며 설명용 가정이다.
 */
const MEMO: ShortNode = { id: "memo", label: "요구 메모", role: "명사 14개", x: C[0], y: R[0], w: 284, tone: "muted" };
const DECISION: ShortNode = { id: "decision", label: "결정 문장", role: "누가·무엇을", x: C[0], y: R[1], tone: "accent" };
const QUESTIONS: ShortNode = { id: "questions", label: "질문 다섯", role: "Q1~Q5", x: C[1], y: R[1] };
const KEPT: ShortNode = { id: "kept", label: "쓰는 말", role: "7개", x: C[1], y: R[2] };
const DROPPED: ShortNode = { id: "dropped", label: "안 쓰는 말", role: "7개", x: C[0], y: R[2], tone: "warn" };
const LINKBOX: ShortNode = { id: "linkbox", label: "할당", role: "수량을 가짐", x: C[1], y: R[3], tone: "store" };

export const ONTOLOGY_DECISION_SHORT: ShortExplainerSpec = {
  id: "ontology-decision-first",
  tag: "온톨로지 설계 · 결정부터",
  question: "요구 메모의 명사를 다 개체로 만들면 왜 안 될까?",
  scenes: [
    {
      label: "메모",
      title: "요구 메모에서 명사를 다 적었습니다",
      subtitle: "주문, 고객, 창고, 대시보드까지 14개입니다",
      diagram: { nodes: [MEMO], marks: [{ x: 144, y: 74, text: "다 개체로 만들까?", anchor: "middle" }, { x: 144, y: 104, text: "주문·고객·창고·대시보드…", anchor: "middle" }], highlight: ["memo"] },
      takeaway: "명사가 **14개**나 나왔습니다",
      narration: "구매팀이 쓴 요구 메모에서 명사를 빠짐없이 적었더니 명사 14개가 나왔습니다. 이걸 전부 개체로 만들면 어떻게 될까요?",
      mentions: ["요구 메모", "명사 14개"],
    },
    {
      label: "결정",
      title: "먼저 결정 한 문장을 씁니다",
      subtitle: "누가, 언제, 무엇을 보고, 무엇을 바꾸나",
      diagram: {
        nodes: [MEMO, DECISION],
        edges: [{ from: "memo", to: "decision" }],
        pulses: [{ from: "memo", to: "decision", kind: "request" }],
        marks: [{ x: 214, y: 100, text: "대체 발주 지시", anchor: "middle" }],
        highlight: ["decision"],
      },
      takeaway: "구매 담당자의 **대체 발주 지시**가 결정입니다",
      narration: "메모를 다시 읽는 대신 결정 문장을 먼저 씁니다. 구매 담당자가 매일 아침 내리는 결정을 한 문장으로 씁니다. 약속 납기를 못 맞출 라인을 찾아 다른 공급사에 대체 발주를 지시하는 일입니다.",
      mentions: ["결정 문장", "대체 발주 지시"],
          },
    {
      label: "질문",
      title: "결정에서 질문 다섯이 내려옵니다",
      subtitle: "답의 모양이 정해진 질문입니다",
      diagram: {
        nodes: [MEMO, DECISION, QUESTIONS],
        edges: [{ from: "memo", to: "decision", dir: "none" }, { from: "decision", to: "questions" }],
        pulses: [{ from: "decision", to: "questions", kind: "request" }],
        highlight: ["questions"],
      },
      takeaway: "답이 정해진 **질문 다섯**을 씁니다",
      narration: "결정을 내리려면 무엇을 알아야 하는지 질문 다섯 개로 적습니다. 지연 라인 목록, 기다리는 발주, 다른 공급사, 맞추는지와 추가 비용, 지난 분기의 지시 기록입니다.",
      mentions: ["질문 다섯"],
    },
    {
      label: "쓰는 말",
      title: "질문의 답에 나오는 말만 남깁니다",
      subtitle: "주문 라인, 발주, 공급사, 공급 조건 같은 말입니다",
      diagram: {
        nodes: [MEMO, DECISION, QUESTIONS, KEPT],
        edges: [{ from: "memo", to: "decision", dir: "none" }, { from: "decision", to: "questions", dir: "none" }, { from: "questions", to: "kept", label: "답에 등장" }],
        pulses: [{ from: "questions", to: "kept", kind: "payload" }],
        highlight: ["kept"],
      },
      takeaway: "답에 나오는 말 **7개**가 개체 후보입니다",
      narration: "질문 다섯의 답에 행으로 나오는 말을 세어 보니 쓰는 말은 7개였습니다. 이 일곱이 개체 후보가 됩니다.",
      mentions: ["쓰는 말", "7개"],
    },
    {
      label: "빠진 말",
      title: "어느 질문에도 안 나오는 말은 뺍니다",
      subtitle: "창고, 대시보드, 주간 지연 보고 같은 말입니다",
      diagram: {
        nodes: [MEMO, DECISION, QUESTIONS, KEPT, DROPPED],
        edges: [{ from: "memo", to: "decision", dir: "none" }, { from: "decision", to: "questions", dir: "none" }, { from: "questions", to: "kept", dir: "none" }, { from: "dropped", to: "kept", dir: "none" }],
        highlight: ["dropped"],
      },
      takeaway: "안 쓰는 말 **7개**는 모델에 넣지 않습니다",
      narration: "나머지 7개는 어느 질문의 답에도 나오지 않습니다. 필요해지는 날 다시 더하기로 하고 지금은 모델에서 뺍니다.",
      mentions: ["안 쓰는 말"],
    },
    {
      label: "연결 개체",
      title: "관계에 수량이 붙으면 개체로 올립니다",
      subtitle: "주문 라인과 발주 사이의 할당 수량입니다",
      diagram: {
        nodes: [MEMO, DECISION, QUESTIONS, KEPT, DROPPED, LINKBOX],
        edges: [{ from: "memo", to: "decision", dir: "none" }, { from: "decision", to: "questions", dir: "none" }, { from: "questions", to: "kept", dir: "none" }, { from: "dropped", to: "kept", dir: "none" }, { from: "kept", to: "linkbox", label: "수량" }],
        pulses: [{ from: "kept", to: "linkbox", kind: "payload" }],
        highlight: ["linkbox"],
      },
      takeaway: "수량을 고치는 일이 있으면 **할당**도 개체입니다",
      narration: "주문 라인과 발주를 잇는 선에 할당 수량이 붙고, 대체 발주 때 그 수량을 옮깁니다. 선을 고치는 일이 있으니 선 대신 할당이라는 개체로 올립니다.",
      mentions: ["할당", "수량"],
    },
  ],
};
