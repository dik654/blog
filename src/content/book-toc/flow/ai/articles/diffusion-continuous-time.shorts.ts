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

/** 잡음 낀 그림(req)에서 시작해 s1→s2→s3→s4로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "잡음 낀 그림", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "request" as const }],
      zoom: ZOOM,
      highlight: [last],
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
      [["정방향 확산", "밀도가 퍼짐", "muted"], ["점수 방향", "score=−2"], ["복원 drift", "계수 +2"], ["무작위 증분", "브라운 항 유지"]],
      "시간을 뒤집는 것만으로는 부족하고 **점수 방향**이 있어야 한다",
      "정방향 확산이 밀도를 퍼뜨렸으므로 거꾸로 모으려면 밀도가 높은 쪽을 가리키는 점수 방향이 필요하다. f=0, g=1, score=−2이면 복원 drift 계수는 +2이고, 시간을 거꾸로 적분하므로 점은 점수가 가리키는 쪽으로 움직인다. 무작위 증분은 그대로 남아 같은 점에서도 경로가 갈린다.",
      ["정방향 확산", "점수 방향", "복원 drift", "무작위 증분"],
    ),
    scene(
      "확률 흐름",
      "브라운 항을 빼고 점수 보정을 절반으로 줄이면 결정적 경로가 된다",
      "01절 · 같은 시간별 분포, 다른 경로",
      "시작점 하나",
      [["역방향 SDE", "점수 계수 −g²", "muted"], ["점수 절반", "계수 −g²/2"], ["브라운 항 제거", "경로가 하나로"], ["같은 분포", "경로는 다름", "warn"]],
      "같은 시간별 분포를 만들 뿐 **경로까지 같지는** 않다",
      "역방향 SDE의 점수 계수는 −g²이고 확률 흐름 ODE는 점수 절반인 −g²/2를 쓴다. 브라운 항 제거로 시작점 하나에서 경로가 하나로 정해진다. 각 시각의 분포는 같아도 같은 시작점에서 두 경로가 같은 곳에 닿는다는 뜻은 아니다. 이 ODE를 유한한 step으로 푼 것이 DDIM이다.",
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
      "step을 늘려도 속도장 오차는 그대로이고 호출 수만 는다",
      "03절 · 속도장 오차와 풀이기 오차",
      "경로 위의 점",
      [["속도장 오차", "0.067 남음", "warn"], ["Euler 4 step", "4 NFE, 0.061"], ["Euler 20 step", "20 NFE, 0.011"], ["Heun 10 step", "같은 20 NFE"]],
      "step을 늘리면 **풀이기 오차**만 줄고 호출 수는 는다",
      "정답 끝값 0.368에 비해 학습한 속도장은 정확히 풀어도 0.301이라 속도장 오차 0.067이 남는다. Euler 4 step은 4 NFE에 풀이기 오차 0.061, Euler 20 step은 20 NFE에 0.011이다. Heun 10 step도 20 NFE지만 같은 NFE가 같은 오차나 시간을 뜻하지는 않는다.",
      ["속도장 오차", "Euler 4 step", "Euler 20 step", "Heun 10 step"],
    ),
  ],
};
