import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 1장 교환의 이득 · scarcity-and-opportunity-cost → gains-from-trade
const draw = choicePath([
  ["기회비용", "시간을 환산"],
  ["교환 비율", "양쪽 이득"],
], { path: ["경제학", "1권 시장과 경제", "교환의 이득"], origin: { x: 222, y: 25 } });

export const ECONOMICS_CHAPTER_CHOICE_SHORT: ShortExplainerSpec = {
  id: "econ-c-choice",
  tag: "1장 교환의 이득",
  question: "빵과 케이크를 나눠 구우면 둘 다 이득을 볼 수 있을까?",
  scenes: [
    {
      label: "출발",
      title: "하루 여덟 시간을 어디에 쓸까",
      subtitle: "1장 교환의 이득 (가정)",
      diagram: draw(0, "하루 8시간", ["빵만 굽기", "하루 8판"], ["케이크만 굽기", "하루 4개"], "compare"),
      takeaway: "빵 한 판에 **1시간**, 케이크 한 개에 **2시간**이 든다",
      narration: "(가정) 하루 8시간을 빵만 굽기에 쓰면 8판을 굽는다. 케이크만 굽기에 쓰면 하루 4개를 만든다.",
      mentions: ["빵만 굽기", "케이크만 굽기"],
    },
    {
      label: "기회비용",
      title: "케이크의 값을 빵으로 잰다",
      subtitle: "1.1 · 기회비용 (가정)",
      diagram: draw(1, "케이크 한 개", ["케이크 1개", "2시간 사용"], ["포기한 빵", "2판"]),
      takeaway: "케이크 한 개의 기회비용은 **빵 두 판**이다",
      narration: "(가정) 케이크 1개에 쓴 2시간이면 한 시간에 한 판씩 빵을 2판 구울 수 있다. 포기한 빵의 양을 알면 다른 빵집과 비교할 수 있다.",
      mentions: ["케이크 1개", "2판"],
    },
    {
      label: "교환 비율",
      title: "두 개와 세 판을 교환한다",
      subtitle: "1.2 · 교환 비율 (가정)",
      diagram: draw(2, "가온과 나루", ["케이크 2개", "나루가 건넴"], ["빵 3판", "가온이 건넴"]),
      takeaway: "가온은 빵 한 판을 아끼고 나루는 **한 판을 더 받는다**",
      narration: "(가정) 케이크 2개를 구울 때 포기하는 빵은 가온이 4판, 나루가 2판이다. 나루가 케이크 2개를 건네고 가온이 빵 3판을 주면 둘 다 한 판씩 이득이다.",
      mentions: ["케이크 2개", "빵 3판"],
    },
  ],
};
