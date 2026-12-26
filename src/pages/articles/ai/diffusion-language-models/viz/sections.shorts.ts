import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** 본문 대응: #reverse-sampling — 전부 MASK에서 시작해 채우고, 못 믿을 곳을 다시 가린다. */
export const DLM_REVERSE: ShortExplainerSpec = {
  id: "dlm-reverse",
  tag: "reverse step",
  question: "한 step에 뭘 하나?",
  scenes: branchSteps([
    {
      label: "출발",
      title: "응답 위치를 전부 MASK로 놓는다",
      subtitle: "길이 L을 먼저 잡는다",
      add: [
        ["all", "전부 MASK", "L개 위치", 0, 0],
        ["net", "denoiser", "양쪽 문맥", 1, 1],
      ],
      link: [["all", "net"]],
      focus: ["net"],
      takeaway: "**denoiser**가 가려진 위치 전부를 한 번에 낸다",
      narration: "전부 MASK인 상태에서 출발해, denoiser가 위치마다 vocabulary 분포를 낸다.",
    },
    {
      label: "채움",
      title: "일부를 채우고 확정할 수를 정한다",
      subtitle: "다음 time의 mask 수에 맞춘다",
      add: [["fill", "잠정 채움", "후보 token", 1, 0]],
      link: [["net", "fill"]],
      focus: ["fill"],
      takeaway: "**잠정 채움**은 아직 확정이 아니다",
      narration: "이번 step의 잠정 채움 가운데 다음 time의 mask 수에 맞춰 확정할 token을 고른다.",
    },
    {
      label: "다시 가림",
      title: "신뢰도 낮은 곳은 다시 MASK로 보낸다",
      subtitle: "S번 되풀이",
      add: [["re", "다시 MASK", "낮은 신뢰도", 0, 1, "warn"]],
      link: [["fill", "re"], ["re", "net", "dashed"]],
      focus: ["re"],
      takeaway: "**다시 MASK**한 곳은 다음 forward가 고친다",
      narration: "못 믿을 위치는 다시 MASK로 보내고 denoiser가 문맥 전체를 보고 다시 예측한다. 다만 잘못 뽑은 고신뢰도 token은 그대로 굳을 수 있다.",
    },
  ]),
};

/** 본문 대응: #world-model-boundary — 문장 복원과 행동 뒤 상태 예측은 다른 능력이다. */
export const DLM_BOUNDARY: ShortExplainerSpec = {
  id: "dlm-boundary",
  tag: "세 가지 축",
  question: "세계 모델일까?",
  scenes: branchSteps([
    {
      label: "문장",
      title: "Diffusion LLM은 이산 sequence를 다듬는다",
      subtitle: "infilling과 임의 순서",
      add: [["lm", "문장 복원", "token 다듬기", 0, 0], ["img", "공간 생성", "image 표본", 1, 1]],
      focus: ["lm"],
      takeaway: "**문장 복원**이 이 글의 능력이다",
      narration: "문장 복원은 아무 순서로나 빈칸을 채우는 새 policy를 준다.",
    },
    {
      label: "그림",
      title: "image diffusion은 공간 표본을 만든다",
      subtitle: "원리는 공유한다",
            focus: ["img"],
      takeaway: "**공간 생성**은 원리를 나눠 갖는 다른 축이다",
      narration: "공간 생성과 문장 복원은 noise에서 되돌린다는 원리만 공유한다.",
    },
    {
      label: "세계",
      title: "world model은 행동 뒤 상태를 내다본다",
      subtitle: "추가 목적과 평가",
      add: [["wm", "행동 전이", "state+action", 0, 1, "warn"]],
      link: [["lm", "wm", "dashed"], ["img", "wm", "dashed"]],
      focus: ["wm"],
      takeaway: "**행동 전이**는 따로 학습하고 평가해야 한다",
      narration: "행동 전이를 맡으려면 visual state와 time, action을 함께 표현하고 dynamics objective와 closed-loop 평가가 더 필요하다.",
    },
  ]),
};
