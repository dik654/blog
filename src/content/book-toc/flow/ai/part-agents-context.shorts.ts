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
  const edges = SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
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
      narration: "실패한 테스트를 고치는 요청 하나가 길어졌다. 2부는 차오르는 창, 되풀이하는 값, 늘어난 도구, 끝난 세션을 차례로 본다.",
      mentions: ["요청 하나"],
    },
    {
      label: "5장",
      title: "40턴 뒤 창은 60,954토큰이 된다",
      subtitle: "다음 층에서 확대: 5장의 글",
      diagram: focus(1, { 0: "도구 결과 쌓임", 1: "60,954 토큰" }),
      takeaway: "**차오른 창**에서는 오래된 도구 결과부터 덜어 낸다",
      narration: "5장에서 요청 하나는 60,954토큰까지 커진다(가정). 차오른 창을 지우기, 요약, 식별자로 줄이는 길을 비교한다.",
      mentions: ["요청 하나", "차오른 창", "60,954"],
    },
    {
      label: "6장",
      title: "같은 앞부분은 캐시에서 다시 읽는다",
      subtitle: "다음 층에서 확대: 6장의 글",
      diagram: focus(2, { 0: "매 턴 다시 감", 2: "읽기 0.1배" }),
      takeaway: "**앞부분 캐시**는 되풀이되는 입력의 값을 낮춘다",
      narration: "덜어 내도 창은 매 턴 다시 간다. 앞부분 캐시는 바뀌지 않은 글을 읽기 0.1배로 내게 하므로, 무엇을 앞에 놓을지가 정해진다.",
      mentions: ["앞부분 캐시", "0.1배"],
    },
    {
      label: "7장",
      title: "도구가 64개면 정의부터 창을 채운다",
      subtitle: "다음 층에서 확대: 7장의 글",
      diagram: focus(3, { 0: "도구가 늘어남", 3: "도구 64개" }),
      takeaway: "**많은 도구**는 찾아서 싣고 코드로 부른다",
      narration: "도구 서버를 더 붙이면 도구 64개의 정의가 창에 실린다. 많은 도구를 다루는 장은 정의는 찾아 싣고 큰 결과는 프로그램 안에서 거른다.",
      mentions: ["많은 도구", "도구 64개"],
    },
    {
      label: "8장",
      title: "새 세션은 어제 알아낸 것을 모른다",
      subtitle: "다음 층에서 확대: 8장의 글",
      diagram: focus(4, { 0: "새 세션", 4: "색인만 싣기" }),
      takeaway: "**세션 너머**에는 적어 둔 것만 건너간다",
      narration: "창은 세션과 함께 사라진다. 세션 너머로 넘길 것은 파일에 적고, 새 세션에는 색인만 싣고 본문은 필요할 때 읽는다.",
      mentions: ["세션 너머", "색인", "새 세션"],
    },
  ],
};
