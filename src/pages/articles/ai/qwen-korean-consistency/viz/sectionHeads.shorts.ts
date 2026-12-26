import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림 2개: 본문이 짧은 smoothie-qwen, rl-approach 절. 나머지 절은 기존 Viz를 절 머리에 둔다. */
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

export const WEIGHT_HEAD_SHORT: ShortExplainerSpec = { id: "qc-head-weight", ...head("출력층 보정", "어느 weight를 고칠까?", [
  ["token risk", "추정 위험"],
  ["lm_head", "행 scale"],
  ["softmax", "전체 재계산"],
  ["번역 token", "약해질 수 있음"],
], [
  [2, "편집", "위험 추정치를 행의 scale로 바꾼다", "3절 · post-hoc 편집", "**token risk**로 **lm_head** 행 조정", "tokenizer에서 추정한 token risk를 lm_head 행의 scale로 바꾼다. prompt 규칙이 아니라 weight 편집이다."],
  [3, "재정규화", "한 행이 바뀌면 전체가 움직인다", "3절 · softmax", "**softmax** 전체가 다시 계산된다", "softmax 전체가 다시 정규화되므로 다른 token의 확률도 달라진다."],
  [4, "부작용", "정상 번역까지 건드릴 수 있다", "3절 · 평가", "**번역 token**도 함께 본다", "정상 번역 token도 약해질 수 있어 별도 모델 후보로 평가한다."],
]) };

export const TRAIN_HEAD_SHORT: ShortExplainerSpec = { id: "qc-head-train", ...head("정책 재학습", "가드와 학습은 무엇이 다를까?", [
  ["SFT", "예시 모방"],
  ["Dr.GRPO", "후보 비교"],
  ["weight", "직접 갱신"],
  ["checker·judge", "결과에 영향"],
], [
  [2, "두 학습", "SFT와 Dr.GRPO는 학습이다", "4절 · 별도 실험", "**SFT**와 **Dr.GRPO**", "한국어 reasoning SFT와 oracle-guided Dr.GRPO는 별도 학습 실험이다."],
  [3, "갱신", "두 학습이 weight를 직접 바꾼다", "4절 · weight", "**weight**를 직접 업데이트한다", "이 학습은 weight를 직접 업데이트한다."],
  [4, "영향", "측정기가 학습 결과를 바꾼다", "4절 · 운영 가드와 구분", "**checker·judge**도 결과의 일부다", "checker·judge와 rollout 분포까지 학습 결과에 영향을 주므로 운영 가드와 같은 개입이 아니다."],
]) };
