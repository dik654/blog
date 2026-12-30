// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 selection-and-routing, 장면 5 argument-generation-and-invocation,
// 장면 6 tool-use-loop, 장면 7 error-handling-and-retry, 장면 8 description-prompt, 장면 9 context-cost
// (sources·prediction-questions는 공통 끝 절)
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/tool-calling-lifecycle-and-costs(3권 1부 2장). 장 층의 "도구 계약" 칸(C1·R0)을 확대한 그림이다.
 * 주인공 "요청 하나"(속이 빈 분홍 원)는 왼쪽 위에 그대로 있고, 호출이 지나는 자리가 절마다 하나씩 붙는다.
 * 숫자는 모두 글에 있는 값(가정 사례)이다. 질문 하나: 도구가 넷이 되면 호출은 어디서 틀리고 어디서 잡을까?
 */
const ZOOM = { path: ["3권 에이전트", "루프 돌리기", "도구 계약"], origin: { x: 222, y: 25 } } as const;

const SLOT = {
  req: { label: "요청 하나", x: C[0], y: R[0] },
  model: { label: "모델", x: C[1], y: R[0] },
  def: { label: "도구 정의", x: C[0], y: R[1] },
  app: { label: "내 앱", x: C[1], y: R[1] },
  strict: { label: "strict", x: C[0], y: R[2] },
  res: { label: "결과", x: C[1], y: R[2] },
  guide: { label: "도구 안내", x: C[1], y: R[1] },
  cost: { label: "입력 토큰", x: C[0], y: R[2] },
  server: { label: "서버 도구", x: C[1], y: R[3] },
} as const;
type Id = keyof typeof SLOT;
const EDGES: ReadonlyArray<{ from: Id; to: Id; dir?: "both" | "none" }> = [
  { from: "req", to: "model" },
  { from: "req", to: "def", dir: "none" },
  { from: "model", to: "app", dir: "both" },
  { from: "app", to: "res" },
  { from: "def", to: "strict", dir: "none" },
  { from: "def", to: "cost" },
  { from: "guide", to: "cost" },
];

/** roles의 상자를 그리고, 양 끝이 모두 있는 선만 잇는다. hi는 이번 장면에서 바뀐 상자다. */
function diagram(roles: Partial<Record<Id, string>>, hi: readonly Id[], from: Id, to: Id) {
  const ids = Object.keys(roles) as Id[];
  const nodes: ShortNode[] = ids.map((id) => ({ id, ...SLOT[id], role: roles[id], tone: hi.includes(id) ? "accent" : "base" }));
  return {
    nodes,
    edges: EDGES.filter((e) => ids.includes(e.from) && ids.includes(e.to)),
    pulses: [{ from, to, kind: to === "res" ? ("payload" as const) : ("request" as const) }],
    zoom: ZOOM,
    highlight: hi,
  };
}

const S1 = { req: "test_total 실패", model: "도구 넷을 받음", def: "도구 넷" };
const S2 = { ...S1, def: "이름·설명·스키마" };
const S3 = { ...S2, model: "틀린 호출 셋", app: "호출을 검사" };
const S4 = { ...S3, model: "호출 제안", app: "네 도구 실행", server: "제공사가 실행" };
const S5 = { ...S4, app: "값을 검사", strict: "모양만 고정" };
const S6 = { ...S5, model: "한 응답에 둘", app: "읽기 둘 실행", res: "한 메시지에 둘" };
const S7 = { ...S6, model: "고쳐 다시 부름", app: "cart.py 없음", res: "is_error" };
const S8 = { ...S7, def: "설명은 프롬프트", model: "설명을 읽음", app: "실행한다", res: "짧고 의미 있게" };
const S9 = { req: "도구 넷", model: "요청 6번", def: "150×4=600", guide: "354", cost: "954×6=5,724" };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-tc-contract",
  tag: "도구 계약",
  question: "틀린 호출은 어디서 잡나?",
  scenes: [
    {
      label: "개요",
      title: "도구가 넷이 되자 호출이 틀리기 시작한다",
      subtitle: "1절 · 읽기·고치기·실행·검색",
      diagram: diagram(S1, ["def"], "req", "model"),
      takeaway: "요청 하나에 **도구 넷**이 붙는다",
      narration: "실패한 테스트 test_total을 고치는 요청 하나에 도구 넷을 준다. 모델은 새 글 칸을 비우거나, 엉뚱한 도구를 고르거나, 없는 경로를 부른다.",
      mentions: ["요청 하나", "도구 넷", "test_total", "모델"],
    },
    {
      label: "정의",
      title: "모델이 읽는 것은 정의 세 칸뿐이다",
      subtitle: "2절 · 이름·설명·스키마",
      diagram: diagram(S2, ["def"], "req", "model"),
      takeaway: "**도구 정의**는 이름·설명·스키마다",
      narration: "모델은 내 코드를 보지 못하고 요청에 실린 도구 정의만 읽는다. 이름·설명·스키마 가운데 선택을 가장 크게 움직이는 것은 설명이다.",
      mentions: ["모델", "도구 정의", "이름·설명·스키마"],
    },
    {
      label: "세 가지",
      title: "틀린 호출 세 가지는 잡는 자리가 다르다",
      subtitle: "3절 · 모양, 선택, 값",
      diagram: diagram(S3, ["app"], "model", "app"),
      takeaway: "**틀린 호출 셋**은 한 곳에서 다 막히지 않는다",
      narration: "모델이 낸 틀린 호출 셋은 모양, 도구 선택, 값의 문제다. 모양은 스키마, 선택은 설명, 값은 내 앱의 실행 검사가 잡는다.",
      mentions: ["틀린 호출 셋", "모델", "내 앱"],
    },
    {
      label: "자리",
      title: "도구는 세 자리 중 한 곳에서 실행된다",
      subtitle: "4절 · 이 글의 네 도구는 내 앱",
      diagram: diagram(S4, ["server", "app"], "model", "app"),
      takeaway: "네 도구는 **내 앱**이 실행한다",
      narration: "내가 정의한 도구와 bash처럼 스키마만 제공사가 정한 도구는 내 앱이 실행하고, 서버 도구는 제공사가 실행한다.",
      mentions: ["내 앱", "서버 도구"],
    },
    {
      label: "모양·값",
      title: "strict는 모양만 고정한다",
      subtitle: "5절 · cart.py도 문자열이다",
      diagram: diagram(S5, ["strict", "app"], "model", "app"),
      takeaway: "**strict**가 통과시켜도 값은 틀릴 수 있다",
      narration: "새 글을 필수 칸으로 두고 strict를 켜면 그 칸이 빠진 호출은 사라진다. 하지만 path가 cart.py인 호출은 통과하므로 내 앱이 값을 검사한다.",
      mentions: ["strict", "내 앱"],
    },
    {
      label: "병렬",
      title: "읽기 둘의 결과는 한 메시지로",
      subtitle: "6절 · 160ms 대 80ms(가정)",
      diagram: diagram(S6, ["res"], "app", "res"),
      takeaway: "**결과**는 호출 ID로 짝지어 한 메시지에 담는다",
      narration: "읽기 호출 둘이 한 응답에 오면 내 앱이 함께 돌릴 수 있다. 결과 둘은 호출 ID를 붙여 한 메시지에 담는다.",
      mentions: ["내 앱", "결과", "한 메시지"],
    },
    {
      label: "오류",
      title: "실패는 다음 행동이 적힌 결과가 된다",
      subtitle: "7절 · 재시도에는 상한",
      diagram: diagram(S7, ["res", "model"], "app", "res"),
      takeaway: "**is_error** 결과를 읽고 고쳐 다시 부른다",
      narration: "cart.py가 없으면 예외로 끝내지 않고 is_error를 켠 결과에 가까운 경로 src/cart.py를 적는다. 모델은 경로를 고쳐 다시 부른다.",
      mentions: ["is_error", "cart.py", "모델"],
      textOnly: ["결과"], // "결과" 상자는 그림에 있다.
    },
    {
      label: "설명",
      title: "설명도 응답도 모델이 읽는 글이다",
      subtitle: "8절 · 작업 단위와 길이",
      diagram: diagram(S8, ["def", "res"], "req", "model"),
      takeaway: "**설명은 프롬프트**처럼 다듬는다",
      narration: "도구 선택은 설명을 읽은 모델의 판단이라 설명은 프롬프트다. 도구는 작업 단위로 묶고 결과는 짧고 의미 있게 돌려준다.",
      mentions: ["설명은 프롬프트", "모델", "결과"],
    },
    {
      label: "비용",
      title: "정의는 요청마다 입력을 차지한다",
      subtitle: "9절 · 요청당 954 token(가정)",
      diagram: diagram(S9, ["cost"], "def", "cost"),
      takeaway: "요청 6번에 정의와 안내가 **5,724토큰**을 차지한다",
      narration: "도구 정의 넷에 600토큰, 도구 안내에 354토큰이 든다. 이 둘이 차지하는 입력 토큰은 요청마다 954개, 여섯 번에 5,724개다.",
      mentions: ["입력 토큰", "도구 정의", "도구 안내"],
    },
  ],
};
