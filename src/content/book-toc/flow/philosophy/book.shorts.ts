import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 철학 · 도입 뒤 1권 기초 → 2권 주제와 전통 → 3권 철학사
const diagram = claimDiagram([
  { label: "기초", before: "같은 말 두 번", after: "반례 한 건" },
  { label: "주제와 전통", before: "말한 사람", after: "채무자와 배우" },
  { label: "철학사", before: "답과 인용", after: "약속은 한 건" },
]);

export const PHILOSOPHY_BOOK_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-book",
  tag: "철학 책 전체",
  question: "‘내일 할게’는 약속일까?",
  scenes: [
    {
      label: "첫 판단",
      title: "같은 한마디를 두 번 듣는다",
      subtitle: "담당자의 대답과 관리자의 인용",
      diagram: diagram(0, "내일 할게", [
        "같은 말이 나온 두 자리", "담당자의 답", "내일 할게", "관리자의 인용", "내일 할게",
      ]),
      takeaway: "두 사람이 **내일 할게**라고 말했다. 약속도 두 건일까?",
      narration: "담당자가 요청에 ‘내일 할게’라고 답한다. 관리자는 그 답을 인용해 담당자가 할 일을 예상한다. 이때 몇 명이 약속했는지 따져 보면, 한 문장에서 출발한 질문이 세 권에 걸쳐 어떻게 달라지는지 보인다.",
      mentions: ["내일 할게"],
    },
    {
      label: "1권",
      title: "결론이 무너지는 한 경우를 찾는다",
      subtitle: "1권 · 기초",
      diagram: diagram(1, "둘 다 약속일까", [
        "답과 인용", "담당자", "직접 맡은 일", "관리자", "남의 일 예상",
      ]),
      takeaway: "관리자가 한 인용은 ‘둘 다 약속했다’는 말의 **반례**다.",
      narration: "카드를 받는 약국 한 곳으로 카드 결제와 업종을 잇는 추론을 시험하듯, 모든 ‘내일 할게’가 약속이라는 주장에 반례를 대 본다. 관리자가 말을 옮겼다는 이유로 자기가 맡겠다는 약속까지 한 것은 아니다.",
      mentions: ["반례"],
    },
    {
      label: "2권",
      title: "빚을 갚겠다는 말을 배우가 한다면",
      subtitle: "2권 · 주제와 전통",
      diagram: diagram(2, "누구의 말인가", [
        "내일 갚겠다는 말", "채무자가 하면", "상환 약속", "배우가 하면", "무대의 대사",
      ]),
      takeaway: "**채무자**의 말은 약속일 수 있지만 배우가 읽으면 대사다.",
      narration: "채무자와 배우가 내일 돈을 갚겠다고 똑같이 말했다. 실제 채무 관계에서 상환할 뜻을 전하는 경우와 대사를 읽는 경우를 나누면 어떤 조건에서 약속이 생기는지 드러난다.",
      mentions: ["채무자", "배우"],
    },
    {
      label: "3권",
      title: "처음 들은 말로 돌아온다",
      subtitle: "3권 · 철학사",
      diagram: diagram(3, "약속은 한 건", [
        "답과 인용으로 생긴 새 약속", "담당자", "한 건", "관리자", "없음",
      ]),
      takeaway: "답과 인용을 가르니 담당자가 한 **약속은 한 건**이다.",
      narration: "답과 인용을 가르니 담당자가 한 약속은 한 건이다. 20세기 일상언어철학의 물음대로 두 사람이 무슨 일을 했는지 짚어 보면, 그 말을 인용한 관리자가 새로 책임질 일은 생기지 않는다.",
      mentions: ["답과 인용", "약속은 한 건"],
    },
  ],
};
