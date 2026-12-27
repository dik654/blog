// 장면 1 overview, 장면 2 dispersed, 장면 3 sufficient, 장면 4 three-roles, 장면 5 central-calculation, 장면 6 boundary
import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  zoom: { path: ["1권 시장과 경제", "가격의 역할", "가격 신호"], origin: { x: 66, y: 99 } },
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

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ec-price-signal",
  tag: "가격 신호",
  question: "왜 올랐는지 몰라도 될까?",
  scenes: [
    {
      label: "열두 명",
      title: "두 줄을 모두 볼 수 있는 사람은 누구일까",
      subtitle: "앞 글의 시장 (가정)",
      diagram: compare("열두 명", "각자 한 숫자",
        ["사는 쪽", "최대 금액 6개"], ["파는 쪽", "생산 비용 6개"],
        ["예를 들면", "10까지 낼 사람"], ["다른 한 명", "비용 4인 사람"]),
      takeaway: "열두 명은 각각 자기 금액만 안다. **사는 쪽**도 파는 쪽도 마찬가지다",
      narration: "사는 쪽과 파는 쪽이 한 개씩 거래한다. 10까지 내려는 사람이 누구인지, 비용 4인 사람이 누구인지 두 줄을 다 아는 사람은 없다.",
      mentions: ["사는 쪽", "파는 쪽"],
    },
    {
      label: "흩어진 값",
      title: "어느 숫자부터 다시 물어야 할까",
      subtitle: "금액에 영향을 주는 사정",
      diagram: compare("오늘의 사정", "한곳에 없음",
        ["구매자", "포기할 다른 일"], ["판매자", "남은 재고와 설비"],
        ["최대 금액", "사정에 따라 변함"], ["생산 비용", "사정에 따라 변함"]),
      takeaway: "**구매자**와 판매자의 사정은 자료로 모이기 전에도 바뀐다",
      narration: "구매자는 그 돈을 다른 곳에 썼을 때 얻을 것과 견준다. 판매자는 오늘 남은 재고와 이번 주 설비 사정에 맞춰 계산한다.",
      mentions: ["구매자", "판매자"],
    },
    {
      label: "가격 8",
      title: "비용이 2씩 늘었지만 사는 쪽은 모른다",
      subtitle: "생산 비용만 변한 경우 (가정)",
      diagram: compare("가격 7 → 8", "새 가격과 비교",
        ["한도 8", "8 ≥ 8"], ["한도 7", "7 < 8"],
        ["구매 유지", "8까지 내는 사람"], ["구매 중단", "7까지 내는 사람"]),
      takeaway: "한 사람이 빠져 **가격 8**에 세 개가 거래된다",
      narration: "한도 8인 사람은 가격이 8이 되어도 산다. 한도 7인 사람은 전에는 샀지만 이제 사지 않는다. 각자 비용 변화를 몰라도 결정이 달라졌다.",
      mentions: ["한도 8", "한도 7"],
    },
    {
      label: "세 역할",
      title: "재료를 아끼라는 말만 들었을 때와 비교한다",
      subtitle: "알림과 가격의 차이",
      diagram: compare("재료가 귀함", "따를 이유",
        ["소식만 전달", "절약 몫은 남에게"], ["가격 인상", "안 아끼면 더 냄"],
        ["정보만 전달", "아낄 이유가 약함"], ["행동과 배분", "8을 낼 셋이 구입"]),
      takeaway: "**가격 인상**은 소식도 전하고 아낄 이유도 주며 물건도 나눈다",
      narration: "소식만 전달받고 아낀 몫마저 남에게 돌아가면 행동이 바뀌지 않을 수 있다. 가격 인상은 자기 지출과 누가 물건을 가져가는지를 바꾼다.",
      mentions: ["소식만 전달", "가격 인상"],
    },
    {
      label: "시차",
      title: "예전 비용으로 네 건을 골랐다면",
      subtitle: "자료를 모은 뒤 변화 (가정)",
      diagram: compare("비용 2 상승", "같은 새 비용",
        ["예전 자료", "네 건 선택"], ["새 가격 8", "세 건 선택"],
        ["총잉여 4", "4 + 2 + 0 − 2"], ["총잉여 6", "4 + 2 + 0"]),
      takeaway: "**예전 자료**를 쓰면 넷째 거래의 손해 2를 놓친다",
      narration: "예전 자료로 고른 네 건의 실제 이득은 총잉여 4다. 새 가격 8에 거래한 세 건에서는 총잉여 6을 얻는다. 다시 자료를 모으면 결과도 같아질 수 있다.",
      mentions: ["총잉여 4", "총잉여 6"],
    },
    {
      label: "다음 비용",
      title: "거래 바깥에서 다른 사람이 손해를 본다면",
      subtitle: "다음 장의 가정",
      diagram: compare("한 개 생산", "보이는 비용",
        ["파는 사람", "자기 비용 7"], ["이웃", "피해 2"],
        ["장부에 쓴 값", "7"], ["함께 센 값", "7 + 2 = 9"]),
      takeaway: "**이웃**의 피해가 빠지면 자기 비용만 보는 계산이 달라진다",
      narration: "파는 사람은 자기 비용 7을 적었다. 이웃이 입는 피해 2까지 세면 한 개를 만드는 데 드는 값은 9다. 다음 장은 이렇게 가격에 빠진 비용에서 시작한다.",
      mentions: ["파는 사람", "이웃"],
    },
  ],
};
