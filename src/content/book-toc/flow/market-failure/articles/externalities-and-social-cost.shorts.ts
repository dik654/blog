// 장면 1 overview, 장면 2 two-costs, 장면 3 overproduction, 장면 4 pricing-in, 장면 5 bargaining, 장면 6 boundary
import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  zoom: { path: ["1권 시장과 경제", "빠진 비용", "이웃의 피해"], origin: { x: 222, y: 25 } },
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

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ec-smoke",
  tag: "이웃의 피해",
  question: "네 번째도 만들까?",
  scenes: [
    {
      label: "매연",
      title: "넷째 거래가 이웃에게 남긴 것",
      subtitle: "앞 글과 같은 시장 (가정)",
      diagram: compare("넷째 물건", "누가 부담할까",
        ["생산자", "가격 7과 비용 7"], ["옆 가게", "매연을 마심"],
        ["장부의 이득", "7 − 7 = 0"], ["피해 2", "거래 밖의 손해"]),
      takeaway: "**생산자**는 본전이지만 옆 가게가 입은 피해 2가 남는다",
      narration: "넷째 물건에 구매자는 7까지 내고 생산자도 7을 쓴다. 두 사람의 거래만 보면 이득이 0이다. 옆 가게에는 어떤 일이 생겼을까?",
      mentions: ["생산자", "옆 가게"],
    },
    {
      label: "장부",
      title: "빠진 비용을 더해 두 기준을 견준다",
      subtitle: "한 개의 피해 2 (가정)",
      diagram: compare("최대 금액 7", "두 가지 비용",
        ["생산자 장부", "재료와 시간 등"], ["사회 전체", "장부에 피해 2 추가"],
        ["비용 7", "7 − 7 = 0"], ["비용 9", "7 − 9 = −2"]),
      takeaway: "**사회 전체**에서 보면 넷째는 2만큼 손해다",
      narration: "생산자 장부의 비용 7에 이웃이 입은 피해 2를 더하면 실제 비용 9가 나온다. 같은 물건의 최대 금액은 여전히 7이다.",
      mentions: ["비용 7", "비용 9"],
    },
    {
      label: "수량",
      title: "셋째까지 만든 뒤 멈췄다면",
      subtitle: "피해까지 센 누적 이득 (가정)",
      diagram: compare("이득의 합", "한 개의 차이",
        ["셋째까지", "4 + 2 + 0"], ["넷째까지", "4 + 2 + 0 − 2"],
        ["총잉여 6", "최대 유지"], ["총잉여 4", "2만큼 감소"]),
      takeaway: "**셋째까지** 만들고 멈추면 이웃의 피해를 셌을 때 이득이 더 크다",
      narration: "셋째까지 계산한 총잉여 6에서 넷째가 2를 빼앗는다. 넷째까지 만들면 총잉여 4가 남는다. 첫 세 개까지 막을 필요는 없다.",
      mentions: ["총잉여 6", "총잉여 4"],
    },
    {
      label: "부담",
      title: "생산자가 2를 더 내면 가격도 바뀐다",
      subtitle: "한 개당 같은 액수 (가정)",
      diagram: compare("장부를 수정", "시장 반응",
        ["부담 전", "비용 4부터 9"], ["2씩 더 냄", "비용 6부터 11"],
        ["가격 7", "네 개 생산"], ["가격 8", "세 개 생산"]),
      takeaway: "**가격 8**에는 넷째를 만들려던 사람이 물러난다",
      narration: "부담 전에는 가격 7을 받고도 네 개를 만들었다. 한 개에 2를 더 내면 넷째 비용이 9다. 가격 8로는 이를 건질 수 없다.",
      mentions: ["가격 7", "가격 8"],
    },
    {
      label: "협상",
      title: "넷째를 막으면 이웃은 2를 아낀다",
      subtitle: "생산자에게 권리 (가정)",
      diagram: compare("막을 이득 2", "협상 비용",
        ["비용 0", "돈을 제안"], ["비용 3", "이득 2를 넘음"],
        ["셋에서 멈춤", "이웃이 보상"], ["넷째도 생산", "협상 포기"]),
      takeaway: "**비용 3**을 들여 2를 아낄 이유는 없다",
      narration: "비용 0이면 이웃이 0과 2 사이에서 보상하면 된다. 비용 3이 들면 그만한 이득이 없어 협상하기 어렵다.",
      mentions: ["비용 0", "비용 3"],
    },
    {
      label: "상대",
      title: "두 방법에 각각 필요한 정보는 무엇일까",
      subtitle: "다음 글로 가는 조건",
      diagram: compare("이웃의 사정", "풀어야 할 일",
        ["가격에 반영", "피해액을 확인"], ["당사자 협상", "상대를 확인"],
        ["피해액 모름", "얼마를 더할까"], ["상대 모름", "누구와 약속할까"]),
      takeaway: "**피해액과 상대**를 둘 다 모르면 두 방법 모두 어려워진다",
      narration: "가격에 반영하려면 얼마가 빠졌는지 알아야 한다. 당사자 협상을 하려면 상대를 찾을 수 있어야 한다. 가로등처럼 여러 사람이 함께 누린다면 어떻게 할까?",
      mentions: ["가격에 반영", "당사자 협상"],
    },
  ],
};
