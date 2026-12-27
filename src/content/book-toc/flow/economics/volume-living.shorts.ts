import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 3권 제도와 생활 · households → society → networks
const draw = choicePath([
  ["위험과 시간", "병원비 분담"],
  ["공동의 선택", "참여가 줄면"],
  ["생활 기반", "공급과 부담"],
], { path: ["경제학", "제도와 생활"], origin: { x: 66, y: 99 } });

export const ECONOMICS_VOLUME_LIVING_SHORT: ShortExplainerSpec = {
  id: "econ-v-living",
  tag: "3권 제도와 생활",
  question: "함께 돈을 모으면 누가 혜택을 받고 무엇이 남을까?",
  scenes: [
    {
      label: "출발",
      title: "가게 열 곳이 한 거리의 청소비를 모은다",
      subtitle: "3권 제도와 생활 (가정)",
      diagram: draw(0, "시장 거리", ["가게 10곳", "2만 원씩 납부"], ["모은 돈", "20만 원"]),
      takeaway: "가게마다 **2만 원**을 내면 모두 20만 원이다",
      narration: "(가정) 같은 거리의 가게 10곳이 청소비를 모은다. 2만 원씩 납부하면 모은 돈은 20만 원이다. 함께 쓰는 비용을 나누는 방법은 이 밖에도 있다.",
      mentions: ["가게 10곳", "모은 돈"],
    },
    {
      label: "위험과 시간",
      title: "진료비는 창구에서 낸 돈보다 크다",
      subtitle: "1부 · 위험과 시간 (가정)",
      diagram: draw(1, "진료비 10만 원", ["환자 부담", "2만 원"], ["공동 재원", "8만 원"], "compare"),
      takeaway: "환자가 낸 돈과 **공동 재원**이 병원에서 합쳐진다",
      narration: "(가정) 진료 한 번에 환자 부담이 2만 원이라고 하자. 여기에 공동 재원에서 8만 원을 보태면 병원이 받는 진료비는 10만 원이다.",
      mentions: ["환자 부담", "공동 재원"],
    },
    {
      label: "공동의 선택",
      title: "두 곳이 빠져도 거리 청소를 할 수 있을까",
      subtitle: "2부 · 공동의 선택 (가정)",
      diagram: draw(2, "청소비 16만 원", ["납부한 가게", "8곳"], ["모은 돈", "16만 원"]),
      takeaway: "**8곳**이 내면 딱 맞지만 한 곳이 더 빠지면 모자란다",
      narration: "(가정) 거리로 돌아오자. 열 곳 중 8곳만 2만 원씩 내면 모은 돈 16만 원으로 청소비를 겨우 낸다. 누가 부담하는지에 따라 가능한 일이 달라진다.",
      mentions: ["8곳", "모은 돈"],
    },
    {
      label: "생활 기반",
      title: "수도 요금 일부를 대신 내면 비용이 줄까",
      subtitle: "3부 · 생활 기반 (가정)",
      diagram: draw(3, "수도 유지비", ["가구 부담", "80"], ["지원 10 추가", "총 90"]),
      takeaway: "누가 내는지 바뀌어도 **배관을 교체할 비용**은 남는다",
      narration: "(가정) 가구 부담 80에 지원 10을 보태면 정수와 배관 유지에 필요한 90을 마련한다. 대신 낸 돈 10을 비용에 다시 더하지 않는다.",
      mentions: ["가구 부담", "지원 10"],
    },
  ],
};
