import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 3장 필요한 매출 · business/business-model-cashflow → business/shop-unit-economics → business/shop-site-selection
const draw = choicePath([
  ["입금 시점", "14일 뒤"],
  ["판매량", "카페 한 곳"],
  ["입지", "통행과 구매"],
], { path: ["경제학", "2권 기업과 가게", "필요한 매출"], origin: { x: 222, y: 25 } });

export const ECONOMICS_CHAPTER_SALES_SHORT: ShortExplainerSpec = {
  id: "econ-c-sales",
  tag: "3장 필요한 매출",
  question: "가게 앞을 지나는 사람이 많으면 월세를 낼 수 있을까?",
  scenes: [
    {
      label: "출발",
      title: "상품을 먼저 사고 나중에 판다",
      subtitle: "3장 필요한 매출 (가정)",
      diagram: draw(0, "판매 전 준비", ["상품 100개", "먼저 120만 원"], ["모두 판매", "구매 후 7일"]),
      takeaway: "먼저 나간 **120만 원**이 언제 돌아오는지 확인한다",
      narration: "(가정) 상품 100개를 120만 원에 산다. 구매 후 7일이 지나 모두 팔아도 결제업체에서 돈을 보내기 전까지 현금이 묶인다.",
      mentions: ["상품 100개", "120만 원"],
    },
    {
      label: "입금 시점",
      title: "받은 주문과 실제 입금 사이에 시간이 있다",
      subtitle: "3.1 · 입금 시점 (가정)",
      diagram: draw(1, "수수료 6만 원", ["고객 결제", "200만 원"], ["통장 입금", "194만 원"]),
      takeaway: "수수료를 뺀 **194만 원**이 판매 14일 뒤 들어온다",
      narration: "(가정) 고객 결제 200만 원에서 수수료 6만 원을 뺀다. 이 사례에서 통장 입금은 판매 14일 뒤다. 상품을 산 날부터 세면 21일 동안 돈이 묶인다.",
      mentions: ["고객 결제", "통장 입금"],
    },
    {
      label: "판매량",
      title: "카페의 고정비를 잔수로 바꾼다",
      subtitle: "3.2 · 판매량 (가정)",
      diagram: draw(2, "월 800만 원", ["잔당 6000원", "비용 2000원"], ["잔당 4000원", "월 2000잔"]),
      takeaway: "**월 2000잔**을 팔면 잔마다 남긴 4000원으로 고정비를 낸다",
      narration: "(가정) 잔당 6000원을 받아 2000원을 쓰는 카페다. 월 800만 원의 고정비를 잔당 4000원으로 나눈다. 점주의 노동과 이자, 세금은 뺐다.",
      mentions: ["잔당 6000원", "잔당 4000원"],
    },
    {
      label: "입지",
      title: "하루에 1000명이 지나는 가게라면",
      subtitle: "3.3 · 입지 (가정)",
      diagram: draw(3, "다른 점포", ["통행 1000명", "5%가 들어옴"], ["입장 50명", "구매 20건"]),
      takeaway: "통행인 중 **5%**가 들어오고 그중 40%가 산다",
      narration: "(가정) 다른 점포에서 통행 1000명 중 5%인 50명이 들어온다. 입장 50명 중 40%가 사면 구매 20건이다. 건당 6000원이 남아도 한 달 30일이면 360만 원이다.",
      mentions: ["통행 1000명", "구매 20건"],
    },
  ],
};
