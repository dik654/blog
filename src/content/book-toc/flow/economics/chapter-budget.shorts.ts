import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 6장 운영 자금 · business/government-rnd-consortium-vouchers → business/policy-finance-runway
const draw = choicePath([
  ["과제 예산", "부담 주체"],
  ["남은 개월 수", "순유출로 나눔"],
], { path: ["경제학", "2권 기업과 가게", "운영 자금"], origin: { x: 222, y: 99 } });

export const ECONOMICS_CHAPTER_BUDGET_SHORT: ShortExplainerSpec = {
  id: "econ-c-budget",
  tag: "6장 운영 자금",
  question: "연구에 쓸 돈과 당장 쓸 수 있는 현금은 어떻게 가를까?",
  scenes: [
    {
      label: "출발",
      title: "돈의 용도부터 적는다",
      subtitle: "6장 운영 자금",
      diagram: draw(0, "연구 과제", ["연구 예산", "용도 제한"], ["운영 자금", "현금 잔액"], "compare"),
      takeaway: "**연구 예산**을 전부 운영 자금에 더할 수 있을까?",
      narration: "연구 예산에는 정해진 용도가 있고 회사가 직접 부담할 몫도 있다. 운영 자금을 셀 때는 실제로 쓸 수 있는 현금부터 가린다.",
      mentions: ["연구 예산", "운영 자금"],
    },
    {
      label: "과제 예산",
      title: "정부와 기업이 연구비를 나눠 댄다",
      subtitle: "6.1 · 과제 예산 (가정)",
      diagram: draw(1, "한 해 6억 원", ["정부 부담", "4.4억 원"], ["두 기업 부담", "1.6억 원"], "compare"),
      takeaway: "총액 **6억 원**에는 두 기업이 부담하는 몫도 들어 있다",
      narration: "(가정) 한 해 연구비 6억 원 가운데 정부 부담은 4.4억 원이고 두 기업 부담은 1.6억 원이다. 기업이 부담할 몫에는 현물도 들어 있다.",
      mentions: ["정부 부담", "두 기업 부담"],
    },
    {
      label: "남은 개월 수",
      title: "들어오는 돈을 지출에서 뺀다",
      subtitle: "6.2 · 남은 개월 수 (가정)",
      diagram: draw(2, "현금 30억 원", ["매달 순유출", "2억 원"], ["버티는 기간", "15개월"]),
      takeaway: "매달 **2억 원**씩 줄어든다면 현금 30억 원은 15개월분이다",
      narration: "(가정) 한 달에 2.5억 원을 내고 0.5억 원을 받으면 매달 순유출은 2억 원이다. 이 속도가 같고 추가 조달이 없다면 30억 원을 2억 원으로 나눠 15개월을 얻는다.",
      mentions: ["매달 순유출", "15개월"],
    },
  ],
};
