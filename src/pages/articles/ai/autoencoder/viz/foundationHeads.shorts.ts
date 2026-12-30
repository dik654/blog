import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 3개(ai/autoencoder의 bottleneck·reconstruction·evaluation 절; overview는 AutoencoderFoundationViz가 h2 바로 아래에 있다).
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 가는 형식이다.
 * 값은 모두 본문에 있는 것이다: 128개 좌표에서 16개(비율 1/8), n=784·k=32의 가중치 칸 수 25,088과 50,176,
 * 원본 [1.0, 0.0, 0.8, 0.2]와 복원 [0.9, 0.1, 0.9, 0.1]의 제곱 오차 0.01·MSE 0.01,
 * 실제 값 1에서 예측 0.9일 때 제곱 0.01·BCE 0.105, 예측 0.1일 때 제곱 0.81·BCE 2.303.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[], separate?: "weights" | "loss"): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: separate === "weights" && i >= 3 ? C[4 - i] : SLOTS[i].x,
        y: separate === "weights" && i >= 3 ? R[i - 1] : SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      // 784→32는 별도 예다. BCE는 MSE를 거치지 않고 원본·예측에서 직접 계산한다.
      const edges = nodes.slice(1).flatMap((node, i) => {
        if (i >= 2 && separate === "weights") return [{ from: "size", to: node.id }];
        const from = i === 2 && separate === "loss" ? "n0" : nodes[i].id;
        return [{ from, to: node.id }];
      });
      if (separate === "weights" && use >= 4) {
        nodes.push({ id: "size", label: "다른 예", role: "784개를 32개로", x: C[0], y: R[2], tone: "base" });
      }
      const diagram: ShortDiagram = {
        nodes,
        edges,
        pulses: edges.filter(({ to }) => to === nodes[use - 1].id)
          .map((edge) => ({ ...edge, kind: "payload" as const })),
        highlight: nodes.slice(before, use).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.slice(use > 2 ? use - 2 : 0, use).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const BOTTLENECK_HEAD_SHORT: ShortExplainerSpec = { id: "ae-head-bottleneck", ...head("좁은 통로", "좁은 통로는 무엇을 막고 무엇을 남길까?", [
  ["입력 좌표", "n=128개"],
  ["좁은 통로", "k=16개만 넘김"],
  ["좌표 비율", "16/128=1/8"],
  ["따로 학습", "2×784×32칸"],
  ["묶은 가중치", "25,088칸 학습"],
], [
  [3, "통로", "입력 좌표 128개를 새 좌표 16개로 바꿔 보낸다", "2절 · k<n", "**좁은 통로**에는 입력에서 계산한 좌표 16개만 남는다", "입력 좌표 128개를 받아 인코더가 만든 중간 좌표 16개만 디코더에 보낸다. 좌표 비율은 1/8이다. 각 실수에 쓰는 비트 수는 정하지 않았으니 16비트 압축이라는 뜻은 아니다."],
  [4, "따로", "n=784, k=32이면 두 가중치를 따로 배우는 데 50,176칸이 든다", "2절 · 별도 예에서 가중치 행렬 두 개를 센다", "**따로 학습**하면 encoder와 decoder가 각자 784×32칸을 가진다", "이번에는 입력 크기 n=784, 중간 크기 k=32로 바꾼다. 인코더의 W_e와 디코더의 W_d는 각각 784×32칸이다. 두 행렬을 따로 학습하면 모두 2×784×32=50,176칸이다. 표현할 수 있는 범위가 넓어지지만 입력을 그대로 베끼거나 훈련 자료에만 맞출 수도 있다."],
  [5, "묶기", "두 행렬을 서로 전치한 형태로 묶으면 25,088개만 학습한다", "2절 · tied weights", "**묶은 가중치**는 이 예에서 따로 배울 때의 절반이다", "같은 784개와 32개를 잇는 두 행렬을 W_d=W_eᵀ로 묶는다. W_e의 25,088개만 학습하고 복원할 때는 행과 열을 바꿔 쓴다. 행렬을 전치했다고 원래 변환의 정확한 역함수가 되는 것은 아니다."],
], "weights") };

export const RECONSTRUCTION_HEAD_SHORT: ShortExplainerSpec = { id: "ae-head-reconstruction", ...head("복원 오차", "원본과 복원의 차이는 어떻게 한 점수가 될까?", [
  ["원본과 복원", "x와 x̂의 네 자리"],
  ["제곱 오차", "네 자리 모두 0.01"],
  ["MSE", "평균 0.01"],
  ["BCE", "확률로 읽을 때"],
  ["큰 벌점", "0.1이면 2.303", "warn"],
], [
  [3, "MSE", "같은 자리의 차이를 제곱해 평균하면 점수 하나가 된다", "3절 · [1.0, 0.0, 0.8, 0.2]와 [0.9, 0.1, 0.9, 0.1]", "**MSE**는 제곱 오차를 평균한 점수이다", "원본 [1.0, 0.0, 0.8, 0.2]와 복원 [0.9, 0.1, 0.9, 0.1]은 자리마다 0.1씩 어긋난다. 부호가 서로 지워지지 않게 제곱하면 제곱 오차는 네 자리 모두 0.01이고, 평균인 MSE도 0.01이다."],
  [4, "BCE", "좌표를 0과 1 사이 확률로 읽으면 BCE를 쓴다", "3절 · MSE와 다른 가정", "**BCE**는 좌표 하나하나를 확률로 보고 벌점을 준다", "좌표의 값을 확률로 해석하는 예에서는 BCE로 오차를 잴 수 있다. 디코더 마지막에 시그모이드를 적용해 0과 1 사이의 예측 확률을 얻는다. MSE를 구할 때는 예측값을 이 구간으로 제한할 필요가 없다."],
  [5, "벌점", "정답이 1인데 0 쪽을 예측하면 BCE가 훨씬 크다", "3절 · 실제 값 1인 좌표 하나", "**큰 벌점**은 BCE가 반대 극단에서 끝없이 커지기 때문에 생긴다", "실제 값이 1인 좌표 하나를 보자. 예측 확률이 0.9이면 제곱 오차는 0.01, BCE는 약 0.105다. 예측이 0.1이면 제곱 오차는 0.81이고 BCE는 약 2.303이다. 0과 1 사이의 예측이 0에 가까워질 때 제곱 오차는 1을 넘지 않지만 BCE는 끝없이 커진다."],
], "loss") };

export const EVALUATION_HEAD_SHORT: ShortExplainerSpec = { id: "ae-head-evaluation", ...head("복원과 표현", "복원이 잘 되면 표현도 쓸모 있을까?", [
  ["훈련 복원", "오차가 거의 0"],
  ["복사 의심", "그대로 베낌", "warn"],
  ["따로 둔 복원", "학습에 안 쓴 자료"],
  ["표현 평가", "probe·검색·군집"],
  ["다른 줄 기록", "복원과 표현 따로"],
], [
  [3, "복사", "훈련 복원이 0에 가까워도 입력을 베낀 것일 수 있다", "4절 · identity degeneracy", "훈련 복원이 좋아도 **복사 의심**은 **따로 둔 복원**으로 가른다", "용량이 크고 제약이 약한 모델은 훈련 입력을 거의 그대로 복사하는 identity degeneracy에 가까워질 수 있다. 그래서 학습에 쓰지 않고 따로 둔 held-out 자료에서 복원 오차를 다시 잰다."],
  [4, "표현", "latent가 쓸모 있는지는 별도로 잰다", "4절 · linear probe·검색·군집", "**표현 평가**는 복원 오차와 따로 잰다", "latent로 linear probe, 검색, 군집을 해 보고 그 결과도 따로 본다. 훈련 복원이 0에 가까워도 held-out probe가 무작위 수준일 수 있기 때문이다."],
  [5, "기록", "세 가지를 다른 줄에 적는다", "4절 · 복원과 표현", "**다른 줄 기록**이 복사와 쓸모를 구분한다", "훈련 복원, 따로 둔 복원, latent의 표현 평가 결과를 한 줄에 섞지 않고 다른 줄에 기록한다."],
]) };
