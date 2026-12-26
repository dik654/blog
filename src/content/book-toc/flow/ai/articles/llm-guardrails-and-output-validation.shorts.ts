// 장면 1 problem, 장면 2 rule-vs-model, 장면 3 fp-fn-tradeoff, 장면 4 validation-methods, 장면 5 human-approval-gate
/**
 * 글 머리 큰 그림: ai/llm-guardrails-and-output-validation(3권 곁가지). 장 흐름(chapter:prompt-injection)의 '좁은 권한' 칸에서 갈라진다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이다. 숫자는 모두 글에 있는 값이다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-guardrails",
  tag: "가드레일",
  question: "어디서 다시 검사할까?",
  scenes: [
    {
      label: "갈라짐",
      title: "보고서 91 요약 요청을 곳곳에서 검사한다",
      subtitle: "13장 좁은 권한 칸에서 갈라짐",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "보고서 91 요약", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "좁은 권한", role: "13장 칸", x: C[1], y: R[0], tone: "muted" }, { id: "c", label: "검사 위치", role: "입력·응답·도구", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b", dashed: true }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"], zoom: { path: ["3권 에이전트", "좁은 권한", "갈라짐"], origin: { x: 222, y: 99 } },
      },
      takeaway: "**검사 위치**마다 볼 수 있는 것이 다르다",
      narration: "13장 좁은 권한 칸에서 갈라지는 글이다. #ops로 보내 달라는 요청 하나를 입력·응답·도구의 검사 위치에서 차례로 본다.",
      mentions: ["요청 하나", "좁은 권한", "검사 위치"],
    },
    {
      label: "방식",
      title: "규칙은 빠르고 모델은 의미를 읽는다",
      subtitle: "표현을 바꾸면 달라진다",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "바뀐 표현", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "규칙 검사", role: "패턴 일치", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "모델 검사", role: "의미 판정", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"], zoom: { path: ["3권 에이전트", "좁은 권한", "갈라짐"], origin: { x: 222, y: 99 } },
      },
      takeaway: "**규칙 검사**가 놓친 표현을 **모델 검사**가 읽는다",
      narration: "규칙 검사는 가볍고 일정하지만 표현을 바꾸면 통과하고, 모델 검사는 의미를 읽는 대신 비용과 오판이 든다.",
      mentions: ["규칙 검사", "모델 검사"],
    },
    {
      label: "문턱",
      title: "덜 막으면 놓치고 더 막으면 걸린다",
      subtitle: "70건 A와 35건 B",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "섞인 1,050건", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "A 70건 차단", role: "R 0.80", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "B 35건 차단", role: "P 0.86", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "a", to: "c" }],
        pulses: [{ from: "a", to: "c", kind: "request" }],
        highlight: ["c"], zoom: { path: ["3권 에이전트", "좁은 권한", "갈라짐"], origin: { x: 222, y: 99 } },
      },
      takeaway: "두 문턱은 서로 다른 실패를 줄인다",
      narration: "위험 50건과 정상 1,000건에서 A 70건 차단은 recall 0.80, B 35건 차단은 precision 0.86이다. A 70건 차단과 B 35건 차단 어느 쪽이 옳은지는 비용이 정한다.",
      mentions: ["A 70건 차단", "B 35건 차단"],
    },
    {
      label: "세 검사",
      title: "구조, 의미, 실행을 차례로 본다",
      subtitle: "서로를 대신하지 않는다",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "#ops 전송", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "schema 검사", role: "구조", x: C[1], y: R[0], tone: "base" }, { id: "c", label: "실행 검사", role: "대상·권한", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"], zoom: { path: ["3권 에이전트", "좁은 권한", "갈라짐"], origin: { x: 222, y: 99 } },
      },
      takeaway: "**schema 검사** 통과는 실행 승인이 아니다",
      narration: "schema 검사는 구조만, 의미 검증은 내용을, 실행 검사는 실행 직전의 대상과 권한을 본다.",
      mentions: ["schema 검사", "실행 검사"],
    },
    {
      label: "승인",
      title: "애매하면 사람이 정할 때까지 대기한다",
      subtitle: "승인·수정·거부",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "애매한 요청", x: C[0], y: R[0], tone: "base" }, { id: "b", label: "대기", role: "실행 보류", x: C[1], y: R[0], tone: "store" }, { id: "c", label: "사람 승인", role: "셋 중 선택", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"], zoom: { path: ["3권 에이전트", "좁은 권한", "갈라짐"], origin: { x: 222, y: 99 } },
      },
      takeaway: "**사람 승인** 전까지는 **대기**한다",
      narration: "확신 없는 판정은 차단도 허용도 하지 않고 대기하며, 사람 승인이 승인·수정·거부 가운데 하나를 고른다.",
      mentions: ["대기", "사람 승인"],
    },
  ],
};
