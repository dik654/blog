// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-loop, 장면 5 why-runtime, 장면 6 agent-definition,
// 장면 7 request-trace, 장면 8 transition, 장면 9 stop-reasons, 장면 10 exit-states, 장면 11 workflow-next
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/agent-loop-foundations(3권 1부 1장). 장 층의 "도구 루프" 칸(C1·R0)을 확대한 그림이다.
 * 주인공 "요청 하나"(속이 빈 분홍 원)는 왼쪽 위에 그대로 있고, 절을 지나며 그 요청을 둘러싼 것이 하나씩 붙는다.
 * 숫자는 모두 글에 있는 값(설명용 가정)이다. 질문 하나: 도구 하나를 쥔 모델은 어떻게 끝까지 일할까?
 */
const ZOOM = { path: ["3권 에이전트", "루프 돌리기", "도구 루프"], origin: { x: 222, y: 25 } } as const;

const SLOT = {
  req: { label: "요청 하나", x: C[0], y: R[0] },
  model: { label: "모델", x: C[1], y: R[0] },
  code: { label: "내 코드", x: C[1], y: R[1] },
  tool: { label: "run_tests", x: C[0], y: R[1] },
  hist: { label: "기록", x: C[1], y: R[2] },
  end: { label: "종료", x: C[0], y: R[2] },
  limit: { label: "상한", x: C[0], y: R[3] },
  wf: { label: "워크플로", x: C[1], y: R[3] },
} as const;
type Id = keyof typeof SLOT;
const EDGES: ReadonlyArray<{ from: Id; to: Id; dir?: "both" }> = [
  { from: "req", to: "model" },
  { from: "model", to: "code", dir: "both" },
  { from: "code", to: "tool", dir: "both" },
  { from: "code", to: "hist" },
  { from: "hist", to: "end" },
  { from: "limit", to: "end" },
];

/** roles의 순서대로 상자를 그리고, 양 끝이 모두 있는 선만 잇는다. hi는 이번 장면에서 바뀐 상자다. */
function diagram(roles: Partial<Record<Id, string>>, hi: readonly Id[], from: Id, to: Id) {
  const ids = Object.keys(roles) as Id[];
  const nodes: ShortNode[] = ids.map((id) => ({ id, ...SLOT[id], role: roles[id], tone: hi.includes(id) ? "accent" : "base" }));
  return {
    nodes,
    edges: EDGES.filter((e) => ids.includes(e.from) && ids.includes(e.to)),
    pulses: [{ from, to, kind: from === "req" || to === "tool" ? ("request" as const) : ("payload" as const) }],
    zoom: ZOOM,
    highlight: hi,
  };
}

const BASE = { req: "테스트 고쳐 줘", model: "요청만 낸다", tool: "12개 중 1개 실패", code: "실행한다" };
const HIST = { ...BASE, hist: "500→1,440" };
const END = { ...HIST, end: "멈춘 이유" };
const LIMIT = { ...END, limit: "6턴·예산" };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-al-first",
  tag: "도구 루프",
  question: "모델은 어떻게 끝까지 하나?",
  scenes: [
    {
      label: "개요",
      title: "요청 하나가 모델 호출 네 번이 된다",
      subtitle: "1절 · 첫 실행",
      diagram: diagram({ req: "테스트 고쳐 줘", model: "호출 4번", tool: "도구 하나" }, ["model", "tool"], "req", "model"),
      takeaway: "**요청 하나**가 호출 네 번을 거쳐 글로 답한다",
      narration: "실패한 테스트를 고쳐 달라는 요청 하나를 도구 하나와 함께 보낸다. 모델은 곧바로 답하지 않고 네 번째 호출에서야 글로 답한다.",
      mentions: ["요청 하나", "모델", "도구 하나"],
    },
    {
      label: "차이",
      title: "도구를 거쳐야 결과가 근거가 된다",
      subtitle: "2절 · 한 번의 호출과 루프",
      diagram: diagram(BASE, ["code"], "code", "tool"),
      takeaway: "**run_tests** 결과가 다음 답의 근거다",
      narration: "한 번만 부르면 일반론으로 끝난다. 내 코드가 run_tests를 실행해 돌려주면 모델은 실제 실패를 보고 다음 답을 만든다.",
      mentions: ["run_tests", "내 코드", "모델"],
    },
    {
      label: "네 번",
      title: "세 번은 도구 요청, 네 번째는 글",
      subtitle: "3절 · 도구 실행 3번",
      diagram: diagram({ ...BASE, model: "tool_use 3번", tool: "3번 실행" }, ["model", "tool"], "tool", "code"),
      takeaway: "전체, 실패 하나, 비슷한 이름 순으로 **좁힌다**",
      narration: "모델은 tool_use 3번으로 전체 테스트, 실패한 하나, 이름이 비슷한 4개를 차례로 돌려 달라고 한다. 네 번째는 수정 방법을 제안하는 글이다.",
      mentions: ["모델", "tool_use 3번"],
    },
    {
      label: "입력",
      title: "호출마다 기록이 통째로 다시 간다",
      subtitle: "4절 · 합 3,930토큰(가정)",
      diagram: diagram(HIST, ["hist"], "code", "hist"),
      takeaway: "**기록**이 쌓여 입력이 500에서 1,440이 된다",
      narration: "모델은 호출 사이에 기억이 없어서 내 코드가 응답과 결과를 기록에 붙여 처음부터 다시 보낸다. 네 번의 입력 합은 3,930토큰(가정)이다.",
      mentions: ["기록", "내 코드", "모델"],
    },
    {
      label: "주인",
      title: "루프의 주인은 내 코드다",
      subtitle: "5절 · 제안과 실행의 분리",
      diagram: diagram({ ...HIST, code: "검사하고 실행" }, ["code"], "model", "code"),
      takeaway: "실행할지는 **내 코드**가 정한다",
      narration: "모델은 호출 요청만 낸다. 내 코드가 인자를 검사하고, 승인이 필요하면 승인을 거친 뒤에 run_tests를 실행한다.",
      mentions: ["내 코드", "모델", "run_tests"],
    },
    {
      label: "정의",
      title: "다음 행동을 모델이 정하면 에이전트",
      subtitle: "6절 · 한 바퀴가 한 스텝",
      diagram: diagram({ ...HIST, model: "순서를 고름", code: "검사하고 실행" }, ["model"], "model", "code"),
      takeaway: "순서를 **모델**이 고르니 에이전트다",
      narration: "결과를 볼 때마다 다음에 무엇을 돌릴지 모델이 골랐다. 호출 한 번과 실행 한 번이 한 스텝이고, 사례는 스텝 3개를 돈다.",
      mentions: ["모델"],
    },
    {
      label: "반복문",
      title: "stop_reason을 보며 도는 반복문 하나",
      subtitle: "7절 · messages 1→3→5→7개",
      diagram: diagram({ ...HIST, code: "while tool_use", hist: "1→3→5→7개" }, ["code", "hist"], "code", "hist"),
      takeaway: "**tool_use**인 동안 실행하고 붙여 다시 부른다",
      narration: "내 코드는 stop_reason이 tool_use이면 실행하고 결과를 기록에 붙여 다시 호출한다. 기록은 1→3→5→7개로 늘고, 다른 값이면 멈춘다.",
      mentions: ["내 코드", "tool_use", "기록"],
    },
    {
      label: "결과",
      title: "실패와 빈 결과를 다르게 적는다",
      subtitle: "8절 · 결과가 다음 판단의 입력",
      diagram: diagram({ ...HIST, tool: "빈 결과·실패" }, ["tool"], "tool", "code"),
      takeaway: "**빈 결과·실패**를 가려야 다음 행동이 맞는다",
      narration: "run_tests가 시간 초과면 0건 실행이 아니라 is_error를 켜고 결과를 모른다고 적는다. 모델이 다음에 고를 행동이 정반대이기 때문이다.",
      mentions: ["run_tests", "모델"],
    },
    {
      label: "멈춤",
      title: "멈춘 이유마다 할 일이 다르다",
      subtitle: "9절 · end_turn, max_tokens 등",
      diagram: diagram(END, ["end"], "hist", "end"),
      takeaway: "**멈춘 이유**를 보고 종료할지 가른다",
      narration: "end_turn이면 답을 쓰고 종료하지만 max_tokens나 refusal은 처리가 다르다. 사례는 tool_use 세 번 뒤 end_turn 한 번이다.",
      mentions: ["종료", "멈춘 이유"],
    },
    {
      label: "상한",
      title: "루프는 스스로 멈추지 않는다",
      subtitle: "10절 · 상한 6, 예산 20,000(가정)",
      diagram: diagram(LIMIT, ["limit"], "limit", "end"),
      takeaway: "**상한**과 예산은 내 코드가 건다",
      narration: "도구 요청이 계속 오면 end_turn은 오지 않으므로 6턴 상한과 예산이 끊는다. 상한에 닿은 종료는 완료와 구분해 알린다.",
      mentions: ["상한", "예산", "종료"],
    },
    {
      label: "경로",
      title: "경로가 정해진 일은 워크플로",
      subtitle: "11절 · 다음 장은 도구 넷",
      diagram: diagram({ ...LIMIT, wf: "순서를 코드에" }, ["wf"], "req", "model"),
      takeaway: "순서를 알면 **워크플로**가 더 단순하다",
      narration: "테스트 실행, 오류 읽기, 수정, 재실행처럼 순서가 정해지면 워크플로가 낫다. 다음에 읽을 것을 결과를 보기 전에 모를 때 루프가 값을 한다.",
      mentions: ["워크플로"],
    },
  ],
};
