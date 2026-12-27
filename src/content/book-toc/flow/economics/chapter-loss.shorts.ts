import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 7장 회수와 손실 · infrastructure/materials-waste-and-circularity → infrastructure/climate-risk-and-exposure
const draw = choicePath([
  ["재료 회수", "수거량 기준"],
  ["홍수 피해", "노출과 손상"],
], { path: ["경제학", "3권 제도와 생활", "회수와 손실"], origin: { x: 66, y: 99 } });

export const ECONOMICS_CHAPTER_LOSS_SHORT: ShortExplainerSpec = {
  id: "econ-c-loss",
  tag: "7장 회수와 손실",
  question: "처음 가진 양 가운데 얼마나 되찾고 얼마나 잃을까?",
  scenes: [
    {
      label: "출발",
      title: "포장재를 모은 뒤에도 한 번 더 거른다",
      subtitle: "7장 회수와 손실 (가정)",
      diagram: draw(0, "포장재 100kg", ["모은 양", "80kg"], ["회수 비율", "수거량의 75%"]),
      takeaway: "**수거량**에 회수 비율을 곱하면 재료로 돌아올 양이 나온다",
      narration: "(가정) 포장재 100kg 중 모은 양은 80kg이다. 회수 비율 75%는 수거량을 기준으로 잰다.",
      mentions: ["모은 양", "회수 비율"],
    },
    {
      label: "재료 회수",
      title: "모은 80kg에서 75%를 되찾는다",
      subtitle: "7.1 · 재료 회수 (가정)",
      diagram: draw(1, "포장재 재처리", ["수거한 양", "80kg"], ["다시 쓸 양", "60kg"]),
      takeaway: "버린 포장재 **100kg** 중 재료로 돌아오는 양은 60kg이다",
      narration: "(가정) 버린 포장재 100kg에서 수거한 양 80kg의 75%를 계산하면 다시 쓸 양은 60kg이다. 수거량과 회수량을 구별한다.",
      mentions: ["수거한 양", "다시 쓸 양"],
    },
    {
      label: "홍수 피해",
      title: "같은 홍수에서 왜 손실이 10과 60으로 갈릴까",
      subtitle: "7.2 · 홍수 피해 (가정)",
      diagram: draw(2, "같은 홍수", ["자산 100", "10% 손상"], ["자산 300", "20% 손상"], "compare"),
      takeaway: "홍수가 난 곳의 **자산가치와 손상 비율**을 함께 본다",
      narration: "(가정) 같은 홍수에 자산 100의 10%를 잃은 곳은 손실이 10이다. 자산 300의 20%를 잃은 곳은 60이다. 홍수가 이미 일어난 상황의 직접 손실만 센다.",
      mentions: ["자산 100", "자산 300"],
    },
  ],
};
