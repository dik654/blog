import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_BEACON = {
  id: "bc-nav-beacon", tag: "1부 시간과 상태", question: "블록이 없을 때도 다음 차례가 올까?",
  scenes: follow([
    {
      target: null, node: ["시간과 상태", "받은 자료", "시점별 상태"],
      title: "검증자가 보는 시간과 상태", subtitle: "받은 자료 → 시점별 상태",
      takeaway: "**시점별 상태**를 나란히 놓으면 시간만 지나도 바뀌는 값이 보인다.",
      narration: "검증자가 받은 자료가 어느 시각의 상태를 가리키는지 확인한다. 블록이 비어 있던 시간도 표시한다.",
      mentions: ["시점별 상태"],
    },
    {
      target: "prysm-shape", node: ["자료 읽기", "블록의 값", "비교할 상태"],
      title: "검증자들이 같은 내용을 보고 있는지 어떻게 알까?", subtitle: "자료를 읽는 기준",
      takeaway: "**블록의 값**과 그 값에 대해 누가 어떤 응답을 남겼는지 짝짓는다.",
      narration: "블록에 들어가는 자료의 표현을 읽고 서명을 확인하는 곳과 상태를 보관하는 곳을 구별한다.",
      mentions: ["블록의 값"],
    },
    {
      target: "prysm-clock", node: ["시간 처리", "슬롯 시작", "갱신한 상태"],
      title: "블록이 없는 동안에도 달라지는 값이 있을까?", subtitle: "슬롯 하나를 넘기는 과정",
      takeaway: "**슬롯 시작**부터 시간이 흘러 생긴 변화와 블록을 받아 생긴 변화를 나눈다.",
      narration: "한 슬롯을 지날 때와 여러 슬롯의 묶음인 에폭이 끝날 때의 처리에 블록을 받았을 때의 변화를 더해 본다.",
      mentions: ["슬롯 시작"],
    },
  ], fromParent(["4권 합의 노드", "1부 시간과 상태"], 1), "블록이 없는 시점도 기록"),
} satisfies ShortExplainerSpec;
