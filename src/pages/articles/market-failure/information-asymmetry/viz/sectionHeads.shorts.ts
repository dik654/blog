import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "중고차", role: rule, tone: "base" },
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

export const POOL_AVERAGE: ShortExplainerSpec = {
  id: "ec-pool",
  tag: "차의 품질",
  question: "왜 가격을 하나만 부를까?",
  scenes: [
    {
      label: "차이",
      title: "같은 차를 두 사람이 다르게 평가한다",
      subtitle: "차 여섯 대 중 두 대 (가정)",
      diagram: compare("차를 팔까", "각 차의 가치",
        ["첫째 주인", "2로 평가"], ["여섯째 주인", "12로 평가"],
        ["구매자 3", "거래 이득 1"], ["구매자 18", "거래 이득 6"]),
      takeaway: "**첫째 주인**의 차도 여섯째 주인의 차도 거래하면 이득이다",
      narration: "각 차를 구매자가 1.5배로 본다. 첫째 주인과 여섯째 주인은 서로 다른 가격을 기대한다. 나머지 차도 모두 구매자가 더 높이 평가한다.",
      mentions: ["첫째 주인", "여섯째 주인"],
    },
    {
      label: "말",
      title: "두 사람의 말만 들으면 구별하기 어렵다",
      subtitle: "상태를 주인만 안다 (가정)",
      diagram: compare("설명을 듣자", "어떤 차일까",
        ["첫째의 말", "좋은 차다"], ["여섯째의 말", "좋은 차다"],
        ["첫째 차", "상태를 모름"], ["여섯째 차", "상태를 모름"]),
      takeaway: "**첫째의 말**을 여섯째도 할 수 있다",
      narration: "첫째의 말과 여섯째의 말이 똑같다. 구매자가 겉으로 상태를 알아볼 수 없다면 주인의 말만으로 각각 얼마를 낼지 정하기 어렵다.",
      mentions: ["첫째의 말", "여섯째의 말"],
    },
    {
      label: "제시",
      title: "가격 하나에 누가 응할까?",
      subtitle: "주인의 평가액 기준 (가정)",
      diagram: compare("8을 부름", "누가 나올까",
        ["8 이하", "2, 4, 6, 8"], ["8 초과", "10, 12"],
        ["네 대", "시장에 나옴"], ["두 대", "팔지 않음"]),
      takeaway: "**네 대**의 평균으로 이 가격을 낼지 판단한다",
      narration: "주인이 본 가치가 8 이하인 네 대만 나온다. 8 초과인 두 대는 나오지 않는다. 구매자는 나온 네 대 중에서 한 대를 사게 된다면 얼마까지 낼 만할까?",
      mentions: ["네 대", "두 대"],
    },
  ],
};

export const INFO_OUT: ShortExplainerSpec = {
  id: "ec-info-out",
  tag: "구별의 비용",
  question: "구별만 하면 이득일까?",
  scenes: [
    {
      label: "거래",
      title: "중고차를 다 팔 수 있던 경우와 견준다",
      subtitle: "구매자 평가 1.5배 (가정)",
      diagram: compare("누구에게 팔까", "거래의 이득",
        ["모두 거래", "1부터 6까지"], ["세 대 거래", "1 + 2 + 3"],
        ["총 21", "차마다 가격"], ["총 6", "한 가격만 부름"]),
      takeaway: "**모두 거래**한 경우와 비교하면 이득이 15만큼 줄었다",
      narration: "모두 거래하면 총 21이 남는다. 세 대 거래에서 남은 총 6을 빼면 15다. 구별할 수 없을 때 사라진 세 대가 그만큼의 차이를 만들었다.",
      mentions: ["총 21", "총 6"],
    },
    {
      label: "비용",
      title: "자격증을 따면 생산량도 늘까?",
      subtitle: "능력은 그대로다 (가정)",
      diagram: compare("두 사람 몫", "자격증 비용",
        ["둘 다 안 땀", "9 + 9"], ["한쪽만 땀", "10 + 6"],
        ["합계 18", "취득 비용 0"], ["합계 16", "취득 비용 2"]),
      takeaway: "두 사람을 구별한 뒤 **합계 16**이 남는다",
      narration: "처음 합계 18에서 자격증을 따는 데 2가 든다. 일하는 능력이 그대로이므로 이 비용을 뺀 합계 16이 남는다. 실제 교육이 능력도 바꾼다면 자료가 더 필요하다.",
      mentions: ["합계 18", "합계 16"],
    },
    {
      label: "판단",
      title: "같은 시장에서 두 금액을 구한다",
      subtitle: "두 예의 수를 섞지 않는다",
      diagram: compare("구별할까", "비교할 두 금액",
        ["얻는 몫", "되찾을 거래"], ["드는 비용", "보증이나 자격"],
        ["늘어난 이득", "품질을 알 때"], ["지출", "신호를 보낼 때"]),
      takeaway: "**늘어난 이득**이 드는 비용보다 커야 합계가 늘어난다",
      narration: "늘어난 이득과 드는 비용을 같은 시장에서 구한다. 합계가 늘어도 누구나 이득을 보리라는 보장은 없다. 다음에는 각자의 선택을 더했을 때 무엇을 알 수 있는지 본다.",
      mentions: ["늘어난 이득", "드는 비용"],
    },
  ],
};
