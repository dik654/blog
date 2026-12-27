import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 5부 제도와 분배 · claims → measures
const draw = recordPath([
  ["채무와 배분", "배당 기준"],
  ["통계 속 몫", "받는 사람 수"],
], { path: ["역사", "경제사", "제도와 분배"], origin: { x: 222, y: 173 } });

export const HISTORY_PART_DISTRIBUTION_SHORT: ShortExplainerSpec = {
  id: "hist-p-distribution",
  tag: "5부 제도와 분배",
  question: "돈을 나눌 때 누구의 권리와 어떤 기준을 따를까?",
  scenes: [
    {
      label: "출발",
      title: "조합에 30이 남으면 한 사람은 얼마나 받을까",
      subtitle: "5부 제도와 분배 (가정)",
      diagram: draw(0, "배분의 기준", ["한 해의 잉여", "30"], ["조합원 한 명", "얼마를 받을까"]),
      takeaway: "**한 해의 잉여** 전부가 조합원에게 바로 돌아가지는 않는다",
      narration: "(가정) 한 해의 잉여가 30이다. 이를 두고 총회가 열린다. 돈을 얼마나 남겨 두고, 나머지를 어떤 기준으로 조합원에게 돌려줄지 정해야 한다.",
      mentions: ["한 해의 잉여", "30", "조합원"],
    },
    {
      label: "채무와 배분",
      title: "표결로 배당액을 정한 뒤 이용액을 따진다",
      subtitle: "9장 · 채무와 배분 (가정)",
      diagram: draw(1, "잉여를 나눔", ["잉여 30", "적립 12·교육 3"], ["배당 15", "이용 비율대로"]),
      takeaway: "**배당 15**에서 이용 비율이 10%인 사람은 1.5를 받는다",
      narration: "(가정) 협동조합이 잉여 30을 적립 12와 교육비 3, 배당 15로 나눈다. 총회에서 표를 행사하는 기준과 배당을 나눌 때 쓰는 이용 비율은 서로 다를 수 있다.",
      mentions: ["잉여 30", "배당 15", "이용 비율"],
    },
    {
      label: "통계 속 몫",
      title: "보험료를 내는 사람과 받는 사람을 다시 센다",
      subtitle: "10장 · 통계 속 몫 (가정)",
      diagram: draw(2, "연금의 분모", ["수급자 25명", "급여 48"], ["수급자 32명", "급여 30"]),
      takeaway: "**수급자**가 늘고 가입자가 줄면 같은 보험료율로는 부족하다",
      narration: "(가정) 임금 100과 보험료율 12%가 같다. 운영비나 다른 급여가 없을 때 가입자 100명이 내고 수급자 25명이 받으면 한 사람당 급여 48이 돌아간다. 가입자 80명과 수급자 32명이라면 30씩 받는다.",
      mentions: ["수급자 25명", "수급자 32명", "급여 48"],
    },
  ],
};
