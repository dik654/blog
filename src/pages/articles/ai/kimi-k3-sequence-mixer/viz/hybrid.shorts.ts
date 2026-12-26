import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** #hybrid 절 머리: 69 KDA와 24 MLA가 93층이 되는 순서. 숫자는 본문 값이다. */
export const KSM_HYBRID: ShortExplainerSpec = {
  id: "ksm-hybrid",
  tag: "3절 섞는 순서",
  question: "MLA는 어디에 낄까?",
  scenes: branchSteps([
    {
      label: "세 층",
      title: "KDA 세 층이 고정 state를 이어서 고친다",
      subtitle: "token 원문은 남지 않는다",
      add: [["kda", "KDA 셋", "고정 state", 0, 0], ["hit", "충돌", "과거가 겹침", 0, 1, "warn"]],
      link: [["kda", "hit"]],
      focus: ["kda"],
      takeaway: "**KDA 셋**만으로는 정확히 되찾는 힘이 약할 수 있다",
      narration: "KDA 셋은 과거를 고정 크기 state에 눌러 담는다. 서로 다른 과거가 같은 좌표에 겹치는 충돌이 생길 수 있다.",
    },
    {
      label: "한 층",
      title: "이어지는 MLA 한 층이 token 기억을 직접 읽는다",
      subtitle: "출력에는 gate가 붙는다",
      add: [["mla", "MLA 하나", "직접 조회", 1, 1], ["gate", "출력 gate", "통과량 조절", 1, 2]],
      link: [["hit", "mla"], ["mla", "gate"]],
      focus: ["mla", "gate"],
      takeaway: "**MLA 하나**가 압축한 K/V 캐시에서 직접 읽는다",
      narration: "세 층 뒤의 MLA 하나는 작게 줄인 K/V 캐시를 읽어 충돌을 보강하고, 출력 gate가 residual에 보낼 양을 정한다.",
    },
    {
      label: "23번",
      title: "묶음 23개 뒤에 MLA 하나를 더 둔다",
      subtitle: "3:1은 K3의 구성일 뿐",
      add: [["all", "합계 93층", "69 더하기 24", 0, 2, "store"]],
      link: [["gate", "all"]],
      focus: ["all"],
      takeaway: "23×3=69, 23+1=24라서 **합계 93층**이다",
      narration: "이 묶음을 23번 쌓고 마지막 global MLA를 더하면 KDA 69층과 MLA 24층, 합계 93층이다. 모든 작업에 가장 좋은 비율이라는 뜻은 아니다.",
    },
  ]),
};
