import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** #depth-attention 절 머리: query·key 점수 → 비율 → value 가중합. 비율 [0.5, 0.3, 0.2]는 본문 예다. */
export const KDR_ATTENTION: ShortExplainerSpec = {
  id: "kdr-attention",
  tag: "2절 층 고르기",
  question: "층을 어떻게 섞지?",
  scenes: branchSteps([
    {
      label: "견주기",
      title: "현재 층의 query를 앞선 층의 key와 견준다",
      subtitle: "토큰이 아니라 층을 고른다",
      add: [["query", "층 query", "현재 층", 0, 0], ["keys", "층 key", "앞선 세 층", 0, 1]],
      link: [["query", "keys"]],
      focus: ["query", "keys"],
      takeaway: "**층 query**와 **층 key**의 내적이 점수다",
      narration: "현재 층이 가진 층 query를 embedding과 앞선 층의 층 key에 내적해 적합도를 낸다.",
    },
    {
      label: "비율",
      title: "점수를 합이 1인 비율로 바꾼다",
      subtitle: "softmax",
      add: [["weight", "비율", "0.5 0.3 0.2", 1, 1]],
      link: [["keys", "weight"]],
      focus: ["weight"],
      takeaway: "**비율**은 사용량이지 중요도의 증명이 아니다",
      narration: "softmax를 거친 비율이 0.5, 0.3, 0.2라면 첫 source를 가장 크게 쓴다. 이 숫자가 인과 관계를 증명하지는 않는다.",
    },
    {
      label: "합치기",
      title: "value를 비율대로 더해 이번 층의 입력을 만든다",
      subtitle: "직전 상태 하나를 대신한다",
      add: [["mix", "층 입력", "value의 가중합", 1, 2, "store"]],
      link: [["weight", "mix"]],
      focus: ["mix"],
      takeaway: "**층 입력**은 앞선 value의 가중합이다",
      narration: "source마다의 value에 비율을 곱해 더한 것이 이번 층 입력이다.",
    },
  ]),
};

/** #evidence 절 머리: 고르는 자유와 저장 비용을 함께 적는다. */
export const KDR_EVIDENCE: ShortExplainerSpec = {
  id: "kdr-evidence",
  tag: "4절 얻고 잃기",
  question: "무엇을 맞바꾸나?",
  scenes: branchSteps([
    {
      label: "전부 두기",
      title: "층마다 source를 두면 세밀하지만 상태가 크다",
      subtitle: "Full 방식",
      add: [["full", "Full 방식", "층마다 고름", 0, 0], ["cost", "상태와 통신", "층 수에 비례", 0, 1, "warn"]],
      link: [["full", "cost"]],
      focus: ["full"],
      takeaway: "**Full 방식**은 자유가 큰 만큼 비싸다",
      narration: "Full 방식은 어느 층이든 따로 고르지만 상태와 통신이 층 수에 따라 늘어난다.",
    },
    {
      label: "묶어 두기",
      title: "block으로 묶으면 비용은 줄고 자유도 준다",
      subtitle: "Block 방식",
      add: [["block", "Block 방식", "source 9개", 1, 0], ["lost", "잃는 것", "안쪽 층 선택", 1, 1, "warn"]],
      link: [["full", "block"], ["block", "lost"]],
      focus: ["block", "lost"],
      takeaway: "**Block 방식**은 block 안 층을 따로 못 고른다",
      narration: "Block 방식은 source를 9개로 묶어 비용을 제한한다. 대신 잃는 것은 block 안의 층을 하나씩 고를 자유다.",
    },
    {
      label: "근거 범위",
      title: "논문의 식과 실험이 받치는 곳까지만 말한다",
      subtitle: "Attention Residuals",
      add: [["paper", "근거 범위", "식과 보고 실험", 1, 2]],
      link: [["lost", "paper"]],
      focus: ["paper"],
      takeaway: "**근거 범위** 밖의 이득은 주장하지 않는다",
      narration: "근거 범위는 논문의 방법 식, 복잡도, 보고한 실험까지다. 모든 깊이에서 같은 이득이 난다고 읽지 않는다.",
    },
  ]),
};
