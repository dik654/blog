import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 2권 주제와 전통 › 생활 속 판단 › 같음과 책임 · 도입 뒤 1.1 같은 자전거 → 1.2 선택의 자유
const diagram = claimDiagram([
  { label: "같은 자전거", before: "옛 부품 10개", after: "A는 이력, B는 재료" },
  { label: "선택의 자유", before: "같은 문 열기", after: "공모와 강요" },
], {
  path: ["2권 주제와 전통", "생활 속 판단", "같음과 책임"],
  origin: { x: 222, y: 25 },
});

export const PHILOSOPHY_IDENTITY_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-identity",
  tag: "1장 같음과 책임",
  question: "겉모습이 같으면 같을까?",
  scenes: [
    {
      label: "첫 판단",
      title: "부품을 바꿔도 내 자전거일까?",
      subtitle: "(가정) 10년 동안 해마다 한 개씩 교체",
      diagram: diagram(0, "여전히 내 것", [
        "옛 부품 10개를 하나씩 바꾸면", "5년 뒤", "옛 5개·새 5개", "10년 뒤", "새 부품 10개",
      ]),
      takeaway: "떼어 낸 **옛 부품**으로 한 대를 더 만들면 답이 갈린다.",
      narration: "10년 동안 고쳐 탄 자전거 A에서 떼어 낸 옛 부품 10개로 B를 만들었다. 처음 자전거를 가리키려면 둘 중 무엇을 골라야 할까?",
      mentions: ["옛 부품", "10개"],
    },
    {
      label: "같은 자전거",
      title: "타던 이력은 A에, 옛 부품은 B에",
      subtitle: "1.1 · 같은 자전거 (가정)",
      diagram: diagram(1, "기준에 달렸다", [
        "처음 자전거를 찾는 두 기준", "사용 기록", "계속 탄 A", "원래 재료", "조립한 B",
      ]),
      takeaway: "사용 이력이 기준이면 **A**, 옛 부품이 기준이면 **B**가 남는다.",
      narration: "매일 출퇴근한 자전거 A에는 사용 이력이 이어지고 B에는 옛 부품이 남는다. 닮은 물건을 가려내는 것과 바로 그 한 대를 찾는 일부터 구분해야 한다.",
      mentions: ["A", "B"],
    },
    {
      label: "선택의 자유",
      title: "똑같이 문을 열어도 사정은 다르다",
      subtitle: "1.2 · 선택의 자유 (가정)",
      diagram: diagram(2, "책임도 같을까", [
        "세 사람 중 두 사례를 비교하면", "공모한 사람", "이익을 기대", "위협받은 사람", "가족 안전 걱정",
      ]),
      takeaway: "**강요**를 받았는지, 스스로 달리 행동할 수 있었는지 묻는다.",
      narration: "문을 연 세 사람 중 한 사람은 스스로 공모했고 한 사람은 강요를 받았으며 다른 사람은 몽유병으로 잠든 채 움직였다. 문을 연 모습만 같을 뿐 어떤 결과를 알았고 달리 행동할 수 있었는지에 따라 책임을 물을 이유가 달라진다.",
      mentions: ["공모", "강요"],
    },
  ],
};
