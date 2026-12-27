// 장면 1 overview, 장면 2 pooling, 장면 3 unravelling, 장면 4 signaling, 장면 5 hidden-action, 장면 6 boundary
import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  zoom: { path: ["1권 시장과 경제", "빠진 비용", "중고차"], origin: { x: 66, y: 99 } },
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

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ec-lemons",
  tag: "중고차",
  question: "좋은 차는 왜 안 나올까?",
  scenes: [
    {
      label: "평균",
      title: "네 대가 나와도 사지 않는 이유",
      subtitle: "차를 구별할 수 없다 (가정)",
      diagram: compare("8을 부른다", "차 네 대",
        ["판매자 평가", "2, 4, 6, 8"], ["구매자 평가", "3, 6, 9, 12"],
        ["평균 5", "주인들의 가치"], ["평균 7.5", "가격 8보다 낮음"]),
      takeaway: "**평균 7.5**인 차에 8을 내지는 않는다",
      narration: "판매자 평가가 8 이하면 그 차가 나온다. 네 대를 구매자가 각각 1.5배로 쳐도 어느 차인지 모른다. 평균 5의 1.5배인 7.5만큼만 낼 생각이다.",
      mentions: ["평균 5", "평균 7.5"],
    },
    {
      label: "구별",
      title: "여섯 대의 상태를 알 수 있다면",
      subtitle: "판매자만 아는 품질 (가정)",
      diagram: compare("차 한 대", "무엇을 알까",
        ["구별할 때", "차마다 따로 평가"], ["모를 때", "좋다는 말만 들음"],
        ["이득 21", "여섯 대 다 거래"], ["가격 하나", "평균을 기준으로"]),
      takeaway: "각 차를 **구별할 때**는 여섯 대를 다 거래할 이유가 있다",
      narration: "구별할 때는 한 대마다 1에서 6까지 이득이 생겨 합치면 이득 21이다. 모를 때는 누구나 똑같이 좋다고 말할 수 있다. 그러니 가격 하나만 부른다.",
      mentions: ["이득 21", "가격 하나"],
    },
    {
      label: "세 대",
      title: "가격을 낮추자 세 대가 남는다",
      subtitle: "구매자 평가 1.5배 (가정)",
      diagram: compare("가격을 낮춤", "차가 달라짐",
        ["가격 6", "세 대가 나옴"], ["빠진 세 대", "8, 10, 12"],
        ["평균 6", "손해 없이 거래"], ["잃은 이득", "4 + 5 + 6"]),
      takeaway: "**가격 6**에 사라진 좋은 차 세 대에서 얻을 수 있던 이득은 15다",
      narration: "가격 6이면 구매자는 3, 6, 9로 보는 차를 만난다. 평균 6이니 산다. 빠진 세 대는 모두 거래했더라면 합쳐서 15만큼 이득이다.",
      mentions: ["가격 6", "평균 6"],
    },
    {
      label: "신호",
      title: "취득 비용이 다르면 둘을 구별할 수 있다",
      subtitle: "자격증 두 단위 (가정)",
      diagram: compare("자격증을 딸까", "다른 예로 이동",
        ["비용 2", "12 − 2 = 10"], ["비용 8", "12 − 8 = 4"],
        ["취득", "10이 6보다 큼"], ["포기", "4가 6보다 작음"]),
      takeaway: "**비용 2**가 드는 쪽만 자격증을 딴다",
      narration: "자격증을 따면 12, 없으면 6을 받는다. 비용 2가 드는 사람에게 10이 남는다. 비용 8이 드는 사람은 4만 남으니 포기한다. 일하는 능력 자체는 그대로다.",
      mentions: ["비용 2", "비용 8"],
    },
    {
      label: "계약 뒤",
      title: "사고 손해를 누가 부담할까?",
      subtitle: "사고 손해 100 (가정)",
      diagram: compare("조심할까", "다른 예로 이동",
        ["전액 보상", "조심하면 10"], ["본인 부담 60", "조심하면 16"],
        ["그냥 둔다", "조심 안 하면 0"], ["조심한다", "안 하면 18"]),
      takeaway: "**본인 부담 60**이면 16이 18보다 작아 조심한다",
      narration: "보험료를 빼고 따진다. 조심하는 데 10을 쓰면 사고 확률이 0.3에서 0.1로 내려간다. 전액 보상하면 사고 손해를 본인이 안 낸다. 본인 부담 60이면 조심해서 2를 아낀다.",
      mentions: ["전액 보상", "본인 부담 60"],
    },
    {
      label: "비용",
      title: "두 사례에서 각각 무엇이 줄었을까?",
      subtitle: "시장마다 다른 비용 (가정)",
      diagram: compare("전체를 볼 때", "시장에 빠진 몫",
        ["차의 품질", "구별하지 못함"], ["자격증", "구별에 성공"],
        ["거래 이득", "15를 놓침"], ["남은 몫", "18에서 16"]),
      takeaway: "**거래 이득**을 놓칠 수도 있고 구별하는 데 비용을 쓸 수도 있다",
      narration: "차의 품질을 몰라 놓친 15와 자격증에 쓴 2는 다른 시장에서 나온 수다. 같은 시장에서 이득을 얼마나 되찾고 비용이 얼마나 드는지 따져야 한다.",
      mentions: ["차의 품질", "자격증"],
    },
  ],
};
