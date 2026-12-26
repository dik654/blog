import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/spiking-neural-networks의 절 머리 그림 5개. 나머지 절은 기존 그림을 h2 바로 아래에 둔다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 간다. 값은 모두 본문에 있는 것이다.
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
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string, textOnly?: readonly string[]];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration, textOnly]) => {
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
        highlight: (nodes.length > before ? nodes.slice(before) : nodes.slice(-1)).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return { label, title, subtitle, diagram, takeaway, narration, mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))), ...(textOnly ? { textOnly: [...textOnly] } : {}) };
    }),
  };
}

export const ANSWER: ShortExplainerSpec = { id: "sn-head-answer", ...head("한 문장 답", "전압은 어떻게 1이 되나?", [
  ["입력", "더한다"],
  ["전압", "남긴다"],
  ["문턱 1", "비교"],
  ["발화", "1 또는 0"],
], [
  [3, "흐름", "입력을 전압에 더하고 문턱과 비교한다", "첫 절 · 통장", "**입력**이 **전압**에 쌓여 **문턱 1**과 만난다", "입력을 더한 전압이 문턱 1을 넘는지 비교한다."],
  [4, "발화", "넘으면 1을 보내고 1을 뺀다", "첫 절 · 발화", "**문턱 1**을 넘으면 **발화**한다", "발화는 문턱 1을 넘을 때 1이고, 넘지 않으면 0이며 전압은 남는다."],
  [4, "질문", "학습, 시간, 전력 세 질문", "첫 절 · 다음", "**발화**가 드물다고 결론이 나지는 않는다", "전압과 발화를 두고 학습, 시간 역전파, 전력을 차례로 묻는다."],
]) };

export const NAMES: ShortExplainerSpec = { id: "sn-head-names", ...head("이름", "이 뉴런의 이름은?", [
  ["LIF", "누설·누적"],
  ["SNN", "층으로 묶기"],
  ["발화율", "개수"],
  ["첫 시각", "지연"],
], [
  [3, "LIF", "잊고 더하고 발화하는 뉴런이 LIF다", "2절 · 이름", "**LIF** 뉴런을 묶으면 **SNN**이다", "LIF는 누설·누적·발화·리셋을 하고, 층으로 묶으면 SNN이다. 발화율은 읽는 방법이다."],
  [4, "읽기", "같은 발화열도 읽는 규칙이 다르다", "2절 · 부호화", "**발화율**과 **첫 시각**은 다른 정보를 남긴다", "발화율은 개수를, 첫 시각 부호화는 지연을 읽는다."],
  [4, "구분", "SNN은 모델 형식, 역전파는 학습 방법", "2절 · 구분", "**SNN**과 역전파는 다른 층이다", "SNN은 값의 형식이고, 첫 시각이나 발화율을 정한 뒤 역전파나 국소 규칙으로 학습한다."],
]) };

export const CODE: ShortExplainerSpec = { id: "sn-head-code", ...head("실제 코드", "코드에서 무엇을 고르나?", [
  ["Leaky", "상태 갱신"],
  ["reset_delay", "False"],
  ["slope=5", "대체 기울기"],
  ["spikes", "1,0,1,0,1"],
], [
  [3, "설정", "즉시 리셋과 기울기 폭을 지정한다", "7절 · 코드", "**Leaky**에 **reset_delay**와 **slope=5**를 준다", "Leaky의 reset_delay를 False로 두고 slope=5를 지정한다."],
  [4, "결과", "같은 다섯 입력이 같은 발화열을 낸다", "7절 · 실행", "**spikes**는 1,0,1,0,1이다", "slope=5 설정에서 spikes가 1,0,1,0,1이다."],
  [4, "범위", "코드만으로 에너지 이득은 증명 못 한다", "7절 · 한계", "**spikes**가 맞아도 전력 결론은 아니다", "slope=5와 spikes 일치는 계산의 확인일 뿐 가속기 에너지 증명이 아니다."],
]) };

export const DECIDE: ShortExplainerSpec = { id: "sn-head-decide", ...head("판단", "무엇을 따로 판단하나?", [
  ["모델 표현", "ANN·SNN"],
  ["학습 신호", "BPTT·국소"],
  ["실행", "GPU·칩"],
  ["같은 조건", "정확도·지연"],
], [
  [3, "세 층", "표현, 학습, 실행을 섞지 않는다", "8절 · 세 판단", "**모델 표현**, **학습 신호**, **실행**", "모델 표현, 학습 신호, 실행을 따로 비교한다."],
  [4, "조건", "실행 비교는 정확도와 지연을 맞춘다", "8절 · 범위", "**같은 조건**에서 **실행** 에너지를 잰다", "같은 조건, 곧 정확도와 지연을 맞춘 뒤 실행 에너지를 비교한다."],
  [4, "경계", "뇌 학습을 재현했다고 말하지 않는다", "8절 · 주의", "**같은 조건**이어도 뇌 모형은 아니다", "LIF 발화 형식이 닮아도 같은 조건의 실행 비교일 뿐 뇌 학습 재현은 아니다."],
]) };

export const PREDICT: ShortExplainerSpec = { id: "sn-head-predict", ...head("예측", "결과를 맞힐 수 있나?", [
  ["zero reset", "다음 전압?"],
  ["α 키움", "학습 신호?"],
  ["발화 감소", "더 싸나?"],
  ["확인", "1·3·6·7·8절"],
], [
  [3, "문제", "리셋, 기울기 폭, 비용을 바꿔 본다", "9절 · 세 문제", "**zero reset**, **α 키움**, **발화 감소**", "zero reset, α 키움, 발화 감소의 결과를 예측한다."],
  [4, "답", "1·7절, 3절, 6·8절에서 확인한다", "9절 · 확인", "**확인**은 1·7절, 3절, 6·8절에서 한다", "발화 감소까지 세 문제를 적고 확인하러 1·7절, 3절, 6·8절로 간다."],
  [4, "방법", "조건이 바뀌면 계산을 다시 한다", "9절 · 마무리", "**확인**할 때 비용 범위를 먼저 고정한다", "발화 감소만 보지 말고 확인할 비용 범위를 먼저 정한다."],
]) };
