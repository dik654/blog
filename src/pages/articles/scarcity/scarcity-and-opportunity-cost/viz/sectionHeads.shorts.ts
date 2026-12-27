import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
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

export const CHOICE_CONDITIONS: ShortExplainerSpec = {
  id: "ec-use",
  tag: "선택의 조건",
  question: "언제 한쪽을 포기할까?",
  scenes: [
    {
      label: "충분할 때",
      title: "시간이 넉넉하면 둘 다 굽는다",
      subtitle: "두 가지 용도",
      diagram: compare("빵집의 시간", "넉넉할 때",
        ["빵을 구울 시간", "충분함"], ["케이크 시간", "충분함"],
        ["빵", "구울 수 있음"], ["케이크", "구울 수 있음"]),
      takeaway: "쓸 곳이 여럿이어도 **시간이 충분하면** 한쪽을 포기할 필요가 없다",
      narration: "빵을 구울 시간도 케이크를 만들 시간도 충분하면 둘 다 만들면 된다.",
      mentions: ["빵", "케이크"],
    },
    {
      label: "용도",
      title: "부족해도 다른 곳에 쓸 수 없다면",
      subtitle: "무엇에 쓸 수 있을까",
      diagram: compare("같은 시간", "다른 용도",
        ["쓸 곳 하나", "다른 일 불가"], ["쓸 곳 여럿", "다른 일 가능"],
        ["아낀 시간", "옮길 곳 없음"], ["아낀 시간", "다른 일에 사용"]),
      takeaway: "시간을 아껴도 **옮길 곳**이 없다면 고를 일이 없다",
      narration: "쓸 곳 하나뿐이라면 아낀 시간을 다른 일에 쓸 수 없다. 여러 일에 쓸 수 있다면 어느 쪽에 쓸지 따질 이유가 생긴다.",
      mentions: ["쓸 곳 하나", "아낀 시간"],
    },
    {
      label: "부족할 때",
      title: "남은 두 시간을 한 번만 쓴다",
      subtitle: "생산 시간 비교 (가정)",
      diagram: compare("남은 2시간", "한쪽을 포기",
        ["빵 2판", "2시간 사용"], ["케이크 1개", "2시간 사용"],
        ["케이크", "굽지 못함"], ["빵", "2판을 포기"]),
      takeaway: "두 곳에 쓸 수 있는 **2시간**이 두 일을 다 하기엔 짧다",
      narration: "빵 2판을 구울지 케이크 1개를 만들지 정해야 한다. 한쪽을 고르면 다른 쪽에 쓸 시간이 남지 않는다.",
      mentions: ["빵 2판", "케이크 1개"],
    },
  ],
};

export const CHOICE_EXCHANGE: ShortExplainerSpec = {
  id: "ec-next",
  tag: "다른 빵집",
  question: "두 빵집이 나누면?",
  scenes: [
    {
      label: "혼자서",
      title: "하루를 혼자 쓰는 두 방법",
      subtitle: "하루 8시간 (가정)",
      diagram: compare("빵집 하루", "대신 구울 빵",
        ["빵만 굽기", "한 판 1시간"], ["케이크만 굽기", "한 개 2시간"],
        ["빵 8판", "케이크 0개"], ["케이크 4개", "빵 0판"]),
      takeaway: "같은 하루를 쓰면 **빵 8판**이나 케이크 4개를 얻는다",
      narration: "빵만 굽기로 하면 빵 8판을, 케이크만 굽기로 하면 케이크 4개를 만들 수 있다.",
      mentions: ["빵 8판", "케이크 4개"],
    },
    {
      label: "둘이서",
      title: "다른 빵집의 하루도 적어 본다",
      subtitle: "두 사람의 생산량 (가정)",
      diagram: compare("하루 생산량", "서로 비교",
        ["가온", "빵 8판"], ["나루", "빵 3판"],
        ["전부 케이크", "가온은 4개"], ["전부 케이크", "나루는 3개"]),
      takeaway: "가온이 **둘 다 더 많이** 만들어도 한 개를 만드는 비용은 따로 잰다",
      narration: "빵에만 하루를 쓰면 가온은 8판, 나루는 3판을 굽는다. 전부 케이크에 쓰면 가온은 4개, 나루는 3개다.",
      mentions: ["가온", "나루"],
    },
    {
      label: "포기한 빵",
      title: "케이크 한 개로 기준을 맞춘다",
      subtitle: "두 빵집을 견주면 (가정)",
      diagram: compare("케이크 하나", "빵으로 비교",
        ["가온", "8판을 4로 나눔"], ["나루", "3판을 3으로 나눔"],
        ["포기한 빵", "2판"], ["포기한 빵", "1판"]),
      takeaway: "케이크 하나를 만들 때 **나루**가 빵을 덜 포기한다",
      narration: "가온이 포기한 빵은 2판, 나루는 1판이다. 이 차이가 두 사람이 교환할 때 무엇을 바꿀까?",
      mentions: ["가온", "포기한 빵"],
    },
  ],
};
