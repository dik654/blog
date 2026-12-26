import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** #release 절 머리: 폭만 줄이면 남는 두 실패와 각 담당 장치. */
export const KLM_RELEASE: ShortExplainerSpec = {
  id: "klm-release",
  tag: "4절 세 장치",
  question: "폭만 줄이면 될까?",
  scenes: branchSteps([
    {
      label: "폭",
      title: "고른 전문가의 계산 폭만 줄인다",
      subtitle: "남는 실패가 있다",
      add: [["width", "폭 줄이기", "3584 폭", 0, 0], ["left", "남는 실패", "부하와 큰 값", 0, 1, "warn"]],
      link: [["width", "left"]],
      focus: ["width"],
      takeaway: "**폭 줄이기**는 계산량 하나만 다룬다",
      narration: "폭 줄이기는 고른 전문가의 계산 폭을 3584로 내린다. 붐비는 전문가와 튀는 값이라는 남는 실패는 그대로다.",
    },
    {
      label: "값",
      title: "튀는 값은 cap과 정규화가 맡는다",
      subtitle: "SiTU와 RMSNorm",
      add: [["value", "값 누르기", "SiTU·RMSNorm", 1, 1]],
      link: [["left", "value"]],
      focus: ["value"],
      takeaway: "**값 누르기**가 activation의 큰 값을 맡는다",
      narration: "값 누르기는 SiTU의 soft cap과 합친 출력의 RMSNorm이 맡는다.",
    },
    {
      label: "부하",
      title: "붐비는 전문가는 다음 step의 bias가 맡는다",
      subtitle: "Quantile Balancing",
      add: [["load", "부하 맞춤", "다음 step bias", 1, 2], ["log", "따로 기록", "실패마다 담당", 0, 2, "store"]],
      link: [["value", "load"], ["load", "log"]],
      focus: ["load", "log"],
      takeaway: "**따로 기록**해야 어느 장치가 일했는지 남는다",
      narration: "부하 맞춤은 다음 step bias로 한다. 세 실패를 따로 기록하면 한 장치가 전체 효율을 만들었다고 잘못 돌리지 않는다.",
    },
  ]),
};
