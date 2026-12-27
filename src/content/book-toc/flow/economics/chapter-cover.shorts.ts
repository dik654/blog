import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 1장 보험과 진료 · institutions/insurance-risk-pooling → institutions/healthcare-payment-systems
const draw = choicePath([
  ["보험금", "한도를 적용"],
  ["진료비 분담", "부담을 나눔"],
], { path: ["경제학", "3권 제도와 생활", "보험과 진료"], origin: { x: 222, y: 25 } });

export const ECONOMICS_CHAPTER_COVER_SHORT: ShortExplainerSpec = {
  id: "econ-c-cover",
  tag: "1장 보험과 진료",
  question: "여럿이 보험료를 모으면 한 사람의 손실을 어디까지 나눌 수 있을까?",
  scenes: [
    {
      label: "출발",
      title: "여럿이 모아 손실을 나눈다",
      subtitle: "1장 보험과 진료 (가정)",
      diagram: draw(0, "가입자 1000명", ["한 해 보험료", "한 명당 10만 원"], ["모인 돈", "1억 원"]),
      takeaway: "**1000명**이 10만 원씩 모으면 1억 원이 된다",
      narration: "(가정) 가입자 1000명이 한 해 보험료로 10만 원씩 낸다. 모인 돈 1억 원이 누구에게 얼마나 갈지는 사고와 계약에 달렸다.",
      mentions: ["1000명", "모인 돈"],
    },
    {
      label: "보험금",
      title: "한 사람의 손실을 계약에 대입한다",
      subtitle: "1.1 · 보험금 (가정)",
      diagram: draw(1, "개별 계약 사례", ["실제 손실", "300만 원"], ["보험금 230만 원", "남은 70만 원"]),
      takeaway: "지급 한도가 있어 가입자에게 **70만 원**의 부담이 남는다",
      narration: "(가정) 별도 계약에서 실제 손실 300만 원 중 자기부담금 20만 원을 먼저 뺀다. 지급 한도가 230만 원이라 가입자가 부담할 금액은 70만 원이다.",
      mentions: ["실제 손실", "70만 원"],
    },
    {
      label: "진료비 분담",
      title: "진료비는 어떻게 나눠 낼까",
      subtitle: "1.2 · 진료비 분담 (가정)",
      diagram: draw(2, "병원이 받은 돈", ["환자 2만 원", "공동 8만 원"], ["진료 한 번", "총 10만 원"]),
      takeaway: "환자가 낸 **2만 원**에 함께 모은 돈 8만 원을 보탠다",
      narration: "(가정) 진료 한 번에 병원이 총 10만 원을 받는다. 환자는 2만 원을 내고 공동 재원에서 8만 원을 지급한다. 실제 부담 비율은 제도와 진료에 따라 달라진다.",
      mentions: ["진료 한 번", "총 10만 원"],
    },
  ],
};
