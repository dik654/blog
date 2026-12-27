import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_COSMOS_BRIDGE = {
  id: "bc-nav-cosmos-bridge", tag: "5장 후속 처리", question: "블록이 결정되면 어느 프로그램이 다음 일을 맡을까?",
  scenes: follow([
    {
      target: null, node: ["후속 처리", "결정된 블록", "앱이 한 일"],
      title: "블록을 넘긴 뒤 일어나는 일", subtitle: "결정된 블록 → 앱이 한 일",
      takeaway: "**결정된 블록**을 읽은 프로그램이 실행 결과나 보상 내역을 남긴다.",
      narration: "실행 엔진으로 블록 자료를 넘기는 사례와 확정된 기록을 보상에 반영하는 사례를 나눠 본다.",
      mentions: ["결정된 블록"],
    },
    {
      target: "blockchain/omni-octane", node: ["실행으로 전달", "앱의 호출", "실행할 자료"],
      title: "합의와 실행 프로그램 사이에 무엇이 오갈까?", subtitle: "앱의 호출 → 실행할 자료",
      takeaway: "**앱의 호출**에서 실행할 자료를 꺼내 다른 프로그램에 건넨다.",
      narration: "Omni의 한 블록을 정한다. 합의 엔진과 앱 사이에서 주고받는 내용과 앱이 실행 프로그램에 넘긴 내용을 두 줄로 그린다.",
      mentions: ["앱의 호출"],
    },
    {
      target: "blockchain/berachain", node: ["보상 반영", "확정된 블록", "보상 기록"],
      title: "블록을 정한 뒤 보상은 어디에 남을까?", subtitle: "확정된 블록 → 보상 기록",
      takeaway: "**확정된 블록**을 기준으로 보상에 관한 후속 기록을 찾는다.",
      narration: "Berachain의 예에서 블록이 정해진 순간을 먼저 표시한다. 이어서 그 결정을 읽는 곳과 보상 장부에 수량을 적는 곳을 짚는다.",
      mentions: ["확정된 블록"],
    },
  ], fromParent(["5권 앱과 합의", "2부 체인 비교", "5장 후속 처리"], 2), "블록 확정 이후의 일"),
} satisfies ShortExplainerSpec;
