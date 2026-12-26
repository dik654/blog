import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림 3개: smoothie-qwen, risk-tokens, paired-eval 절. 나머지 절은 기존 Viz가 절 전체를 보여 절 머리에 둔다. 숫자는 글에 있는 값이다. */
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

export const EDIT_HEAD_SHORT: ShortExplainerSpec = { id: "sq-head-edit", ...head("출력층 편집", "무엇을 바꾸고 무엇을 둘까?", [
  ["token", "목표 문자 관련"],
  ["위험도 r", "0~1 추정"],
  ["lm_head 행", "scale 곱하기"],
  ["새 후보", "따로 평가·저장"],
  ["본체", "재학습 없음"],
], [
  [2, "위험도", "token의 위험도를 먼저 잰다", "2절 · 위험도", "**token**의 **위험도 r**", "목표 문자와 관련된 token을 찾아 위험도 r을 0에서 1 사이로 추정한다."],
  [3, "배율", "위험도가 출력 행의 배율이 된다", "2절 · post-hoc 편집", "**lm_head 행**에 scale을 곱한다", "lm_head 행에 0보다 크고 1 이하인 scale을 곱해 줄인다."],
  [5, "범위", "본체는 두고 weight가 달라진 후보를 만든다", "2절 · 원본과 별개", "**새 후보**이고 **본체**는 그대로", "Transformer 본체는 다시 학습하지 않지만 weight가 달라지므로 새 후보로 따로 평가하고 저장한다."],
]) };

export const TOKENS_HEAD_SHORT: ShortExplainerSpec = { id: "sq-head-tokens", ...head("세 종류 token", "token마다 위험도를 어떻게 매길까?", [
  ["target", "범위에 직접"],
  ["broken", "조각 token"],
  ["2~4-gram", "조합 sampling"],
  ["risk 근사", "recipe 의존"],
], [
  [2, "두 종류", "범위에 바로 드는 것과 조각", "4절 · target과 broken", "**target**은 높고 **broken**은 혼자 모른다", "Unicode 범위에 바로 드는 target token은 높은 risk를 받는다. byte나 subword 조각인 broken token은 혼자서는 언어를 가리기 어렵다."],
  [3, "조합", "조각은 조합해 본다", "4절 · sampling", "**2~4-gram**으로 조합한다", "조각을 다른 token과 2~4-gram으로 조합해 목표 문자가 나오는지 sampling한다."],
  [4, "근사", "나온 비율이 위험도 근사다", "4절 · sampling", "sampling 비율이 **risk 근사**다", "목표 문자가 나온 비율을 risk 근사로 쓰며, 그 값은 recipe에 달려 있다."],
]) };

export const PAIRED_HEAD_SHORT: ShortExplainerSpec = { id: "sq-head-paired", ...head("짝지은 평가", "무엇을 함께 채점할까?", [
  ["같은 prompt", "같은 설정"],
  ["중국어 span", "줄어야 함"],
  ["3,200원", "정답 유지"],
  ["首尔", "번역 유지"],
  ["배포 후보", "canary"],
], [
  [2, "조건", "원본과 후보에 똑같이 넣는다", "6절 · paired evaluation", "**같은 prompt**로 **중국어 span**을 본다", "원본과 smoothing 후보에 같은 prompt와 decoding 설정을 넣고 계산 근거에 끼어든 중국어 span을 본다."],
  [4, "예외", "정답과 요청한 번역은 지켜야 한다", "6절 · 따로 채점", "**3,200원**과 **首尔**을 따로 채점", "최종 정답 3,200원과 번역 정답 首尔은 따로 채점한다. 억제 지표만 좋아지고 번역이 무너지면 너무 과격한 것이다."],
  [5, "배포", "통과한 뒤에야 canary로 보낸다", "6절 · 배포 조건", "통과해야 **배포 후보**가 된다", "정상 예외와 과제 품질을 통과한 변환본만 canary 배포 후보가 되고 원본은 덮어쓰지 않는다."],
]) };
