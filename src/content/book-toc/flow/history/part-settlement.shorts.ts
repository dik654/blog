import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 1부 이동과 정착 · food → routes
const draw = recordPath([
  ["먹을거리와 도시", "저장과 배급"],
  ["길과 지식", "운송과 필사"],
], { path: ["역사", "세계사", "이동과 정착"], origin: { x: 222, y: 25 } });

export const HISTORY_PART_SETTLEMENT_SHORT: ShortExplainerSpec = {
  id: "hist-p-settlement",
  tag: "1부 이동과 정착",
  question: "창고에서 길 위로 나온 곡물은 어디에 쓰일까?",
  scenes: [
    {
      label: "출발",
      title: "창고에 들어온 곡물은 누가 나눴을까",
      subtitle: "1부 이동과 정착 (가정)",
      diagram: draw(0, "곡물 장부", ["창고에 든 양", "100바구니"], ["배급할 양", "누가 정할까"]),
      takeaway: "**100바구니**를 다 오늘 먹어도 될까?",
      narration: "(가정) 도시에 곡물 100바구니가 들어왔다. 오늘 일한 사람에게 배급할 양과 다음 파종을 위해 남길 양을 장부에서 구분한다.",
      mentions: ["100바구니", "배급할 양"],
    },
    {
      label: "먹을거리와 도시",
      title: "곡물을 받을 사람과 받을 때를 정한다",
      subtitle: "1장 · 먹을거리와 도시 (가정)",
      diagram: draw(1, "배급과 비축", ["배급 40", "농민과 노동자"], ["비축 15", "흉년과 파종"]),
      takeaway: "**배급 40**과 비축 15는 쓰는 때가 다르다",
      narration: "(가정) 도시의 곡물 100바구니 중 농민과 노동자 배급 40바구니와 비축 15바구니를 먼저 구분한다. 장인과 사원, 관리에게 가는 나머지 몫도 창고 기록에 남긴다.",
      mentions: ["배급 40", "비축 15", "농민과 노동자"],
    },
    {
      label: "길과 지식",
      title: "먼 곳까지 옮길 때 드는 비용을 센다",
      subtitle: "2장 · 길과 지식 (가정)",
      diagram: draw(2, "길 위의 비용", ["공납 100자루", "도로와 운송 20"], ["변경 수비대", "25자루"]),
      takeaway: "**도로와 운송**에 쓸 몫도 지방이 낸 곡물에서 나온다",
      narration: "(가정) 지방의 공납 100자루 중 도로와 운송에 20자루, 변경 수비대에 25자루를 배정한다. 먼 길을 유지할 비용이 들듯 배움과 필사가 이어지려면 숙식과 재료를 댈 곳이 필요하다.",
      mentions: ["공납 100자루", "도로와 운송", "25자루"],
    },
  ],
};
