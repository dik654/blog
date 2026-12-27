import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_COPIES = {
  id: "bc-nav-copies", tag: "1부 거래 순서", question: "거래 두 건이 반대로 도착한다면?",
  scenes: follow([
    {
      target: null, node: ["거래 순서", "거래 두 건", "선택한 기록"],
      title: "여러 복사본이 본 거래", subtitle: "거래 두 건 → 선택한 기록",
      takeaway: "컴퓨터에 따라 다른 **거래 순서**가 언제 하나로 정해지는지 찾는다.",
      narration: "두 거래의 순서가 뒤바뀌면 같은 명령을 처리한 장부의 결과도 달라질 수 있다.",
      mentions: ["거래 순서"],
    },
    {
      target: "repeat-order", node: ["복제", "서로 다른 도착", "같은 처리 결과"],
      title: "세 대가 같은 답을 내려면 무엇을 맞춰야 할까?", subtitle: "컴퓨터 세 대의 처리 순서",
      takeaway: "같은 순서와 규칙을 정해야 세 컴퓨터에서 **같은 처리 결과**가 나온다.",
      narration: "거래를 구별하고 순서를 정한 뒤 같은 규칙으로 처리하는 과정을 본다.",
      mentions: ["같은 처리 결과"],
    },
    {
      target: "pick-history", node: ["기록 선택", "두 갈래 기록", "선택의 근거"],
      title: "두 갈래로 나뉜 기록 중 무엇을 남길까?", subtitle: "두 기록 중 하나를 고르는 기준",
      takeaway: "**두 갈래 기록**에서 한쪽을 고르는 근거가 합의 방식마다 다르다.",
      narration: "분기의 무게를 따지는 방식과 주변의 응답을 표본으로 삼는 방식을 구분하고 장애를 어디까지 가정했는지 살핀다.",
      mentions: ["두 갈래 기록"],
    },
  ], fromParent(["1권 합의", "1부 거래 순서"], 1), "같은 계좌의 입금과 출금"),
} satisfies ShortExplainerSpec;
