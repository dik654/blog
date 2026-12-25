import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: inside-loop(4절, 호출마다 입력이 커진다) → request-trace(7절 표의 messages 1·3·5·7개).
 * 숫자는 ../../agent-loop-foundations.tsx 머리 주석의 공유 숫자: 입력 500·760·1,230·1,440(합 3,930), 최종 기록 1,690(가정).
 * 왼쪽 줄은 호출 1~4, 오른쪽 줄은 그 호출에 실린 기록(messages) 개수.
 */
const CALL = (n: number, role: string, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id: `c${n}`, label: `호출 ${n}`, role, x: C[0], y, tone });
const HIST = (n: number, label: string, role: string, y: number, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: `h${n}`, label, role, x: C[1], y, tone });

const C1 = CALL(1, "입력 500", R[0]);
const C2 = CALL(2, "입력 760", R[1]);
const C3 = CALL(3, "입력 1,230", R[2]);
const C4 = CALL(4, "입력 1,440", R[3]);
const H1 = HIST(1, "기록 1개", "요청 한 줄", R[0]);
const H2 = HIST(2, "기록 3개", "+요청·결과", R[1]);
const H3 = HIST(3, "기록 5개", "+요청·결과", R[2]);
const H4 = HIST(4, "기록 7개", "+요청·결과", R[3]);

export const LOOP_GROWTH_SHORT: ShortExplainerSpec = {
  id: "agent-loop-input-growth",
  tag: "에이전트 루프 · 입력의 크기",
  question: "호출마다 기록을 통째로 보내면 입력은 얼마나 커질까?",
  scenes: [
    {
      label: "첫 호출",
      title: "첫 호출에는 요청 한 줄만 실립니다",
      subtitle: "입력 500토큰(가정)은 요청과 도구 설명입니다",
      diagram: {
        nodes: [C1, H1],
        edges: [{ from: "h1", to: "c1" }],
        pulses: [{ from: "h1", to: "c1", kind: "payload" }],
        marks: [{ x: 144, y: 118, text: "요청 + 도구 설명", anchor: "middle" }],
        highlight: ["c1", "h1"],
      },
      takeaway: "첫 호출의 입력은 **500**토큰입니다",
      narration: "호출 1에는 사용자 요청 한 줄과 도구 설명이 실려 입력 500토큰(가정)입니다. 기록 1개가 전부입니다.",
      mentions: ["호출 1", "기록 1개", "입력 500"],
    },
    {
      label: "둘째",
      title: "응답과 결과가 붙어 기록이 3개가 됩니다",
      subtitle: "둘째 호출은 앞 내용을 처음부터 다시 읽습니다",
      diagram: {
        nodes: [C1, H1, C2, H2],
        edges: [{ from: "h1", to: "c1", dir: "none" }, { from: "c1", to: "c2" }, { from: "h1", to: "h2", label: "+2" }, { from: "h2", to: "c2" }],
        pulses: [{ from: "h2", to: "c2", kind: "payload" }],
        highlight: ["c2", "h2"],
      },
      takeaway: "둘째 호출의 입력은 **760**토큰입니다",
      narration: "첫 응답 60토큰과 도구 결과 200토큰이 붙어 +2로 기록 3개가 됩니다. 이 기록이 통째로 다시 가서 호출 2의 입력 760토큰이 됩니다.",
      mentions: ["호출 2", "기록 3개", "입력 760", "+2"],
    },
    {
      label: "셋째",
      title: "결과가 쌓일수록 입력이 더 커집니다",
      subtitle: "둘째 응답 70과 결과 400이 더해집니다",
      diagram: {
        nodes: [C1, H1, C2, H2, C3, H3],
        edges: [{ from: "c2", to: "c3" }, { from: "h2", to: "h3", label: "+2" }, { from: "h3", to: "c3" }],
        pulses: [{ from: "h3", to: "c3", kind: "payload" }],
        highlight: ["c3", "h3"],
      },
      takeaway: "셋째 호출의 입력은 **1,230**토큰입니다",
      narration: "둘째 응답 70토큰과 결과 400토큰이 +2로 더해져 기록 5개가 됩니다. 호출 3의 입력은 760에 70과 400을 더한 입력 1,230토큰입니다.",
      mentions: ["호출 3", "기록 5개", "입력 1,230", "+2"],
    },
    {
      label: "넷째",
      title: "마지막 호출이 가장 큽니다",
      subtitle: "셋째 응답 60과 결과 150이 더해집니다",
      diagram: {
        nodes: [C1, H1, C2, H2, C3, H3, C4, H4],
        edges: [{ from: "c3", to: "c4" }, { from: "h3", to: "h4", label: "+2" }, { from: "h4", to: "c4" }],
        pulses: [{ from: "h4", to: "c4", kind: "payload" }],
        highlight: ["c4", "h4"],
      },
      takeaway: "넷째 호출의 입력은 **1,440**토큰입니다",
      narration: "셋째 응답 60토큰과 결과 150토큰이 +2로 더해져 기록 7개가 됩니다. 호출 4는 입력 1,440토큰이고 이 호출에서 도구 호출 없는 답이 옵니다.",
      mentions: ["호출 4", "기록 7개", "입력 1,440", "+2"],
    },
    {
      label: "합",
      title: "입력 합은 최종 기록보다 훨씬 큽니다",
      subtitle: "같은 앞부분을 네 번 나눠 읽은 값이 들어 있습니다",
      diagram: {
        nodes: [
          C1,
          C2,
          C3,
          C4,
          { id: "sum", label: "입력 합", role: "3,930 토큰", x: C[1], y: R[0], tone: "accent" },
          { id: "final", label: "최종 기록", role: "1,690 토큰", x: C[1], y: R[3], tone: "store" },
        ],
        edges: [{ from: "c1", to: "sum" }, { from: "c4", to: "final" }],
        marks: [{ x: 222, y: 110, text: "넷을 더함", anchor: "middle" }, { x: 222, y: 138, text: "같은 앞부분을", anchor: "middle", tone: "warn" }, { x: 222, y: 160, text: "반복해 읽음", anchor: "middle", tone: "warn" }, { x: 222, y: 200, text: "+응답 250", anchor: "middle" }],
        highlight: ["sum", "final"],
      },
      takeaway: "입력 합 **3,930**은 최종 기록 **1,690**의 두 배가 넘습니다",
      narration: "네 호출의 입력을 더하면 3,930토큰이고, 마지막 기록의 길이는 1,440에 응답 250을 더한 1,690토큰입니다. 차이는 같은 앞부분을 호출마다 다시 읽은 양입니다.",
      mentions: ["입력 합", "최종 기록"],
    },
  ],
};
