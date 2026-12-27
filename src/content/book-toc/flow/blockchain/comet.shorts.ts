import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_COMET = {
  id: "bc-nav-comet", tag: "1부 블록 전달", question: "접수한 거래를 앱은 언제 처리할까?",
  scenes: follow([
    {
      target: null, node: ["블록 전달", "도착한 거래", "앱이 받은 블록"],
      title: "CometBFT가 블록을 넘기는 과정", subtitle: "도착한 거래 → 앱이 받은 블록",
      takeaway: "**도착한 거래**가 여러 노드의 결정을 거쳐 앱에 전달된다.",
      narration: "거래를 받은 합의 엔진과 실제 거래를 처리할 앱 사이의 메시지를 따라간다.",
      mentions: ["도착한 거래"],
    },
    {
      target: "comet-parts", node: ["역할 구분", "앱과 노드", "나눈 역할"],
      title: "어떤 일을 앱이 맡고 어떤 일을 합의 엔진이 맡을까?", subtitle: "블록과 표를 읽는 두 프로그램",
      takeaway: "**앱과 노드**를 나란히 놓고 어느 쪽이 거래를 처리하고 순서를 정하는지 본다.",
      narration: "Cosmos SDK와 CometBFT의 역할을 구분하고 블록과 표가 오갈 때 확인하는 내용을 짚는다.",
      mentions: ["앱과 노드"],
    },
    {
      target: "comet-round", node: ["제안 과정", "전달한 거래", "라운드 결과"],
      title: "한 노드에서 승인한 거래를 다른 노드도 이미 처리했을까?", subtitle: "도착한 거래가 제안에 오르는 때",
      takeaway: "**전달한 거래**가 대기열에 들어갔어도 아직 블록에 실리지 않았을 수 있다.",
      narration: "거래가 전달되는 경로에서 대기열에 들어온 시점과 합의를 위한 제안에 실린 시점을 찾는다.",
      mentions: ["전달한 거래"],
    },
    {
      target: "comet-save", node: ["반영 시점", "앱 호출", "저장한 상태"],
      title: "프로그램을 다시 시작했을 때 무엇을 기준으로 이어 갈까?", subtitle: "앱 호출과 저장한 결과",
      takeaway: "**앱 호출**을 마친 때와 새 상태를 저장한 때를 구분한다.",
      narration: "앱과 합의 엔진이 주고받은 호출 기록에서 실행을 마친 시점과 값을 저장한 시점을 찾는다.",
      mentions: ["앱 호출"],
    },
  ], fromParent(["5권 앱과 합의", "1부 블록 전달"], 1), "거래를 받은 앱과 검증자"),
} satisfies ShortExplainerSpec;
