import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 2권 주제와 전통 › 행동과 결과 › 결과와 판단 · 도입 뒤 6.1 인과의 필연성 → 6.2 기여와 인격
const diagram = claimDiagram([
  { label: "인과의 필연성", before: "솜이 탄 10번", after: "11번째는 예측" },
  { label: "기여와 인격", before: "다리 수리 70시간", after: "돌봄도 20시간" },
], {
  path: ["2권 주제와 전통", "행동과 결과", "결과와 판단"],
  origin: { x: 66, y: 99 },
});

export const PHILOSOPHY_PERSONHOOD_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-personhood",
  tag: "6장 결과와 판단",
  question: "눈에 보인 결과가 전부일까?",
  scenes: [
    {
      label: "첫 판단",
      title: "불에 댄 솜은 열 번 모두 탔다",
      subtitle: "(가정) 같은 조건에서 다시 불을 댄다면",
      diagram: diagram(0, "반드시 탄다", [
        "불에 댄 솜을 열 번 관찰한 결과", "탔다", "10번", "타지 않았다", "0번",
      ]),
      takeaway: "**10번**의 관찰에서 ‘반드시’까지 나올까?",
      narration: "불에 댄 솜이 10번 모두 탔다. 조건이 같다면 다음에도 타리라고 예상할 만하다. 이때 다음에도 반드시 탄다고 말하면 어떤 주장을 보탠 셈일까?",
      mentions: ["10번", "반드시"],
    },
    {
      label: "인과의 필연성",
      title: "다음에도 타리라는 기대는 생긴다",
      subtitle: "6.1 · 인과의 필연성 (가정)",
      diagram: diagram(1, "필연은 별개다", [
        "11번째에도 불을 댄다면", "예측", "탈 것 같다", "필연", "안 탈 수 없다",
      ]),
      takeaway: "**11번째**를 예측해도 필연성 논쟁은 남는다.",
      narration: "11번째에도 솜이 타리라고 예측하면서도 자연 사물에 인과력이 있는지, 신이 접촉과 연소를 함께 일으키는지에는 답이 갈린다. 이슬람 철학에서 이 논쟁을 관찰 횟수만으로 끝낼 수는 없다.",
      mentions: ["11번째", "예측"],
    },
    {
      label: "기여와 인격",
      title: "수리 시간만 세면 누가 빠질까?",
      subtitle: "6.2 · 기여와 인격 (가정)",
      diagram: diagram(2, "무엇을 빼놓았나", [
        "다리를 고치는 100시간", "직접 수리", "70시간", "돌봄과 기록 등", "나머지 30시간",
      ]),
      takeaway: "**돌봄**도 기여다. 일한 시간이 곧 사람의 가치는 아니다.",
      narration: "아칸의 인격 논의를 다리 복구에 대입하면 직접 수리 70시간 외에 식사와 돌봄 20시간, 기록과 안전 확인 10시간이 보인다. 안전 문제를 제기한 사람의 말도 들어야 한다. 기여를 평가하는 일과 사람으로서의 기본 지위는 구분한다.",
      mentions: ["돌봄", "20시간"],
    },
  ],
};
