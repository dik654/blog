import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_PROOF_TIME = {
  id: "bc-nav-proof-time", tag: "2부 보관 확인", question: "시간이 지난 뒤 보관 상태를 어떻게 확인할까?",
  scenes: follow([
    {
      target: null, node: ["보관 확인", "저장한 자료", "시간별 기록"],
      title: "저장한 사실을 확인하는 시간", subtitle: "저장한 자료 → 시간별 기록",
      takeaway: "처음 맡긴 날과 그 뒤에 남은 **시간별 기록**을 대조한다.",
      narration: "저장을 시작할 때 확인한 내용과 그 뒤 일정한 시점에 다시 확인한 내용을 나눠 적는다.",
      mentions: ["시간별 기록"],
    },
    {
      target: "store-proof", node: ["저장 증명", "복제한 자료", "기간별 확인"],
      title: "보관을 시작할 때와 한참 뒤에 같은 질문을 할까?", subtitle: "복제본과 기간에 관한 기록",
      takeaway: "**복제한 자료**를 처음 맡은 때와 보관 중일 때 서로 다른 기록을 확인한다.",
      narration: "파일의 복제본을 만들었다는 증명과 보관이 이어지고 있다는 증명의 쓰임을 구분하고 확인 작업을 맡은 곳을 찾는다.",
      mentions: ["복제한 자료"],
    },
    {
      target: "time-source", node: ["기준 시각", "시간의 흐름", "공통 기준값"],
      title: "여러 참여자가 같은 시점과 같은 값을 어떻게 가리킬까?", subtitle: "시간과 공통의 추첨 결과",
      takeaway: "여러 곳에서 **시간의 흐름**을 읽을 때는 비교할 시점과 회차를 맞춘다.",
      narration: "일정한 계산을 거쳐 나온 결과와 여러 참여자가 함께 발표한 값을 구분하고 각각 언제 공개되는지 살핀다.",
      mentions: ["시간의 흐름"],
    },
  ], fromParent(["6권 파일 보관", "2부 보관 확인"], 2), "파일을 맡긴 날과 한 달 뒤"),
} satisfies ShortExplainerSpec;
