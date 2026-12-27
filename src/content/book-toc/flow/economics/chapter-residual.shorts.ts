import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 10장 공간의 가치 · property/shop-closure-and-restoration → property/land-development-residual
const draw = choicePath([
  ["보증금 정산", "공제액 확정"],
  ["토지 예산", "완공액에서 뺌"],
], { path: ["경제학", "2권 기업과 가게", "공간의 가치"], origin: { x: 222, y: 99 } });

export const ECONOMICS_CHAPTER_RESIDUAL_SHORT: ShortExplainerSpec = {
  id: "econ-c-residual",
  tag: "10장 공간의 가치",
  question: "점포를 떠날 때와 땅을 개발할 때 무엇부터 빼야 할까?",
  scenes: [
    {
      label: "출발",
      title: "견적만 보고 공제액을 정할 수 있을까",
      subtitle: "10장 공간의 가치 (가정)",
      diagram: draw(0, "점포 반환", ["미납 월세", "400만 원"], ["복구비 견적", "600만 원"], "compare"),
      takeaway: "**견적**과 실제로 공제하기로 한 돈을 가른다",
      narration: "(가정) 미납 월세 400만 원에 복구비 견적 600만 원이 있다. 누가 복구비를 내기로 했는지부터 확인한다.",
      mentions: ["미납 월세", "복구비 견적"],
    },
    {
      label: "보증금 정산",
      title: "두 항목을 보증금에서 빼기로 했다",
      subtitle: "10.1 · 보증금 정산 (가정)",
      diagram: draw(1, "폐업할 때", ["보증금", "3000만 원"], ["공제 뒤 반환", "2000만 원"]),
      takeaway: "밀린 월세와 복구비를 빼고 **2000만 원**을 돌려받는다",
      narration: "(가정) 보증금 3000만 원에서 밀린 월세 400만 원과 합의한 복구비 600만 원을 공제한다. 반환액 2000만 원에서 다른 채무를 더 낼 수 있다.",
      mentions: ["보증금", "2000만 원"],
    },
    {
      label: "토지 예산",
      title: "완공한 뒤의 값에서 거꾸로 뺀다",
      subtitle: "10.2 · 토지 예산 (가정)",
      diagram: draw(2, "개발할 때", ["예상 매각액", "100억 원"], ["토지와 취득비", "15억 원"]),
      takeaway: "비용과 목표 이익을 빼면 **토지와 취득비**에 쓸 한도가 나온다",
      narration: "(가정) 예상 매각액 100억 원에서 토지 외 개발비 70억 원과 목표 이익 15억 원을 뺀다. 토지와 취득비에 합쳐 15억 원까지 쓸 수 있다는 계산이다.",
      mentions: ["예상 매각액", "토지와 취득비"],
    },
  ],
};
