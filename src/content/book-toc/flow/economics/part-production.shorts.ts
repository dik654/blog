import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 1부 생산과 분배 · firm → wages
const draw = choicePath([
  ["기업의 비용", "일을 나눔"],
  ["임금과 분배", "한 시간의 값"],
], { path: ["경제학", "기업과 가게", "생산과 분배"], origin: { x: 222, y: 25 } });

export const ECONOMICS_PART_PRODUCTION_SHORT: ShortExplainerSpec = {
  id: "econ-p-production",
  tag: "1부 생산과 분배",
  question: "일 하나를 더 맡길 때 전체 비용은 얼마나 늘어날까?",
  scenes: [
    {
      label: "출발",
      title: "누가 일을 맞추는 게 쌀까",
      subtitle: "1부 생산과 분배 (가정)",
      diagram: draw(0, "같은 일 6개", ["모두 외부", "조정 비용 24"], ["모두 내부", "조정 비용 21"], "compare"),
      takeaway: "두 극단 사이에 **더 싼 조합**이 있을 수 있다",
      narration: "(가정) 여섯 일을 모두 외부에 맡겨 조정하면 24가 든다. 모두 내부에서 조정하면 21이 든다. 일부만 내부에서 처리하면 어떨까?",
      mentions: ["모두 외부", "모두 내부"],
    },
    {
      label: "기업의 비용",
      title: "여섯 일을 반씩 나누면 18이 든다",
      subtitle: "1장 · 기업의 비용 (가정)",
      diagram: draw(1, "각각 세 일", ["안에서 조정", "1과 2와 3"], ["밖에서 조정", "4씩 세 번"], "compare"),
      takeaway: "안쪽의 **6**과 바깥의 **12**를 더한다",
      narration: "(가정) 안에서 조정하는 앞 세 일에는 각각 1, 2, 3이 들어 합계는 6이다. 남은 세 일은 밖에서 조정하므로 4씩 세 번을 더한 12가 든다.",
      mentions: ["안에서 조정", "밖에서 조정"],
    },
    {
      label: "임금과 분배",
      title: "한 시간 더 쓸 때 시급도 바뀐다",
      subtitle: "2장 · 임금과 분배 (가정)",
      diagram: draw(2, "같은 하루", ["3시간 고용", "시급 6달러"], ["4시간 고용", "시급 7달러"], "compare"),
      takeaway: "한 시간 늘리면 임금 합계는 **18달러에서 28달러**가 된다",
      narration: "(가정) 3시간 고용하면 시급 6달러이고 4시간 고용하려면 모든 시간에 7달러를 준다. 마지막 한 시간 때문에 늘어나는 지급액은 10달러다.",
      mentions: ["3시간 고용", "시급 6달러"],
    },
  ],
};
