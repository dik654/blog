import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 7장 계약과 검수 · business/b2b-contract-to-cash → business/public-procurement-flow
const draw = choicePath([
  ["입금일", "다음 달 말"],
  ["지연 책임", "기록을 대조"],
], { path: ["경제학", "2권 기업과 가게", "계약과 검수"], origin: { x: 66, y: 99 } });

export const ECONOMICS_CHAPTER_DELIVERY_SHORT: ShortExplainerSpec = {
  id: "econ-c-delivery",
  tag: "7장 계약과 검수",
  question: "일을 끝낸 날과 돈을 받는 날은 왜 다를까?",
  scenes: [
    {
      label: "출발",
      title: "일을 마쳐도 고객 확인이 남아 있다",
      subtitle: "7장 계약과 검수 (가정)",
      diagram: draw(0, "고객의 확인", ["11월 10일", "작업 완료"], ["11월 20일", "검수 합격"]),
      takeaway: "계약에서는 **검수 합격** 다음 달 말에 대금을 준다",
      narration: "(가정) 회사가 11월 10일에 일을 끝낸다. 고객이 11월 20일에 검수 합격을 알리면 다음 달 말에 돈을 받는 계약이다.",
      mentions: ["11월 10일", "검수 합격"],
    },
    {
      label: "입금일",
      title: "검수가 15일 늦어지면 입금은 31일 밀린다",
      subtitle: "7.1 · 입금일 (가정)",
      diagram: draw(1, "검수일 변경", ["11월 20일 합격", "12월 31일"], ["12월 5일 합격", "1월 31일"], "compare"),
      takeaway: "**다음 달 말**에 주기로 해서 입금이 한 달 늦어진다",
      narration: "(가정) 11월 20일 합격이면 12월 31일에 받는다. 12월 5일 합격이면 다음 해 1월 31일에 받는다. 검수가 달을 넘긴 결과다.",
      mentions: ["11월 20일 합격", "1월 31일"],
    },
    {
      label: "지연 책임",
      title: "납품이 늦어진 30일을 나눠 본다",
      subtitle: "7.2 · 지연 책임 (가정)",
      diagram: draw(2, "공공 발주 사례", ["전체 지연", "30일"], ["기관 책임 제외", "회사 책임 20일"]),
      takeaway: "기관의 자료 제공이 늦은 **10일**을 구분할 기록이 필요하다",
      narration: "(가정) 공공기관에 납품할 사업의 전체 지연은 30일이다. 기관이 자료를 늦게 줘서 생긴 10일을 확인해 제외하면 회사 책임 20일이 남는다.",
      mentions: ["전체 지연", "회사 책임"],
    },
  ],
};
