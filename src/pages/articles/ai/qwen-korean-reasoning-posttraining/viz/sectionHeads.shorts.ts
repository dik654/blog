import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림 4개: rl-approach, sft-start, oracle-judge, results 절. 나머지 절은 기존 Viz가 절 전체를 보여 절 머리에 둔다. 숫자는 글에 있는 값이다. */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[3] },
  { x: C[0], y: R[3] },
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
      return { label, title, subtitle, diagram, takeaway, narration, mentions: nodes.map((n) => n.label).filter((l) => text.includes(norm(l))) };
    }),
  };
}

export const TWO_STAGE_HEAD_SHORT: ShortExplainerSpec = { id: "qr-head-stages", ...head("학습 순서", "SFT와 RL은 무엇이 다를까?", [
  ["출발 모델", "Smoothie 14B"],
  ["SFT", "고정 예시"],
  ["새 후보", "현재 policy"],
  ["Dr.GRPO", "상대 선호"],
], [
  [2, "예시", "먼저 따라 할 경로를 보여 준다", "2절 · SFT warm start", "**출발 모델**에 **SFT**로 경로를 보인다", "Smoothie Qwen3 14B에서 출발해 곧바로 RL을 얹지 않고 SFT로 따라 할 경로를 먼저 보여 준다."],
  [3, "후보", "지금 policy가 새 후보를 만든다", "2절 · rollout", "**새 후보**는 고정 정답이 아니다", "RL에서는 지금 policy가 같은 질문의 새 후보를 만든다."],
  [4, "선호", "그다음 후보를 비교해 선호를 바꾼다", "2절 · Oracle-Guided Dr.GRPO", "**Dr.GRPO**가 후보를 비교한다", "Dr.GRPO가 정확성·형식·언어·길이의 상대 선호를 조정한다."],
]) };

export const SFT_HEAD_SHORT: ShortExplainerSpec = { id: "qr-head-sft", ...head("SFT 출발", "SFT는 어느 token을 채점할까?", [
  ["30,000개", "한국어 예시"],
  ["prompt", "loss에서 제외"],
  ["response", "NLL 줄이기"],
  ["출발 분포", "RL의 시작"],
], [
  [2, "데이터", "섞은 예시로 시작한다", "3절 · 학습 데이터", "**30,000개**의 예시와 **prompt**", "reasoning prompt와 일반 prompt를 섞은 한국어 예시 30,000개로 SFT를 한다. prompt token의 loss는 mask해 뺀다."],
  [3, "모방", "정답 응답만 모방한다", "3절 · response-only", "**response**의 NLL을 줄인다", "정답 response token의 NLL을 줄여 demonstration을 따라 하게 만든다."],
  [4, "출발", "따라 쓸 줄 아는 출발점이 된다", "3절 · warm start", "**출발 분포**가 RL의 시작이다", "이렇게 만든 출발 분포가 다음 RL의 시작점이 된다."],
]) };

export const ORACLE_HEAD_SHORT: ShortExplainerSpec = { id: "qr-head-oracle", ...head("두 번째 측정기", "checker가 뚫리면 어떻게 될까?", [
  ["checker", "형식 검사"],
  ["collapse", "약 220 step"],
  ["oracle", "frozen judge"],
  ["1,000 step", "안정 진행 보고"],
  ["receipt", "판정 기록"],
], [
  [2, "붕괴", "규칙만으로는 허점이 생겼다", "7절 · verifiable-only", "**checker**만 쓰자 **collapse**", "verifiable-only run은 약 220 step에서 accuracy reward가 거의 0으로 떨어졌다. checker가 정답의 의미를 다 가려내지 못했다."],
  [4, "보정", "frozen judge를 붙여 다시 본다", "7절 · oracle-guided", "**oracle**을 붙여 **1,000 step**", "더 큰 frozen model을 oracle judge로 붙이자 같은 hyperparameter 비교에서 약 1,000 step까지 안정적으로 갔다고 보고한다."],
  [5, "기록", "측정기가 바뀌면 기록해야 한다", "7절 · reward receipt", "판정 규칙을 **receipt**로 고정", "oracle도 틀릴 수 있으므로 checker version과 oracle snapshot, override 규칙을 receipt 하나에 고정한다."],
]) };

export const RESULTS_HEAD_SHORT: ShortExplainerSpec = { id: "qr-head-results", ...head("보고 결과", "표의 차이는 무엇 때문일까?", [
  ["Base", "Smoothie 14B"],
  ["SFT", "warm start"],
  ["RL", "보상 학습"],
  ["함께 변화", "data·stage"],
  ["범위", "단일 snapshot"],
], [
  [2, "SFT", "SFT에서 점수가 올랐다", "8절 · 두 행", "**Base** 다음 **SFT**", "GPQA-Diamond는 Base 60.15, SFT 62.12이고 HumanEval도 56.09, 60.36이다."],
  [3, "RL", "RL에서 다시 올랐다", "8절 · 두 행", "**RL**까지 차례로 오른다", "RL은 GPQA-Diamond 64.6, HumanEval 66.46이다."],
  [5, "범위", "원인 하나로 떼어 낼 수 없다", "8절 · 읽는 법", "**함께 변화**한 **범위**다", "data와 training stage, oracle reward가 함께 바뀌었으니 표의 차이를 원인 하나의 효과로 볼 수 없다. 단일 실험의 범위다."],
]) };
