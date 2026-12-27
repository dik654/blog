import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(4권 1부 2장). 1부 그림의 2장 칸 확대다: zoom.origin이 그 상자 가운데(222, 99)다.
 * 본문 대응: experiment-tracking → competition-workflow → competition-baseline. 장면은 도입 1(target null) + 글 3.
 * 주인공 ‘자료 한 행’은 분홍 원 점. 글마다 계산용 예시가 다르며 그 값은 각 글의 가정이다.
 */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "첫 기준선"], origin: { x: 222, y: 99 } } as const;
const SLOTS = [
  { id: "row", label: "자료 한 행", role: "만든 입력의 행", x: C[0], y: R[0] },
  { id: "a1", label: "실행 기록", role: "조건과 시도", x: C[1], y: R[0] },
  { id: "a2", label: "평가 약속", role: "행과 점수", x: C[1], y: R[1] },
  { id: "a3", label: "첫 결과물", role: "빠짐없는 예측", x: C[0], y: R[1] },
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

export const EXPERIMENT_BASELINE_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-baseline",
  tag: "2장 첫 기준선",
  question: "첫 비교 기준은 무엇인가?",
  scenes: ([
    {
      label: "한 행",
      title: "점수를 비교하려면 되짚을 기준이 있어야 한다",
      subtitle: "세 편이 고정하는 것",
      diagram: focus(0),
      takeaway: "**자료 한 행**의 예측이 어디서 왔는지 남긴다",
      narration: "입력이 된 자료 한 행은 이제 예측을 받는다. 세 편은 실행의 기록, 채점의 약속, 처음부터 끝까지 도는 결과물을 차례로 만든다.",
      mentions: ["자료 한 행"],
    },
    {
      label: "2.1",
      title: "실패한 시도를 덮지 않고 결과와 잇는다",
      subtitle: "2.1 · A1 실패, A2 성공",
      diagram: focus(1, { 0: "예측을 남김", 1: "A1·A2 따로" }),
      takeaway: "**실행 기록**은 점수에서 입력까지 되짚는 길이다",
      narration: "같은 조건 S1에서 첫 실행 A1은 실패하고 A2가 예측 [0.2,0.8]을 만든다. 실행 기록은 두 시도를 따로 두고 입력과 출력 파일을 연결한다.",
      mentions: ["실행 기록"],
    },
    {
      label: "2.2",
      title: "무엇을 언제 맞히는지 행마다 정한다",
      subtitle: "2.2 · 다음 24시간 예측",
      diagram: focus(2, { 0: "예측 한 행", 2: "24시간 창" }),
      takeaway: "**평가 약속**은 정답 창과 평균 단위를 고정한다",
      narration: "4월 16일 10:00에 다음 24시간의 사건을 예측한다면 다음 날 09:00 사건은 정답에 든다. 평가 약속이 없으면 같은 점수 이름도 다른 시험이 된다.",
      mentions: ["평가 약속"],
    },
    {
      label: "2.3",
      title: "다섯 행이 빠짐없이 한 번씩 예측을 받는다",
      subtitle: "2.3 · 누락과 중복 검사",
      diagram: focus(3, { 0: "평가를 받음", 3: "횟수가 모두 1" }),
      takeaway: "**첫 결과물**은 개수가 아니라 행별 횟수를 검사한다",
      narration: "예측이 다섯 개여도 3번 행이 빠지고 4번 행이 두 번 들어갈 수 있다. 첫 결과물은 모든 행의 횟수를 1로 맞춘 뒤 제출 순서까지 확인한다.",
      mentions: ["첫 결과물"],
    },
  ] satisfies ShortScene[]).map(withBranches("experiment-baseline")),
};
