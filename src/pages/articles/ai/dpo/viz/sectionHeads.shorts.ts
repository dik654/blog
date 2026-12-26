import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 4개(본문 절 overview·pair-contract·dpo·evaluation 전부). 각 절 h2 바로 아래에 둔다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 가는 형식이다.
 * 값은 모두 본문에 있는 것이다: 질문 x, 선택 답 y⁺, 비선택 답 y⁻, 기준 정책, Δ와 βΔ, 손실 −log σ(βΔ).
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

export const OVERVIEW_HEAD_SHORT: ShortExplainerSpec = { id: "dpo-head-overview", ...head("DPO의 입력", "같은 질문의 두 답에서 무엇을 비교할까?", [
  ["질문과 두 답", "같은 prompt의 A·B"],
  ["선택 답", "더 낫다고 고름"],
  ["비선택 답", "덜 선호된 답"],
  ["기준 정책", "고정 reference"],
  ["상대 상승분", "선택 쪽이 더 큼"],
  ["RLHF와 차이", "보상 모델 없음", "warn"],
], [
  [3, "비교", "같은 질문의 두 답 중 고른 쪽이 선택 답이다", "1절 · pairwise preference", "**선택 답**과 **비선택 답**은 이 비교에서의 상대 판단이다", "같은 prompt에 답 A와 답 B를 보여 주고 평가자가 더 낫다고 고른 답이 선택 답(chosen), 다른 답이 비선택 답(rejected)이다. 이 label은 선택 답이 절대적으로 옳다는 증명이 아니라 이 비교에서 A를 더 선호했다는 관측이다."],
  [4, "기준", "두 답의 확률을 고정된 기준 정책과 비교한다", "1절 · reference policy", "학습 중인 정책의 확률을 **기준 정책**과 각각 견준다", "DPO는 이 쌍을 별도 scalar reward model에 먼저 압축하지 않는다. 학습 중인 policy가 선택 답과 비선택 답에 주는 확률을 고정된 기준 정책과 각각 비교한다."],
  [5, "상승분", "선택 쪽의 상대 상승분이 비선택 쪽보다 커지게 한다", "1절 · 학습 방향", "기준 대비 **상대 상승분**이 선택 쪽에서 더 커지게 학습한다", "학습은 선택 답의 상대 상승분이 비선택 답의 것보다 커지도록 진행된다. 절대 확률이 아니라 기준 정책에서 얼마나 옮겨 갔는지를 비교한다."],
  [6, "RLHF와 차이", "보상 모델과 online 생성이 갈리는 지점이다", "1절 · RLHF와의 차이", "**RLHF와 차이**는 online rollout·reward model·PPO를 거치지 않는 데 있다", "RLHF 글에서는 online rollout과 reward model, PPO를 거친다. DPO는 쌍을 점수로 압축하지 않고 정책의 확률 변화로 바로 학습한다."],
]) };

export const PAIR_CONTRACT_HEAD_SHORT: ShortExplainerSpec = { id: "dpo-head-pair", ...head("쌍의 네 항목", "쌍을 손실에 넣기 전에 무엇을 확인할까?", [
  ["쌍 한 건", "질문과 두 답"],
  ["질문 x", "두 답이 공유"],
  ["선택 답 y⁺", "더 낫다고 고름"],
  ["비선택 답 y⁻", "덜 선호된 답"],
  ["기준 정책", "고정 checkpoint"],
], [
  [3, "질문과 선택", "질문은 공유하고 선택 답은 정답이 아니다", "2절 · 질문 x와 선택 답", "**질문 x**가 같아야 **선택 답**과 견줄 수 있다", "질문 x는 선택 답과 비선택 답이 공유하는 질문·대화 prefix이다. system prompt와 chat template까지 같은 쌍이어야 하고, 서로 다른 질문의 두 답은 비교 쌍으로 만들지 않는다. 선택 답은 이 쌍에서 더 낫다고 고른 답일 뿐 모든 평가 축의 정답은 아니다."],
  [4, "비선택", "쉬운 비선택 답만 모으면 지름길을 배운다", "2절 · 비선택 답 y⁻", "**비선택 답 y⁻**은 같은 질문에서 덜 선호된 답이다", "그럴듯한 사실을 꾸며 낸 답 B가 비선택 답이 될 수 있다. 나쁜 답만 모으면 쉬운 shortcut을 배우므로 난이도와 길이를 점검한다."],
  [5, "기준", "기준 정책은 이동 정도를 재는 고정 checkpoint이다", "2절 · 기준 정책", "**기준 정책**에 가깝다고 안전한 것은 아니다", "기준 정책은 현재 policy가 어느 방향으로 얼마나 이동했는지 재는 고정 checkpoint이며, 보통 같은 tokenizer·template을 쓰는 SFT checkpoint이다. 기준에 가깝다는 사실이 안전성이나 사실성을 보장하지는 않는다."],
]) };

export const DPO_HEAD_SHORT: ShortExplainerSpec = { id: "dpo-head-loss", ...head("손실의 유도", "보상 모델 없이 쌍이 어떻게 손실이 될까?", [
  ["최적 정책", "KL 보상의 해"],
  ["보상 표현", "log 비로 다시 씀"],
  ["Z(x) 상쇄", "빼면 사라짐"],
  ["손실", "−log σ(βΔ)"],
  ["쌍 밖", "보장하지 않음", "warn"],
], [
  [3, "상쇄", "보상을 log 비로 다시 쓰고 두 답을 빼면 Z(x)가 사라진다", "3절 · Bradley–Terry 대입", "**Z(x) 상쇄**는 Z(x)가 y가 아니라 x에만 의존해서 일어난다", "KL-regularized reward 극대화의 최적 정책을 r에 대해 풀면 보상은 정책 log-ratio와 β·log Z(x)의 합이다. Bradley–Terry 식에 같은 prompt의 두 답을 각각 대입하면 똑같이 곱해진 β·log Z(x)가 뺄셈에서 지워진다."],
  [4, "손실", "최적 정책을 학습할 정책으로 바꿔 손실을 만든다", "3절 · 표준 DPO loss", "차이 Δ에 β를 곱해 −log σ에 넣은 값이 **손실**이다", "이론적 π*를 학습 가능한 π_θ로 바꾸면 기준 대비 log-ratio의 차이 Δ가 나오고, 손실은 −log σ(βΔ)이다. 별도 reward network와 training 중 online rollout은 빠진다."],
  [5, "쌍 밖", "reward가 빠져도 쌍과 기준은 그대로 남는다", "3절 · offline 학습의 한계", "**쌍 밖** 행동은 이 손실이 보장하지 않는다", "DPO는 offline 선호 쌍의 support 안에서 학습하므로 현재 policy가 새로 만드는 응답을 그 자리에서 평가하지 않는다. 쌍에 잡음이 있거나 품질 차이가 작으면 그 편향도 margin에 들어가고, 길이·문체 shortcut도 같은 문제를 만든다."],
]) };

export const EVALUATION_HEAD_SHORT: ShortExplainerSpec = { id: "dpo-head-eval", ...head("배포 행동", "손실이 낮아진 뒤 무엇을 다시 볼까?", [
  ["학습한 정책", "손실이 낮아짐"],
  ["실험 기록", "reference·β·집계"],
  ["나눠 평가", "길이·사실성·거절"],
  ["PPO와 비교", "서빙이 단순해짐"],
  ["남는 일", "수집·감사·롤백", "warn"],
], [
  [3, "기록과 평가", "조건을 기록하고 slice별로 나눠 평가한다", "4절 · 쌍 정확도 대신 배포 행동", "**실험 기록**을 남기고 **나눠 평가**한다", "reference revision·chat template·β·sequence log-prob 집계 방식은 한 실험 기록에 남긴다. 평가는 길이·문체 shortcut, 쌍 밖 prompt, 사실성, over-refusal, jailbreak, base capability regression을 서로 다른 slice로 나눠 한다."],
  [4, "PPO 비교", "PPO보다 단순하다는 말은 무엇이 빠진다는 뜻인가", "4절 · 운영 비용", "**PPO와 비교**하면 빠지는 것은 online generation cluster와 reward serving이다", "DPO가 PPO보다 운영하기 단순하다는 말은 online generation cluster와 reward serving이 빠진다는 뜻이다."],
  [5, "남는 일", "그래도 데이터와 감사는 그대로 남는다", "4절 · 줄지 않는 일", "**남는 일**은 수집·정제, reference forward, 독립 감사, rollback이다", "preference data 수집·정제, reference forward, independent human audit, 실패 시 rollback은 DPO에서도 그대로 남는다."],
]) };
