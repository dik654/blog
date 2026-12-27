import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 3장 비용 분담 · institutions/public-budget-and-taxes → institutions/culture-norms-and-coordination
const draw = choicePath([
  ["나라의 빚", "한 해의 변화"],
  ["청소비", "참여가 줄면"],
], { path: ["경제학", "3권 제도와 생활", "비용 분담"], origin: { x: 222, y: 25 } });

export const ECONOMICS_CHAPTER_FUNDING_SHORT: ShortExplainerSpec = {
  id: "econ-c-funding",
  tag: "3장 비용 분담",
  question: "걷은 돈으로 지출을 채우지 못하면 어떻게 될까?",
  scenes: [
    {
      label: "출발",
      title: "세금만으로는 올해 지출을 못 채운다",
      subtitle: "3장 비용 분담 (가정)",
      diagram: draw(0, "한 해 지출 100", ["세금", "80"], ["새로 빌릴 돈", "20"]),
      takeaway: "모자란 **20**을 빌리면 나중에 갚아야 한다",
      narration: "(가정) 한 해 지출 100에 세금 80을 걷었다. 다른 수입과 기존 원금 상환이 없다면 새로 빌릴 돈은 20이다.",
      mentions: ["세금", "새로 빌릴 돈"],
    },
    {
      label: "나라의 빚",
      title: "올해 받은 돈 중 갚을 몫을 더한다",
      subtitle: "3.1 · 나라의 빚 (가정)",
      diagram: draw(1, "새 차입 20", ["연초 부채", "200"], ["연말 부채", "220"]),
      takeaway: "새로 빌린 20만큼 **부채**가 늘어난다",
      narration: "(가정) 연초 부채 200에 새 차입 20을 더하면 연말 부채는 220이다. 올해 지출에 썼어도 이 돈은 나중에 갚아야 한다.",
      mentions: ["연초 부채", "연말 부채"],
    },
    {
      label: "청소비",
      title: "한 곳이 더 빠지면 청소비가 모자란다",
      subtitle: "3.2 · 청소비 (가정)",
      diagram: draw(2, "가게당 2만 원", ["두 곳 미납", "16만 원 확보"], ["세 곳 미납", "14만 원 확보"], "compare"),
      takeaway: "열 곳 중 **여덟 곳**이 내야 청소비 16만 원을 채운다",
      narration: "(가정) 가게 10곳이 각 2만 원을 내기로 했다. 두 곳 미납이면 16만 원, 세 곳 미납이면 14만 원이다. 부족할 때 누가 더 낼지 규칙이 필요하다.",
      mentions: ["두 곳 미납", "세 곳 미납"],
    },
  ],
};
