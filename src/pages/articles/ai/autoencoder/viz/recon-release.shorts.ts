import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** reconstruction-anomaly-detection #release 절 머리: 그림자 → 일부 → 전면, 넘으면 되돌리기. */
export const RECON_RELEASE: ShortExplainerSpec = {
  id: "recon-release",
  tag: "4절 배포 순서",
  question: "어떻게 되돌리나?",
  scenes: branchSteps([
    {
      label: "그림자",
      title: "처음에는 판정을 기록만 한다",
      subtitle: "실제 조치 없음",
      add: [["shadow", "그림자 배포", "조치 없음", 0, 0], ["log", "경보 기록", "v7의 판정", 0, 1, "store"]],
      link: [["shadow", "log"]],
      focus: ["shadow"],
      takeaway: "**그림자 배포**는 아무 조치도 하지 않는다",
      narration: "그림자 배포에서는 새 판정값의 경보 기록만 남기고 실제 조치는 하지 않는다.",
    },
    {
      label: "넓히기",
      title: "위험이 낮은 대상부터 v7을 쓴다",
      subtitle: "한계를 통과하면 넓힌다",
      add: [["part", "일부 적용", "v7 시작", 1, 1], ["all", "전면 적용", "통과 뒤", 1, 2]],
      link: [["log", "part"], ["part", "all"]],
      focus: ["part", "all"],
      takeaway: "**일부 적용**을 통과해야 **전면 적용**으로 간다",
      narration: "일부 적용으로 v7을 낮은 위험의 대상부터 쓰고, 합의한 경보 부담과 놓침 한계를 통과한 뒤 전면 적용으로 넓힌다.",
    },
    {
      label: "되돌리기",
      title: "한계를 넘으면 v6이나 규칙 경보로 돌아간다",
      subtitle: "모델은 그대로 둔다",
      add: [["back", "되돌리기", "v6·규칙", 0, 2, "warn"]],
      link: [["all", "back"]],
      focus: ["back"],
      takeaway: "**되돌리기**는 판정 버전만 바꾼다",
      narration: "한계를 넘으면 되돌리기를 한다. 직전 판정값 v6이나 기존 규칙 경보로 바꾸고 모델은 다시 배포하지 않는다.",
    },
  ]),
};
