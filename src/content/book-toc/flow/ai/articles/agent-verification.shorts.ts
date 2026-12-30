// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-verification, 장면 5 why-verification, 장면 6 layers, 장면 7 plan-execute-verify, 장면 8 trajectory-effect, 장면 9 release
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/agent-verification(3권 5부 15장). 장 층(chapter:agent-evals)의 "결과 검증" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(9개, 공통 끝 절 prediction-questions 제외, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "요청 하나"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고, 그 요청의 답이 검사를 지나며 판정으로 바뀐다.
 * 숫자(26/27, 0.6·0.7·0.8, 평균 0.7, 27/27)와 조건의 통과 여부는 모두 글의 학습용 가정이다.
 */
const ZOOM = { path: ["3권 에이전트", "오래 돌리기", "결과 검증"], origin: { x: 222, y: 25 } } as const;

/** 고정 자리 여덟 곳. 장면마다 상자를 최대 두 개 더하거나 말을 바꾼다. */
const SLOT = {
  req: [0, 0],
  ans: [1, 0],
  check: [1, 1],
  score: [0, 1],
  state: [1, 2],
  self: [0, 2],
  human: [0, 3],
  gate: [1, 3],
} as const;
type Id = keyof typeof SLOT;
type Box = readonly [id: Id, label: string, role: string, tone?: ShortNode["tone"]];

const LINKS: readonly (readonly [Id, Id, boolean?])[] = [
  ["req", "ans"],
  ["ans", "check"],
  ["check", "score", true],
  ["check", "state"],
  ["state", "self", true],
  ["state", "gate"],
  ["human", "gate"],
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
  const edges = LINKS.filter(([from, to]) => has.has(from) && has.has(to)).map(([from, to, dashed]) =>
    dashed ? { from, to, dashed: true, dir: "none" as const } : { from, to },
  );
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

const REQ: Box = ["req", "요청 하나", "코드 고쳐 줘"];
const ANS: Box = ["ans", "결과와 기록", "파일과 실행"];
const CHECK: Box = ["check", "직접 검사", "26/27 통과", "warn"];
const SCORE: Box = ["score", "설명 점수", "평균 0.7"];
const STATE: Box = ["state", "실제 상태", "파일·서비스"];
const SELF: Box = ["self", "자기 확인", "같은 오류", "warn"];
const HUMAN: Box = ["human", "사람 확인", "위험·불일치"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-agent-verify",
  tag: "15장 검증",
  question: "다 됐다는 말을 믿나?",
  scenes: [
    scene(
      "개요",
      "다 고쳤다는 답과 실제 성공은 다르다",
      "1절 · 답이 나온 뒤에도 실패가 남을 수 있다",
      [REQ, ["ans", "완료 답", "아직 주장", "warn"], ["check", "테스트", "실패할 수 있음", "muted"]],
      ["ans"],
      ["req", "ans"],
      "**완료 답**은 성공의 증거가 아니다",
      "코드를 고쳐 달라는 요청 하나에 다 고쳤다는 완료 답이 나온다. 테스트는 실패할 수 있고, 허용하지 않은 파일 변경이나 중복 요청이 숨어 있을 수 있다.",
      ["요청 하나", "완료 답"],
    ),
    scene(
      "두 입력",
      "결과 파일과 실행 기록을 모아 검사한다",
      "2절 · 명확한 조건은 직접 확인한다",
      [REQ, ANS, ["check", "직접 검사", "조건 확인"]],
      ["ans", "check"],
      ["ans", "check"],
      "**결과와 기록**을 함께 검사에 넣는다",
      "요청 하나의 결과와 기록을 모아 명확한 조건은 직접 검사한다. 정답을 단순하게 정하기 어려운 품질은 별도 기준으로 판단한다.",
      ["요청 하나", "결과와 기록", "직접 검사"],
    ),
    scene(
      "26/27",
      "필수 검사 하나가 실패했고 설명 점수는 평균 0.7이다",
      "3절 · 평균은 필수 실패를 지우지 못한다",
      [REQ, ANS, CHECK, SCORE],
      ["check", "score"],
      ["ans", "check"],
      "**설명 점수** 0.7이 26/27을 27/27로 만들지 않는다",
      "요청 하나를 처리한 뒤 직접 검사는 26/27만 통과했다. 평가자 3명의 설명 점수 0.6, 0.7, 0.8의 평균은 0.7이다(가정).",
      ["요청 하나", "직접 검사", "26/27", "설명 점수"],
    ),
    scene(
      "증거",
      "반환값, 실제 상태, 판단은 서로 대신하지 못한다",
      "4절 · 무엇이 무엇을 입증하는지 나눈다",
      [REQ, ANS, CHECK, SCORE, STATE],
      ["state"],
      ["check", "state"],
      "**실제 상태**를 읽어 실행 기록과 맞춘다",
      "직접 검사의 반환값은 통과한 조건을, 실제 상태는 기록이 맞는지를, 설명 점수는 기준에 따른 판단을 말한다. 셋은 요청 하나의 서로 다른 증거다.",
      ["요청 하나", "직접 검사", "실제 상태", "설명 점수"],
    ),
    scene(
      "오류 반복",
      "같은 모델에게 다시 물으면 같은 오류가 남을 수 있다",
      "5절 · 확인 경로가 달라야 한다",
      [REQ, ANS, CHECK, SCORE, STATE, SELF],
      ["self"],
      ["check", "state"],
      "**자기 확인**은 처음의 가정을 그대로 쓸 수 있다",
      "생성한 모델의 자기 확인이나 같은 자료를 공유한 다른 모델은 같은 오류를 놓칠 수 있다. 요청 하나의 26/27도 그 27개 검사에 관한 값일 뿐이다(가정).",
      ["요청 하나", "자기 확인", "26/27"],
    ),
    scene(
      "검증 층",
      "직접 검사부터 사람 확인까지 층을 쌓는다",
      "6절 · 되돌리기 어려운 변경은 사람에게",
      [REQ, ANS, CHECK, SCORE, STATE, SELF, HUMAN],
      ["human"],
      ["check", "state"],
      "**사람 확인**은 위험과 불일치가 있을 때 더한다",
      "직접 검사와 실제 상태를 먼저 보고, 해석이 필요한 설명 점수는 기준을 붙인다. 되돌리기 어려운 변경이나 불일치가 있는 요청 하나는 사람 확인으로 올린다.",
      ["요청 하나", "직접 검사", "실제 상태", "설명 점수", "사람 확인"],
    ),
    scene(
      "재검사",
      "실패를 고치고 같은 27개를 다시 돌린다",
      "7절 · 이전에 통과한 조건도 다시 본다",
      [REQ, ANS, ["check", "직접 검사", "27/27 통과", "store"], SCORE, STATE, SELF, HUMAN],
      ["check"],
      ["ans", "check"],
      "**27/27**이어도 다른 필수 조건은 따로 남는다",
      "실패 위치를 고치고 직접 검사를 같은 조건에서 다시 돌려 27/27을 얻는다. 요청 하나의 파일 변경, 외부 변경, 비용 한도도 각각 통과해야 한다(가정).",
      ["요청 하나", "직접 검사", "27/27"],
    ),
    scene(
      "AND 판정",
      "필수 조건 하나가 0이면 전체가 0이다",
      "8절 · 같은 외부 변경이 두 번이면 27/27이어도 실패",
      [REQ, ANS, ["check", "직접 검사", "27/27 통과", "store"], SCORE, STATE, SELF, HUMAN, ["gate", "필수 판정", "AND로 묶음"]],
      ["gate"],
      ["state", "gate"],
      "**필수 판정**은 평균으로 메우지 않는다",
      "필수 판정은 산출물, 경로, 외부 변경, 예산을 AND로 묶는다. 요청 하나의 직접 검사가 27/27이어도 같은 외부 변경이 두 번 실행되면 0이다(가정). 설명 점수는 이 계산 밖에 있다.",
      ["요청 하나", "필수 판정", "직접 검사", "27/27", "설명 점수"],
    ),
    scene(
      "한계",
      "통과 판정에는 검사한 범위가 따라붙는다",
      "9절 · 평가도 바뀌고 틀릴 수 있다",
      [REQ, ANS, ["check", "직접 검사", "27/27 통과", "store"], SCORE, STATE, SELF, HUMAN, ["gate", "필수 판정", "범위를 붙임", "store"]],
      ["gate"],
      ["state", "gate"],
      "**필수 판정**은 검사한 범위까지만 말한다",
      "시간, 난수, 외부 서비스가 달라지면 결과도 달라질 수 있다. 요청 하나의 필수 판정에는 검사 조건과 버전, 실제 로그를 남기고 검사한 범위를 붙인다.",
      ["요청 하나", "필수 판정"],
    ),
  ],
};
