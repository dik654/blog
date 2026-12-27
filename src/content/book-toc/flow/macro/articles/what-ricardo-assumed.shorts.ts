// 장면 1 overview, 장면 2 inside-vs-outside, 장면 3 the-assumption, 장면 4 if-it-moves, 장면 5 what-he-leaned-on, 장면 6 handoff
import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  zoom: { path: ["1권 시장과 경제", "국경과 자금", "자본 이동"], origin: { x: 222, y: 25 } },
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "자본 이동", role: rule, tone: "base" },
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
  id: "ec-ricardo",
  tag: "자본 이동",
  question: "옷감은 어디서 만들까?",
  scenes: [
    {
      label: "두 물건",
      title: "옷감도 포도주도 노동 절약",
      subtitle: "한 몫에 필요한 인원 (가정)",
      diagram: compare("옷감을 만든다", "노동량 비교",
        ["영국", "옷감 100명"], ["포르투갈", "옷감 90명"],
        ["포도주 120명", "영국에서 만듦"], ["포도주 80명", "포르투갈에서 만듦"]),
      takeaway: "**포르투갈**은 두 물건 모두 영국보다 사람이 덜 든다",
      narration: "영국은 옷감 100명에 포도주 120명, 포르투갈은 옷감 90명에 포도주 80명이다. 한 몫을 만드는 데 한 해 일할 인원이다. 왜 영국도 옷감을 팔 수 있을까?",
      mentions: ["영국", "포르투갈"],
    },
    {
      label: "교환",
      title: "영국이 포도주를 직접 만든다면",
      subtitle: "한 몫씩 교환 (가정)",
      diagram: compare("포도주를 얻자", "영국의 두 선택",
        ["직접 만들기", "포도주 생산"], ["교환하기", "포르투갈과 교환"],
        ["120명분", "영국의 노동"], ["100명분", "영국의 노동"]),
      takeaway: "영국에서 **직접 만들기**에는 120명분이 든다. 교환하면 100명분이다",
      narration: "포르투갈에서 80명분이 든 포도주를 받는다. 영국이 쓴 100명분을 직접 만들기 때의 120명분과 견주면 이득이 보인다.",
      mentions: ["120명분", "100명분"],
    },
    {
      label: "국경",
      title: "같은 교환 비율이 국내에서도 이어질까?",
      subtitle: "리카도의 전제 (가정)",
      diagram: compare("더 벌 곳을 찾음", "이동의 제약",
        ["요크셔와 런던", "자본이 잘 옮겨감"], ["두 나라 사이", "옮겨 가기 어려움"],
        ["수익 차이 해소", "같은 비율이 깨짐"], ["수익 차이 유지", "교환이 이어짐"]),
      takeaway: "**두 나라 사이**는 자본 이동이 어려워 수익 차이가 남는다",
      narration: "요크셔와 런던 사이에서는 자본이 수익이 큰 곳으로 옮겨 간다. 두 나라 사이에서도 그렇게 되면 무엇이 달라질까?",
      mentions: ["요크셔와 런던", "두 나라 사이"],
    },
    {
      label: "반대 경우",
      title: "국경을 쉽게 넘는다면 옷감도 옮겨 간다",
      subtitle: "자본과 노동 이동 (가정)",
      diagram: compare("영국 자본 이동", "같은 물건 비교",
        ["옷감", "90명과 100명"], ["포도주", "80명과 120명"],
        ["포르투갈", "90명이 더 적다"], ["같은 곳", "80명이 더 적다"]),
      takeaway: "자본이 자유롭게 움직이면 이 예에서 **옷감**도 포르투갈로 간다",
      narration: "포도주와 옷감 모두 포르투갈에서 노동이 덜 든다. 리카도는 영국의 옷감 생산에 쓰던 자본과 노동이 그곳으로 옮겨 가는 경우도 썼다.",
      mentions: ["옷감", "포르투갈"],
    },
    {
      label: "근거",
      title: "자본이 국경을 잘 넘지 않는다고 본 이유",
      subtitle: "리카도가 든 두 근거",
      diagram: compare("재산을 옮길까", "마음과 제도",
        ["멀리 둔 재산", "관리하기 어려움"], ["고향을 떠남", "새 법을 따름"],
        ["불안", "통제하기 어려움"], ["꺼리는 마음", "익숙한 곳을 떠남"]),
      takeaway: "**불안**과 고향을 떠나기 꺼리는 마음이 전제의 근거였다",
      narration: "리카도는 멀리 둔 재산에 대한 불안과 낯선 제도에 자신을 맡기기 꺼리는 마음을 들었다. 이런 마음이 약해지지 않기를 바란다고 덧붙였다.",
      mentions: ["불안", "꺼리는 마음"],
    },
    {
      label: "다음 거래",
      title: "돈이 국경을 넘는 사례로 이어 간다",
      subtitle: "다음 글의 회사 (가정)",
      diagram: compare("외화로 빌림", "지급액 확인",
        ["빌린 돈", "달러"], ["판매 대금", "원화"],
        ["갚을 통화", "달러로 지급"], ["바꿀 금액", "환율을 확인"]),
      takeaway: "**빌린 돈**과 판매 대금이 다른 통화라면 환율도 봐야 한다",
      narration: "리카도가 둔 조건이 지금도 맞는지는 자료가 더 필요하다. 다음 글에서는 한 회사의 빌린 돈과 판매 대금에 어떤 통화를 쓰는지 본다.",
      mentions: ["빌린 돈", "판매 대금"],
    },
  ],
};
