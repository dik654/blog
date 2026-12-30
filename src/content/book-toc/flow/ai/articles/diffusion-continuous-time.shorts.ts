// 장면 1 reverse-sde, 장면 2 probability-flow, 장면 3 flow-matching, 장면 4 solver-budget
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/diffusion-continuous-time(1권 6부 25장 25.2절). 장 층(chapter:diffusion)의 "연속시간 전송" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다. 25.1 diffusion-models가 넘긴 잡음 섞기와 점수를 이어받는다.
 * 무대 틀: 주인공 "잡음 낀 그림"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고, 절마다 그 절의 상자가 같은 길(C1·R0, C1·R1, C0·R1, C0·R2)에 놓인다.
 * 첫 장면은 장 층의 해당 장면 상태(경로 위의 점, "연속시간 전송" 칸이 켜지고 "20 step = 20 NFE")와 같은 구체물에서 시작한다.
 * 숫자는 모두 글에 있는 값이다: f=0·g=1·score=−2에서 역방향 drift 계수 +2, 점수 계수 −g²(SDE)와 −g²/2(ODE),
 * 직선 경로 xₜ=(1−t)x₀+tx₁의 속도 u=x₁−x₀와 두 끝점 쌍의 속도 (2,2)·(2,−2)·평균 (2,0)(같은 비중, 가정),
 * 정답 끝값 0.368·학습한 속도장 끝값 0.301·속도장 오차 0.067, Euler 4 step(4 NFE) 풀이기 오차 0.061과 Euler 20 step(20 NFE) 0.011, Heun 10 step=20 NFE.
 * 질문 하나: 연속 시간으로 쓰면 복원은 어떤 경로가 되고 비용은 어디서 드나?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "디퓨전과 이미지 생성 모델"], origin: { x: 222, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** drift에 무작위 증분을 더한다. 같은 속도장의 세 풀이 방식을 나란히 비교한다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  layout: "chain" | "increment" | "solvers" = "chain",
) {
  const nodes: ShortNode[] = [{ id: "req", label: "잡음 낀 그림", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  let edges: { from: string; to: string }[] = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  let last: string = SLOTS[steps.length - 1].id;
  if (layout === "increment") {
    nodes.push({ id: "move", label: "한 걸음", role: "두 증분의 합", x: C[1], y: R[2], tone: "accent" });
    edges = [
      { from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" },
      { from: "s3", to: "move" }, { from: "s4", to: "move" },
    ];
    last = "move";
  } else if (layout === "solvers") {
    nodes[3].y = R[2];
    nodes[4].x = C[1];
    nodes.push({ id: "solve", label: "풀이기 비교", role: "같은 속도장", x: C[0], y: R[1] });
    edges = [
      { from: "req", to: "s1" }, { from: "req", to: "solve" },
      { from: "solve", to: "s2" }, { from: "solve", to: "s3" }, { from: "solve", to: "s4" },
    ];
  }
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: edges.filter(({ to }) => layout === "solvers" ? ["s2", "s3", "s4"].includes(to) : to === last).map((edge) => ({ ...edge, kind: "request" as const })),
      zoom: ZOOM,
      highlight: layout === "solvers" ? ["s2", "s3", "s4"] : [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-diffcont",
  tag: "연속시간 전송",
  question: "연속 시간 복원은 어디가 비쌀까?",
  scenes: [
    scene(
      "역방향 SDE",
      "점수로 평균 방향을 고치고 무작위 항은 그대로 둔다",
      "00절 · 시간을 거꾸로 돌릴 때 필요한 것",
      "경로 위의 점",
      [["정방향 확산", "밀도가 퍼짐", "muted"], ["점수 방향", "score=−2"], ["복원 drift", "+2 × 음의 시간차"], ["무작위 증분", "브라운 항 유지"]],
      "시간을 뒤집는 것만으로는 부족하고 **점수 방향**이 있어야 한다",
      "정방향 확산이 밀도를 퍼뜨렸으므로 거꾸로 모으려면 밀도가 높은 쪽을 가리키는 점수 방향이 필요하다. f=0, g=1, score=−2이면 복원 drift 계수는 +2이고, 여기에 음의 시간 간격을 곱하면 평균 이동은 음의 방향이다. 한 걸음의 실제 이동은 무작위 증분까지 더하므로 반대로 갈 수도 있다.",
      ["정방향 확산", "점수 방향", "복원 drift", "무작위 증분"],
      "increment",
    ),
    scene(
      "확률 흐름",
      "브라운 항을 빼고 점수 보정을 절반으로 줄이면 결정적 경로가 된다",
      "01절 · 같은 시간별 분포, 다른 경로",
      "시작점 하나",
      [["역방향 SDE", "점수 계수 −g²", "muted"], ["점수 절반", "계수 −g²/2"], ["브라운 항 제거", "경로가 하나로"], ["같은 분포", "경로는 다름", "warn"]],
      "같은 시간별 분포를 만들 뿐 **경로까지 같지는** 않다",
      "역방향 SDE의 점수 계수는 −g²이고 확률 흐름 ODE는 점수 절반인 −g²/2를 쓴다. 브라운 항 제거로 시작점 하나에서 경로가 하나로 정해진다. 각 시각의 분포는 같아도 같은 시작점에서 두 경로가 같은 곳에 닿는다는 뜻은 아니다. 본문의 결정적 DDIM 예에서는 원본을 추정한 뒤 다음 잡음 수준으로 옮긴다.",
      ["역방향 SDE", "점수 절반", "브라운 항 제거", "같은 분포"],
    ),
    scene(
      "플로 매칭",
      "직선으로 이은 끝점 쌍의 속도 x₁−x₀를 목표로 회귀한다",
      "02절 · 점수 대신 속도를 직접 배운다",
      "끝점 쌍",
      [["직선 경로", "(1−t)x₀+tx₁", "muted"], ["목표 속도", "u=x₁−x₀"], ["겹친 점", "두 쌍이 교차"], ["평균 속도", "(2,0)"]],
      "겹친 점에서 신경망은 **평균 속도**를 배운다",
      "직선 경로 (1−t)x₀+tx₁를 t로 미분하면 목표 속도는 어디서나 u=x₁−x₀다. 그런데 두 끝점 쌍의 직선이 한 점에서 겹치면 목표 속도가 (2,2)와 (2,−2) 둘이 된다. 같은 비중이라고 가정하면 신경망은 위치와 t만 보고 그 평균 (2,0)을 배운다.",
      ["직선 경로", "목표 속도", "겹친 점", "평균 속도"],
    ),
    scene(
      "풀이기 예산",
      "Euler를 4걸음에서 20걸음으로 늘리면 풀이기 오차가 줄어든다",
      "03절 · 속도장 오차와 풀이기 오차",
      "경로 위의 점",
      [["속도장 오차", "0.067 남음", "warn"], ["Euler 4 step", "4 NFE, 0.061"], ["Euler 20 step", "20 NFE, 0.011"], ["Heun 10 step", "같은 20 NFE"]],
      "이 예에서는 **풀이기 오차**가 0.061에서 0.011로 줄어도 속도장 오차 0.067은 남는다",
      "정답 끝값 0.368에 비해 학습한 속도장은 정확히 풀어도 0.301이라 속도장 오차 0.067이 남는다. Euler 4 step은 4 NFE에 풀이기 오차 0.061, Euler 20 step은 20 NFE에 0.011이다. Heun 10 step도 20 NFE지만 같은 NFE가 같은 오차나 시간을 뜻하지는 않는다.",
      ["속도장 오차", "Euler 4 step", "Euler 20 step", "Heun 10 step"],
      "solvers",
    ),
  ],
};
