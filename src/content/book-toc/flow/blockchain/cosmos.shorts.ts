import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_COSMOS = {
  id: "bc-nav-cosmos", tag: "5권 앱과 합의", question: "블록을 고르는 쪽과 거래를 계산하는 쪽은 무엇을 주고받을까?",
  scenes: follow([
    {
      target: null, node: ["앱과 합의", "거래 요청", "앱의 기록"],
      title: "같은 거래를 서로 다른 앱이 받으면?", subtitle: "Cosmos에서 합의와 앱이 만나는 곳",
      takeaway: "**앱과 합의** 엔진을 잇는 요청에서 누가 순서를 정하고 값을 바꾸는지 본다.",
      narration: "거래 한 건이 제안에 들어가기 전과 블록이 확정된 뒤를 나눠 보자. 어느 프로그램이 무엇을 저장했는지 표시한다. 서로 다른 체인에서 한 요청에 붙은 이름을 따라가면서 어느 지점에서 다른 프로그램으로 처리가 넘어가는지 확인한다.",
      mentions: ["앱과 합의"],
    },
    {
      target: "comet", node: ["블록 전달", "도착한 거래", "앱이 받은 블록"],
      title: "접수한 거래를 앱은 언제 처리할까?", subtitle: "CometBFT가 블록을 넘기는 과정",
      takeaway: "**도착한 거래**가 여러 노드의 결정을 거쳐 앱에 전달된다.",
      narration: "거래를 받은 합의 엔진과 실제 거래를 처리할 앱 사이의 메시지를 따라간다.",
      mentions: ["도착한 거래"],
    },
    {
      target: "evm-app", node: ["체인 비교", "실행 요청", "체인별 기록"],
      title: "지갑의 이름과 장부의 이름이 다르다면?", subtitle: "이더리움 방식의 거래를 처리하는 체인",
      takeaway: "하나의 **실행 요청**에 대해 앱과 노드에 남은 기록을 짝짓는다.",
      narration: "한 체인 안에서 실행과 합의가 만나는 경로를 찾고 여러 구현이 서로 다른 이름으로 기록하는 값을 비교한다.",
      mentions: ["실행 요청"],
    },
  ], fromParent(["5권 앱과 합의"], 5), "지갑에서 거래를 보낸 뒤"),
} satisfies ShortExplainerSpec;
