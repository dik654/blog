// 장면 1 overview, 장면 2 routing-sessions, 장면 3 runtime-resources, 장면 4 security-reply, 장면 5 boundary
/**
 * 글 머리 큰 그림: ai/openclaw-assistant(3권 1장 사례). 장 흐름(chapter:agent-loop)의 '도구 루프'에서 이어진 곁가지다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이며 여기서는 Telegram의 월말 보고서 요청이다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "도구 루프", "갈라짐"], origin: { x: 66, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-openclaw",
  tag: "1장 OpenClaw",
  question: "메시지는 어떻게 돌아오나?",
  scenes: [
    {
      label: "갈라짐",
      title: "메시지 하나가 같은 대화로 돌아온다",
      subtitle: "1장 도구 루프 칸에서 갈라짐",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "보고서 초안", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "Gateway", role: "받고 돌려줌", x: C[1], y: R[0], tone: "accent" },
          { id: "c", label: "원래 대화", role: "Telegram", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["b"], zoom: ZOOM,
      },
      takeaway: "**Gateway**가 요청과 답장의 길을 잇는다",
      narration: "1장 흐름의 도구 루프 칸에서 갈라지는 글이다. 월말 보고서 요청 하나를 Gateway가 받아 실행에 넘기고 원래 대화로 답을 돌려준다.",
      mentions: ["요청 하나", "Gateway", "원래 대화"],
    },
    {
      label: "선택",
      title: "Agent와 대화 기록을 따로 고른다",
      subtitle: "접근 제어는 그 전에",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "수락된 메시지", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "binding", role: "Agent 선택", x: C[1], y: R[0], tone: "accent" },
          { id: "c", label: "DM scope", role: "대화 기록", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["b"], zoom: ZOOM,
      },
      takeaway: "**binding**은 Agent를, **DM scope**는 기록을 고른다",
      narration: "채널 정책을 통과한 요청 하나에 binding을 적용해 Agent를 정하고 DM scope로 읽을 대화 기록을 고른다.",
      mentions: ["binding", "DM scope"],
    },
    {
      label: "접수와 실행",
      title: "runId는 바로, 결과는 나중에",
      subtitle: "timeout은 취소가 아니다",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "sessionKey", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "runId", role: "즉시 접수", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "runtime", role: "model loop", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "agent.wait", role: "결과 확인", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["d"], zoom: ZOOM,
      },
      takeaway: "**agent.wait**의 timeout은 실행 취소가 아니다",
      narration: "접수하면 runId가 바로 돌아오고 runtime이 loop를 돌린다. 요청 하나의 결과는 같은 runId를 agent.wait로 확인한다.",
      mentions: ["runId", "runtime", "agent.wait"],
    },
    {
      label: "효과와 답장",
      title: "허용, 위치, 전달을 따로 본다",
      subtitle: "증거가 서로 다르다",
      diagram: {
        nodes: [
          { id: "a", label: "요청 하나", role: "tool 제안", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "tool policy", role: "호출 가능?", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "sandbox", role: "어디서 실행?", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "원래 대화", role: "receipt 확인", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["d"], zoom: ZOOM,
      },
      takeaway: "**원래 대화** 도착은 receipt로 따로 확인한다",
      narration: "요청 하나의 tool 제안은 tool policy가 허용을, sandbox가 실행 위치를 정하고, 답장은 원래 대화에 도착했는지 다시 확인한다.",
      mentions: ["tool policy", "sandbox", "원래 대화"],
    },
    {
      label: "네 경로",
      title: "끝난 지점을 경로마다 말한다",
      subtitle: "요청·실행·효과·전달",
      diagram: {
        nodes: [
          { id: "a", label: "요청 경로", role: "접수까지", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "실행 경로", role: "runtime loop", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "효과 경로", role: "tool 결과", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "전달 경로", role: "receipt", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["d"], zoom: ZOOM,
      },
      takeaway: "**전달 경로**까지 와야 답장이 끝난다",
      narration: "한 메시지의 처리를 요청 경로, 실행 경로, 효과 경로, 전달 경로로 나누면 어디까지 끝났는지 말할 수 있다.",
      mentions: ["요청 경로", "실행 경로", "효과 경로", "전달 경로"],
    },
  ],
};
