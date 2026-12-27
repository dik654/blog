import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 8장 교역과 생계 · economic-history/southeast-asia-ports-plantations-and-export-industrialization → economic-history/central-asia-pastoralism-irrigation-planning-and-corridors → economic-history/oceania-indigenous-land-settler-exports-and-island-economies
const draw = recordPath([
  ["동남아 항구", "현지의 몫"],
  ["중앙아시아", "면화와 물"],
  ["오세아니아", "관광과 송금"],
], { path: ["역사", "3권 경제사", "교역과 생계"], origin: { x: 222, y: 99 } });

export const HISTORY_CHAPTER_LIVELIHOOD_SHORT: ShortExplainerSpec = {
  id: "hist-c-livelihood",
  tag: "8장 교역과 생계",
  question: "먼 곳과 이어진 경제에서 현지에 남는 몫은 얼마일까?",
  scenes: [
    {
      label: "출발",
      title: "항구의 수출액을 가구의 소득으로 읽을까",
      subtitle: "8장 교역과 생계",
      diagram: draw(0, "현지의 몫", ["항구", "수출액"], ["가구", "생활비"]),
      takeaway: "**수출액**을 나눠 봐야 현지에 남는 몫을 알 수 있다",
      narration: "항구에서 집계한 수출액에는 운송비와 수입 재료비도 들어 있다. 가구가 생활비로 쓸 돈을 알려면 상품을 판 뒤 누구에게 돈이 갔는지 따져야 한다.",
      mentions: ["항구", "수출액", "생활비"],
    },
    {
      label: "동남아 항구",
      title: "수출 100 중 현지에 20이 남는다면",
      subtitle: "8.1 · 동남아 항구 (가정)",
      diagram: draw(1, "현지 몫 20", ["수출 100", "비용 등 80"], ["남은 몫", "20"]),
      takeaway: "**비용**에 섞인 현지 소득도 더 들여다봐야 한다",
      narration: "(가정) 동남아 항구의 수출 100에서 생산 비용 30과 운송·보험료 15, 세금과 해외로 보낸 이익 35를 빼면 20이 남는다. 생산 비용에 현지 소농의 소득과 수입 비료값이 섞여 있다면 20만 보고 현지 몫을 확정하기 어렵다.",
      mentions: ["동남아 항구", "수출 100", "비용"],
    },
    {
      label: "중앙아시아",
      title: "물이 30 줄 때 면화 몫은 5 줄었다",
      subtitle: "8.2 · 중앙아시아 (가정)",
      diagram: draw(2, "면화 밖 물 15", ["물 100", "면화에 60"], ["물 70", "면화에 55"]),
      takeaway: "**면화** 밖으로 돌아갈 물은 40에서 15로 준다",
      narration: "(가정) 중앙아시아의 물 100 가운데 면화에 60을 쓰면 다른 용도로 40이 남는다. 물 70 중 면화에 55를 먼저 쓰면 식량용 10과 가정·생태계 몫 5뿐이다.",
      mentions: ["물 100", "면화에 60", "물 70"],
    },
    {
      label: "오세아니아",
      title: "관광객과 송금이 함께 줄어들면",
      subtitle: "8.3 · 오세아니아 (가정)",
      diagram: draw(3, "남은 총액 75", ["관광 수입", "30 → 10"], ["송금", "25 → 20"], "compare"),
      takeaway: "**관광 수입**과 송금이 줄어 합계는 100에서 75가 된다",
      narration: "(가정) 오세아니아 섬의 관광 수입이 30에서 10으로, 송금이 25에서 20으로 준다. 현지 생산 35와 지원금 10이 그대로여도 총액은 75다. 위기에 송금이 늘어 충격을 덜어 주는 경우도 있다.",
      mentions: ["관광 수입", "송금", "75"],
    },
  ],
};
