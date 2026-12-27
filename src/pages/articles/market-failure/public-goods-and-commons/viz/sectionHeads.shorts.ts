import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "가로등", role: rule, tone: "base" },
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

export const LAMP_ADD: ShortExplainerSpec = {
  id: "ec-lamp-add",
  tag: "세로 합",
  question: "세 사람의 몫을 더할까?",
  scenes: [
    {
      label: "기준",
      title: "빵과 가로등은 무엇이 다를까",
      subtitle: "누가 쓰는지 먼저 본다",
      diagram: compare("한 개의 쓰임", "함께 쓰는가",
        ["빵 한 개", "한 사람이 먹음"], ["가로등 한 개", "세 사람이 누림"],
        ["한 사람의 몫", "빵값과 비교"], ["세 사람의 몫", "설치비와 비교"]),
      takeaway: "**가로등 한 개**에서는 같은 불빛을 누릴 사람들의 몫을 합친다",
      narration: "빵 한 개를 한 사람이 먹으면 다음 사람에게는 빵이 하나 더 필요하다. 가로등 한 개를 가가 본다고 나와 다가 볼 불빛이 줄지는 않는다.",
      mentions: ["빵 한 개", "가로등 한 개"],
    },
    {
      label: "이득",
      title: "한 개 더할 때 9보다 큰 두 경우",
      subtitle: "설치비 9 (가정)",
      diagram: compare("처음 두 개", "전체 이득",
        ["첫째", "6 + 4 + 2 = 12"], ["둘째", "5 + 3 + 2 = 10"],
        ["순이득 3", "12 − 9"], ["순이득 1", "10 − 9"]),
      takeaway: "**첫째**와 둘째를 세우면 22를 얻고 18을 써서 4가 남는다",
      narration: "첫째를 세우면 순이득 3을 얻는다. 둘째는 각자 얻는 금액이 줄거나 그대로여도 더해 보면 순이득 1이 남는다.",
      mentions: ["순이득 3", "순이득 1"],
    },
    {
      label: "손해",
      title: "셋째부터 합이 비용보다 작다",
      subtitle: "설치비 9 (가정)",
      diagram: compare("추가 두 개", "전체 이득",
        ["셋째", "4 + 2 + 1 = 7"], ["넷째", "3 + 1 + 1 = 5"],
        ["손해 2", "7 − 9 = −2"], ["손해 4", "5 − 9 = −4"]),
      takeaway: "여럿이 같이 써도 **셋째**와 넷째는 세울수록 손해다",
      narration: "셋째의 가치를 합쳐도 7이라 2가 모자란다. 넷째는 5라 4가 모자란다. 함께 쓰는 물건이라고 해서 많을수록 좋은 것은 아니다.",
      mentions: ["셋째", "넷째"],
    },
  ],
};

export const LAMP_DECIDE: ShortExplainerSpec = {
  id: "ec-lamp-decide",
  tag: "수량과 규칙",
  question: "요금만 정하면 끝날까?",
  scenes: [
    {
      label: "합계",
      title: "설치비와 가장 많이 걷을 수 있는 돈",
      subtitle: "가로등 두 개 (가정)",
      diagram: compare("두 개 설치", "모두 같은 요금",
        ["총가치 22", "11 + 7 + 4"], ["최대 수입 14", "요금 7에 두 명"],
        ["설치비 18", "4만큼 이득"], ["모자란 돈 4", "14 − 18 = −4"]),
      takeaway: "**총가치 22**가 설치비를 넘어도 한 요금으로는 18을 못 걷는다",
      narration: "세 사람이 얻는 총가치 22를 안다고 하자. 모두에게 같은 요금을 부과하면 최대 수입 14다. 각자 얼마를 얻을지 정확히 물어볼 수 있을까?",
      mentions: ["총가치 22", "최대 수입 14"],
    },
    {
      label: "배분",
      title: "설치비가 14로 줄었다면",
      subtitle: "요금 7 (가정)",
      diagram: compare("요금으로 충당", "누가 쓰나",
        ["가와 나", "11과 7"], ["다의 몫", "4"],
        ["두 명이 냄", "7 × 2 = 14"], ["한 명이 빠짐", "추가 비용 0"]),
      takeaway: "**추가 비용 0**인데도 다는 7을 낼 이유가 없어 빠진다",
      narration: "가와 나는 7을 내고 불빛을 누릴 수 있다. 다가 함께 누려도 비용은 늘지 않지만 다가 얻는 가치는 4뿐이다.",
      mentions: ["가와 나", "추가 비용 0"],
    },
    {
      label: "다음 물건",
      title: "누가 어떤 정보를 숨길 수 있을까",
      subtitle: "다음 글로 넘어가는 질문",
      diagram: compare("답을 물을 때", "한쪽만 아는 것",
        ["가로등", "누릴 사람에게 물음"], ["중고차", "팔 사람에게 물음"],
        ["숨긴 가치", "얼마나 원하는가"], ["숨긴 품질", "어떤 상태인가"]),
      takeaway: "**가로등**은 각자의 가치를 묻고 중고차는 품질을 묻는다",
      narration: "가로등을 쓸 사람은 얼마만큼의 이득이 생길지 안다. 중고차를 파는 사람만 품질을 안다면 구매자는 얼마를 내려고 할까?",
      mentions: ["가로등", "중고차"],
    },
  ],
};
