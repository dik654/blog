import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 3권 2부 ‘창 안에 무엇을 두나’ 흐름. 권 그림의 2부 칸(C1·R1)의 확대다: zoom.origin이 그 상자 가운데(222, 99)다.
 * 본문 대응: 2부의 네 장(context-window → cache-and-cost → many-tools → memory), 장마다 본문 글 하나.
 * 주인공 ‘요청 하나’는 분홍 원 점. 네 장 모두 1부의 테스트 고치기 사례를 잇고, 숫자는 각 글의 설명용 가정이다.
 */
const ZOOM = { path: ["3권 에이전트", "창 관리"], origin: { x: 222, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "테스트 고쳐 줘", x: C[0], y: R[0] },
  { id: "c5", label: "차오른 창", role: "덜어 낼 것", x: C[1], y: R[0] },
  { id: "c6", label: "앞부분 캐시", role: "다시 내는 값", x: C[1], y: R[1] },
  { id: "c7", label: "많은 도구", role: "찾기와 코드", x: C[0], y: R[1] },
  { id: "c8", label: "세션 너머", role: "메모와 지시", x: C[0], y: R[2] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. roles는 이 장면에서 바뀌는 칸의 말이다. */
function focus(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    role: roles[i] ?? slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  // 창을 줄인 결과가 캐시 비용의 입력은 아니다. 마지막은 새 세션의 별도 사례다.
  const edges = active > 0 && active <= 3 ? [{ from: SLOTS[0].id, to: SLOTS[active].id }] : [];
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const AGENTS_CONTEXT_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-agents-ctx",
  tag: "2부 창 관리",
  question: "창에 무엇을 두나?",
  scenes: [
    {
      label: "긴 작업",
      title: "테스트 고치기가 40턴으로 길어진다",
      subtitle: "부의 흐름: 창과 세션 너머",
      diagram: focus(0, { 0: "40턴으로 길어짐" }),
      takeaway: "**요청 하나**에 지난 기록이 매번 따라온다",
      narration: "실패한 테스트를 고쳐 달라는 요청 하나로 시작한 작업이 40턴까지 이어진다고 하자. 한 번에 담을 수 있는 양과 같은 입력을 여러 번 보낼 때 드는 비용을 나눠 본다. 이어서 도구가 많거나 새 세션이 시작됐을 때 필요한 기록을 고른다.",
      mentions: ["요청 하나"],
    },
    {
      label: "5장",
      title: "40턴 뒤 60,954토큰에서 오래된 결과를 덜어 낸다",
      subtitle: "다음 층에서 확대: 5장의 글",
      diagram: focus(1, { 0: "60,954토큰", 1: "17,294토큰 남음" }),
      takeaway: "**차오른 창**에서는 오래된 도구 결과부터 덜어 낸다",
      narration: "첫 입력은 954토큰이다. 40턴을 마친 뒤 보내는 요청 하나에는 60,954토큰이 들어간다. 차오른 창을 줄이는 예에서는 최근 결과 3개는 그대로 두고 오래된 37개를 짧은 표시로 바꿔 17,294토큰만 남긴다. 요약하거나 식별자를 남기는 방법도 비교한다.",
      mentions: ["요청 하나", "차오른 창", "60,954"],
    },
    {
      label: "6장",
      title: "같은 앞부분을 다시 읽는 비용을 계산한다",
      subtitle: "다음 층에서 확대: 6장의 글",
      diagram: focus(2, { 0: "첫 입력 2,454", 2: "읽기 단가 0.1배" }),
      takeaway: "**앞부분 캐시**는 같은 입력을 다시 읽는 비용을 줄인다",
      narration: "기록을 덜어 내기 전으로 돌아간다. 이번에는 첫 턴을 마친 뒤의 2,454토큰부터 40번을 세므로 입력 합계는 1,268,160토큰이다. 앞부분 캐시의 쓰기 단가는 기본의 1.25배, 읽기는 0.1배로 가정한다. 처음 저장한 뒤 39번 연속 적중하면 기본 단가로 약 196,913토큰을 보낸 만큼 든다.",
      mentions: ["앞부분 캐시", "0.1배"],
    },
    {
      label: "7장",
      title: "도구가 64개면 정의부터 창을 채운다",
      subtitle: "다음 층에서 확대: 7장의 글",
      diagram: focus(3, { 0: "도구가 늘어남", 3: "도구 64개" }),
      takeaway: "**많은 도구**는 찾아서 싣고 코드로 부른다",
      narration: "도구 64개를 쓸 때 캐시 없이 정의와 안내가 차지하는 입력을 센다. 많은 도구 중 필요한 정의만 찾아 실으면 40번의 요청에서 398,160토큰이 61,710토큰으로 줄어든다. 큰 실행 결과는 별도로 코드에서 거른다.",
      mentions: ["많은 도구", "도구 64개"],
    },
    {
      label: "8장",
      title: "새 세션은 어제 알아낸 것을 모른다",
      subtitle: "다음 층에서 확대: 8장의 글",
      diagram: focus(4, { 0: "새 세션", 4: "색인·메모 두 개" }),
      takeaway: "**세션 너머**로 가져갈 메모를 색인에서 찾는다",
      narration: "어제 여덟 턴에 걸쳐 알아낸 내용도 새 세션의 창에는 없다. 세션 너머로 남긴 메모 300개를 90개로 정리한다. 색인부터 읽고 필요한 메모 두 개의 본문만 더 읽으면 3,050토큰이 든다.",
      mentions: ["세션 너머", "색인", "새 세션"],
    },
  ],
};
