import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 1권 시장과 경제 · trade → totals
const draw = choicePath([
  ["선택과 가격", "양쪽의 이득"],
  ["전체와 부분", "소득의 변화"],
], { path: ["경제학", "시장과 경제"], origin: { x: 222, y: 25 } });

export const ECONOMICS_VOLUME_MARKET_SHORT: ShortExplainerSpec = {
  id: "econ-v-market",
  tag: "1권 시장과 경제",
  question: "한 사람이 아낀 돈을 모두 아끼면 어떻게 될까?",
  scenes: [
    {
      label: "출발",
      title: "같은 돈을 양쪽에서 읽는다",
      subtitle: "1권 시장과 경제 (가정)",
      diagram: draw(0, "거래 한 건", ["사는 사람", "7 지출"], ["파는 사람", "7 수입"]),
      takeaway: "내가 쓴 **7**은 판 사람이 받은 돈이다",
      narration: "(가정) 물건 하나가 가격 7에 팔린다. 사는 사람이 7을 쓰면 파는 사람은 7을 받는다. 두 사람에게 이 거래는 얼마만큼 이득일까?",
      mentions: ["사는 사람", "파는 사람"],
    },
    {
      label: "선택과 가격",
      title: "같은 7에 사고팔면 양쪽에 3씩 남는다",
      subtitle: "1부 · 선택과 가격 (가정)",
      diagram: draw(1, "거래의 가치", ["사는 쪽", "10까지 지불"], ["파는 쪽", "비용 4"], "compare"),
      takeaway: "거래의 이득은 **낼 수 있는 값과 비용의 차이**에서 생긴다",
      narration: "(가정) 사는 쪽은 10까지 낼 수 있는 물건을 7에 사서 3을 아낀다. 파는 쪽은 비용 4를 빼면 3이 남는다.",
      mentions: ["사는 쪽", "파는 쪽"],
    },
    {
      label: "전체와 부분",
      title: "한 사람의 절약이 다른 사람의 지출도 바꾼다",
      subtitle: "2부 · 전체와 부분 (가정)",
      diagram: draw(2, "지출을 줄이면", ["처음 줄인 돈", "지출 10"], ["다음 지출", "8 감소"]),
      takeaway: "줄어든 소득만큼 **다음 지출**도 줄어들 수 있다",
      narration: "(가정) 사람들이 소득 변화의 80%만큼 지출을 바꾼다고 하자. 지출 10이 사라지면 그 돈을 받던 쪽도 다음 지출을 8만큼 줄인다.",
      mentions: ["지출 10", "다음 지출"],
    },
  ],
};
