import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_EVM_APP = {
  id: "bc-nav-evm-app", tag: "2부 체인 비교", question: "지갑의 이름과 장부의 이름이 다르다면?",
  scenes: follow([
    {
      target: null, node: ["체인 비교", "실행 요청", "체인별 기록"],
      title: "이더리움 방식의 거래를 처리하는 체인", subtitle: "실행 요청 → 체인별 기록",
      takeaway: "하나의 **실행 요청**에 대해 앱과 노드에 남은 기록을 짝짓는다.",
      narration: "한 체인 안에서 실행과 합의가 만나는 경로를 찾고 여러 구현이 서로 다른 이름으로 기록하는 값을 비교한다.",
      mentions: ["실행 요청"],
    },
    {
      target: "cosmos-evm", node: ["거래 식별", "지갑의 거래", "블록 위치"],
      title: "지갑에 표시된 거래를 다른 장부에서도 찾을 수 있을까?", subtitle: "거래의 두 가지 이름",
      takeaway: "**지갑의 거래**를 블록 안에서 다시 찾으려면 두 기록에 쓰인 이름을 연결해야 한다.",
      narration: "두 체인의 사례에서 이더리움 형식의 거래와 블록에 기록된 거래를 연결하는 값을 찾아본다.",
      mentions: ["지갑의 거래"],
    },
    {
      target: "cosmos-bridge", node: ["후속 처리", "결정된 블록", "앱이 한 일"],
      title: "블록이 결정되면 어느 프로그램이 다음 일을 맡을까?", subtitle: "블록을 넘긴 뒤 일어나는 일",
      takeaway: "**결정된 블록**을 읽은 프로그램이 실행 결과나 보상 내역을 남긴다.",
      narration: "실행 엔진으로 블록 자료를 넘기는 사례와 확정된 기록을 보상에 반영하는 사례를 나눠 본다.",
      mentions: ["결정된 블록"],
    },
  ], fromParent(["5권 앱과 합의", "2부 체인 비교"], 2), "한 거래가 남긴 두 이름"),
} satisfies ShortExplainerSpec;
