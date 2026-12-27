import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 2장 산업과 외채 · economic-history/industrial-revolution-wages-and-energy → economic-history/gold-standard-depression-bretton-woods → economic-history/decolonization-oil-shocks-and-debt
const draw = recordPath([
  ["기계 선택", "주급과 석탄"],
  ["금 교환 약속", "국외 지급"],
  ["석유와 외채", "모자란 외화"],
], { path: ["역사", "3권 경제사", "산업과 외채"], origin: { x: 222, y: 99 } });

export const HISTORY_CHAPTER_DEBT_SHORT: ShortExplainerSpec = {
  id: "hist-c-debt",
  tag: "2장 산업과 외채",
  question: "기계 값과 수입 대금을 감당할 조건은 무엇일까?",
  scenes: [
    {
      label: "출발",
      title: "사람 여섯 명의 몫을 기계가 대신하면",
      subtitle: "2장 산업과 외채 (가정)",
      diagram: draw(0, "한 주의 비용", ["생산량은 같음", "사람 10명"], ["기계 한 대", "사람 4명"]),
      takeaway: "주급에 따라 **기계 한 대**가 절약해 주는 돈이 달라진다",
      narration: "(가정) 사람 10명이 만들던 물건을 기계 한 대와 사람 4명이 같은 기간에 만든다. 아끼는 임금이 석탄과 기계에 드는 돈보다 클까?",
      mentions: ["기계 한 대", "사람 4명"],
    },
    {
      label: "기계 선택",
      title: "주급이 낮은 곳에선 기계가 더 비싸다",
      subtitle: "2.1 · 기계 선택 (가정)",
      diagram: draw(1, "절약 또는 손해", ["주급 10", "100 → 90"], ["주급 6", "60 → 74"], "compare"),
      takeaway: "**주급 10**일 때 아낀 10이 주급 6이면 추가 비용 14로 바뀐다",
      narration: "(가정) 석탄과 기계 비용은 주당 50이다(35+15). 주급 10을 주는 곳에선 열 명의 임금 100이 기계와 네 명의 비용 90으로 줄지만, 주급 6이면 60에서 74로 늘어난다.",
      mentions: ["주급 10", "주급 6", "74"],
    },
    {
      label: "금 교환 약속",
      title: "금 교환 약속을 지키려면 얼마나 남아야 할까",
      subtitle: "2.2 · 금 교환 약속 (가정)",
      diagram: draw(2, "금 잔액 80", ["발행 통화 500", "금 100 보유"], ["국외 지급 20", "금 80 잔류"]),
      takeaway: "**금 100**에서 20이 빠지면 교환 약속을 지킬 여유가 준다",
      narration: "(가정) 금 100을 갖고 발행 통화 500을 금으로 바꿔 주기로 했다. 새 차입 없이 국외 지급 부족분 20을 금으로 내면 80이 남는다. 통화량이 그대로라면 금 1당 통화는 5에서 6.25로 늘어난다.",
      mentions: ["발행 통화 500", "금 100", "80"],
    },
    {
      label: "석유와 외채",
      title: "석유 값이 두 배가 되면 어디서 돈을 구할까",
      subtitle: "2.3 · 석유와 외채 (가정)",
      diagram: draw(3, "외화 부족 30", ["석유 수입액", "40 → 80"], ["무역수지", "+10 → −30"]),
      takeaway: "**무역수지**가 흑자 10에서 적자 30으로 돌아선다",
      narration: "(가정) 수출로 100을 벌고 석유 40과 다른 물품 50을 사 오면 무역수지는 흑자 10이다. 석유 수입액이 80으로 뛰어 모자라는 30을 외국에서 빌리면 이자와 상환 부담이 남는다.",
      mentions: ["무역수지", "석유 수입액", "30"],
    },
  ],
};
