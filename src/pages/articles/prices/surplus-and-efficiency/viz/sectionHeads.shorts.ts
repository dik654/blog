import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "거래 이득", role: rule, tone: "base" },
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

export const SURPLUS_SPLIT: ShortExplainerSpec = {
  id: "ec-split",
  tag: "두 잉여",
  question: "어디에서 7을 뺄까?",
  scenes: [
    {
      label: "구매",
      title: "살 때는 내려고 했던 금액에서 7을 뺀다",
      subtitle: "네 사람씩 거래 (가정)",
      diagram: compare("가격 7", "사는 쪽 몫",
        ["앞 두 명", "10과 9"], ["뒤 두 명", "8과 7"],
        ["3과 2", "합계 5"], ["1과 0", "합계 1"]),
      takeaway: "**앞 두 명**의 5와 뒤 두 명의 1을 더한 6이 소비자잉여다",
      narration: "앞 두 명은 10과 9까지 낼 뜻이 있었다. 실제로는 7씩 냈다. 뒤 두 명도 8과 7에서 각각 7을 빼면 된다.",
      mentions: ["앞 두 명", "뒤 두 명"],
    },
    {
      label: "판매",
      title: "팔 때는 받은 7에서 비용을 뺀다",
      subtitle: "네 사람씩 거래 (가정)",
      diagram: compare("가격 7", "파는 쪽 몫",
        ["앞 두 명", "비용 4와 5"], ["뒤 두 명", "비용 6과 7"],
        ["3과 2", "합계 5"], ["1과 0", "합계 1"]),
      takeaway: "**앞 두 명**의 5와 뒤 두 명의 1을 더한 6이 생산자잉여다",
      narration: "앞 두 명은 7을 받고 비용 4와 5를 각각 뺀다. 뒤 두 명도 받은 7에서 비용 6과 7을 각각 빼면 된다.",
      mentions: ["앞 두 명", "뒤 두 명"],
    },
    {
      label: "넷째",
      title: "잉여가 0인 사람도 거래에 넣는다",
      subtitle: "같은 금액이면 거래 (가정)",
      diagram: compare("마지막 한 건", "두 몫의 합",
        ["사는 쪽", "최대 금액 7"], ["파는 쪽", "비용 7"],
        ["덜 낸 돈", "7 − 7 = 0"], ["더 받은 돈", "7 − 7 = 0"]),
      takeaway: "**마지막 한 건**으로 더 남는 이득은 0이다",
      narration: "사는 쪽은 최대 금액을 모두 내고 파는 쪽은 비용만 건진다. 이 한 건은 하든 안 하든 총잉여가 같다.",
      mentions: ["사는 쪽", "파는 쪽"],
    },
  ],
};

export const SURPLUS_SUM: ShortExplainerSpec = {
  id: "ec-sum",
  tag: "총잉여",
  question: "어디에서 합이 줄까?",
  scenes: [
    {
      label: "상쇄",
      title: "한 쌍 안에서 가격 7을 더하고 뺀다",
      subtitle: "첫 거래 (가정)",
      diagram: compare("최대 10과 비용 4", "한 쌍의 합",
        ["따로 계산", "10 − 7과 7 − 4"], ["한 번에 계산", "10 − 4"],
        ["두 몫의 합", "3 + 3 = 6"], ["금액 차이", "6"]),
      takeaway: "**따로 계산**해도 한 번에 계산해도 첫 거래에서 6이 남는다",
      narration: "따로 계산하면 한쪽에서 7을 뺀 뒤 다른 쪽에서 7을 더한다. 한 번에 계산할 때는 최대 금액에서 비용만 빼도 같은 합이 나온다.",
      mentions: ["따로 계산", "한 번에 계산"],
    },
    {
      label: "동률",
      title: "거래 한 건을 더해도 그대로인 합",
      subtitle: "셋째와 넷째 (가정)",
      diagram: compare("둘까지 10", "누적 값",
        ["셋째", "8 − 6 = 2"], ["넷째", "7 − 7 = 0"],
        ["세 건의 합", "10 + 2 = 12"], ["네 건의 합", "12 + 0 = 12"]),
      takeaway: "**넷째**는 0을 보태므로 최대인 합 12를 유지한다",
      narration: "셋째에서 2가 더해져 합은 12다. 넷째에서도 합은 그대로다. 여기서는 차이가 0인 거래까지 포함해 네 건을 택한다.",
      mentions: ["셋째", "넷째"],
    },
    {
      label: "이후",
      title: "비용이 더 큰 쌍까지 거래한다면",
      subtitle: "다섯째와 여섯째 (가정)",
      diagram: compare("넷까지 12", "누적 값",
        ["다섯째", "6 − 8 = −2"], ["여섯째", "5 − 9 = −4"],
        ["다섯 건의 합", "12 − 2 = 10"], ["여섯 건의 합", "10 − 4 = 6"]),
      takeaway: "**다섯째**부터는 거래를 더할수록 이득이 줄어든다",
      narration: "다섯째는 살 사람이 내려고 한 최대 금액보다 비용이 2만큼 높다. 여섯째는 차이가 더 커서 4만큼 손해다.",
      mentions: ["다섯째", "여섯째"],
    },
  ],
};

export const SURPLUS_FAIR: ShortExplainerSpec = {
  id: "ec-shares",
  tag: "이득의 분배",
  question: "합이 같으면 공정할까?",
  scenes: [
    {
      label: "반반",
      title: "처음에 얻은 12를 펼쳐 본다",
      subtitle: "가격 7에 네 건 (가정)",
      diagram: compare("처음 두 몫", "6 + 6 = 12",
        ["사는 사람", "3·2·1·0"], ["파는 사람", "3·2·1·0"],
        ["산 쪽의 합", "6"], ["판 쪽의 합", "6"]),
      takeaway: "**산 쪽의 합**과 판 쪽의 합은 6씩이다",
      narration: "산 쪽의 합과 판 쪽의 합이 같은 것은 두 줄의 모양이 대칭인 예를 골랐기 때문이다. 같은 쪽 안에서도 각자 얻은 몫은 다르다.",
      mentions: ["산 쪽의 합", "판 쪽의 합"],
    },
    {
      label: "한쪽씩",
      title: "12를 한쪽에 몰아준다고 하자",
      subtitle: "분배만 바꾼 가정",
      diagram: compare("같은 12", "몫의 차이",
        ["모두 산 쪽에", "12와 0"], ["모두 판 쪽에", "0과 12"],
        ["전체 합계", "12 + 0 = 12"], ["전체 합계", "0 + 12 = 12"]),
      takeaway: "**전체 합계**가 같아도 이득을 얻은 사람은 완전히 달라진다",
      narration: "모두 산 쪽에 줘도, 모두 판 쪽에 줘도 합은 같다. 이 계산만으로 어느 쪽이 공정한지 정할 수 없다.",
      mentions: ["모두 산 쪽에", "모두 판 쪽에"],
    },
    {
      label: "무게",
      title: "누구에게 가든 1만 원을 똑같이 센다",
      subtitle: "합산에 필요한 가정",
      diagram: compare("같은 금액", "무게를 같게",
        ["첫 사람", "1만 원"], ["다른 사람", "1만 원"],
        ["합산할 때", "1만 원을 더함"], ["합산할 때", "1만 원을 더함"]),
      takeaway: "**1만 원**을 더하는 계산에는 각자의 지불 능력 차이가 드러나지 않는다",
      narration: "첫 사람과 다른 사람에게 1만 원의 무게가 같다고 둔다. 최대 금액에 물건을 원하는 정도와 돈을 낼 능력이 함께 반영된다는 점도 기억해야 한다.",
      mentions: ["첫 사람", "다른 사람"],
    },
  ],
};

export const SURPLUS_INFO: ShortExplainerSpec = {
  id: "ec-signals",
  tag: "가격의 정보",
  question: "누가 두 줄을 다 알까?",
  scenes: [
    {
      label: "알 때",
      title: "최대 금액과 비용을 모두 적어 본다",
      subtitle: "네 개 거래 (가정)",
      diagram: compare("계산하는 사람", "총잉여",
        ["최대 금액", "10·9·8·7"], ["생산 비용", "4·5·6·7"],
        ["금액 합", "34"], ["비용 합", "22"]),
      takeaway: "**최대 금액** 합에서 생산 비용 합을 빼면 34 − 22 = 12다",
      narration: "앞에서는 최대 금액과 생산 비용을 이미 알고 있어서 네 건의 이득을 더할 수 있었다. 거래할 때도 모두가 두 줄을 알아야 할까?",
      mentions: ["최대 금액", "생산 비용"],
    },
    {
      label: "살 때",
      title: "사는 사람 두 명에게는 7만 알려 준다",
      subtitle: "가격과 자기 한도 (가정)",
      diagram: compare("가격 7", "구매 여부",
        ["최대 금액 8", "8 ≥ 7"], ["최대 금액 6", "6 < 7"],
        ["구매", "한 개"], ["보류", "사지 않음"]),
      takeaway: "**최대 금액 8**인 사람만 사려고 한다",
      narration: "최대 금액 8인 사람과 최대 금액 6인 사람은 서로의 금액을 몰라도 자기 한도를 가격과 비교할 수 있다.",
      mentions: ["최대 금액 8", "최대 금액 6"],
    },
    {
      label: "팔 때",
      title: "파는 사람도 각자 비용만 대조한다",
      subtitle: "다음 글의 출발점 (가정)",
      diagram: compare("가격 7", "판매 여부",
        ["비용 6", "6 ≤ 7"], ["비용 8", "8 > 7"],
        ["판매", "한 개"], ["보류", "팔지 않음"]),
      takeaway: "**비용 6**인 사람만 팔려고 한다. 가격은 어디서 왔을까?",
      narration: "비용 6인 사람은 팔고 비용 8인 사람은 팔지 않는다. 서로의 사정을 모르는 사람들이 어떻게 가격 하나로 거래할 수 있는지 다음 글에서 살핀다.",
      mentions: ["비용 6", "비용 8"],
    },
  ],
};
