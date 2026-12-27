import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 2권 기업과 가게 · production → store → accounts → space
const draw = choicePath([
  ["생산과 분배", "주문별 비용"],
  ["가게의 하루", "결제와 입금"],
  ["회사의 자금", "지급 조건"],
  ["점포와 토지", "계약 정산"],
], { path: ["경제학", "기업과 가게"], origin: { x: 222, y: 99 } });

export const ECONOMICS_VOLUME_ENTERPRISE_SHORT: ShortExplainerSpec = {
  id: "econ-v-enterprise",
  tag: "2권 기업과 가게",
  question: "가게에 돈이 들어오고 나가는 날은 어떻게 정해질까?",
  scenes: [
    {
      label: "출발",
      title: "한 잔을 더 팔면 얼마나 남을까",
      subtitle: "2권 기업과 가게 (가정)",
      diagram: draw(0, "주문 한 건", ["손님이 낸 돈", "6000원"], ["주문별 비용", "2000원"]),
      takeaway: "고정비를 낼 돈은 한 잔에 **4000원**씩 쌓인다",
      narration: "(가정) 손님이 낸 돈 6000원에서 주문별 비용 2000원을 빼면 4000원이 남는다. 매달 내는 임차료와 인건비를 여기서 충당한다.",
      mentions: ["손님이 낸 돈", "주문별 비용"],
    },
    {
      label: "생산과 분배",
      title: "한 개 더 팔려면 가격을 내려야 한다",
      subtitle: "1부 · 생산과 분배 (가정)",
      diagram: draw(1, "판매량 선택", ["3개 판매", "이익 9"], ["4개 판매", "이익 8"], "compare"),
      takeaway: "가격을 내려 한 개 더 팔아도 **이익**이 줄 수 있다",
      narration: "(가정) 한 개에 7이 드는 물건을 10에 3개 팔면 이익 9가 남는다. 가격을 9로 내려 4개 팔면 매출은 늘어도 이익 8이 남는다. 고정비는 없다.",
      mentions: ["이익 9", "이익 8"],
    },
    {
      label: "가게의 하루",
      title: "결제한 돈은 나중에 들어온다",
      subtitle: "2부 · 가게의 하루 (가정)",
      diagram: draw(2, "매장 입금일", ["카드 결제", "하루 16만 원"], ["이틀 뒤 입금", "15만6800원"]),
      takeaway: "오늘 판 금액에서 수수료를 빼고 **입금일**을 적는다",
      narration: "(가정) 손님이 하루에 카드로 결제한 16만 원에서 2%를 뗀다. 이틀 뒤 입금될 15만6800원을 오늘 쓸 수는 없다.",
      mentions: ["16만 원", "이틀 뒤 입금"],
    },
    {
      label: "회사의 자금",
      title: "납품한 회사는 언제 돈을 받을까",
      subtitle: "3부 · 회사의 자금 (가정)",
      diagram: draw(3, "납품 대금", ["검수일", "11월 20일"], ["입금일", "12월 31일"]),
      takeaway: "고객이 일을 확인한 달에 따라 **입금일**이 바뀐다",
      narration: "(가정) 회사가 일을 마친 뒤 검수에 합격하면 다음 달 말에 돈을 받기로 했다. 검수일이 11월 20일이면 입금일은 12월 31일이다.",
      mentions: ["검수일", "입금일"],
    },
    {
      label: "점포와 토지",
      title: "점포를 돌려줄 때도 돈이 오간다",
      subtitle: "4부 · 점포와 토지 (가정)",
      diagram: draw(4, "점포를 돌려주면", ["보증금", "3000만 원"], ["공제 후 반환", "2000만 원"]),
      takeaway: "돌려받는 **보증금**은 미납액과 합의한 복구비에 달렸다",
      narration: "(가정) 보증금 3000만 원에서 밀린 월세 400만 원과 합의한 복구비 600만 원을 빼면 점주가 2000만 원을 돌려받는다.",
      mentions: ["보증금", "2000만 원"],
    },
  ],
};
