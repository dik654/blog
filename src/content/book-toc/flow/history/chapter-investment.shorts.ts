import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 3장 아시아의 투자 · economic-history/china-since-1800-households-markets-and-reform → economic-history/japan-money-banks-industry-and-catchup → economic-history/south-asia-markets-colonial-railways-and-development-state
const draw = recordPath([
  ["중국 농가", "납부 뒤 잔량"],
  ["일본 공장", "자금의 출처"],
  ["남아시아 철도", "거래의 차액"],
], { path: ["역사", "3권 경제사", "아시아의 투자"], origin: { x: 222, y: 25 } });

export const HISTORY_CHAPTER_INVESTMENT_SHORT: ShortExplainerSpec = {
  id: "hist-c-investment",
  tag: "3장 아시아의 투자",
  question: "생산을 늘릴 때 누가 돈을 내고 이익을 얻을까?",
  scenes: [
    {
      label: "출발",
      title: "수확이 늘면 농가가 쓸 곡물도 늘까",
      subtitle: "3장 아시아의 투자",
      diagram: draw(0, "생산의 조건", ["농가", "더 거둔 곡물"], ["어디에 쓸까", "납부 뒤의 몫"]),
      takeaway: "**더 거둔 곡물**을 누가 가져갈지 먼저 짚는다",
      narration: "같은 밭에서 수확이 늘어도 농가가 더 거둔 곡물을 어느 만큼 남길지는 납부 조건에 달렸다. 공장을 짓거나 철도를 깔 때에는 누가 돈을 댔는지도 살펴야 한다.",
      mentions: ["농가", "더 거둔 곡물"],
    },
    {
      label: "중국 농가",
      title: "정해진 몫을 내고 더 거둔 10을 남긴다",
      subtitle: "3.1 · 중국 농가 (가정)",
      diagram: draw(1, "추가 몫 10", ["수확량", "100 → 110"], ["납부 60", "40 → 50"]),
      takeaway: "**납부 60**이 그대로면 농가의 몫이 40에서 50으로 는다",
      narration: "(가정) 중국 농가의 수확량이 100자루에서 110자루가 된다. 납부 60자루와 투입비, 가격과 위험이 같고 추가 생산분을 농가가 갖는 조건에서 생기는 차이다.",
      mentions: ["수확량", "납부 60", "50"],
    },
    {
      label: "일본 공장",
      title: "공장에 든 100 중 어디까지가 회사 빚일까",
      subtitle: "3.2 · 일본 공장 (가정)",
      diagram: draw(2, "갚을 빚 60", ["설비 80", "자기자금 20"], ["대출 60", "기반 시설 별도"]),
      takeaway: "**설비 80**과 공공 기반 시설 20은 돈을 낸 곳이 다르다",
      narration: "(가정) 일본 공장이 자기자금 20과 은행 대출 60을 모아 설비 80을 마련한다. 정부가 항만과 전력망에 댄 20까지 합쳐도 기업이 갚을 대출은 60이다.",
      mentions: ["설비 80", "자기자금 20", "대출 60"],
    },
    {
      label: "남아시아 철도",
      title: "철도가 줄인 운송비는 누구에게 남을까",
      subtitle: "3.3 · 남아시아 철도 (가정)",
      diagram: draw(3, "차액 2 → 3", ["운송비", "2 → 1"], ["도착 비용", "14 → 13"]),
      takeaway: "**운송비**가 1 줄면 두 가격 사이에 1이 더 남는다",
      narration: "(가정) 곡물값 10에 운송비 2와 세금 1, 손실 1을 더하면 도착 비용은 14다. 판매가 16을 유지하고 운송비만 1로 낮추면 비용은 13, 차액은 3이 된다. 누가 차액을 가져가는지는 따로 살펴야 한다.",
      mentions: ["운송비", "도착 비용", "13"],
    },
  ],
};
