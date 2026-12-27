import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 5장 망과 요금 · infrastructure/electricity-grid-and-power → infrastructure/water-utility-and-tariffs → infrastructure/transport-access-and-land-value
const draw = choicePath([
  ["송전 한도", "부족분 확인"],
  ["수도 요금", "배관 교체비"],
  ["통근 시간", "월세와 비교"],
], { path: ["경제학", "3권 제도와 생활", "망과 요금"], origin: { x: 222, y: 25 } });

export const ECONOMICS_CHAPTER_ACCESS_SHORT: ShortExplainerSpec = {
  id: "econ-c-access",
  tag: "5장 망과 요금",
  question: "생활에 필요한 망을 연결하면 어떤 제약과 비용이 남을까?",
  scenes: [
    {
      label: "출발",
      title: "발전해도 보낼 길이 좁다면",
      subtitle: "5장 망과 요금 (가정)",
      diagram: draw(0, "먼 발전소", ["한 시간 수요", "100MWh"], ["보낼 수 있는 양", "80MWh"], "compare"),
      takeaway: "먼 발전소만으로는 **20MWh**가 모자란다",
      narration: "(가정) 한 시간 수요가 100MWh이고 멀리서 보낼 수 있는 양은 80MWh다. 발전소에서 100MWh를 만들 수 있어도 20MWh가 부족하다.",
      mentions: ["한 시간 수요", "80MWh"],
    },
    {
      label: "송전 한도",
      title: "부족분은 공장 가까이에서 채운다",
      subtitle: "5.1 · 송전 한도 (가정)",
      diagram: draw(1, "한 시간 전력량", ["먼 발전소", "80MWh 공급"], ["가까운 발전소", "20MWh 보충"], "compare"),
      takeaway: "**먼 발전소**의 송전 한도에 따라 전기를 어디서 사올지가 달라진다",
      narration: "(가정) 손실과 다른 이용자를 생략했다. 먼 발전소에서 80MWh를 보내고 가까운 발전소에서 20MWh를 채우면 공장이 요구한 100MWh를 받는다.",
      mentions: ["먼 발전소", "가까운 발전소"],
    },
    {
      label: "수도 요금",
      title: "오늘 쓰는 물값으로 내일 배관도 바꿀 수 있을까",
      subtitle: "5.2 · 수도 요금 (가정)",
      diagram: draw(2, "운영 60과 교체 30", ["필요한 돈", "90"], ["요금과 지원 70", "20 부족"]),
      takeaway: "**지원 10**을 받아도 가구에서 60만 내면 20이 모자란다",
      narration: "(가정) 수도를 운영하는 데 60, 배관을 바꾸는 데 30이 든다. 필요한 돈 90에 비해 가구와 정부가 낸 돈이 70이면 20이 부족하다.",
      mentions: ["필요한 돈", "20"],
    },
    {
      label: "통근 시간",
      title: "출근은 빨라지고 월세는 오른다",
      subtitle: "5.3 · 통근 시간 (가정)",
      diagram: draw(3, "월 20일 왕복", ["아낀 시간", "월 1000분"], ["추가 지출", "월 12만 원"], "compare"),
      takeaway: "왕복 **1000분**을 아끼면서 더 내는 교통비와 월세도 센다",
      narration: "(가정) 편도 25분씩 20일 왕복해 아낀 시간은 월 1000분이다. 추가 지출은 교통비 2만 원과 월세 10만 원을 합쳐 월 12만 원이다.",
      mentions: ["아낀 시간", "추가 지출"],
    },
  ],
};
