import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "가격 신호", role: rule, tone: "base" },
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

export const PRICE_LOCAL: ShortExplainerSpec = {
  id: "ec-local",
  tag: "흩어진 정보",
  question: "누가 숫자를 알고 있을까?",
  scenes: [
    {
      label: "한도",
      title: "같은 돈을 두 곳 중 하나에 쓴다",
      subtitle: "사는 사람의 사정",
      diagram: compare("자기 돈", "어디에 쓸까",
        ["지금 살 물건", "이것을 얻음"], ["다른 용도", "대신 얻을 것"],
        ["최대 금액", "내려고 하는 한도"], ["포기한 기회", "한도에 영향"]),
      takeaway: "자기 돈의 **다른 용도**가 바뀌면 최대 금액도 달라질 수 있다",
      narration: "지금 살 물건을 고르면 다른 용도에 돈을 못 쓴다. 얼마까지 낼지 정할 때는 그 돈으로 얻을 수 있었던 다른 것도 따진다.",
      mentions: ["다른 용도", "최대 금액"],
    },
    {
      label: "비용",
      title: "한 개 더 만드는 데 드는 비용을 알려면",
      subtitle: "파는 사람의 사정",
      diagram: compare("가게의 상황", "한 개의 비용",
        ["오늘", "재료가 남은 양"], ["이번 주", "설비 여유"],
        ["남은 재고", "재료 사용에 영향"], ["설비 사용", "생산 비용에 영향"]),
      takeaway: "**남은 재고**와 설비 사정을 아는 사람은 현장의 판매자다",
      narration: "오늘 남은 재고가 얼마인지, 이번 주 설비를 얼마나 더 쓸 수 있는지는 그 가게가 먼저 안다. 어제 옆 가게에서 받은 가격도 비교할 수 있다.",
      mentions: ["오늘", "이번 주"],
    },
    {
      label: "기록",
      title: "열두 숫자를 모두 적으려면",
      subtitle: "앞 글의 두 줄 (가정)",
      diagram: compare("여섯 명씩", "조사해야 할 값",
        ["사는 사람", "여섯 명"], ["파는 사람", "여섯 명"],
        ["최대 금액", "각자 하나씩 6개"], ["생산 비용", "각자 하나씩 6개"]),
      takeaway: "**최대 금액**과 생산 비용을 모두 모으기 전에 달라질 수도 있다",
      narration: "사는 사람에게 여섯 숫자를, 파는 사람에게 여섯 숫자를 받아야 한다. 모두가 자기 숫자를 미리 적어 뒀다는 보장도 없다.",
      mentions: ["사는 사람", "파는 사람"],
    },
  ],
};

export const PRICE_ROLES: ShortExplainerSpec = {
  id: "ec-roles",
  tag: "한 가격의 역할",
  question: "가격은 누구를 움직일까?",
  scenes: [
    {
      label: "정보",
      title: "가격이 올랐다는 소식이 전해진다",
      subtitle: "같은 시장 (가정)",
      diagram: compare("가격 7 → 8", "전해진 정보",
        ["사는 사람", "가격 8을 봄"], ["파는 사람", "비용이 2씩 오름"],
        ["아는 것", "가격이 1 오름"], ["판매자의 사정", "구매자는 모름"]),
      takeaway: "**사는 사람**은 가격 변화만 보고 그 원인까지 알 수는 없다",
      narration: "사는 사람은 가격이 7에서 8로 올랐다는 것을 안다. 파는 사람의 비용이 얼마나 올랐는지까지 가격에 적혀 있지는 않다.",
      mentions: ["사는 사람", "파는 사람"],
    },
    {
      label: "유인",
      title: "재료를 아끼면 누구에게 이득일까",
      subtitle: "절약에 따르는 몫",
      diagram: compare("재료가 귀함", "아낄 이유",
        ["소식만 들음", "절약 몫은 남에게"], ["가격 인상", "내가 더 냄"],
        ["이득이 남에게", "그냥 쓸 수 있음"], ["내가 아낀 돈", "덜 쓸 이유가 생김"]),
      takeaway: "**가격 인상**으로 내가 더 내야 하면 재료를 아낄 이유가 생긴다",
      narration: "소식만 들었는데 절약한 몫이 남에게 간다면 행동할 이유가 약하다. 가격 인상으로 내 지출이 늘어난다면 같은 소식에도 다르게 반응할 수 있다.",
      mentions: ["내가", "남에게"],
    },
    {
      label: "배분",
      title: "누가 물건 세 개를 가져갈까",
      subtitle: "가격이 8일 때 (가정)",
      diagram: compare("세 개 거래", "각자의 한도",
        ["8 이상", "10·9·8"], ["8 미만", "7·6·5"],
        ["세 명이 구입", "가격을 낼 수 있음"], ["세 명은 보류", "자기 한도를 넘음"]),
      takeaway: "**8 이상** 낼 수 있는 세 명에게 돌아가지만 공정성은 따로 따진다",
      narration: "8 이상을 낼 의사가 있는 사람과 8 미만의 금액을 한도로 정한 사람이 갈린다. 그 한도에는 얼마나 원하는지와 얼마를 낼 수 있는지가 함께 반영된다.",
      mentions: ["8 이상", "8 미만"],
    },
  ],
};

export const PRICE_OUTSIDE: ShortExplainerSpec = {
  id: "ec-outside",
  tag: "빠진 비용",
  question: "가격만 보면 놓치는 것은?",
  scenes: [
    {
      label: "안에서",
      title: "자기 비용이 달라지면 새 가격을 본다",
      subtitle: "앞의 시장 (가정)",
      diagram: compare("비용 2 상승", "두 줄 안에서",
        ["가격 7", "처음 거래"], ["가격 8", "비용이 오른 뒤"],
        ["네 건", "살 사람 넷"], ["세 건", "살 사람 셋"]),
      takeaway: "**가격 8**이 되자 7까지만 내려던 한 명이 빠졌다",
      narration: "가격 7이면 네 건, 가격 8이면 세 건이 거래된다. 판매자가 부담하는 비용의 변화는 가격을 통해 사는 사람의 결정에도 영향을 줬다.",
      mentions: ["가격 7", "가격 8"],
    },
    {
      label: "바깥에서",
      title: "비용을 내는 사람이 거래에 없다면",
      subtitle: "판단의 전제 점검",
      diagram: compare("한 개 생산", "누가 부담할까",
        ["거래 당사자", "자기 비용을 앎"], ["다른 사람", "피해를 떠안음"],
        ["반영된 비용", "당사자가 따짐"], ["빠진 비용", "가격에 안 들어감"]),
      takeaway: "**거래 당사자**가 다른 사람에게 넘긴 비용은 자기 장부에 없다",
      narration: "거래 당사자가 물건을 한 개 만들 때 다른 사람도 손해를 볼 수 있다. 그 피해가 가격에 담기지 않으면 자기 비용만 견준 결과가 달라진다.",
      mentions: ["거래 당사자", "다른 사람"],
    },
    {
      label: "이웃",
      title: "가격에 빠진 비용을 다시 더한다",
      subtitle: "다음 장의 첫 사례 (가정)",
      diagram: compare("한 개 생산", "두 비용 합산",
        ["생산자", "자기 비용 7"], ["이웃", "피해 2"],
        ["개인 비용", "7"], ["사회 비용", "7 + 2 = 9"]),
      takeaway: "**이웃**의 피해 2까지 넣으면 한 개를 만드는 비용은 9다",
      narration: "생산자에게 드는 비용 7과 이웃이 떠안는 피해 2를 나란히 보자. 다음 장에서는 두 값을 함께 세면 거래량이 어떻게 달라질지 살핀다.",
      mentions: ["생산자", "이웃"],
    },
  ],
};
