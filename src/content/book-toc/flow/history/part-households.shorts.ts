import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 3부 가계와 비용 · risk → prices
const draw = recordPath([
  ["생계와 위험", "보험료와 급여"],
  ["물가와 운송", "살 수 있는 양"],
], { path: ["역사", "경제사", "가계와 비용"], origin: { x: 66, y: 99 } });

export const HISTORY_PART_HOUSEHOLDS_SHORT: ShortExplainerSpec = {
  id: "hist-p-households",
  tag: "3부 가계와 비용",
  question: "가구가 받은 돈과 쓸 수 있는 돈은 얼마나 다를까?",
  scenes: [
    {
      label: "출발",
      title: "한 달 소득 100을 전부 쓸 수 있을까",
      subtitle: "3부 가계와 비용 (가정)",
      diagram: draw(0, "가계의 소득", ["평소 소득", "100"], ["쓸 돈", "얼마가 남나"]),
      takeaway: "**평소 소득**에서 미리 내는 돈과 물가를 살핀다",
      narration: "(가정) 평소 소득 100을 받는 가구가 보험료를 내고 장을 본다. 사고를 당하거나 장바구니 값이 오르면 쓸 돈이 얼마나 달라질까?",
      mentions: ["평소 소득", "100", "쓸 돈"],
    },
    {
      label: "생계와 위험",
      title: "소득을 잃은 달에는 보험금이 들어온다",
      subtitle: "5장 · 생계와 위험 (가정)",
      diagram: draw(1, "소득이 줄면", ["평소", "100 − 5 = 95"], ["사고가 난 달", "60 + 25 = 85"], "compare"),
      takeaway: "**사고가 난 달**에 쓸 수 있는 돈은 평소보다 10 적다",
      narration: "(가정) 평소에는 보험료 5를 내고 95가 남는다. 사고가 난 달에는 소득이 60으로 줄지만 보험료를 내지 않고 급여 25를 받아 85를 쓸 수 있다.",
      mentions: ["평소", "사고가 난 달", "85"],
    },
    {
      label: "물가와 운송",
      title: "일해서 번 돈으로 살 수 있는 양을 센다",
      subtitle: "6장 · 물가와 운송 (가정)",
      diagram: draw(2, "물가가 오르면", ["월급 108", "물가 114"], ["실질 구매력", "약 94.7"]),
      takeaway: "**물가**가 월급보다 더 오르면 구매력이 떨어진다",
      narration: "(가정) 기준을 100으로 두고 월급 108을 물가 114로 나눈 뒤 100을 곱하면 실질 구매력은 약 94.7이다. 운송비가 올랐을 때 상품 가격에 얼마가 더 붙는지도 살펴야 한다.",
      mentions: ["월급 108", "물가 114", "약 94.7"],
    },
  ],
};
