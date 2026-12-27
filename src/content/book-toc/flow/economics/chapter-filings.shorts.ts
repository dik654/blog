import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 8장 회사의 기록 · business/corporate-governance-filings → business/corporate-tax-calendar-credits
const draw = choicePath([
  ["자본금", "액면가로 계산"],
  ["납부 시점", "반기 합계"],
], { path: ["경제학", "2권 기업과 가게", "회사의 기록"], origin: { x: 66, y: 173 } });

export const ECONOMICS_CHAPTER_FILINGS_SHORT: ShortExplainerSpec = {
  id: "econ-c-filings",
  tag: "8장 회사의 기록",
  question: "회사가 받은 현금을 모두 같은 칸에 적어도 될까?",
  scenes: [
    {
      label: "출발",
      title: "주식 수에 액면가를 곱한다",
      subtitle: "8장 회사의 기록 (가정)",
      diagram: draw(0, "투자 전", ["주식 20만 주", "액면 500원"], ["자본금", "1억 원"]),
      takeaway: "한 주의 **액면가**로 주식에 적힌 금액을 센다",
      narration: "(가정) 주식 20만 주의 액면가가 주당 500원이다. 둘을 곱하면 자본금은 1억 원이다. 새 투자자가 낸 돈도 전부 자본금에 더할까?",
      mentions: ["주식 20만 주", "자본금"],
    },
    {
      label: "자본금",
      title: "20억 원을 받아도 자본금은 1.5억 원이다",
      subtitle: "8.1 · 자본금 (가정)",
      diagram: draw(1, "투자금 20억 원", ["신주 10만 주", "액면 500원"], ["전체 30만 주", "자본금 1.5억 원"]),
      takeaway: "신주 대금 중 **19.5억 원**은 주식발행초과금으로 따로 적는다",
      narration: "(가정) 기존 주식에 신주 10만 주를 더하면 전체 30만 주다. 액면 500원을 곱하면 자본금 1.5억 원이 된다. 신주 대금 가운데 액면을 넘은 19.5억 원은 따로 적는다.",
      mentions: ["신주 10만 주", "자본금 1.5억 원"],
    },
    {
      label: "납부 시점",
      title: "지금 통장에 있는 돈이 나중에 나간다",
      subtitle: "8.2 · 납부 시점 (가정)",
      diagram: draw(2, "승인받은 사례", ["매달 적립", "440만 원"], ["반기 납부", "2640만 원"]),
      takeaway: "반기 납부라면 **여섯 달치**를 한 번에 지급한다",
      narration: "(가정) 다른 회사는 반기 납부를 승인받았다. 매달 급여에서 세금 440만 원을 떼어 모으면 여섯 달치 2640만 원이 한 번에 나간다.",
      mentions: ["반기 납부", "2640만 원"],
    },
  ],
};
