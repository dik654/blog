import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 6장 물가와 운송 · economic-history/great-inflation-disinflation-and-financialization → economic-history/containers-value-chains-platforms-and-climate-transition
const draw = recordPath([
  ["구매력", "월급과 물가"],
  ["운송과 보험", "누가 부담할까"],
], { path: ["역사", "3권 경제사", "물가와 운송"], origin: { x: 222, y: 99 } });

export const HISTORY_CHAPTER_PRICES_SHORT: ShortExplainerSpec = {
  id: "hist-c-prices",
  tag: "6장 물가와 운송",
  question: "물건값이 오르면 누가 얼마를 더 낼까?",
  scenes: [
    {
      label: "출발",
      title: "월급이 8% 오르니 살림이 나아졌을까",
      subtitle: "6장 물가와 운송 (가정)",
      diagram: draw(0, "월급과 물가", ["월급 지수", "100 → 108"], ["장바구니", "100 → 114"], "compare"),
      takeaway: "**장바구니** 값이 더 오르면 살 수 있는 양은 준다",
      narration: "(가정) 월급 지수는 100에서 108로 올랐다. 똑같은 장바구니를 채우는 데 드는 돈은 100에서 114로 늘었다. 늘어난 월급으로 지난해만큼 살 수 있을까?",
      mentions: ["월급 지수", "장바구니", "114"],
    },
    {
      label: "구매력",
      title: "장바구니 값으로 월급을 나눠 본다",
      subtitle: "6.1 · 구매력 (가정)",
      diagram: draw(1, "실질 지수 94.7", ["월급과 물가", "108 ÷ 114"], ["기준 100", "약 94.7"]),
      takeaway: "**구매력**은 기준보다 약 5.3% 줄어든다",
      narration: "(가정) 월급과 물가를 지수로 나타내면 각각 108과 114다. 앞의 값을 뒤의 값으로 나눈 뒤 100을 곱하면 기준 100이던 구매력은 약 94.7이 된다. 가구마다 사는 품목이 다르면 체감하는 폭도 다르다.",
      mentions: ["월급과 물가", "기준 100", "약 94.7"],
    },
    {
      label: "운송과 보험",
      title: "더 든 운송비 8은 누가 떠안을까",
      subtitle: "6.2 · 운송과 보험 (가정)",
      diagram: draw(2, "추가 비용 8", ["운송·보험료", "8 → 16"], ["나머지 고정", "100 → 108"]),
      takeaway: "**추가 비용 8**은 판매가에 붙거나 다른 몫을 줄인다",
      narration: "(가정) 상품값 100에서 운송과 보험에 쓰던 8이 16으로 오르면 추가 비용 8이 생긴다. 판매가가 108이면 소비자 부담이 커지고, 100에 묶어 두면 누군가의 몫이 줄거나 손실이 생긴다.",
      mentions: ["운송과 보험", "추가 비용 8", "108"],
    },
  ],
};
