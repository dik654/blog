import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 4부 땅과 이동 · labour → livelihood
const draw = recordPath([
  ["토지와 노동", "의무와 잔여"],
  ["교역과 생계", "물의 배분"],
], { path: ["역사", "경제사", "땅과 이동"], origin: { x: 66, y: 173 } });

export const HISTORY_PART_LAND_SHORT: ShortExplainerSpec = {
  id: "hist-p-land",
  tag: "4부 땅과 이동",
  question: "땅과 물을 누가 쓸 때 어떤 몫이 남을까?",
  scenes: [
    {
      label: "출발",
      title: "더 생산한 만큼 살림이 나아졌을까",
      subtitle: "4부 땅과 이동",
      diagram: draw(0, "생산과 권리", ["생산량", "얼마나 늘었나"], ["남은 몫", "누구에게 갔나"]),
      takeaway: "**생산량**이 늘 때 땅과 물을 쓸 권리도 함께 살핀다",
      narration: "생산량은 늘어도 남은 몫이 누구에게 갔는지는 알기 어렵다. 토지를 이용하는 대가와 수출 작물에 배정한 물을 서로 다른 지역의 사례에서 찾는다.",
      mentions: ["생산량", "남은 몫"],
    },
    {
      label: "토지와 노동",
      title: "농가가 무엇으로 의무를 치렀는지 본다",
      subtitle: "7장 · 토지와 노동 (가정)",
      diagram: draw(1, "생산과 잔여", ["의무를 낸 뒤", "20"], ["현금 지출 뒤", "15"], "compare"),
      takeaway: "생산이 10 늘어도 **현금 지출**이 크면 5가 덜 남는다",
      narration: "(가정) 유럽의 한 농가 장부에서는 생산 100에서 의무와 생계비를 떼고 20이 남았다. 다른 장부에서는 생산이 110인데 현금 지출과 생계비를 빼면 15가 남는다.",
      mentions: ["현금 지출", "20", "15"],
    },
    {
      label: "교역과 생계",
      title: "면화에 물을 먼저 대면",
      subtitle: "8장 · 교역과 생계 (가정)",
      diagram: draw(2, "관개용수 배분", ["면화 밖의 물", "40 → 15"], ["식량용 10", "생활·생태 5"]),
      takeaway: "**면화**를 뺀 다른 용도에 돌아갈 물이 25 줄어든다",
      narration: "(가정) 중앙아시아에서 물 100 중 면화에 60을 썼다. 물 70 중 55를 면화에 먼저 쓰면 다른 몫은 40에서 15로 줄어든다. 식량용 10과 생활·생태계 몫 5가 그 안에서 갈린다.",
      mentions: ["면화", "식량용 10", "15"],
    },
  ],
};
