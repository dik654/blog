import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 3권 1부 ‘루프를 돌려 본다’ 흐름. 권 그림의 1부 칸(C1·R0)의 확대다: zoom.origin이 그 상자 가운데(222, 25)다.
 * 본문 대응: 1부의 네 장(agent-loop → tool-contract → workflow-or-agent → reasoning-with-tools), 장마다 본문 글 하나.
 * 주인공 ‘요청 하나’는 분홍 원 점. 1·2장은 같은 말의 요청을 쓰되 저장소와 실패 테스트는 따로 가정하고, 3·4장의 글은 다른 예를 쓴다.
 */
const ZOOM = { path: ["3권 에이전트", "루프 돌리기"], origin: { x: 222, y: 25 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "테스트 고쳐 줘", x: C[0], y: R[0] },
  { id: "c1", label: "도구 루프", role: "도구 하나로 돌기", x: C[1], y: R[0] },
  { id: "c2", label: "도구 계약", role: "정의와 오류 처리", x: C[1], y: R[1] },
  { id: "c3", label: "루프 경계", role: "고정 순서와 선택", x: C[0], y: R[1] },
  { id: "c4", label: "더 생각하기", role: "후보를 골라내기", x: C[0], y: R[2] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. roles는 이 장면에서 바뀌는 칸의 말이다. */
function focus(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    role: roles[i] ?? slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  // 테스트 도구 네 개를 쓰는 사례와 24 만들기는 각각 새로 시작한다.
  const edges = active === 2 ? [{ from: "req", to: "c2" }]
    : active === 4 ? []
    : SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const AGENTS_LOOP_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-agents-loop",
  tag: "1부 루프",
  question: "도구를 쥐면 무엇이 생기나?",
  scenes: [
    {
      label: "요청",
      title: "한 번의 답으로 끝나지 않는 요청에서 출발한다",
      subtitle: "부의 흐름: 루프를 돌리고 가르기",
      diagram: focus(0),
      takeaway: "**요청 하나**를 도구를 쥔 모델에 맡긴다",
      narration: "실패한 테스트를 고쳐 달라는 요청 하나로 시작한다. 1부는 루프를 돌려 본 뒤 도구의 약속, 루프의 경계, 생각에 쓰는 계산을 차례로 본다.",
      mentions: ["요청 하나"],
    },
    {
      label: "1장",
      title: "테스트를 세 번 실행하고 네 번째 모델 호출에서 답을 받는다",
      subtitle: "다음 층에서 확대: 1장의 글",
      diagram: focus(1, { 0: "호출 4번" }),
      takeaway: "**도구 루프**는 도구 요청 없는 답이나 상한에서 끝난다",
      narration: "실패한 테스트를 고쳐 달라는 요청 하나를 예로 든다. 이 도구 루프에서는 모델 호출 4번 중 앞의 세 번에 프로그램이 테스트를 실행하고 도구 결과를 붙인다. 마지막에는 모델이 글로 답한다. 실행 횟수의 상한은 프로그램이 정한다.",
      mentions: ["요청 하나", "도구 루프", "호출 4번"],
    },
    {
      label: "2장",
      title: "도구가 넷이 되면 틀린 호출이 세 가지로 나온다",
      subtitle: "다음 층에서 확대: 2장의 글",
      diagram: focus(2, { 0: "도구 넷", 2: "호출 오류 세 가지" }),
      takeaway: "**도구 계약**은 틀린 호출마다 잡는 자리를 정한다",
      narration: "테스트를 고치는 다른 예에서는 도구 넷을 쓴다. 인자를 빠뜨리거나 엉뚱한 도구를 고르거나 값이 틀릴 수 있다. 도구 계약에서 각 오류를 어디서 확인할지 정한다.",
      mentions: ["도구 계약", "도구 넷"],
    },
    {
      label: "3장",
      title: "모든 순서를 모델에 맡길 필요는 없다",
      subtitle: "다음 층에서 확대: 3장의 글",
      diagram: focus(3, { 0: "원인 모를 고장" }),
      takeaway: "**루프 경계**는 탐색은 맡기고 검사 순서는 고정한다",
      narration: "3장의 글은 원인을 모르는 화면 고장을 예로 든다. 루프 경계를 그으면 파일 탐색은 모델이 고르고, 검사와 반영 조건은 정해 둔 대로 지난다.",
      mentions: ["루프 경계", "고장"],
    },
    {
      label: "4장",
      title: "생성 여덟 번을 어디에 쓸지 비교한다",
      subtitle: "다음 층에서 확대: 4장의 글",
      diagram: focus(4, { 0: "생성 8번 예산", 4: "24 만들기" }),
      takeaway: "**더 생각하기**는 검증 신호가 있어야 값을 한다",
      narration: "이번 과제는 4·7·8·8로 24 만들기다. 더 생각하기에서는 생성 8번 예산으로 답을 여럿 만들어 고르거나, 중간식을 평가해 가지를 치거나, 첫 답을 다시 고친다.",
      mentions: ["더 생각하기", "8번 예산"],
    },
  ],
};
