import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림 4개: quality, dedup-contamination, mixture, paper-scope 절. 나머지 절은 기존 Viz가 절 전체를 보여 절 머리에 둔다. 숫자는 글에 있는 값이다. */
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

export const QUALITY_HEAD_SHORT: ShortExplainerSpec = { id: "ds-head-quality", ...head("품질 정제", "문서를 언제 지우고 언제 고칠까?", [
  ["품질 기준", "남길 가치"],
  ["Filtering", "통째로 제거"],
  ["Cleaning", "안의 결함 수정"],
  ["정규화", "표준 형식"],
  ["하나의 표기", "canonical"],
], [
  [2, "제거", "기준에 못 미치면 통째로 뺀다", "3절 · quality와 filtering", "**품질 기준**에 못 미치면 **Filtering**", "품질 기준은 문서 하나가 학습에 남을 가치가 있는지 판단한다. 못 미치는 문서는 Filtering이 통째로 들어낸다."],
  [3, "수정", "남은 문서는 안의 결함을 고친다", "3절 · cleaning", "남은 문서는 **Cleaning**이 고친다", "살아남은 문서에서는 깨진 인코딩이나 boilerplate 같은 결함을 Cleaning이 고친다. 문서 수는 줄지 않는다."],
  [5, "통일", "여러 표기를 하나로 되돌린다", "3절 · 정규화와 canonicalization", "**정규화** 뒤에 **하나의 표기**로 모은다", "대소문자·유니코드·공백을 표준 형식으로 맞추는 것이 정규화이고, http와 https처럼 같은 대상의 여러 표기를 하나의 표기로 되돌리는 것이 canonicalization이다."],
]) };

export const DEDUP_HEAD_SHORT: ShortExplainerSpec = { id: "ds-head-dedup", ...head("겹침 지우기", "무엇과 겹치면 지울까?", [
  ["완전 중복", "글자까지 같음"],
  ["거의 중복", "MinHash"],
  ["뜻 중복", "embedding"],
  ["평가 문항", "benchmark"],
  ["오염 검사", "n-gram 겹침"],
], [
  [2, "글자", "글자가 같거나 거의 같은 것부터 잡는다", "4절 · deduplication", "**완전 중복**과 **거의 중복**", "먼저 코퍼스 안을 본다. 글자까지 같은 완전 중복과 광고 한 줄만 다른 거의 중복을 지운다."],
  [3, "뜻", "표현이 달라도 뜻이 같으면 겹친다", "4절 · semantic", "**뜻 중복**은 embedding으로 찾는다", "뜻 중복은 표현은 달라도 뜻이 같은 경우라서 글자 비교로는 안 잡힌다."],
  [5, "평가 겹침", "평가 문항과의 겹침은 따로 검사한다", "4절 · contamination detection", "**평가 문항**과의 겹침은 **오염 검사**", "그다음은 바깥과의 겹침이다. 평가 문항이 학습 데이터에 이미 들어 있으면 암기를 일반화로 착각하므로, 오염 검사가 n-gram이나 substring 겹침을 찾는다."],
]) };

export const MIXTURE_HEAD_SHORT: ShortExplainerSpec = { id: "ds-head-mixture", ...head("비율과 순서", "섞은 뒤에 무엇을 확인할까?", [
  ["Mixture", "domain 비율"],
  ["Curriculum", "보여 주는 순서"],
  ["Diversity", "주제·문체 폭"],
  ["Coverage", "빠짐없이"],
  ["Balance", "쏠림 없이"],
], [
  [2, "결정", "비율을 정하고 순서를 정한다", "6절 · mixture와 curriculum", "**Mixture**는 비율, **Curriculum**은 순서", "Mixture는 domain별 데이터를 섞는 비율이고 Curriculum은 그 데이터를 보여 주는 순서다. 둘은 서로 다른 결정이다."],
  [3, "폭", "먼저 주제와 문체의 폭을 잰다", "6절 · diversity", "**Diversity**는 폭을 본다", "만든 코퍼스는 다시 잰다. 첫 기준인 Diversity는 주제와 문체의 폭이다."],
  [5, "검증", "결정한 뒤 세 기준으로 잰다", "6절 · 사후 검증", "**Diversity**, **Coverage**, **Balance**", "만든 코퍼스는 세 기준으로 다시 잰다. Diversity는 주제와 문체의 폭을, Coverage는 목표 분포를 빠짐없이 담았는지를, Balance는 한쪽으로 쏠리지 않았는지를 본다."],
]) };

export const PAPER_SCOPE_HEAD_SHORT: ShortExplainerSpec = { id: "ds-head-papers", ...head("근거의 범위", "논문 수치를 어디까지 믿을까?", [
  ["논문 수치", "저자 자기보고"],
  ["실험 조건", "특정 범위"],
  ["일반화", "범위 밖"],
  ["새 측정", "없음"],
], [
  [2, "조건", "수치는 저자가 정한 조건에서 나왔다", "7절 · 근거 논문", "**논문 수치**에는 **실험 조건**이 붙는다", "논문 수치는 모두 저자 자기보고다. 모델 크기나 데이터셋 같은 실험 조건 안에서 얻은 값이다."],
  [3, "범위", "조건 밖은 확인되지 않았다", "7절 · 실험 범위", "**일반화**는 하지 않는다", "각 논문의 실험 범위를 벗어난 일반화는 하지 않는다."],
  [4, "한계", "새로 잰 값은 없다", "7절 · 읽는 법", "**새 측정**을 한 값은 없다", "이 글에서 새 측정을 한 값은 없다."],
]) };
