import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(3권 7장). 부 그림의 7장 칸 확대이고, 장면은 도입 1 + 글 1 + 넘김 1이다(맨 앞·맨 뒤는 target null).
 * 본문 대응: agent-code-mode. 숫자는 그 글의 설명용 가정이다.
 * 주인공 ‘요청 하나’는 분홍 원 점. 곁가지 code-mode-runtime-contracts는 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["3권 에이전트", "창 관리", "많은 도구"], origin: { x: 66, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "테스트 고쳐 줘", x: C[0], y: R[0] },
  { id: "main", label: "많은 도구", role: "찾기와 코드", x: C[1], y: R[0] },
  { id: "out", label: "작은 입력", role: "필요한 것만", x: C[1], y: R[1] },
  { id: "next", label: "세션 너머", role: "8장 메모", x: C[0], y: R[1] },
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

export const MANY_TOOLS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-many-tools",
  tag: "7장 도구",
  question: "도구가 백 개면?",
  scenes: ([
    {
      label: "도구 증가",
      title: "도구 서버 다섯 개로 정의가 늘어난다",
      subtitle: "첫 입력 954 → 9,954",
      diagram: focus(0, { 0: "도구 64개 동봉" }),
      takeaway: "**요청 하나**에 정의 64개가 따라붙는다",
      narration: "도구 서버 다섯 개를 붙이면 요청 하나의 첫 입력이 954토큰에서 9,954토큰이 된다(가정). 도구가 돌려주는 큰 결과도 창을 채운다.",
      mentions: ["요청 하나", "64개"],
    },
    {
      label: "두 길",
      title: "정의는 찾아 싣고 결과는 코드로 거른다",
      subtitle: "7.1 · 검색, 캐시, 코드 모드, 선택",
      diagram: focus(1, { 0: "정의와 결과", 1: "찾기와 코드" }),
      takeaway: "**많은 도구**의 정의와 결과는 해법이 다르다",
      narration: "많은 도구를 다룰 때 찾기와 코드 두 길로 나눠, 정의는 검색해 필요한 것만 싣는다. 큰 결과는 모델이 쓴 프로그램이 실행 환경에서 거르고, 쓰기는 직접 호출로 남긴다.",
      mentions: ["많은 도구", "찾기와 코드"],
    },
    {
      label: "남긴 것",
      title: "필요한 정의만 찾으면 창에 실리는 토큰이 줄어든다",
      subtitle: "다음 장은 세션이 끝난 뒤다",
      diagram: focus(3, { 0: "전부 398,160", 1: "필요한 정의 검색", 2: "검색 61,710" }),
      takeaway: "**작은 입력**이 남아도 세션이 끝나면 사라진다",
      narration: "캐시 없이 40번 요청할 때 정의와 안내를 합친다. 전부 실으면 398,160토큰이다. 기존 도구 넷과 검색 도구를 두고 둘째 요청부터 정의 세 개를 더하면 61,710토큰이다. 도구가 돌려준 결과까지 코드로 거르면 더 작은 입력이 남는다. 그래도 창은 세션과 함께 사라지므로 세션 너머를 8장에서 본다.",
      mentions: ["작은 입력", "61,710", "세션 너머"],
    },
  ] satisfies ShortScene[]).map(withBranches("many-tools")),
};
