import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "이웃의 피해", role: rule, tone: "base" },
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

export const SMOKE_BOOK: ShortExplainerSpec = {
  id: "ec-smoke-book",
  tag: "두 비용",
  question: "7이 어떻게 9가 될까?",
  scenes: [
    {
      label: "장부",
      title: "한 개를 팔면 얼마가 남을까",
      subtitle: "넷째 거래 (가정)",
      diagram: compare("가격 7", "당사자의 몫",
        ["구매자", "한도 7"], ["판매자", "비용 7"],
        ["이득 0", "7 − 7 = 0"], ["이득 0", "7 − 7 = 0"]),
      takeaway: "**구매자**와 판매자는 모두 본전이다",
      narration: "구매자가 낼 수 있는 돈과 판매자가 쓴 돈이 7로 같다. 가격도 7이면 두 사람은 어느 쪽도 손해를 보지 않는다.",
      mentions: ["구매자", "판매자"],
    },
    {
      label: "옆집",
      title: "거래하지 않은 사람이 피해를 본다",
      subtitle: "매연 피해 2 (가정)",
      diagram: compare("제삼자", "장부의 범위",
        ["판매자", "직접 낸 돈"], ["이웃", "매연을 마심"],
        ["비용 7", "장부에 기록"], ["피해 2", "장부에 미기록"]),
      takeaway: "**이웃**은 거래하지 않아도 비용을 부담한다",
      narration: "판매자가 재료와 시간, 전기에 쓴 돈으로 비용 7을 적었다. 이웃에게 돌아간 피해 2는 어느 쪽 거래 기록에서도 보이지 않는다.",
      mentions: ["판매자", "이웃"],
    },
    {
      label: "전체",
      title: "생산을 그대로 두거나 막으면",
      subtitle: "넷째 거래만 비교 (가정)",
      diagram: compare("넷째 물건", "두 쪽의 손해",
        ["그대로 생산", "7 + 2 = 9"], ["생산 중단", "거래 이득 0 포기"],
        ["손해 2", "7 − 9 = −2"], ["손해 0", "피해 없음"]),
      takeaway: "**생산 중단**으로 잃는 이득이 피해보다 작은지 비교한다",
      narration: "그대로 생산하면 전체 비용이 9인데 사는 사람의 최대 금액은 7이다. 생산 중단으로 잃는 이득은 이번 한 개에서 0이다.",
      mentions: ["그대로 생산", "생산 중단"],
    },
  ],
};

export const SMOKE_LIMIT: ShortExplainerSpec = {
  id: "ec-smoke-limit",
  tag: "한 개씩 비교",
  question: "어디서 부호가 바뀔까?",
  scenes: [
    {
      label: "앞의 둘",
      title: "피해를 세어도 앞의 두 개는 이득이다",
      subtitle: "단위당 피해 2 (가정)",
      diagram: compare("구매자가 낼 돈", "사회 비용",
        ["첫째", "한도 10"], ["둘째", "한도 9"],
        ["비용 6", "10 − 6 = 4"], ["비용 7", "9 − 7 = 2"]),
      takeaway: "**첫째**와 둘째에서 생기는 이득의 합은 6이다",
      narration: "첫째는 장부의 4에 피해 2를 더해 비용 6이다. 둘째도 5에 2를 더해 비용 7이다. 두 개 모두 이득이다.",
      mentions: ["첫째", "둘째"],
    },
    {
      label: "넷째",
      title: "한 개의 손해가 나타나는 곳",
      subtitle: "단위당 피해 2 (가정)",
      diagram: compare("구매자가 낼 돈", "사회 비용",
        ["셋째", "한도 8"], ["넷째", "한도 7"],
        ["비용 8", "8 − 8 = 0"], ["비용 9", "7 − 9 = −2"]),
      takeaway: "**셋째**까지 합이 줄지 않지만 넷째는 2만큼 손해다",
      narration: "셋째의 실제 비용 8은 최대 금액과 같다. 넷째의 실제 비용 9는 최대 금액 7보다 크다.",
      mentions: ["셋째", "넷째"],
    },
    {
      label: "마지막",
      title: "다섯째와 여섯째도 확인한다",
      subtitle: "단위당 피해 2 (가정)",
      diagram: compare("구매자가 낼 돈", "사회 비용",
        ["다섯째", "한도 6"], ["여섯째", "한도 5"],
        ["비용 10", "6 − 10 = −4"], ["비용 11", "5 − 11 = −6"]),
      takeaway: "**다섯째**와 여섯째는 생산자 장부만 보더라도 만들지 않는다",
      narration: "다섯째도 여섯째도 피해를 더하기 전부터 최대 금액이 장부의 비용보다 적었다. 시장에서 더 만든 물건은 한 개다.",
      mentions: ["다섯째", "여섯째"],
    },
  ],
};

export const SMOKE_OPEN: ShortExplainerSpec = {
  id: "ec-smoke-open",
  tag: "두 가지 방법",
  question: "누구와 협상할까?",
  scenes: [
    {
      label: "금액",
      title: "한 개당 얼마가 빠졌는지 안다면",
      subtitle: "실제 피해는 2 (가정)",
      diagram: compare("가격에 반영", "생산자 장부",
        ["2를 부과", "넷째 7 + 2"], ["4를 부과", "셋째 6 + 4"],
        ["세 개 생산", "넷째는 빠짐"], ["두 개 생산", "셋째도 빠짐"]),
      takeaway: "**2를 부과**하려면 피해가 얼마인지 알아야 한다",
      narration: "2를 부과하면 사회 비용을 제대로 센다. 4를 부과하면 밑지지 않을 셋째까지 만들지 않는다. 걷은 돈을 누구에게 돌릴지는 별개다.",
      mentions: ["2를 부과", "4를 부과"],
    },
    {
      label: "상대",
      title: "피해자가 누구인지 안다면",
      subtitle: "협상 비용 0 (가정)",
      diagram: compare("권리 배정", "당사자 협상",
        ["생산자의 권리", "넷째 판매 이득 0"], ["이웃의 권리", "피해 2를 피함"],
        ["이웃이 제안", "0과 2 사이"], ["허락을 못 삼", "2를 내면 손해"]),
      takeaway: "**생산자의 권리**여도 협상이 되면 넷째를 만들지 않는다",
      narration: "생산자에게 권리가 있으면 이웃이 보상금을 제안할 수 있다. 이웃의 권리로 막을 수 있다면 생산자는 돈을 주고 허락을 살 이유가 없다.",
      mentions: ["생산자의 권리", "이웃의 권리"],
    },
    {
      label: "모두에게",
      title: "한 사람에게만 불빛을 주기 어려우면",
      subtitle: "다음 글의 가로등 (가정)",
      diagram: compare("가로등 설치", "함께 누림",
        ["설치 비용", "한 개에 9"], ["불빛", "여러 사람이 누림"],
        ["비용 부담", "누가 얼마나 낼까"], ["전체 이득", "어떻게 더할까"]),
      takeaway: "여럿이 함께 누리는 **불빛**은 각자에게 값을 받기 어렵다",
      narration: "가로등 한 개에 설치 비용 9가 든다. 같은 불빛을 여러 사람이 누릴 때는 한 사람의 금액만으로 몇 개를 세울지 정할 수 있을까?",
      mentions: ["불빛", "비용"],
    },
  ],
};
