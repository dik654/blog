import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(1분 요약, 6장면). 숫자는 agent-loop-foundations.tsx 머리 주석의 공유 숫자와 같다.
 * 격자: 위 줄 [내 코드 | 모델], 가운데 줄 [대화 기록 | run_tests], 아래 줄 [최종 답 | 턴 상한].
 * 모델과 run_tests 사이에는 선이 없다. 모델은 도구를 직접 부르지 못하고 내 코드를 거친다는 점이 그림에 보여야 한다.
 */
const CODE: ShortNode = { id: "code", label: "내 코드", role: "루프의 주인", x: C[0], y: R[0], tone: "accent" };
const MODEL: ShortNode = { id: "model", label: "모델", role: "글만 만듦", x: C[1], y: R[0] };
const TOOL: ShortNode = { id: "tool", label: "run_tests", role: "내 쪽에서 실행", x: C[1], y: R[1] };
const HIST: ShortNode = { id: "hist", label: "대화 기록", role: "매번 통째로", x: C[0], y: R[1], tone: "store" };
const FINAL: ShortNode = { id: "final", label: "최종 답", role: "도구 호출 없음", x: C[0], y: R[2] };
const LIMIT: ShortNode = { id: "limit", label: "턴 상한", role: "턴·예산 초과", x: C[1], y: R[2], tone: "warn" };

const E_CM = { from: "code", to: "model" } as const;
const E_CT = { from: "code", to: "tool", dir: "both" } as const;
const E_CH = { from: "code", to: "hist", label: "붙임" } as const;

export const LOOP_SHORT: ShortExplainerSpec = {
  id: "agent-loop-first-run",
  tag: "에이전트 루프 · 첫 실행",
  question: "도구 하나를 쥐여 준 모델은 어떻게 끝까지 일을 할까?",
  scenes: [
    {
      label: "요청",
      title: "요청과 도구 목록이 갑니다",
      subtitle: "모델이 아는 것은 글로 된 요청과 도구 설명뿐입니다",
      diagram: {
        nodes: [CODE, MODEL],
        edges: [E_CM],
        pulses: [{ from: "code", to: "model", kind: "payload" }],
        marks: [
          { x: 144, y: 118, text: "요청 + 도구 목록", anchor: "middle" },
          { x: 144, y: 140, text: "테스트 고쳐 줘", anchor: "middle" },
        ],
        highlight: ["code", "model"],
      },
      takeaway: "내 코드가 **요청과 도구 목록**을 모델에 보냅니다",
      narration: "내 코드가 실패한 테스트를 고쳐 달라는 요청과 run_tests 도구 설명을 모델에 보냅니다. 이번이 첫 호출이고 입력은 500토큰(가정)입니다.",
      mentions: ["내 코드", "모델", "요청", "도구 목록"],
      textOnly: ["run_tests"], // 도구 상자는 3장면에서 처음 그린다. 1장면에서는 설명 목록으로만 등장한다.
    },
    {
      label: "호출 요청",
      title: "답 대신 호출 요청이 옵니다",
      subtitle: "모델은 아무것도 실행하지 않습니다",
      diagram: {
        nodes: [CODE, MODEL],
        edges: [E_CM],
        pulses: [{ from: "model", to: "code", kind: "request" }],
        marks: [
          { x: 144, y: 118, text: "tool_use", anchor: "middle", tone: "accent" },
          { x: 144, y: 140, text: "run_tests 불러 줘", anchor: "middle" },
        ],
        highlight: ["model"],
      },
      takeaway: "모델은 **run_tests를 불러 달라**고 요청만 합니다",
      narration: "돌아온 응답은 글이 아니라 run_tests를 불러 달라는 구조화된 요청입니다. 이 응답의 stop_reason이 tool_use이고, 모델은 아직 아무것도 실행하지 않았습니다.",
      mentions: ["모델", "run_tests", "tool_use"],
    },
    {
      label: "실행",
      title: "내 코드가 도구를 실행합니다",
      subtitle: "실행하는 쪽은 언제나 내 코드입니다",
      diagram: {
        nodes: [CODE, MODEL, TOOL],
        edges: [E_CM, E_CT],
        pulses: [
          { from: "code", to: "tool", kind: "request" },
          { from: "tool", to: "code", kind: "payload", delay: 0.9 },
        ],
        marks: [{ x: 70, y: 214, text: "12개 중 1개 실패", anchor: "middle", tone: "warn" }],
        highlight: ["tool"],
      },
      takeaway: "내 코드가 **run_tests를 실행**하고 결과를 받습니다",
      narration: "내 코드가 run_tests를 실행하면 12개 중 1개 실패라는 결과가 돌아옵니다. 이 결과는 200토큰(가정)입니다.",
      mentions: ["내 코드", "run_tests", "12개 중 1개 실패"],
    },
    {
      label: "다시",
      title: "결과를 붙여 통째로 다시 보냅니다",
      subtitle: "같은 왕복이 두 번 더 돕니다",
      diagram: {
        nodes: [CODE, MODEL, TOOL, HIST],
        edges: [E_CM, E_CT, E_CH],
        pulses: [
          { from: "code", to: "hist", kind: "payload" },
          { from: "code", to: "model", kind: "payload", delay: 0.9 },
        ],
        marks: [{ x: 214, y: 214, text: "입력이 커짐", anchor: "middle" }],
        highlight: ["hist"],
      },
      takeaway: "결과를 붙인 **대화 기록이 매번 통째로** 다시 갑니다",
      narration: "내 코드는 결과를 대화 기록에 붙여 모델에 처음부터 다시 보냅니다. 이 왕복이 두 번 더 돌고, 입력이 커짐: 760, 1,230, 1,440토큰(가정)입니다.",
      mentions: ["대화 기록", "통째로", "입력이 커짐"],
    },
    {
      label: "끝",
      title: "도구 호출이 없으면 끝납니다",
      subtitle: "네 번째 응답은 글 하나입니다",
      diagram: {
        nodes: [CODE, MODEL, TOOL, HIST, FINAL],
        edges: [E_CM, E_CT, E_CH, { from: "hist", to: "final", label: "end_turn" }],
        pulses: [{ from: "hist", to: "final", kind: "payload" }],
        highlight: ["final"],
      },
      takeaway: "도구 호출 없는 **end_turn 답**이 오면 루프가 끝납니다",
      narration: "네 번째 응답에는 도구 호출이 없고 stop_reason이 end_turn입니다. 내 코드는 이 글을 최종 답으로 내보내고 루프를 끝냅니다.",
      mentions: ["최종 답", "end_turn", "루프"],
      textOnly: ["루프"], // 루프는 상자가 아니라 그림 전체의 순환이다.
    },
    {
      label: "상한",
      title: "끝나지 않으면 상한이 끊습니다",
      subtitle: "호출 요청이 계속 오면 루프는 스스로 멈추지 않습니다",
      diagram: {
        nodes: [CODE, MODEL, TOOL, HIST, FINAL, LIMIT],
        edges: [E_CM, E_CT, E_CH, { from: "hist", to: "final", label: "end_turn" }, { from: "limit", to: "tool", dashed: true, label: "끊음" }],
        highlight: ["limit"],
      },
      takeaway: "**턴 상한과 예산**이 루프를 대신 끊습니다",
      narration: "모델이 도구 호출을 계속 요청하면 end_turn은 오지 않습니다. 그래서 6번째 호출 전에 턴 상한이나 토큰 예산이 내 코드를 멈추게 합니다(6은 가정).",
      mentions: ["턴 상한", "예산"],
    },
  ],
};
