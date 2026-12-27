import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_TIME_SOURCE = {
  id: "bc-nav-time-source", tag: "5장 기준 시각", question: "여러 참여자가 같은 시점과 같은 값을 어떻게 가리킬까?",
  scenes: follow([
    {
      target: null, node: ["기준 시각", "시간의 흐름", "공통 기준값"],
      title: "시간과 공통의 추첨 결과", subtitle: "시간의 흐름 → 공통 기준값",
      takeaway: "여러 곳에서 **시간의 흐름**을 읽을 때는 비교할 시점과 회차를 맞춘다.",
      narration: "일정한 계산을 거쳐 나온 결과와 여러 참여자가 함께 발표한 값을 구분하고 각각 언제 공개되는지 살핀다.",
      mentions: ["시간의 흐름"],
    },
    {
      target: "blockchain/vdf", node: ["순서와 시간", "시작 표시", "끝난 시점"],
      title: "시간의 흐름을 어떤 기록으로 읽을까?", subtitle: "시작 표시 → 끝난 시점",
      takeaway: "같은 작업의 **시작 표시**와 결과가 나온 때를 연결한다.",
      narration: "시간에 관한 예제에서 요청이 시작된 때와 결과를 읽을 수 있는 때를 표시한다. 나중에 확인한 사람이 본 기록도 따로 적는다.",
      mentions: ["시작 표시"],
    },
    {
      target: "blockchain/drand", node: ["회차별 값", "공개한 회차", "그 회차의 값"],
      title: "다른 컴퓨터도 같은 회차를 읽었을까?", subtitle: "공개한 회차 → 그 회차의 값",
      takeaway: "**공개한 회차**를 먼저 맞춘 뒤 두 곳에 표시된 값을 본다.",
      narration: "두 프로그램이 서로 다른 시각에 drand의 기록을 읽었다. 각 기록이 가리키는 번호를 적고 같은 회차에 해당하는 값을 찾는다.",
      mentions: ["공개한 회차"],
    },
  ], fromParent(["6권 파일 보관", "2부 보관 확인", "5장 기준 시각"], 2), "두 곳에서 같은 회차 읽기"),
} satisfies ShortExplainerSpec;
