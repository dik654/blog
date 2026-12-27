import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 2부 지역별 선택 · investment → exports
const draw = recordPath([
  ["아시아의 투자", "추가 생산분"],
  ["수출과 세금", "가격 하락"],
], { path: ["역사", "경제사", "지역별 선택"], origin: { x: 222, y: 99 } });

export const HISTORY_PART_CHOICES_SHORT: ShortExplainerSpec = {
  id: "hist-p-choices",
  tag: "2부 지역별 선택",
  question: "농가가 더 생산해도 가격이 떨어지면 무엇이 남을까?",
  scenes: [
    {
      label: "출발",
      title: "수확량과 농가의 살림은 왜 다르게 움직일까",
      subtitle: "2부 지역별 선택",
      diagram: draw(0, "농가의 몫", ["생산한 양", "얼마나 거뒀나"], ["처분할 몫", "얼마나 남겼나"]),
      takeaway: "**생산한 양**과 납부 뒤 처분할 몫을 나눠 본다",
      narration: "더 거둔 곡물을 농가가 갖는지, 세금을 내려면 수확물을 먼저 팔아야 하는지 살핀다. 생산한 양이 같아도 처분할 몫을 정하는 조건이 다르다.",
      mentions: ["생산한 양", "처분할 몫"],
    },
    {
      label: "아시아의 투자",
      title: "어떤 조건에서 더 거둘 이유가 생길까",
      subtitle: "3장 · 아시아의 투자 (가정)",
      diagram: draw(1, "더 거둔 곡물", ["납부량 고정", "60자루"], ["추가 수확 10", "가구 몫 +10"]),
      takeaway: "**추가 수확 10**을 가구가 남길 수 있는지를 묻는다",
      narration: "(가정) 중국 농가가 100자루를 수확하고 60자루를 낸다. 같은 양을 내고 비용과 가격도 같다면 추가 수확 10자루를 가구가 고스란히 남긴다. 공장과 철도의 투자 효과를 따질 때도 늘어난 몫이 어디로 가는지 본다.",
      mentions: ["60자루", "추가 수확 10"],
    },
    {
      label: "수출과 세금",
      title: "세금이 그대로인데 작물값만 반으로 내리면",
      subtitle: "4장 · 수출과 세금 (가정)",
      diagram: draw(2, "작물값 하락", ["현금작물 매출", "20 → 10"], ["운송과 세금", "14로 고정"]),
      takeaway: "**매출**이 10으로 줄면 비용과 세금을 다 내기 어렵다",
      narration: "(가정) 아프리카 농가의 현금작물 매출이 20에서 10으로 줄어도 운송과 중개에 4, 세금에 10이 든다. 농가든 정부든 수출 가격이 내릴 때 고정된 지급액이 얼마나 되는지 확인해야 한다.",
      mentions: ["현금작물 매출", "세금", "10"],
    },
  ],
};
