import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 6부 29장 ‘월드 모델’ 흐름. 부 층 `월드·행동` 칸(C1·R2)의 확대다: zoom.origin이 그 상자 가운데(222, 173)이고 경로는 "1권 이론 › 필요할 때 읽는 주제 › 월드 모델"이다.
 * 장면 i ↔ 본문 글: 29.1 world-model-five-meanings, 29.2 model-based-rl-imagination, 29.3 world-model-latent-planning, 29.4 jepa-predict-representations,
 * 29.5 jepa-collapse-and-regularizers, 29.6 jepa-action-conditioned-planning, 29.7 jepa-followups-and-open-questions, 29.8 interactive-video-world-models (맨 앞 장면은 도입, target null).
 * 숫자는 글에 있는 값만 썼다: 컵 밀기, 격자 3스텝과 후보 64개, 후보 네 개와 목표 2, 손실 0.000, 후보 800개, 성공률 20점, 초당 20장.
 * 주인공 ‘행동 하나’는 "이렇게 하면 어떻게 되나"라는 질문을 든 분홍 원(request 점)이다. 이 장에서는 첫 상자 `다섯 갈래`의 "컵을 민다"에서 출발해 칸을 차례로 지나며, 미리 굴려지고(29.2~29.3), 표현으로 예측되고(29.4~29.5), 로봇 계획에 쓰이고(29.6~29.7), 방향키로 눌린다(29.8).
 * 무대 틀: 글이 8편이라 두 칸×네 줄 격자 8칸이 모두 글 상자이고 주인공은 별도 상자 없이 첫 칸에서 출발하는 점이다. 상자를 시계 방향 한 길(C0·R0 → C1·R0 → C1·R1 → C0·R1 → C0·R2 → C1·R2 → C1·R3 → C0·R3)로 처음부터 모두 놓고,
 * 켜진 칸만 accent로 하며 이어진 선만 누적된다. 장면은 도입 1 + 글 8 = 9개로 한도 9 안이다.
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "월드 모델"], origin: { x: 222, y: 173 } } as const;

const SLOTS = [
  { id: "five", label: "다섯 갈래", role: "컵을 민다", x: C[0], y: R[0] },
  { id: "imagine", label: "상상 속 학습", role: "격자 3스텝", x: C[1], y: R[0] },
  { id: "plan", label: "표현 계획", role: "후보 넷, 목표 2", x: C[1], y: R[1] },
  { id: "predict", label: "표현 맞히기", role: "상자 넷", x: C[0], y: R[1] },
  { id: "collapse", label: "붕괴 방지", role: "손실 0.000", x: C[0], y: R[2] },
  { id: "action", label: "행동 조건", role: "사진 한 장 목표", x: C[1], y: R[2] },
  { id: "followup", label: "후속 논문", role: "보인 것·못 본 것", x: C[1], y: R[3] },
  { id: "video", label: "조작 영상", role: "방향키 한 번", x: C[0], y: R[3] },
] as const;

/** 마지막 영상 갈래는 방향키 입력에서 새로 시작한다. */
function scene(index: number) {
  if (index === 8) {
    const nodes = SLOTS.map((slot): ShortNode => {
      if (slot.id === "action") return { ...slot, role: "방향키 한 번", tone: "base" };
      if (slot.id === "video") return { ...slot, role: "다음 프레임", tone: "accent" };
      return { ...slot, tone: "muted" };
    });
    const edge = { from: "action", to: "video" };
    return { nodes, edges: [edge], pulses: [{ ...edge, kind: "request" as const }], zoom: ZOOM, highlight: ["video"] };
  }
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    tone: index === 0 ? (i === 0 ? "base" : "muted") : i + 1 === index ? "accent" : i + 1 < index ? "base" : "muted",
  }));
  const edges = SLOTS.slice(1, index).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: last ? [{ ...last, kind: "request" as const }] : [],
    zoom: ZOOM,
    highlight: [SLOTS[Math.max(index - 1, 0)].id],
  };
}

export const WORLD_MODELS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-world-models",
  tag: "29장 월드 모델",
  question: "미리 굴려 본 결과는 믿을까?",
  scenes: [
    {
      label: "행동 하나",
      title: "월드 모델은 행동 하나를 어떻게 다룰까?",
      subtitle: "장의 흐름: 다섯 갈래의 지도에서 조작형 영상까지",
      diagram: scene(0),
      takeaway: "**행동 하나**를 입력으로 받는 모델도 있고 받지 않는 모델도 있다",
      narration: "컵을 왼쪽으로 밀면 어떻게 될까? 이 질문으로 월드 모델 다섯 갈래를 구분한다. 격자에서는 행동 후보를 비교하고 잎이 흔들리는 영상에서는 행동을 알려 주지 않고도 무엇을 예측할 수 있는지 본다. 마지막에는 방향키를 누르면 화면이 어떻게 바뀌는지 살핀다.",
      mentions: ["다섯 갈래"],
    },
    {
      label: "다섯 갈래",
      title: "컵을 민다는 요청에 다섯 갈래가 서로 다른 것을 낸다",
      subtitle: "29.1절 · 출력의 자리, 행동 입력, 고리를 닫는 쪽",
      diagram: scene(1),
      takeaway: "**다섯 갈래**는 출력의 자리, 행동 입력, 오차를 고치는 쪽으로 가른다",
      narration: "컵을 미는 장면에서 다섯 갈래의 모델이 내놓는 결과를 비교한다. 갈래를 가르는 질문은 셋이다. 출력을 누가 쓰는지, 행동이 입력에 있는지, 틀렸을 때 누가 고치는지를 본다. 감쇠 비율을 0.8 대신 0.9로 예측한 예에서는 실제 상태를 다시 관측하지 않으면 위치 오차가 한 스텝 뒤 0.100에서 열 스텝 뒤 2.291로 커진다.",
      mentions: ["다섯 갈래"],
    },
    {
      label: "상상 속 학습",
      title: "3스텝을 굴려 +7 길을 고르고, 많아지면 정책을 배운다",
      subtitle: "29.2절 · 전이 모델 안에서 연습하기",
      diagram: scene(2),
      takeaway: "**상상 속 학습**은 환경 대신 전이 모델 안에서 행동을 시험한다",
      narration: "강화학습의 전이 모델은 상태와 행동을 받아 다음 상태를 예측한다. 격자에서 매번 네 방향 중 하나를 고르면 세 걸음짜리 경로는 64개다. 그중 네 개만 골라 수익을 견준다. 열다섯 걸음이면 후보가 10억 개를 넘는다. 그래서 정책망으로 후보를 좁히고 짧게 예측한 뒤 그 이후의 수익은 가치망으로 추정한다.",
      mentions: ["상상 속 학습"],
    },
    {
      label: "표현 계획",
      title: "네 후보를 모델 안에서 견주고 한 행동만 실행한다",
      subtitle: "29.3절 · 표현을 예측해 후보를 고르는 계획",
      diagram: scene(3),
      takeaway: "**표현 계획**은 후보 행동을 표현 공간에서 비교하고 재관측으로 고친다",
      narration: "화면 대신 작은 숫자 묶음으로 다음을 예측해 후보를 비교한다. 후보 네 개 가운데 [+1,+1]이 목표 2에 닿지만 실제 한 걸음이 0.8이면 다시 계획해야 한다. 모든 입력을 같은 표현으로 보내면 오차 0이어도 쓸모없고, 예측이 정확해도 너무 먼 목표의 순위는 못 매긴다.",
      mentions: ["표현 계획"],
    },
    {
      label: "표현 맞히기",
      title: "픽셀 대신 표현을 맞히면 네 상자가 남는다",
      subtitle: "29.4절 · JEPA의 기본 구조",
      diagram: scene(4),
      takeaway: "**표현 맞히기**는 맞힐 수 없는 세부를 버려도 손실이 생기지 않게 한다",
      narration: "다음 프레임의 픽셀을 맞히라고 하면 잎 한 점의 위치처럼 알 수 없는 몫이 흐린 얼룩으로 남는다. JEPA는 가린 조각의 표현을 맞히게 한다. 남은 칸을 보는 학생, 전체를 보는 교사, 빈칸의 표현을 내는 예측기, 둘의 차이를 재는 거리가 한 구조이며 사전학습에는 행동이 들어가지 않는다.",
      mentions: ["표현 맞히기"],
    },
    {
      label: "붕괴 방지",
      title: "손실이 0.000까지 내려가도 모든 표현이 같으면 쓸모가 없다",
      subtitle: "29.5절 · 표현이 한 점으로 무너지는 쉬운 해",
      diagram: scene(5),
      takeaway: "**붕괴 방지**는 쉬운 해가 손실로는 최고인 문제를 막는 방법이다",
      narration: "모든 입력에 목표 표현과 예측값이 똑같은 벡터로 나오면 예측 오차는 0이지만 입력을 구별할 수 없다. 이런 붕괴를 막는 방법은 네 가지다. 느린 복사본 교사를 쓰고, 배치의 분산과 공분산에 값을 매기고, 분포 전체를 가우시안에 맞추고, 인코더를 얼린다. 각 방법에서 증명된 부분과 실험으로 확인한 부분을 구분한다.",
      mentions: ["붕괴 방지"],
    },
    {
      label: "행동 조건",
      title: "행동 받는 예측기로 목표에 가장 가까운 행동을 고른다",
      subtitle: "29.6절 · 행동 조건 예측기와 CEM 계획",
      diagram: scene(6),
      takeaway: "**행동 조건**은 사전학습에 없던 행동을 예측기에서만 받는다",
      narration: "사진 한 장을 목표로 주면 처음 보는 연구실의 로봇 팔이 컵을 집을 수 있는지 묻는다. 영상만 보고 배운 인코더를 얼리고 행동을 받는 예측기만 새로 배운다. 후보 800개를 뽑아 목표 표현과의 거리가 작은 첫 행동 하나만 실행하고, 성공률 표는 두 연구실과 10번씩이라는 시험 조건과 함께 읽는다.",
      mentions: ["행동 조건"],
    },
    {
      label: "후속 논문",
      title: "후속 논문이 보인 것과 아직 보이지 못한 것을 한 장부에 나눠 적는다",
      subtitle: "29.7절 · 성공률 차이와 비교 조건",
      diagram: scene(7),
      takeaway: "**후속 논문**의 숫자는 같은 조건끼리만 견준다",
      narration: "같은 조건에서 보이는 조각에도 손실을 매기면 성공률이 60%에서 70%로 10%p 오른다. 설정도 바꾼 80%와 처음의 60%를 비교하면 차이가 20%p다. 이 차이를 한 가지 변화의 효과로 볼 수는 없다. 다른 연구에서는 목표가 얼마나 멀어지면 후보의 순위를 믿기 어려워지는지 살핀다.",
      mentions: ["후속 논문"],
    },
    {
      label: "조작 영상",
      title: "방향키를 누를 때마다 신경망이 다음 프레임을 만든다",
      subtitle: "29.8절 · 행동을 입력으로 받는 영상 갈래",
      diagram: scene(8),
      takeaway: "**조작 영상**은 사람이 누른 키를 받아 프레임을 이어 만든다",
      narration: "방향키를 누르면 다음 프레임에 그 움직임이 보여야 한다. 초당 20장을 이어 그리려면 한 장에 쓸 수 있는 시간은 50ms다. 글에서 살펴볼 모델은 잡음 제거를 네 번으로 줄였다. 자신이 그린 화면을 다음 입력으로 쓸 때 오차가 쌓이는 문제는 잡음을 섞거나 학습할 때도 자기 출력을 써서 줄인다.",
      mentions: ["조작 영상"],
    },
  ],
};
