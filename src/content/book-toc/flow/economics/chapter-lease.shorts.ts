import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 9장 임대와 양도 · property/commercial-lease-and-rent → property/shop-transfer-and-goodwill
const draw = choicePath([
  ["사용 대가", "36개월 임대"],
  ["가게 인수", "재고를 다시 셈"],
], { path: ["경제학", "2권 기업과 가게", "임대와 양도"], origin: { x: 222, y: 25 } });

export const ECONOMICS_CHAPTER_LEASE_SHORT: ShortExplainerSpec = {
  id: "econ-c-lease",
  tag: "9장 임대와 양도",
  question: "점포를 맡고 넘길 때 어떤 돈을 돌려받을까?",
  scenes: [
    {
      label: "출발",
      title: "같은 임대인에게 두 종류의 돈을 준다",
      subtitle: "9장 임대와 양도 (가정)",
      diagram: draw(0, "점포를 빌림", ["보증금", "3000만 원"], ["월세", "200만 원"], "compare"),
      takeaway: "약정대로 돌려받을 **보증금**은 월세와 나눠 적는다",
      narration: "(가정) 보증금 3000만 원을 맡기고 매달 월세 200만 원을 준다. 3년 뒤 공제할 돈 없이 점포를 돌려준다면 실제로 얼마를 쓴 셈일까?",
      mentions: ["보증금", "월세"],
    },
    {
      label: "사용 대가",
      title: "보증금을 다 돌려받은 경우를 센다",
      subtitle: "9.1 · 사용 대가 (가정)",
      diagram: draw(1, "보증금 전액 반환", ["월세", "200만 원"], ["순지급액", "7200만 원"]),
      takeaway: "36개월 순지급액은 **월세 200만 원**을 36번 낸 금액이다",
      narration: "(가정) 보증금은 전액 돌려받고 관리비와 세금은 생략했다. 월세 200만 원을 36개월 동안 내면 순지급액은 7200만 원이다.",
      mentions: ["월세", "순지급액"],
    },
    {
      label: "가게 인수",
      title: "인수하는 날 재고를 다시 센다",
      subtitle: "9.2 · 가게 인수 (가정)",
      diagram: draw(2, "다른 조건 고정", ["재고 300만 원", "총 3300만 원"], ["재고 250만 원", "총 3250만 원"]),
      takeaway: "재고 금액을 고치면 **인수 대금**도 달라진다",
      narration: "(가정) 시설에 2000만 원, 단골이 다시 올 가능성에 1000만 원을 주기로 했다. 재고 300만 원까지 합쳐 3300만 원이었다. 인수일에 재고를 다시 세어 250만 원으로 고치면 총 3250만 원이다.",
      mentions: ["재고 300만 원", "총 3250만 원"],
    },
  ],
};
