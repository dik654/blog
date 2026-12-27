import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "거래량", role: rule, tone: "base" },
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

export const BUYERS: ShortExplainerSpec = {
  id: "ec-buyers",
  tag: "사려는 쪽",
  question: "어디까지 줄에 남을까?",
  scenes: [
    {
      label: "한도",
      title: "살 때 그 돈으로 무엇을 포기할까",
      subtitle: "한 명의 최대 금액 (가정)",
      diagram: compare("최대 금액 7", "살 사람 한 명",
        ["가격 6", "7보다 낮음"], ["가격 8", "7보다 높음"],
        ["물건 구입", "다른 곳보다 나음"], ["구입 보류", "다른 곳에 씀"]),
      takeaway: "**최대 금액 7**은 이 사람이 돈을 어디에 쓸지 가르는 기준이다",
      narration: "가격 6에는 이 물건을 산다. 가격 8이면 이 돈을 다른 데 쓰는 편이 낫다고 보고 사지 않는다.",
      mentions: ["가격 6", "가격 8"],
    },
    {
      label: "넷",
      title: "금액이 7인 사람도 포함한다",
      subtitle: "같아도 산다고 가정",
      diagram: compare("가격 7", "여섯 명 중",
        ["7 이상", "10·9·8·7"], ["7 미만", "6·5"],
        ["네 명", "살 뜻이 있음"], ["두 명", "사지 않음"]),
      takeaway: "여섯 명 중 **7 이상**을 낼 뜻이 있는 사람은 넷이다",
      narration: "최대 금액이 7 이상인 네 명은 산다. 최대 금액이 7 미만인 두 명은 사지 않는다.",
      mentions: ["네 명", "두 명"],
    },
    {
      label: "셋",
      title: "가격만 한 칸 올려 보자",
      subtitle: "최대 금액은 그대로 (가정)",
      diagram: compare("가격 8", "여섯 명 중",
        ["8 이상", "10·9·8"], ["8 미만", "7·6·5"],
        ["세 명", "살 뜻이 있음"], ["세 명", "사지 않음"]),
      takeaway: "최대 금액이 **7**인 사람이 빠져 세 명만 산다",
      narration: "최대 금액이 8 이상인 세 명은 물건을 산다. 8 미만으로는 사지 못하니 이번에는 세 명이 빠진다.",
      mentions: ["8 이상", "8 미만"],
    },
  ],
};

export const SELLERS: ShortExplainerSpec = {
  id: "ec-sellers",
  tag: "팔려는 쪽",
  question: "누가 한 개 더 만들까?",
  scenes: [
    {
      label: "한 단위",
      title: "비용이 7인 한 개를 만들까",
      subtitle: "개별 판단 (가정)",
      diagram: compare("추가 비용 7", "판매 여부",
        ["가격 6", "6 − 7 = −1"], ["가격 8", "8 − 7 = 1"],
        ["생산 보류", "한 개에 1 손해"], ["하나 더 생산", "한 개에 1 이득"]),
      takeaway: "이번 한 개의 **추가 비용 7**과 받을 가격을 견준다",
      narration: "가격 6을 받으면 한 개에서 1을 잃고 가격 8을 받으면 1을 번다. 전체 장사의 평균만 알아서는 이 계산을 할 수 없다.",
      mentions: ["가격 6", "가격 8"],
    },
    {
      label: "셋",
      title: "한 개 더 만드는 비용을 낮은 순서로 센다",
      subtitle: "비용만큼 받아도 판다고 가정",
      diagram: compare("가격 6", "여섯 개 중",
        ["6 이하", "4·5·6"], ["6 초과", "7·8·9"],
        ["세 개", "팔려는 양"], ["세 개", "생산 보류"]),
      takeaway: "**가격 6**에 비용을 건질 수 있는 물건은 세 개다",
      narration: "비용이 6 이하인 세 개는 판다. 비용이 6 초과인 세 개는 아직 팔 마음이 없다.",
      mentions: ["6 이하", "6 초과"],
    },
    {
      label: "넷",
      title: "가격이 오르면 어느 한 개가 더 나올까",
      subtitle: "비용은 그대로 (가정)",
      diagram: compare("가격 7", "여섯 개 중",
        ["7 이하", "4·5·6·7"], ["7 초과", "8·9"],
        ["네 개", "팔려는 양"], ["두 개", "생산 보류"]),
      takeaway: "**가격 7**을 받으면 비용이 7인 물건까지 나온다",
      narration: "비용이 7 이하인 네 개는 팔고 7 초과인 두 개는 보류한다. 추가로 나오는 한 개의 비용은 7이다.",
      mentions: ["네 개", "두 개"],
    },
  ],
};

export const MARKET_GAP: ShortExplainerSpec = {
  id: "ec-gap",
  tag: "가격 조정",
  question: "가격이 어느 쪽으로 갈까?",
  scenes: [
    {
      label: "아래",
      title: "5에서 6으로 올리면 부족한 양이 준다",
      subtitle: "한 칸씩 조정 (가정)",
      diagram: compare("수요 − 공급", "부족한 수량",
        ["가격 5", "6 − 2 = 4"], ["가격 6", "5 − 3 = 2"],
        ["네 개 부족", "더 높게 부름"], ["두 개 부족", "아직 더 부름"]),
      takeaway: "**네 개 부족**에서 두 개 부족으로 줄어도 올릴 이유는 남는다",
      narration: "가격 5를 6으로 올리면 사려는 수량이 하나 줄고 팔려는 수량이 하나 는다. 가격 6에서도 다 사지는 못한다.",
      mentions: ["가격 5", "가격 6"],
    },
    {
      label: "위",
      title: "9에서 8로 내리면 남는 양도 준다",
      subtitle: "한 칸씩 조정 (가정)",
      diagram: compare("수요 − 공급", "남는 수량",
        ["가격 9", "2 − 6 = −4"], ["가격 8", "3 − 5 = −2"],
        ["네 개 남음", "깎을 이유"], ["두 개 남음", "더 깎을 이유"]),
      takeaway: "**가격 8**에서도 팔려는 사람이 두 명 더 많다",
      narration: "가격 9에 네 개가 남으니 깎아 판다. 가격 8에서는 사려는 물건은 세 개인데 팔려는 물건은 다섯 개라 아직 두 개가 남는다.",
      mentions: ["가격 9", "가격 8"],
    },
    {
      label: "일치",
      title: "두 수량의 차이가 사라지는 곳",
      subtitle: "한 칸씩 조정 (가정)",
      diagram: compare("가격 7", "수요 − 공급",
        ["낮은 쪽에서", "6 → 7"], ["높은 쪽에서", "8 → 7"],
        ["부족 해소", "4 − 4 = 0"], ["초과 해소", "4 − 4 = 0"]),
      takeaway: "**가격 7**에 네 개씩 만나면 올리거나 내릴 이유가 없다",
      narration: "낮은 쪽에서 올려도 높은 쪽에서 내려도 이 예에서는 7에 도달한다. 가격을 묶어 두면 이런 조정이 막힐 수 있다.",
      mentions: ["낮은 쪽에서", "높은 쪽에서"],
    },
  ],
};

export const TRADE_SCORE: ShortExplainerSpec = {
  id: "ec-score",
  tag: "거래 뒤",
  question: "가격 7은 누구에게 좋을까?",
  scenes: [
    {
      label: "구매",
      title: "네 명은 사고 두 명은 사지 않는다",
      subtitle: "한 사람당 한 개 (가정)",
      diagram: compare("가격 7", "구매 여부",
        ["10·9·8·7", "낼 수 있음"], ["6·5", "한도를 넘음"],
        ["네 명", "한 개씩 산다"], ["두 명", "사지 않는다"]),
      takeaway: "**네 명**이 낸 돈은 같아도 내려고 했던 돈은 다르다",
      narration: "가격 7에 네 명이 사고 두 명은 사지 않는다. 살 뜻이 10까지 있던 사람과 7까지만 있던 사람은 얼마나 다르게 느낄까?",
      mentions: ["네 명", "두 명"],
    },
    {
      label: "판매",
      title: "팔 때도 네 명과 두 명이 갈린다",
      subtitle: "한 사람당 한 개 (가정)",
      diagram: compare("가격 7", "판매 여부",
        ["4·5·6·7", "비용을 회수"], ["8·9", "비용이 더 큼"],
        ["네 명", "한 개씩 판다"], ["두 명", "팔지 않는다"]),
      takeaway: "**네 명**이 받은 돈도 같지만 물건을 만든 비용은 다르다",
      narration: "물건을 판 네 명은 비용을 건질 수 있다. 팔지 않은 두 명은 7을 받아도 손해를 본다.",
      mentions: ["네 명", "두 명"],
    },
    {
      label: "차이",
      title: "첫 거래에서 누가 얼마나 얻을까",
      subtitle: "다음 글의 첫 거래 (가정)",
      diagram: compare("가격 7", "한 개 거래",
        ["최대 금액 10", "사는 쪽"], ["비용 4", "파는 쪽"],
        ["덜 낸 돈", "10 − 7 = 3"], ["받고 남은 돈", "7 − 4 = 3"]),
      takeaway: "첫 거래의 **덜 낸 돈**과 받고 남은 돈부터 센다",
      narration: "사는 쪽은 덜 낸 돈이 3이다. 파는 쪽도 받고 남은 돈이 3이다. 네 건을 다 더하면 시장 전체에서 얼마가 남을까?",
      mentions: ["덜 낸 돈", "받고 남은 돈"],
    },
  ],
};
