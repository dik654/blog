import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 3개(masking은 MaskedPatchFlowViz가 h2 바로 아래에 있다): overview, denoising, choice.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 가는 형식이다.
 * 값은 모두 본문에 있는 것이다: x=[1.0, 0.0, 0.8, 0.2], 손상본 [1.0, 0.0, □, 0.2], 손상 예시 pixel dropout 20%·Gaussian σ=0.1.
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

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[], alternatives = false): Omit<ShortExplainerSpec, "id"> {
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
      if (alternatives) {
        nodes[0] = { ...nodes[0], y: R[1] };
        if (use >= 4) nodes[3] = { ...nodes[3], y: R[0] };
      }
      const edges = nodes.slice(1).map((node, i) => ({ from: alternatives ? "n0" : nodes[i].id, to: node.id }));
      const diagram: ShortDiagram = {
        nodes,
        edges,
        pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "payload" as const })),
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


export const OVERVIEW_HEAD_SHORT: ShortExplainerSpec = { id: "dma-head-overview", ...head("같은 원본", "셋째 값을 숨겨도 정답에는 무엇이 남을까?", [
  ["원본 x", "1.0·0.0·0.8·0.2"],
  ["가림 규칙", "셋째 값 숨김"],
  ["손상본 x̃", "셋째 값 □"],
  ["보이는 세 자리", "1.0·0.0·0.2"],
  ["원본과 비교", "정답은 0.8 포함"],
], [
  [3, "가림", "원본은 그대로 두고 셋째 값 0.8만 숨긴다", "1절 · 같은 원본, 다른 입력", "**가림 규칙**이 원본에서 **손상본 x̃**를 만든다", "원본 x=[1.0, 0.0, 0.8, 0.2]는 복원 결과와 비교할 깨끗한 정답으로 남겨 둔다. 설명용 가림 규칙은 셋째 값 0.8을 숨겨 손상본 x̃=[1.0, 0.0, □, 0.2]를 만든다. 어느 값을 얼마나 자주 숨길지까지 규칙에 포함해야 한다."],
  [4, "입력", "encoder가 받는 값의 범위는 방식마다 다르다", "1절 · 손상본과 보이는 자리", "**보이는 세 자리**는 1.0·0.0·0.2이다", "Denoising AE는 표시가 들어간 손상본 x̃ 전체를 볼 수 있고, MAE는 보이는 세 자리처럼 보이는 위치만 무거운 encoder에 보낼 수 있다. 두 방식의 계산 범위는 같지 않다."],
  [5, "비교", "복원 결과는 입력이 아니라 원본과 비교한다", "1절 · 숨긴 정답 0.8", "입력의 빈칸을 **정답**으로 삼지는 않는다", "원본과 비교하는 방식은 둘로 나뉜다. Denoising loss는 깨끗한 원본 전체와 비교하고, MAE loss는 숨긴 셋째 위치에 집중한다. 보이는 세 자리의 값이 같아도 정답은 0.8을 포함한 원본이다. 75% 비율은 이미지 recipe이므로 다른 자료에 그대로 쓰지 않는다."],
]) };

export const DENOISING_HEAD_SHORT: ShortExplainerSpec = { id: "dma-head-denoising", ...head("손상 복원", "x̃를 넣고도 왜 오차는 x와 계산할까?", [
  ["깨끗한 x", "복원할 원본"],
  ["손상 규칙 q", "x에서 x̃ 뽑기"],
  ["손상본 x̃", "encoder 입력"],
  ["복원 결과", "decoder 출력"],
  ["오차 ℓ", "x와 비교"],
], [
  [3, "손상", "원본 x에서 손상본 x̃를 뽑는다", "2절 · 규칙 q(x̃|x)", "**손상 규칙 q**가 encoder에 줄 **손상본 x̃**를 만든다", "손상 규칙 q(x̃|x)는 깨끗한 x를 조건으로 encoder가 받을 손상본 x̃를 뽑는 확률 규칙이다. 예시는 pixel dropout 20%나 Gaussian noise σ=0.1이다."],
  [4, "복원", "encoder는 손상본만 보고 복원한다", "2절 · 원본은 보지 못한다", "**복원 결과**는 손상본 x̃만 보고 만든 값이다", "encoder는 원본이 아니라 손상본 x̃만 보고 복원에 필요한 잠재값을 계산하고, decoder가 이를 복원 결과로 바꾼다. 손상 뒤에도 원본을 추론할 구조가 남아 있어야 한다."],
  [5, "오차", "오차는 손상본이 아니라 원본과 잰다", "2절 · 정답은 x로 고정", "복원 결과의 **오차 ℓ**은 깨끗한 x와 잰다", "같은 원본에서 여러 손상본을 뽑아 복원 결과가 모두 같은 원본으로 돌아오게 한다. 모델은 손상 자체를 복사하는 대신 반복되는 자료 구조를 이용해야 한다. 오차 ℓ의 정답도 x̃로 두면 깨끗한 복원 계약이 아니다."],
]) };

export const CHOICE_HEAD_SHORT: ShortExplainerSpec = { id: "dma-head-choice", ...head("고르는 기준", "복사를 막으려면 무엇을 바꿀까?", [
  ["복원 학습", "복사가 쉬움"],
  ["Denoising", "입력 손상"],
  ["Masked AE", "가림·계산 범위"],
  ["희소 AE", "활성 수 제한"],
  ["VAE", "사후분포·사전"],
], [
  [3, "입력", "입력만 바꿀지 계산 범위까지 바꿀지 고른다", "4절 · Denoising과 Masked AE", "**Denoising**은 입력 손상만, **Masked AE**는 계산 범위까지 바꾼다", "Denoising은 encoder 입력의 손상 규칙을 바꾸고 깨끗한 정답은 유지한다. Masked AE는 구조를 가진 가려진 구역을 정하면서 encoder 계산 범위도 함께 바꾼다. 손상이 과제에 필요한 신호까지 지우면 도움이 되지 않는다."],
  [4, "희소", "입력 대신 잠재 활성 수를 제한한다", "4절 · 희소 AE", "**희소 AE**는 입력을 건드리지 않고 잠재값을 제한한다", "Masked AE는 어떤 조각을 입력으로 넣고 어디에서 복원 오차를 잴지 정한다. 희소 AE는 같은 입력을 복원할 때 한 번에 켜는 특징을 제한한다. 비슷한 수의 특징을 켰을 때 어느 쪽이 더 잘 복원하는지 비교할 수 있다."],
  [5, "확률", "정해진 코드 대신 분포를 쓴다", "4절 · VAE", "**VAE**는 희소 AE와 달리 코드를 분포로 바꾼다", "희소 AE가 활성 수를 제한한다면 VAE는 정해진 코드 대신 근사 사후분포와 사전분포를 도입한다. 입력·계산 범위·잠재값·분포 가운데 무엇을 바꾸는지가 방법을 고르는 기준이다."],
], true) };
