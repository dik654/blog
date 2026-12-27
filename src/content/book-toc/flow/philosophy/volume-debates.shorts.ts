import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 철학 › 2권 주제와 전통 · 도입 뒤 1부 생활 속 판단 → 2부 행동과 결과
const diagram = claimDiagram([
  { label: "생활 속 판단", before: "갚겠다는 말", after: "대사와 약속" },
  { label: "행동과 결과", before: "수확의 책임", after: "날씨는 내 뜻 밖" },
], {
  path: ["철학", "2권 주제와 전통"],
  origin: { x: 222, y: 99 },
});

export const PHILOSOPHY_DEBATES_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-debates",
  tag: "2권 주제와 전통",
  question: "결과가 같으면 판단도 같을까?",
  scenes: [
    {
      label: "첫 판단",
      title: "‘내일 갚겠다’는 말을 들었다",
      subtitle: "무대와 실제 거래",
      diagram: diagram(0, "약속을 했다", [
        "내일 갚겠다는 말", "채무자", "채권자에게", "배우", "관객에게",
      ]),
      takeaway: "실제로 **약속**을 했는지 어떻게 알까?",
      narration: "채무자도 배우도 ‘내일 갚겠다’고 말할 수 있다. 누가 누구에게 무슨 뜻으로 했는지 빠뜨리면 같은 소리가 들렸으니 둘 다 약속을 했다고 여기기 쉽다.",
      mentions: ["약속"],
    },
    {
      label: "1부",
      title: "배우가 읽은 대사와 채무자의 약속",
      subtitle: "1부 · 생활 속 판단",
      diagram: diagram(1, "관계를 살핀다", [
        "같은 말로 한 일", "채무자", "실제 상환 약속", "배우", "연기",
      ]),
      takeaway: "같은 말도 관계를 살피면 **대사와 약속**으로 갈린다.",
      narration: "듣는 사람이 채권자인지 관객인지에 따라 대사와 약속을 가릴 단서를 얻는다. 생활 속 판단이 갈릴 때 무엇을 같다고 보는지, 어떤 조건을 빼놓았는지 먼저 물어보자.",
      mentions: ["대사와 약속"],
    },
    {
      label: "2부",
      title: "애썼다면 수확도 마음대로 될까?",
      subtitle: "2부 · 행동과 결과 (가정)",
      diagram: diagram(2, "책임은 어디까지", [
        "수확에 영향을 주는 조건 (가정)", "농부가 바꿀 몫", "준비와 파종 60", "외부 조건", "날씨 등 40",
      ]),
      takeaway: "**날씨**를 못 정해도 농부가 할 일과 책임은 남는다.",
      narration: "약속을 한 것과 지키는 일 사이에는 내가 바꿀 수 없는 조건도 놓인다. 『바가바드 기타』를 농사에 대입하면 농부가 파종을 책임져도 날씨까지 고를 수 없다는 차이가 보인다.",
      mentions: ["날씨", "책임"],
    },
  ],
};
