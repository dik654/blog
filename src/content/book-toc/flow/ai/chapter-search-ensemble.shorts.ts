import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(4권 1부 6장). 1부 그림의 6장 칸 확대다: zoom.origin이 그 상자 가운데(222, 247)다.
 * 본문 대응: hyperparameter-tuning → search-space-design → ensemble-methods. 장면은 도입 1(target null) + 글 3.
 * 주인공 ‘자료 한 행’은 분홍 원 점. 글마다 계산용 예시가 다르며 그 값은 각 글의 가정이다.
 */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "탐색·앙상블"], origin: { x: 222, y: 247 } } as const;
const SLOTS = [
  { id: "row", label: "자료 한 행", role: "검증할 행", x: C[0], y: R[0] },
  { id: "a1", label: "설정 고르기", role: "예산과 선택", x: C[1], y: R[0] },
  { id: "a2", label: "탐색 공간", role: "뽑는 비중", x: C[1], y: R[1] },
  { id: "a3", label: "모델 합치기", role: "오류를 상쇄", x: C[0], y: R[1] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. roles는 이 장면에서 바뀌는 칸의 말이다. */
function focus(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    role: roles[i] ?? slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  // 이미 고른 B로 탐색 범위를 만들지 않는다. 마지막은 두 모델이 같은 행에 낸 예측을 비교하는 별도 예다.
  const edges = active === 1 || active === 2 ? [{ from: "row", to: SLOTS[active].id }] : [];
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const SEARCH_ENSEMBLE_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-search-ens",
  tag: "6장 탐색·앙상블",
  question: "무엇을 골라 합치나?",
  scenes: ([
    {
      label: "한 행",
      title: "학습이 돌면 설정과 모델을 여럿 비교한다",
      subtitle: "세 편이 고르는 것",
      diagram: focus(0),
      takeaway: "**자료 한 행**의 점수로 후보를 비교한다",
      narration: "같은 검증 자료 한 행을 여러 후보가 푼다. 세 편은 설정 고르기, 후보를 뽑는 공간, 모델 합치기를 차례로 본다.",
      mentions: ["자료 한 행"],
    },
    {
      label: "6.1",
      title: "고른 점수와 보고할 점수를 나눈다",
      subtitle: "6.1 · 설정 A·B·C",
      diagram: focus(1, { 0: "세 번 채점됨", 1: "B를 선택" }),
      takeaway: "**설정 고르기**에는 전체 시도의 비용이 함께 남는다",
      narration: "A·B·C의 손실이 0.24, 0.20, 0.22면 B를 고른다. 설정 고르기에 든 비용은 30 GPU분이고 성능 보고에는 닫아 둔 자료를 쓴다.",
      mentions: ["설정 고르기"],
    },
    {
      label: "6.2",
      title: "같은 범위라도 어디를 자주 뽑을지 정한다",
      subtitle: "6.2 · 학습률 범위 예시",
      diagram: focus(2, { 0: "후보마다 채점", 2: "로그 중간 0.001" }),
      takeaway: "**탐색 공간**은 형태, 비중, 조건을 함께 적는다",
      narration: "0.00001부터 0.1까지의 보통 평균은 0.050005다. 탐색 공간을 로그 좌표로 잡으면 중간 위치가 0.001이 된다.",
      mentions: ["탐색 공간"],
    },
    {
      label: "6.3",
      title: "반대로 틀리는 모델은 서로를 메운다",
      subtitle: "6.3 · OOF 두 행 예시",
      diagram: focus(3, { 0: "두 모델의 예측", 3: "+0.05 대 +0.75" }),
      takeaway: "**모델 합치기**는 같은 방향의 오류는 못 지운다",
      narration: "두 모델의 예측을 같은 비중으로 평균한다. 42번 행은 오차가 +0.6과 −0.5라서 모델 합치기 뒤에 +0.05가 된다. 17번 행은 두 오차가 +0.8과 +0.7이라서 +0.75가 남는다.",
      mentions: ["모델 합치기"],
    },
  ] satisfies ShortScene[]).map(withBranches("search-ensemble")),
};
