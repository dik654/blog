// 장면 1 overview, 장면 2 why-choose, 장면 3 opportunity-cost, 장면 4 margin, 장면 5 sunk, 장면 6 boundary
import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  zoom: { path: ["1권 시장과 경제", "교환의 이득", "기회비용"], origin: { x: 222, y: 25 } },
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "기회비용", role: rule, tone: "base" },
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
  id: "ec-bakery",
  tag: "선택의 비용",
  question: "한 판 더 구울까?",
  scenes: [
    {
      label: "하루",
      title: "같은 두 시간을 어디에 쓸까",
      subtitle: "빵집의 하루 8시간 (가정)",
      diagram: compare("쓸 시간 2시간", "대신 할 일",
        ["빵 굽기", "한 판에 1시간"], ["케이크 굽기", "하나에 2시간"],
        ["빵 2판", "두 시간 사용"], ["케이크 1개", "두 시간 사용"]),
      takeaway: "케이크를 구우면 **같은 두 시간**에 구울 빵을 포기한다",
      narration: "하루에 여덟 시간을 쓰는 빵집이다. 빵 굽기에 두 시간을 쓰면 빵 2판, 케이크 굽기에 쓰면 케이크 1개가 나온다.",
      mentions: ["빵 2판", "케이크 1개"],
    },
    {
      label: "조건",
      title: "쓸 곳이 둘이어도 고를 필요가 없을 때",
      subtitle: "시간과 용도를 함께 본다",
      diagram: compare("빵과 케이크", "포기할 일",
        ["넉넉한 시간", "둘 다 가능"], ["부족한 시간", "둘 중 하나"],
        ["둘 다 굽기", "포기할 일 없음"], ["한쪽만 굽기", "다른 쪽을 포기"]),
      takeaway: "**부족한 시간**을 두 곳에 쓸 수 있어서 선택이 생긴다",
      narration: "넉넉한 시간이라면 둘 다 구우면 된다. 시간이 모자라도 다른 쓸 곳이 없다면 무엇을 포기할지 고를 일은 없다.",
      mentions: ["넉넉한 시간", "부족한 시간"],
    },
    {
      label: "빵의 값",
      title: "케이크를 하나 더 구워 보자",
      subtitle: "남김없이 쓴 8시간 (가정)",
      diagram: compare("케이크 추가", "빵으로 환산",
        ["케이크 0개", "8시간 남음"], ["케이크 1개", "6시간 남음"],
        ["빵 8판", "처음 조합"], ["빵 6판", "2판 감소"]),
      takeaway: "빵이 **8판에서 6판**으로 줄었다. 이 두 판이 케이크 하나의 값이다",
      narration: "케이크 0개일 때는 빵 8판을 굽는다. 케이크 1개를 만들고 나면 남은 시간에 빵 6판을 구울 수 있다.",
      mentions: ["빵 8판", "빵 6판"],
    },
    {
      label: "한 판 더",
      title: "빵은 몇 판까지 구워야 할까",
      subtitle: "추가 수입과 비용 (가정)",
      diagram: compare("한 판의 값", "더 드는 돈",
        ["네 판째", "수입 28"], ["다섯 판째", "수입 23"],
        ["비용 24", "4가 남음"], ["비용 27", "4를 밑짐"]),
      takeaway: "한 판씩 더 남는 돈이 줄어드는 이 예에서는 **네 판째**에 멈춘다",
      narration: "네 판째는 수입 28에서 비용 24를 빼면 4가 남지만 다섯 판째는 수입 23으로 비용 27을 못 낸다.",
      mentions: ["네 판째", "다섯 판째"],
    },
    {
      label: "재료비",
      title: "이미 낸 30은 어디에 적을까",
      subtitle: "환급이 없는 경우 (가정)",
      diagram: compare("재료비 30", "앞으로의 차이",
        ["지금 굽기", "20을 받고 5 지출"], ["그만두기", "수입과 지출 0"],
        ["앞으로 15", "전체로는 −15"], ["앞으로 0", "전체로는 −30"]),
      takeaway: "환급이 없다면 **재료비 30**은 어느 쪽에서나 사라진다",
      narration: "재료비 30을 이미 냈다. 지금 굽기를 택하면 전체로는 −15이고 그만두기를 택하면 −30이다. 구우면 손해가 15만큼 작다.",
      mentions: ["재료비 30", "지금 굽기"],
    },
    {
      label: "다른 빵집",
      title: "옆 빵집에서도 같은 만큼 포기할까",
      subtitle: "다음은 두 빵집의 교환 (가정)",
      diagram: compare("케이크 1개", "사람마다 다름",
        ["가온", "케이크 굽기"], ["나루", "케이크 굽기"],
        ["빵 2판", "가온이 포기"], ["빵 1판", "나루가 포기"]),
      takeaway: "**가온과 나루**가 각자 구울 때 포기하는 빵이 다르다",
      narration: "케이크 1개에 가온은 빵 2판을, 나루는 빵 1판을 포기한다. 두 사람이 나눠 굽고 교환하면 각자 얼마나 더 얻을까?",
      mentions: ["가온", "나루"],
    },
  ],
};
