import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 2권 세계사 · settlement → borders
const draw = recordPath([
  ["이동과 정착", "식량과 비축"],
  ["바다와 국경", "권리와 참여"],
], { path: ["역사", "세계사"], origin: { x: 222, y: 99 } });

export const HISTORY_VOLUME_WORLD_SHORT: ShortExplainerSpec = {
  id: "hist-v-world",
  tag: "2권 세계사",
  question: "사람들이 길을 열고도 그 길을 함께 쓰지 못한 까닭은?",
  scenes: [
    {
      label: "출발",
      title: "먹을거리가 줄어들면 길이 필요하다",
      subtitle: "2권 세계사 (가정)",
      diagram: draw(0, "세 경로", ["집 근처", "60 → 30"], ["먼 곳과 교환", "35 + 20"], "compare"),
      takeaway: "**교환**을 늘려도 가뭄에 잃은 식량을 다 메우지 못한다",
      narration: "(가정) 집 근처에서 얻는 식량이 60에서 30으로 줄어든다. 먼 곳에서 35를 구하고 이웃과 교환해 20을 더해도 평소 100을 먹던 사람들에게는 15가 모자란다.",
      mentions: ["집 근처", "교환", "35", "20"],
    },
    {
      label: "이동과 정착",
      title: "다음 계절을 위해 일부를 남겨 둔다",
      subtitle: "1부 · 이동과 정착 (가정)",
      diagram: draw(1, "남겨 둔 곡물", ["흉년 수확", "50단위"], ["비축분 추가", "70단위"]),
      takeaway: "**흉년 수확**에 비축분을 더해 종자와 먹을 몫을 나눈다",
      narration: "(가정) 곡물을 저장하는 마을이라면 흉년 수확 50단위에 비축분 20단위를 더해 70단위를 쓴다. 여러 사람이 창고를 함께 쓰면 그중 누구에게 얼마나 배급할지도 정해야 한다.",
      mentions: ["흉년 수확", "비축분", "70단위"],
    },
    {
      label: "바다와 국경",
      title: "같은 나라에 살아도 표가 없는 사람이 있다",
      subtitle: "2부 · 바다와 국경 (가정)",
      diagram: draw(2, "선택권의 차이", ["공화국 주민", "100명"], ["투표 자격", "30명"]),
      takeaway: "**투표 자격**을 살피면 권리를 누가 얻었는지 드러난다",
      narration: "(가정) 공화국 주민 100명 중 재산이나 성별, 신분 조건을 통과한 30명만 투표 자격을 얻는다. 바다를 건너 제국이 뻗어 갈 때 누가 일하고 누가 결정했는지 따질 때도 권리와 의무를 함께 읽는다.",
      mentions: ["투표 자격", "100명", "30명"],
    },
  ],
};
