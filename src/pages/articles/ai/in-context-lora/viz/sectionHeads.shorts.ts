import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 2개(본문 절 3개 가운데 1절 overview는 h2 바로 아래에 이미 절 전체를 보이는 InContextLoraViz가 있어 새로 만들지 않았다).
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래)에 상자를 하나씩 더해 가는 같은 틀을 모든 절이 쓴다. 장면은 절마다 3개다.
 * 값은 모두 본문에 있는 것이다: 직선 보간 x_t=(1−t)x₀+t·x₁, 참조는 t=0 고정, position offset p'=p−duration−Δt, identity guidance의 w_id. 숫자 예시는 따로 만들지 않았다.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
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

export const TRAINING_HEAD_SHORT: ShortExplainerSpec = { id: "iclora-head-train", ...head("학습 입력", "한 줄로 이은 입력에서 참조와 대상을 어떻게 가를까?", [
  ["참조", "t=0에 고정"],
  ["대상", "직선 보간"],
  ["이은 입력", "concat"],
  ["참조 위치", "음수로 이동"],
  ["loss mask", "대상만 1"],
], [
  [3, "noise 처리", "참조는 깨끗하게 두고 대상에만 noise를 섞어 이어 붙인다", "학습 · 입력", "**대상**만 직선 보간하고 **이은 입력**을 attention이 함께 본다", "참조는 이미 완성된 데이터로 보고 t=0에 고정해 forward noise(원본에 섞는 잡음)를 섞지 않는다. 대상에만 flow matching(noise와 데이터 사이 직선을 따라가는 학습)의 직선 보간 x_t=(1−t)x₀+tx₁을 적용한 뒤 둘을 concat(이어 붙임)한다."],
  [4, "위치", "참조 block 전체를 대상보다 앞선 위치로 민다", "학습 · 위치", "**참조 위치**를 음수 쪽으로 밀어 순서를 드러낸다", "RoPE(위치를 회전 각도로 넣는 방식)는 두 구간을 모두 0부터 매기면 같은 자리에 겹쳐 읽는다. 그래서 참조 위치에서 duration과 Δt를 빼 block 전체를 t=0에서 시작하는 대상보다 앞으로 보낸다."],
  [5, "loss 위치", "loss는 대상 위치에만 걸고 참조는 조건으로만 쓴다", "학습 · 오차", "**loss mask**가 참조 위치를 0, 대상 위치만 1로 가린다", "loss mask(오차를 셀 위치를 고르는 0과 1의 표)는 참조 위치에 0, 대상 위치에만 1을 둔다. 참조는 예측할 대상이 아니라 조건이므로 LoRA의 A·B는 대상 위치의 velocity 오차로만 갱신된다."],
]) };

export const IDENTITY_HEAD_SHORT: ShortExplainerSpec = { id: "iclora-head-id", ...head("identity", "참조를 얼마나 세게 반영하고 그 비용은 어디에 둘까?", [
  ["참조 있음", "예측 하나"],
  ["참조 없음", "예측 둘"],
  ["차이", "있음 − 없음"],
  ["w_id 더함", "차이 × w_id"],
  ["2단계", "distilled"],
], [
  [3, "두 번 예측", "참조를 넣은 예측과 뺀 예측의 차이가 identity 방향이다", "응용 · 두 예측", "**참조 있음**과 **참조 없음** 예측의 **차이**가 identity 방향이다", "같은 대상 위치를 참조를 context(모델이 함께 읽는 입력)에 넣은 채로 한 번, 뺀 채로 한 번 예측한다. 두 예측의 차이가 참조가 예측을 미는 방향, 곧 identity 방향이다."],
  [4, "더하기", "차이에 w_id를 곱해 CFG처럼 더한다", "응용 · 식", "**w_id 더함**: 0이면 꺼지고 클수록 identity가 강해진다", "classifier-free guidance(CFG, 조건 유무의 차이를 증폭하는 방식)와 같은 구조로 CFG를 적용한 예측에 w_id×(참조 있음−없음)을 더한다. w_id가 0이 아니면 매 step 예측이 한 번 더 필요하다."],
  [5, "비용 분리", "추가 예측은 첫 단계에만 두고 두 번째 단계는 짧게 다듬는다", "응용 · 2단계", "**2단계**에는 guidance도 추가 예측도 없다", "첫 단계는 ID-LoRA와 identity guidance로 전체 denoising을 돈다. identity가 자리 잡은 결과를 받은 두 번째 단계는 distilled LoRA(적은 step으로 생성하도록 증류한 LoRA)로 소수 step만 다듬어서 추가 예측이 붙지 않는다."],
]) };
