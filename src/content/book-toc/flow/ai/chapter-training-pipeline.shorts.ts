import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(4권 1부 5장). 1부 그림의 5장 칸 확대다: zoom.origin이 그 상자 가운데(222, 173)다.
 * 본문 대응: training-pipeline → transfer-learning-practice → lr-scheduling → regularization-practice → early-stopping. 장면은 도입 1(target null) + 글 5.
 * 주인공 ‘자료 한 행’은 분홍 원 점. 글마다 계산용 예시가 다르며 그 값은 각 글의 가정이다.
 */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "학습 돌리기"], origin: { x: 222, y: 173 } } as const;
const SLOTS = [
  { id: "row", label: "자료 한 행", role: "학습에 쓸 행", x: C[0], y: R[0] },
  { id: "a1", label: "이어 학습", role: "상태를 저장", x: C[1], y: R[0] },
  { id: "a2", label: "전이 학습", role: "고칠 층 고르기", x: C[1], y: R[1] },
  { id: "a3", label: "학습률 일정", role: "갱신을 센다", x: C[0], y: R[1] },
  { id: "a4", label: "벌어진 오차", role: "원인 먼저", x: C[0], y: R[2] },
  { id: "a5", label: "조기 종료", role: "최선을 복원", x: C[1], y: R[2] },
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

export const TRAINING_PIPELINE_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-train-run",
  tag: "5장 학습 돌리기",
  question: "학습을 어떻게 끝내나?",
  scenes: ([
    {
      label: "한 행",
      title: "검증과 지표를 고정하고 학습에 들어간다",
      subtitle: "다섯 편의 순서",
      diagram: focus(0),
      takeaway: "**자료 한 행**이 여러 번 읽히며 모델을 고친다",
      narration: "학습용 자료 한 행은 배치에 담겨 모델을 고친다. 다섯 편은 실행 구조, 출발 가중치, 보폭의 일정, 오차의 간격, 멈추는 때를 본다.",
      mentions: ["자료 한 행"],
    },
    {
      label: "5.1",
      title: "중단해도 같은 곳에서 이어 받게 만든다",
      subtitle: "5.1 · 데이터에서 재개까지",
      diagram: focus(1, { 0: "배치에 담김", 1: "저장점 복원" }),
      takeaway: "**이어 학습**은 가중치만으로는 되지 않는다",
      narration: "같은 코드가 다르게 도는 원인은 순서, 상태, 저장, 분모에 있다. 이어 학습에는 optimizer 상태와 데이터 위치까지 남긴다.",
      mentions: ["이어 학습"],
    },
    {
      label: "5.2",
      title: "남이 배운 표현에서 어디까지 고칠지 정한다",
      subtitle: "5.2 · 고정·부분·전체",
      diagram: focus(2, { 0: "표현을 빌림", 2: "머리부터 학습" }),
      takeaway: "**전이 학습**은 고정한 기준선에서 범위를 넓힌다",
      narration: "전이 학습은 본체를 고정하고 새 머리만 배우는 데서 시작한다. 입력과 지표가 정상인지 본 뒤 위쪽 층, 전체 모델의 순서로 연다.",
      mentions: ["전이 학습"],
    },
    {
      label: "5.3",
      title: "일정은 배치가 아니라 갱신 횟수로 센다",
      subtitle: "5.3 · 51,200개를 열 번",
      diagram: focus(3, { 0: "갱신에 쓰임", 3: "갱신 1,000회" }),
      takeaway: "**학습률 일정**은 총 갱신 예산 위에 놓는다",
      narration: "한 번 갱신에 512개를 쓰면 51,200개는 100번 갱신이다. 열 번 돌리면 1,000회가 되고 학습률 일정은 이 횟수를 따라 움직인다.",
      mentions: ["학습률 일정"],
    },
    {
      label: "5.4",
      title: "간격이 벌어졌다고 곧 과적합은 아니다",
      subtitle: "5.4 · 학습·검증 손실",
      diagram: focus(4, { 0: "검증과 비교", 4: "누출부터 확인" }),
      takeaway: "**벌어진 오차**의 원인을 지운 뒤 규제를 고른다",
      narration: "벌어진 오차 뒤에는 누출, 처리 불일치, 정답 잡음, 분포 변화가 숨어 있을 수 있다. 같은 채점법으로 비교한 다음에 처방을 고른다.",
      mentions: ["벌어진 오차"],
    },
    {
      label: "5.5",
      title: "멈춘 자리와 돌려줄 모델은 다르다",
      subtitle: "5.5 · 검증 손실 다섯 번",
      diagram: focus(5, { 0: "검증에 쓰인 행", 5: "2회차 저장본" }),
      takeaway: "**조기 종료**는 가장 좋았던 저장본을 돌려준다",
      narration: "검증 손실이 .42, .38, .39, .40, .41이라고 하자. 개선이 없는 평가를 연속 2회까지 허용한다면, 세 번째로 개선이 없던 5회차에 멈춘다. 조기 종료로 돌려받는 모델은 손실이 .38로 가장 낮았던 2회차의 저장본이다.",
      mentions: ["조기 종료"],
    },
  ] satisfies ShortScene[]).map(withBranches("training-pipeline")),
};
