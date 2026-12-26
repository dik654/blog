// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-recovery, 장면 5 why-recovery, 장면 6 failure-taxonomy, 장면 7 retry-idempotent, 장면 8 recovery-checkpointing, 장면 9 side-effect-control, 장면 10 human-in-the-loop-escalation
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/agent-failure-modes-and-recovery(3권 5부 16장). 장 층(chapter:failure-modes)의 "실패 복구" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(10개, 공통 끝 절 prediction-questions 제외, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "요청 하나"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고, 그 요청의 상태가 확인을 지나 재시도 또는 인계로 끝난다.
 * 16장은 3권의 마지막 장이라 마지막 장면은 다음 장을 만들지 않는다. 10,000원·pay-42·재시도 2회는 글의 학습용 가정이다.
 */
const ZOOM = { path: ["3권 에이전트", "오래 돌리기", "실패 복구"], origin: { x: 222, y: 25 } } as const;

/** 고정 자리 여덟 곳. 장면마다 상자를 최대 두 개 더하거나 말을 바꾼다. */
const SLOT = {
  req: [0, 0],
  server: [1, 0],
  lost: [1, 1],
  record: [0, 1],
  query: [0, 2],
  kind: [1, 2],
  retry: [0, 3],
  human: [1, 3],
} as const;
type Id = keyof typeof SLOT;
type Box = readonly [id: Id, label: string, role: string, tone?: ShortNode["tone"]];

const LINKS: readonly (readonly [Id, Id])[] = [
  ["req", "server"],
  ["server", "lost"],
  ["lost", "record"],
  ["record", "query"],
  ["query", "kind"],
  ["query", "retry"],
  ["kind", "human"],
];

function scene(
  label: string,
  title: string,
  subtitle: string,
  boxes: readonly Box[],
  highlight: readonly Id[],
  pulse: readonly [Id, Id],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const has = new Set(boxes.map((b) => b[0]));
  const nodes = boxes.map(([id, l, role, tone]): ShortNode => ({
    id,
    label: l,
    role,
    x: C[SLOT[id][0]],
    y: R[SLOT[id][1]],
    tone: tone ?? (highlight.includes(id) ? "accent" : "base"),
  }));
  const edges = LINKS.filter(([from, to]) => has.has(from) && has.has(to)).map(([from, to]) => ({ from, to }));
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ from: pulse[0], to: pulse[1], kind: "request" as const }], zoom: ZOOM, highlight },
    takeaway,
    narration,
    mentions,
  };
}

const REQ: Box = ["req", "요청 하나", "1만 원 청구"];
const SERVER: Box = ["server", "서버 처리", "됐을 수 있음", "store"];
const LOST: Box = ["lost", "응답 끊김", "결과 모름", "warn"];
const RECORD: Box = ["record", "상태 보관", "pay-42·최대 2회", "store"];
const QUERY: Box = ["query", "원거래 조회", "pay-42로"];
const KIND: Box = ["kind", "원인 구분", "목표·결과·인자"];
const RETRY: Box = ["retry", "같은 키 재시도", "pay-42 유지"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-agent-recover",
  tag: "16장 실패 복구",
  question: "응답 끊긴 청구를 어쩌지?",
  scenes: [
    scene(
      "개요",
      "응답을 못 받았다고 실행이 없었던 것은 아니다",
      "1절 · 다시 하면 두 번이 될 수 있다",
      [REQ, SERVER, LOST],
      ["server", "lost"],
      ["req", "server"],
      "**응답 끊김**은 실패 확정이 아니다",
      "요청 하나의 서버 처리가 끝난 뒤 응답 끊김이 생길 수 있다. 이때 다시 보내면 같은 일이 한 번 더 생길 수 있다.",
      ["요청 하나", "서버 처리", "응답 끊김"],
    ),
    scene(
      "순서",
      "감지, 확인, 그리고 다시 할지 멈출지",
      "2절 · 먼저 요청과 마지막 결과를 남긴다",
      [REQ, SERVER, LOST, ["record", "상태 보관", "요청·결과"]],
      ["record"],
      ["lost", "record"],
      "**상태 보관**이 판단의 출발점이다",
      "응답 끊김을 감지하면 요청 하나와 마지막 결과를 상태 보관으로 남기고, 실제 변경을 확인한 뒤에 다음 행동을 고른다.",
      ["요청 하나", "응답 끊김", "상태 보관"],
    ),
    scene(
      "사례",
      "1만 원 청구 뒤 응답이 끊겼다",
      "3절 · 새 요청이면 2만 원이 될 수 있다 (가정)",
      [REQ, ["server", "서버 처리", "2만 원 위험", "warn"], LOST, RECORD],
      ["server", "record"],
      ["req", "server"],
      "**새 요청**으로 보내면 2만 원이 될 수 있다",
      "주문 42의 요청 하나는 1만 원 청구이고 식별자는 pay-42, 자동 재시도는 최대 2회다(가정). 서버 처리가 됐는데 새 요청을 보내면 2만 원이 될 수 있다.",
      ["요청 하나", "서버 처리", "pay-42"],
    ),
    scene(
      "기록",
      "요청의 뜻과 실행 결과를 함께 남긴다",
      "4절 · 식별자로 기존 결과를 조회한다",
      [REQ, SERVER, LOST, ["record", "상태 보관", "뜻·결과·횟수", "store"], QUERY],
      ["query"],
      ["record", "query"],
      "**원거래 조회**는 식별자 pay-42로 한다",
      "상태 보관에는 주문 42, 금액, pay-42, 호출 시각, 응답 없음, 남은 횟수가 담긴다(가정). 확인 담당자는 이 식별자로 원거래 조회를 한다.",
      ["상태 보관", "pay-42", "원거래 조회"],
    ),
    scene(
      "원인",
      "잘못된 목적과 불확실한 결과는 복구법이 다르다",
      "5절 · 응답 끊김은 실행 여부를 묻는 문제",
      [REQ, SERVER, LOST, RECORD, QUERY, KIND],
      ["kind"],
      ["query", "kind"],
      "**원인 구분** 없이 같은 방식으로 다시 하지 않는다",
      "원인 구분을 한다. 다른 주문까지 처리하면 목적이 틀린 것이고, 요청 하나의 응답 끊김은 실행 여부를 확인할 문제다.",
      ["요청 하나", "응답 끊김", "원인 구분"],
    ),
    scene(
      "이름",
      "실패의 모습에 이름을 붙인다",
      "6절 · 신호마다 확인할 것이 다르다",
      [REQ, SERVER, LOST, RECORD, QUERY, ["kind", "실패 유형", "이탈·오용·종료"]],
      ["kind"],
      ["query", "kind"],
      "**실패 유형** 이름은 운영 신호를 설명하려는 것이다",
      "실패 유형을 goal drift, context drift, 도구 오용, 조기 종료 등으로 나눈다. 연구마다 분류명이 같지는 않다. 요청 하나에서 관측한 신호를 기준으로 붙인다.",
      ["요청 하나", "실패 유형"],
    ),
    scene(
      "같은 키",
      "보장이 있을 때만 같은 키로 다시 보낸다",
      "7절 · 새 키는 업무의 연결을 끊는다",
      [REQ, SERVER, LOST, RECORD, QUERY, KIND, RETRY],
      ["retry"],
      ["query", "retry"],
      "**같은 키 재시도**는 서버 보장과 유효 기간이 조건이다",
      "서비스가 같은 키와 같은 인자의 중복 실행 방지를 보장하고 키가 유효하면 같은 키 재시도를 할 수 있어 요청 하나의 청구는 1만 원으로 남는다(가정).",
      ["요청 하나", "같은 키 재시도"],
    ),
    scene(
      "계약",
      "서버의 반복 요청 계약은 문서로 확인한다",
      "8절 · 최소 24시간 뒤에는 키가 정리될 수 있다",
      [REQ, SERVER, LOST, RECORD, QUERY, KIND, ["retry", "같은 키 재시도", "보장·기간 확인"]],
      ["retry"],
      ["query", "retry"],
      "**같은 키 재시도**도 계약 범위 안에서만 안전하다",
      "Stripe 문서는 같은 키에 저장된 결과를 돌려준다. 다만 저장되지 않는 경우가 있고 최소 24시간이 지난 키는 정리될 수 있어 모든 도구에 일반화하지 않는다. 요청 하나의 같은 키 재시도는 이 계약을 확인한 뒤다.",
      ["요청 하나", "같은 키 재시도"],
    ),
    scene(
      "경계",
      "복원할 수 있는 상태와 없는 효과가 있다",
      "9절 · 파일을 되돌려도 청구는 남는다",
      [REQ, ["server", "서버 처리", "복원해도 남음", "warn"], LOST, RECORD, QUERY, KIND, RETRY],
      ["server"],
      ["req", "server"],
      "**서버 처리**는 코드 저장 지점으로 돌아가도 남는다",
      "저장 지점으로 돌아가도 요청 하나의 서버 처리, 곧 이미 처리한 청구는 사라지지 않는다. 취소·보상도 새 외부 효과라 권한과 중복 조건을 다시 확인한다.",
      ["요청 하나", "서버 처리"],
    ),
    scene(
      "인계",
      "확인할 수 없으면 근거와 함께 넘긴다",
      "10절 · 재시도 또는 담당자 인계로 끝난다",
      [REQ, SERVER, LOST, RECORD, QUERY, KIND, RETRY, ["human", "담당자 인계", "모르는 것 명시"]],
      ["human"],
      ["kind", "human"],
      "보장이 없으면 **담당자 인계**가 안전한 다음 행동이다",
      "보장을 확인하지 못하면 요청 하나를 새 키로 보내지 않고 담당자 인계를 한다. 보장과 유효 기간, 남은 횟수가 확인되면 같은 키 재시도를 한다.",
      ["요청 하나", "담당자 인계", "같은 키 재시도"],
    ),
  ],
};
