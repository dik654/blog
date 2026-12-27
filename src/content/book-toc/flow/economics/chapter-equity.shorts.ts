import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 5장 지분과 약속 · business/equity-round-dilution → business/tips-program-flow → business/investment-terms-stock-options
const draw = choicePath([
  ["투자자 몫", "신주 발행"],
  ["연구비", "지분과 구별"],
  ["스톡옵션", "행사와 납입"],
], { path: ["경제학", "2권 기업과 가게", "지분과 약속"], origin: { x: 222, y: 25 } });

export const ECONOMICS_CHAPTER_EQUITY_SHORT: ShortExplainerSpec = {
  id: "econ-c-equity",
  tag: "5장 지분과 약속",
  question: "회사에 돈이 들어올 때마다 주주들의 몫이 달라질까?",
  scenes: [
    {
      label: "출발",
      title: "회사가 새 주식을 내놓는다",
      subtitle: "5장 지분과 약속 (가정)",
      diagram: draw(0, "신주 25만 주", ["기존 주식", "100만 주"], ["발행 뒤", "125만 주"]),
      takeaway: "기존 주식 수가 그대로여도 **전체 주식 수**가 늘어난다",
      narration: "(가정) 기존 주식 100만 주에 신주 25만 주를 더하면 발행 뒤 주식은 125만 주다. 새 투자자가 산 주식 수를 이 수로 나눈다.",
      mentions: ["기존 주식", "125만 주"],
    },
    {
      label: "투자자 몫",
      title: "투자자는 회사의 몇 퍼센트를 가질까",
      subtitle: "5.1 · 투자자 몫 (가정)",
      diagram: draw(1, "투자금 20억 원", ["새로 산 주식", "25만 주"], ["전체 125만 주", "지분 20%"]),
      takeaway: "새로 산 주식 **25만 주**를 전체 125만 주로 나눈다",
      narration: "(가정) 회사가 20억 원을 받고 주당 8000원에 새 주식을 발행하면 투자자는 25만 주를 갖는다. 전체 125만 주 가운데 지분 20%다.",
      mentions: ["새로 산 주식", "전체 125만 주"],
    },
    {
      label: "연구비",
      title: "연구비를 받아도 지분표는 그대로다",
      subtitle: "5.2 · 연구비 (가정)",
      diagram: draw(2, "창업 지원 사례", ["운영사 투자", "2억 원에 10%"], ["정부 연구비", "8억 원에 0%"], "compare"),
      takeaway: "이 사례에서는 **운영사 투자**만 지분을 바꾼다",
      narration: "(가정) 다른 창업팀은 운영사 투자 2억 원에 지분 10%를 내준다. 심사를 거쳐 받는 정부 연구비 8억 원에는 지분 대신 용도와 정산 조건이 붙는다.",
      mentions: ["운영사 투자", "정부 연구비"],
    },
    {
      label: "스톡옵션",
      title: "직원이 주식을 살 권리를 쓴다",
      subtitle: "5.3 · 스톡옵션 (가정)",
      diagram: draw(3, "직원의 권리", ["주당 1만 원", "행사 대금"], ["회사에 납입", "2억 원"]),
      takeaway: "권리를 받은 날과 **주식을 살 돈을 내는 날**이 다르다",
      narration: "(가정) 직원이 주식매수선택권을 행사한다. 주당 1만 원에 2만 주를 사면 회사에 납입하는 금액은 2억 원이다. 주식을 판 돈은 아직 없다.",
      mentions: ["주당 1만 원", "2억 원"],
    },
  ],
};
