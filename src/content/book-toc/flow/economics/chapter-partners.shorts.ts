import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 4장 개업과 운영 · business/shop-fitout-and-opening → business/shop-daily-operations → business/franchise-incentives → business/supply-chain-bargaining
const draw = choicePath([
  ["공사와 월세", "문 열기 전"],
  ["하루 마감", "재고와 입금"],
  ["가맹 계약", "매출의 5%"],
  ["조립국 몫", "부품값 제외"],
], { path: ["경제학", "2권 기업과 가게", "개업과 운영"], origin: { x: 222, y: 99 } });

export const ECONOMICS_CHAPTER_PARTNERS_SHORT: ShortExplainerSpec = {
  id: "econ-c-partners",
  tag: "4장 개업과 운영",
  question: "가게가 돈을 내고 받아야 할 상대는 누구일까?",
  scenes: [
    {
      label: "출발",
      title: "기본 견적 밖에도 필요한 공사가 있다",
      subtitle: "4장 개업과 운영 (가정)",
      diagram: draw(0, "개업 준비", ["기본 공사", "4000만 원"], ["전기와 배기", "추가 800만 원"]),
      takeaway: "전기와 배기 작업을 더하면 **공사에만 4800만 원**이 든다",
      narration: "(가정) 기본 공사 4000만 원에 전기와 배기 작업 800만 원을 더한다. 이때부터 첫 손님을 받기 전까지 또 무엇을 내야 할까?",
      mentions: ["기본 공사", "전기와 배기"],
    },
    {
      label: "공사와 월세",
      title: "공사하는 동안에도 월세를 낸다",
      subtitle: "4.1 · 공사와 월세 (가정)",
      diagram: draw(1, "준비 기간 30일", ["공사비", "4800만 원"], ["월세까지 지출", "5000만 원"]),
      takeaway: "공사비에 **월세 200만 원**을 더해 개업 전 지출을 센다",
      narration: "(가정) 공사비 4800만 원을 먼저 지급하고 공사 기간 30일에 월세 200만 원을 낸다. 두 항목으로 5000만 원이 나가며 재료비와 세금은 아직 빠져 있다.",
      mentions: ["공사비", "5000만 원"],
    },
    {
      label: "하루 마감",
      title: "팔린 수량과 받을 돈을 함께 확인한다",
      subtitle: "4.2 · 하루 마감 (가정)",
      diagram: draw(2, "카드 20건", ["카드 결제", "16만 원"], ["수수료 2% 차감", "15만6800원"]),
      takeaway: "카드로 판 **20건**의 대금은 이틀 뒤에 들어온다",
      narration: "(가정) 처음 10개에 15개를 더한 재료에서 4개가 남고 1개를 버렸으니 20개를 팔았다. 카드 결제 16만 원에서 수수료 2%를 떼면 이틀 뒤 15만6800원을 받는다.",
      mentions: ["카드 결제", "15만6800원"],
    },
    {
      label: "가맹 계약",
      title: "가맹본부 몫은 무엇을 기준으로 셀까",
      subtitle: "4.3 · 가맹 계약 (가정)",
      diagram: draw(3, "매출 연동", ["월매출", "3000만 원"], ["본부 몫", "150만 원"]),
      takeaway: "매출 기준 약정이라면 **점주 이익**을 알기 전에도 본부 몫이 정해진다",
      narration: "(가정) 한 달 매출의 5%를 내기로 한 점포다. 월매출 3000만 원이면 본부 몫은 150만 원이다. 재료비와 월세는 점포가 따로 낸다.",
      mentions: ["월매출", "본부 몫"],
    },
    {
      label: "조립국 몫",
      title: "공장에서 더한 가치는 얼마일까",
      subtitle: "4.4 · 조립국 몫 (가정)",
      diagram: draw(4, "소비자가 100달러", ["공장 출하", "60달러"], ["수입 부품 제외", "20달러"]),
      takeaway: "공장 출하액에는 **들여온 부품값**이 들어 있다",
      narration: "(가정) 소비자가 100달러를 낸 상품의 공장 출하 가격은 60달러다. 수입 부품 40달러 외에 다른 중간재를 사지 않았다면 조립국에서 더한 가치는 20달러다.",
      mentions: ["공장 출하", "20달러"],
    },
  ],
};
