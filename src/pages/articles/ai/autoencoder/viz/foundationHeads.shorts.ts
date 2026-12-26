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

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      const diagram: ShortDiagram = {
        nodes,
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
        highlight: nodes.slice(before).map((n) => n.id),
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
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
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
  [3, "통로", "128개 좌표 가운데 16개만 decoder에 넘긴다", "2절 · k<n", "**좁은 통로**는 넘기는 좌표를 입력보다 적게 둔다", "입력 좌표가 128개이고 통로가 16개 좌표이면 decoder는 16개만 보고 128개를 만들어야 한다. 좌표 비율은 1/8이다. 하지만 실수 하나의 정밀도와 네트워크의 용량이 남아 있어서 16비트 압축이라고 부르면 안 된다."],
  [4, "따로", "n=784, k=32이면 두 가중치를 따로 배우는 데 50,176칸이 든다", "2절 · untied weights", "**따로 학습**하면 encoder와 decoder가 각자 784×32칸을 가진다", "n=784, k=32이면 encoder의 W_e와 decoder의 W_d가 각각 784×32칸이라 따로 학습하는 untied 방식은 2×784×32칸이 필요하다. 표현력은 더 크지만 identity로 collapse하거나 overfit할 여지도 커진다."],
  [5, "묶기", "decoder 가중치를 encoder 가중치의 전치로 묶을 수 있다", "2절 · tied weights", "**묶은 가중치**는 학습할 칸을 절반으로 줄인다", "W_d=W_eᵀ로 묶으면 W_e의 25,088칸만 학습하고 decoder는 그것을 뒤집어 쓴다. 다만 중간에 비선형 활성함수가 있으면 정확한 역함수가 되지는 않는다."],
]) };

export const RECONSTRUCTION_HEAD_SHORT: ShortExplainerSpec = { id: "ae-head-reconstruction", ...head("복원 오차", "원본과 복원의 차이는 어떻게 한 점수가 될까?", [
  ["원본과 복원", "x와 x̂의 네 자리"],
  ["제곱 오차", "네 자리 모두 0.01"],
  ["MSE", "평균 0.01"],
  ["BCE", "확률로 읽을 때"],
  ["큰 벌점", "0.1이면 2.303", "warn"],
], [
  [3, "MSE", "같은 자리의 차이를 제곱해 평균하면 점수 하나가 된다", "3절 · [1.0, 0.0, 0.8, 0.2]와 [0.9, 0.1, 0.9, 0.1]", "**MSE**는 제곱 오차를 평균한 점수이다", "원본 [1.0, 0.0, 0.8, 0.2]와 복원 [0.9, 0.1, 0.9, 0.1]은 자리마다 0.1씩 어긋난다. 부호가 서로 지워지지 않게 제곱하면 제곱 오차는 네 자리 모두 0.01이고, 평균인 MSE도 0.01이다."],
  [4, "BCE", "좌표를 0과 1 사이 확률로 읽으면 BCE를 쓴다", "3절 · MSE와 다른 가정", "**BCE**는 좌표 하나하나를 확률로 보고 벌점을 준다", "좌표를 0과 1 사이 확률로 읽으면 BCE를 쓴다. 이때 decoder의 예측이 항상 0과 1 사이에 있어야 하므로 마지막 층에 sigmoid가 필요하고, MSE에는 이런 제약이 없다."],
  [5, "벌점", "정답이 1인데 0 쪽을 예측하면 BCE가 훨씬 크다", "3절 · 실제 값 1인 좌표 하나", "**큰 벌점**은 BCE가 반대 극단에서 끝없이 커지기 때문에 생긴다", "실제 값이 1인 좌표에서 예측이 0.9이면 제곱 오차는 0.01, BCE는 0.105이다. 예측이 0.1이면 제곱 오차는 0.81이고 BCE는 2.303이다. 제곱 오차는 예측이 0에 다가가도 1을 넘지 않지만 BCE는 끝없이 커진다."],
]) };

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
