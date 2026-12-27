import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 2장 길과 지식 · global-history/empires-roads-taxes-and-law → global-history/trade-religion-and-translation-networks → global-history/monasteries-schools-manuscripts-and-knowledge-transmission → global-history/pastoral-mobility-steppe-empires-and-settled-frontiers
const draw = recordPath([
  ["제국의 세금", "수비대의 몫"],
  ["항구의 거래", "향신료의 길"],
  ["필사와 배움", "숙식과 재료"],
  ["초원의 이동", "겨울과 교역"],
], { path: ["역사", "2권 세계사", "길과 지식"], origin: { x: 222, y: 99 } });

export const HISTORY_CHAPTER_ROUTES_SHORT: ShortExplainerSpec = {
  id: "hist-c-routes",
  tag: "2장 길과 지식",
  question: "사람과 물자, 지식은 같은 길로 움직였을까?",
  scenes: [
    {
      label: "출발",
      title: "처음 보낸 양이 끝까지 갈까",
      subtitle: "2장 길과 지식 (가정)",
      diagram: draw(0, "이동 기록", ["곡물 100자루", "출발한 양"], ["어디까지 갈까", "비용과 배분"]),
      takeaway: "**출발한 양**과 마지막에 남은 양 사이를 따라간다",
      narration: "(가정) 지방에서 곡물 100자루를 걷었다. 출발한 양을 알더라도 길에서 얼마를 쓰고 어디에 얼마를 남겼는지 확인해야 실제 쓰임이 보인다.",
      mentions: ["곡물 100자루", "출발한 양"],
    },
    {
      label: "제국의 세금",
      title: "세금으로 걷은 곡물은 길에서도 든다",
      subtitle: "2.1 · 제국의 세금 (가정)",
      diagram: draw(1, "수비대 몫 25", ["공납", "100자루"], ["변경 수비대", "25자루"]),
      takeaway: "**공납** 가운데 일부는 물자를 옮기는 데 쓴다",
      narration: "(가정) 공납 100자루 가운데 지방 창고와 급료에 30자루, 변경 수비대에 25자루를 배정한다. 도로와 운송에 20자루, 구휼에 15자루를 쓰고 10자루는 길에서 잃는다.",
      mentions: ["공납", "변경 수비대", "25자루"],
    },
    {
      label: "항구의 거래",
      title: "향신료가 세 항구를 거치며 절반이 남는다",
      subtitle: "2.2 · 항구의 거래 (가정)",
      diagram: draw(2, "향신료 50묶음", ["동남아 항구", "100묶음"], ["서아시아", "50묶음"]),
      takeaway: "**향신료**가 닿은 항구에서 신앙도 함께 퍼졌을까?",
      narration: "(가정) 동남아 항구를 떠날 향신료 100묶음에서 현지 소비와 세금으로 20묶음을 뺀다. 인도 항구에서 30묶음을 더 팔면 서아시아로 갈 몫은 50묶음이다. 신앙과 지식이 퍼진 속도는 물량만으로 알기 어렵다.",
      mentions: ["향신료", "100묶음", "50묶음"],
    },
    {
      label: "필사와 배움",
      title: "후원이 줄면 다음 세대의 책은 누가 베낄까",
      subtitle: "2.3 · 필사와 배움 (가정)",
      diagram: draw(3, "숙식 밖 25", ["후원", "100 → 70"], ["숙식 45 유지", "남은 자원 25"]),
      takeaway: "**숙식**을 유지하면 필사에 쓸 자원이 줄어든다",
      narration: "(가정) 학습 공동체의 후원이 100에서 70으로 줄어도 숙식에 45를 쓰면 25가 남는다. 필사를 먼저 줄이면 당장 수업을 열어도 다음 세대가 볼 책은 줄어든다.",
      mentions: ["후원", "숙식", "25"],
    },
    {
      label: "초원의 이동",
      title: "가축 열 마리가 줄어든 사이",
      subtitle: "2.4 · 초원의 이동 (가정)",
      diagram: draw(4, "가축 90마리", ["겨울을 난 떼", "100 → 85"], ["출생과 지출", "+25 − 20"]),
      takeaway: "**가축** 수의 차이만 보면 곡물과 바꾼 몫이 빠진다",
      narration: "(가정) 가축 100마리 가운데 85마리가 겨울을 났다. 봄에 25마리가 태어나고 곡물과 세금, 의례에 20마리를 쓰면 90마리가 남는다. 목초지를 오간 길과 도시를 잇는 교역이 한 살림에서 만난다.",
      mentions: ["가축", "85", "25", "20"],
    },
  ],
};
