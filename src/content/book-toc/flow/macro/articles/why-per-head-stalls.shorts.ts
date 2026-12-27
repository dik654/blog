// 장면 1 overview, 장면 2 two-ratios, 장면 3 per-head, 장면 4 the-check, 장면 5 what-broke, 장면 6 what-it-leaves, 장면 7 handoff
import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  zoom: { path: ["1권 시장과 경제", "경제 지표", "한 사람 몫"], origin: { x: 222, y: 99 } },
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "한 사람 몫", role: rule, tone: "base" },
    { id: "a", x: C[0], y: R[1], label: a[0], role: a[1], tone: "base" },
    { id: "b", x: C[1], y: R[1], label: b[0], role: b[1], tone: "base" },
    { id: "c", x: C[0], y: R[2], label: c[0], role: c[1], tone: "store" },
    { id: "d", x: C[1], y: R[2], label: d[0], role: d[1], tone: "store" },
  ],
  edges: [
    { from: "pick", to: "rule" },
    { from: "a", to: "c" }, { from: "b", to: "d" },
  ],
  pulses: [
    { from: "pick", to: "rule", kind: "request" },
    { from: "a", to: "c", kind: "payload", delay: 0.2 },
    { from: "b", to: "d", kind: "payload", delay: 0.2 },
  ],
  highlight: ["rule", "c", "d"],
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ec-malthus",
  tag: "한 사람 몫",
  question: "식량이 늘어도 부족할까?",
  scenes: [
    {
      label: "시작",
      title: "700만 명이 사는 섬",
      subtitle: "맬서스의 예 (가정)",
      diagram: compare("골고루 나눔", "처음 1",
        ["섬의 인구", "700만 명"], ["섬의 식량", "700만 명분"],
        ["한 명씩", "식량을 나눔"], ["한 명분씩", "처음에는 맞음"]),
      takeaway: "**섬의 인구**와 먹일 수 있는 인원이 처음에는 같다",
      narration: "섬의 인구는 700만 명이다. 섬의 식량은 700만 명분이라 처음엔 한 명분씩 돌아간다. 두 수가 다른 속도로 늘면 어떻게 될까?",
      mentions: ["섬의 인구", "섬의 식량"],
    },
    {
      label: "두 규칙",
      title: "첫 25년이 지나도 두 수는 같다",
      subtitle: "인구에 제약이 없을 때 (가정)",
      diagram: compare("25년 뒤", "두 방식",
        ["인구 두 배", "700만 × 2"], ["식량 더하기", "700만 + 700만"],
        ["1400만 명", "섬에 사는 인구"], ["1400만 명분", "먹일 수 있는 양"]),
      takeaway: "**1400만 명**과 1400만 명분으로 여전히 맞는다",
      narration: "인구 두 배와 식량 더하기는 첫 25년 뒤에는 같은 결과를 낸다. 다음에도 인구는 직전의 두 배가 되고 식량은 처음 양만큼만 늘어난다.",
      mentions: ["인구 두 배", "식량 더하기"],
    },
    {
      label: "나눗셈",
      title: "100년 뒤에는 얼마씩 돌아갈까?",
      subtitle: "제약이 없을 때 (가정)",
      diagram: compare("식량 ÷ 인구", "처음과 비교",
        ["수확량 5배", "3500만 명분"], ["인구 16배", "1억 1200만 명"],
        ["5 ÷ 16", "처음 몫과 비교"], ["약 0.31배", "한 명의 몫"]),
      takeaway: "**수확량 5배**를 인구 16배로 나누면 처음의 약 0.31배다",
      narration: "100년 뒤 식량은 7700만 명분이 모자란다. 나눗셈 5 ÷ 16의 결과를 보면 수확량이 늘어도 한 명의 몫은 줄 수 있다.",
      mentions: ["수확량 5배", "인구 16배"],
    },
    {
      label: "인구 반응",
      title: "먹고살기 어려워지면 인구도 달라진다",
      subtitle: "제약을 다시 넣는다 (가정)",
      diagram: compare("모자란 식량", "인구에 영향",
        ["몫이 작다", "먹고살기 어렵다"], ["몫이 커진다", "넉넉해진다"],
        ["인구 억제", "몫이 다시 커짐"], ["인구 증가", "몫이 다시 작아짐"]),
      takeaway: "**인구 억제**와 인구 증가가 번갈아 작용해 몫을 제자리로 돌린다",
      narration: "인구 억제는 태어나는 사람이 줄거나 살아남지 못하는 경우를 뜻한다. 앞의 부족분이 태어나서 굶는 인구라는 뜻은 아니다.",
      mentions: ["인구 억제", "인구 증가"],
    },
    {
      label: "세계 자료",
      title: "두 세기의 실제 기록과 견준다",
      subtitle: "세계 추정치 1820~2022년",
      diagram: compare("세계 자료", "생산 전체",
        ["인구", "약 10억 4천만"], ["1인당 GDP", "1128달러"],
        ["약 7.5배", "약 78억 명"], ["약 15배", "16677달러"]),
      takeaway: "세계 인구가 **약 7.5배**가 되는 동안 1인당 GDP는 약 15배가 됐다",
      narration: "매디슨 자료의 2011년 달러 기준이다. 약 15배가 된 값은 식량만 따로 센 몫이 아니라 전체 생산을 나눈 1인당 GDP다.",
      mentions: ["약 7.5배", "약 15배"],
    },
    {
      label: "다른 힘",
      title: "인구가 늘 때 생산 방법도 바뀐다면",
      subtitle: "가능한 두 방향",
      diagram: compare("인구 증가", "다른 조건",
        ["같은 생산량", "더 많이 나눔"], ["주문도 증가", "더 많이 만듦"],
        ["평균 몫 감소", "분모만 커짐"], ["생산법 변화", "비용 분산 가능"]),
      takeaway: "**주문도 증가**해 생산법이 바뀌면 같은 땅에서도 더 많이 거둘 수 있다",
      narration: "같은 생산량을 더 많은 사람이 나누면 몫은 줄어든다. 주문도 증가해 준비 비용을 나눌 수 있으면 다른 생산 방법이 열릴 수 있다. 어느 힘이 클까?",
      mentions: ["같은 생산량", "주문도 증가"],
    },
    {
      label: "다음 질문",
      title: "다른 해의 돈도 그대로 비교할까?",
      subtitle: "연습문제의 조건 (가정)",
      diagram: compare("10년 변화", "비율을 나눔",
        ["총생산", "60% 증가"], ["사람 수", "80% 증가"],
        ["1.6배", "분자"], ["1.8배", "분모"]),
      takeaway: "총생산이 **1.6배**여도 사람 수가 1.8배면 한 사람 몫은 준다",
      narration: "같은 기준의 총생산을 놓고 본 계산이다. 두 해에 물건값까지 달라졌다면 사람 수로 나누기 전에 먼저 가격 변화를 가려내야 한다.",
      mentions: ["1.6배", "1.8배"],
    },
  ],
};
