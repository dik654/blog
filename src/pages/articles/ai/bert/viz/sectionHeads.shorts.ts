import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 2개(ai/bert의 encoder-boundary, paper-bert). overview는 BertVisibilityViz, visibility는 BertMaskGridViz가 h2 바로 아래에 있다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → 그 아래)에 상자를 하나씩 더해 가는 형식이다.
 * 값은 모두 본문에 있는 것이다: prefix 0…i, BERT가 읽는 실제 key 전체, MLM·NSP 사전학습.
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

export const BOUNDARY_HEAD_SHORT: ShortExplainerSpec = { id: "bert-head-boundary", ...head("양방향의 뜻", "양방향은 두 방향으로 문장을 생성한다는 뜻일까?", [
  ["인과 디코더", "prefix 0…i만", "warn"],
  ["BERT 인코더", "실제 위치 전부"],
  ["이해 작업", "분류·NER·QA"],
  ["스트리밍", "오른쪽 미도착", "warn"],
  ["두 방향 생성", "뜻이 아님", "warn"],
], [
  [3, "목적", "인과 디코더와 BERT 인코더는 읽는 범위와 목적이 다르다", "3절 · 읽는 범위와 목적", "**BERT 인코더**는 생성이 아니라 이미 주어진 입력을 읽는다", "인과 디코더는 위치 i가 prefix 0…i만 읽으며 다음 토큰을 순차로 생성한다. BERT 인코더는 이미 주어진 입력의 모든 실제 위치를 읽어 위치마다 상태를 만든다. 분류, NER, extractive QA의 입력 인코딩이 이 이해 작업에 해당한다."],
  [4, "스트리밍", "오른쪽 토큰이 오지 않았으면 같은 가시성을 쓸 수 없다", "3절 · 엄밀한 스트리밍", "**스트리밍**은 미래 입력을 요구하는 BERT 가시성을 그대로 쓸 수 없다", "엄밀한 스트리밍은 오른쪽 토큰이 아직 오지 않은 시점의 예측이다. BERT 가시성은 미래 입력을 요구하므로 이 상황에는 그대로 쓸 수 없다."],
  [5, "결론", "양방향은 입력 전체를 읽는다는 뜻이다", "3절 · 오해 바로잡기", "**두 방향 생성**은 양방향의 뜻이 아니다", "양방향은 두 방향으로 문장을 생성한다는 뜻이 아니라, 이미 주어진 입력의 모든 실제 위치를 읽는다는 뜻이다."],
]) };

export const PAPER_HEAD_SHORT: ShortExplainerSpec = { id: "bert-head-paper", ...head("원 논문", "원 논문의 주장은 어디까지 읽어야 할까?", [
  ["원 논문", "Devlin 등"],
  ["양방향 인코더", "깊은 트랜스포머"],
  ["사전학습", "MLM·NSP"],
  ["미세조정", "여러 이해 작업"],
  ["적용 범위", "생성기 아님", "warn"],
], [
  [3, "사전학습", "깊은 양방향 인코더를 MLM과 NSP로 사전학습한다", "4절 · 사전학습 방식", "원 논문은 **사전학습**으로 깊은 양방향 표현을 만든다", "Devlin 등의 원 논문은 깊은 양방향 트랜스포머 인코더를 MLM과 NSP로 사전학습한다. 이 글이 인용하는 것은 이 방식과 그 뒤의 전이 범위이다."],
  [4, "미세조정", "여러 이해 작업에 미세조정한다", "4절 · 전이 범위", "**미세조정**의 범위는 여러 언어 이해 작업이다", "사전학습한 인코더를 여러 언어 이해 작업에 미세조정한다. 논문이 보인 결과는 이 사전학습 방식과 이 작업들의 범위 안에서 읽어야 한다."],
  [5, "범위", "생성기라는 뜻도 보편 최적이라는 뜻도 아니다", "4절 · 읽을 때의 한계", "**적용 범위**는 자유 형식 생성이나 모든 인코더 방식에 닿지 않는다", "이 주장은 자유 형식 생성기라는 뜻이 아니다. 모든 인코더 방식의 보편 최적이라는 뜻도 아니다."],
]) };
