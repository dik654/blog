import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 철학 › 2권 주제와 전통 › 생활 속 판단 · 도입 뒤 1장 같음과 책임 → 2장 말과 경험 → 3장 취향과 가치
const diagram = claimDiagram([
  { label: "같음과 책임", before: "옛 부품 열 개", after: "사용과 재료" },
  { label: "말과 경험", before: "상환 대사", after: "약속의 조건" },
  { label: "취향과 가치", before: "같은 공연", after: "다른 감상 이유" },
], {
  path: ["철학", "2권 주제와 전통", "생활 속 판단"],
  origin: { x: 222, y: 25 },
});

export const PHILOSOPHY_TOPICS_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-topics",
  tag: "1부 생활 속 판단",
  question: "무엇이 같아야 같을까?",
  scenes: [
    {
      label: "첫 판단",
      title: "같아 보이는 자전거 두 대",
      subtitle: "(가정) 오래 탄 한 대와 다시 조립한 한 대",
      diagram: diagram(0, "같은 자전거다", [
        "자전거 A와 B", "매일 탄 A", "새 부품 10개", "다시 조립한 B", "옛 부품 10개",
      ]),
      takeaway: "겉모습이 **같은 자전거** 중 어느 쪽이 내가 타던 한 대일까?",
      narration: "겉모습이 같은 자전거 두 대 앞에서 내가 타던 한 대를 골라야 한다. 무엇이 이어졌을 때 같은 물건이라고 할까?",
      mentions: ["같은 자전거"],
    },
    {
      label: "1장",
      title: "내가 탄 자전거에 옛 부품은 없다",
      subtitle: "1장 · 같음과 책임 (가정)",
      diagram: diagram(1, "기준을 고른다", [
        "처음 자전거를 고를 기준", "사용한 이력", "A가 이어받음", "옛 부품", "B에 모두 남음",
      ]),
      takeaway: "재료가 기준이면 **옛 부품**을 모아 만든 쪽이 유리하다.",
      narration: "부품을 갈면서 계속 탄 쪽에는 사용 이력이, 따로 조립한 쪽에는 옛 부품이 남는다. 어느 쪽을 고를지는 왜 처음 자전거를 찾는지에 달렸다. 겉으로 같은 행동을 평가할 때도 판단 기준부터 드러내야 한다.",
      mentions: ["옛 부품", "재료"],
    },
    {
      label: "2장",
      title: "같은 말인데 한쪽만 약속이다",
      subtitle: "2장 · 말과 경험 (가정)",
      diagram: diagram(2, "상황을 살핀다", [
        "내일 10만 원을 갚겠다는 말", "채무자", "채권자에게", "배우", "무대에서",
      ]),
      takeaway: "**채무자**와 배우가 한 말은 갚을 의무와 어떻게 이어질까?",
      narration: "무엇이 같아야 하는지 말에도 물어보자. 채무자와 배우가 내일 10만 원을 갚겠다고 말해도 실제 관계와 역할에 따라 약속이 되기도, 대사로 남기도 한다.",
      mentions: ["약속", "채무자"],
    },
    {
      label: "3장",
      title: "같은 연주를 듣고도 다르게 평가한다",
      subtitle: "3장 · 취향과 가치 (가정)",
      diagram: diagram(3, "이유를 묻는다", [
        "처음과 나중에 물은 내용", "호감 여부", "호감 60명", "세 번 들은 뒤", "리듬 설명 75명",
      ]),
      takeaway: "여러 번 듣고 **리듬**을 짚게 돼도 더 좋아하리란 보장은 없다.",
      narration: "처음부터 같은 공연을 들어도 호감과 감상의 이유는 별개다. 리듬 변화를 알아차린 뒤 더 구체적으로 비판할 수도 있다. 삶을 두고도 무엇에 마음이 끌리는지와 시간을 쓸 가치가 있는지를 구분해 보자.",
      mentions: ["리듬", "이유"],
    },
  ],
};
