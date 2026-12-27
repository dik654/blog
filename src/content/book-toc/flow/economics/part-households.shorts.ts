import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 1부 위험과 시간 · cover → time
const draw = choicePath([
  ["보험과 진료", "모아서 지급"],
  ["시간과 효과", "돌봄에 든 시간"],
], { path: ["경제학", "제도와 생활", "위험과 시간"], origin: { x: 222, y: 25 } });

export const ECONOMICS_PART_HOUSEHOLDS_SHORT: ShortExplainerSpec = {
  id: "econ-p-households",
  tag: "1부 위험과 시간",
  question: "가족이 아플 때 들어가는 돈과 시간을 어떻게 셀까?",
  scenes: [
    {
      label: "출발",
      title: "창구에서 낸 금액은 진료비의 일부다",
      subtitle: "1부 위험과 시간 (가정)",
      diagram: draw(0, "진료 한 번", ["환자 부담", "2만 원"], ["병원이 받는 돈", "10만 원"]),
      takeaway: "나머지 **8만 원**은 어디서 올까?",
      narration: "(가정) 환자 부담이 2만 원이고 병원이 받는 돈이 10만 원이다. 나머지를 누가 내는지, 가족은 돌봄에 얼마나 시간을 쓰는지 따로 센다.",
      mentions: ["환자 부담", "병원이 받는 돈"],
    },
    {
      label: "보험과 진료",
      title: "병원에는 두 곳에서 돈이 온다",
      subtitle: "1장 · 보험과 진료 (가정)",
      diagram: draw(1, "공동 재원", ["미리 모은 돈", "진료에 8만 원"], ["환자가 더 낸 돈", "2만 원"], "compare"),
      takeaway: "**공동 재원**이 있으면 환자가 당일 내는 돈이 줄어든다",
      narration: "(가정) 미리 모은 돈 가운데 진료에 8만 원을 쓰고 환자가 더 낸 돈 2만 원을 보탠다. 두 돈을 합친 10만 원을 병원이 받는다.",
      mentions: ["미리 모은 돈", "환자가 더 낸 돈"],
    },
    {
      label: "시간과 효과",
      title: "가족이 돌보는 시간에는 무엇을 포기할까",
      subtitle: "2장 · 시간과 효과 (가정)",
      diagram: draw(2, "쓸 시간 8시간", ["가족 돌봄", "4시간 필요"], ["유급 일", "4시간 가능"]),
      takeaway: "**가족 돌봄**에 쓴 시간만큼 일할 수 있는 시간이 줄어든다",
      narration: "(가정) 다른 가구의 하루를 보자. 가족 돌봄과 유급 일을 동시에 할 수 없다면 8시간 중 4시간을 돌봄에 쓰고 나머지 4시간 동안 일할 수 있다.",
      mentions: ["가족 돌봄", "유급 일"],
    },
  ],
};
