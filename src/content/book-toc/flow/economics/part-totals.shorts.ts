import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 2부 전체와 부분 · aggregate → border
const draw = choicePath([
  ["경제 지표", "합계와 비율"],
  ["국경과 자금", "통화를 맞춤"],
], { path: ["경제학", "시장과 경제", "전체와 부분"], origin: { x: 222, y: 99 } });

export const ECONOMICS_PART_TOTALS_SHORT: ShortExplainerSpec = {
  id: "econ-p-totals",
  tag: "2부 전체와 부분",
  question: "여러 사람의 거래를 더할 때 무엇이 빠지기 쉬울까?",
  scenes: [
    {
      label: "출발",
      title: "지출을 줄이면 누가 덜 받을까",
      subtitle: "2부 전체와 부분",
      diagram: draw(0, "지출과 수입", ["내가 쓴 돈", "소비"], ["상대가 번 돈", "소득"]),
      takeaway: "소비가 줄면 **상대가 번 돈**도 줄어든다",
      narration: "한 거래에서 내가 쓴 돈이 상대가 번 돈이다. 다 같이 아끼려 하면 소득도 줄어들 수 있다.",
      mentions: ["내가 쓴 돈", "상대가 번 돈"],
    },
    {
      label: "경제 지표",
      title: "소득과 소비가 함께 줄었다",
      subtitle: "4장 · 경제 지표 (가정)",
      diagram: draw(1, "절약의 결과", ["처음 소득 250", "소비 220"], ["나중 소득 200", "소비 170"], "compare"),
      takeaway: "이 모형에서는 두 경우 모두 **저축이 30**이다",
      narration: "(가정) 투자가 30으로 고정된 모형에서 소비가 220에서 170으로 줄자 소득도 250에서 200으로 줄었다. 소득에서 소비를 뺀 저축은 그대로다.",
      mentions: ["소비", "소득"],
    },
    {
      label: "국경과 자금",
      title: "같은 원금을 다른 돈으로 읽는다",
      subtitle: "5장 · 국경과 자금 (가정)",
      diagram: draw(2, "국경 밖 결제", ["빌린 원금", "1억 달러"], ["원화 환산액", "1200억 원"]),
      takeaway: "갚을 달러가 같아도 원화로 벌어야 할 돈은 달라진다",
      narration: "(가정) 국경을 넘는 거래에는 통화도 적는다. 빌린 원금 1억 달러를 달러당 1200원으로 환산하면 1200억 원이다. 이자는 따로 센다.",
      mentions: ["빌린 원금", "1억 달러", "1200억 원"],
    },
  ],
};
