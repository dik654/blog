import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 3부 생활 기반 · access → supply → loss
const draw = choicePath([
  ["망과 요금", "부족분 조달"],
  ["식품과 주거", "판매할 수량"],
  ["회수와 손실", "다시 쓸 몫"],
], { path: ["경제학", "제도와 생활", "생활 기반"], origin: { x: 66, y: 99 } });

export const ECONOMICS_PART_NETWORKS_SHORT: ShortExplainerSpec = {
  id: "econ-p-networks",
  tag: "3부 생활 기반",
  question: "집과 가게에 필요한 것이 도착하기까지 어디에서 비용이 늘까?",
  scenes: [
    {
      label: "출발",
      title: "발전소에서 만든 전기가 다 올 수 있을까",
      subtitle: "3부 생활 기반 (가정)",
      diagram: draw(0, "한 시간 동안", ["발전 가능량", "100MWh"], ["송전 한도", "80MWh"]),
      takeaway: "송전선에 **80MWh**까지만 실을 수 있다",
      narration: "(가정) 발전 가능량은 한 시간에 100MWh다. 먼 공장으로 전기를 보내는 송전 한도가 같은 시간에 80MWh라면 부족한 양은 어디서 채울까?",
      mentions: ["발전 가능량", "송전 한도"],
    },
    {
      label: "망과 요금",
      title: "모자란 전기를 더 비싼 곳에서 구한다",
      subtitle: "5장 · 망과 요금 (가정)",
      diagram: draw(1, "100MWh 수요", ["먼 곳에서", "80MWh"], ["가까운 곳에서", "20MWh"], "compare"),
      takeaway: "공장 근처의 **20MWh**를 더하면 필요한 전력량을 채운다",
      narration: "(가정) 송전 손실은 생략한다. 먼 곳에서 80MWh를 MWh당 5만 원에 받고 가까운 곳에서 20MWh를 MWh당 10만 원에 산다.",
      mentions: ["먼 곳에서", "가까운 곳에서"],
    },
    {
      label: "식품과 주거",
      title: "두 개가 상하면 남은 여덟 개가 비용을 나눈다",
      subtitle: "6장 · 식품과 주거 (가정)",
      diagram: draw(2, "식품 10개", ["가게 도착", "총원가 1500원"], ["8개만 판매", "개당 187.5원"]),
      takeaway: "가게까지 든 비용을 **팔 수 있는 수량**으로 나눈다",
      narration: "(가정) 식품 10개가 가게에 올 때까지 1500원이 들었다. 두 개가 상해서 8개만 판매하면 원가는 개당 187.5원이 된다.",
      mentions: ["8개만 판매", "개당 187.5원"],
    },
    {
      label: "회수와 손실",
      title: "다 쓴 포장재가 전부 재료가 될까",
      subtitle: "7장 · 회수와 손실 (가정)",
      diagram: draw(3, "포장재 100kg", ["수거한 양", "80kg"], ["재료로 회수", "60kg"]),
      takeaway: "모은 양에서 **다시 쓸 몫**을 한 번 더 가린다",
      narration: "(가정) 포장재 100kg에서 수거한 양이 80kg이다. 그중 75%만 다시 쓸 수 있다면 재료로 회수한 양은 60kg이다.",
      mentions: ["수거한 양", "재료로 회수"],
    },
  ],
};
