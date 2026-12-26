/** openclaw-assistant 의 마지막 절(네 경로) 머리 흐름 그림. */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const OPENCLAW_PATHS: ShortExplainerSpec = {
  id: "oc-paths",
  tag: "1장 OpenClaw",
  question: "어디까지 끝났을까?",
  scenes: [
    {
      label: "요청",
      title: "채널 정책에서 run 접수까지",
      subtitle: "binding → session",
      diagram: {
        nodes: [
          { id: "a", label: "요청 경로", role: "정책→접수", x: C[0], y: R[0], tone: "accent" },
          { id: "e", label: "run 접수", role: "여기서 끝", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "a", to: "e" }],
        pulses: [{ from: "a", to: "e", kind: "request" }],
        highlight: ["a"],
      },
      takeaway: "**요청 경로**는 run 접수에서 끝난다",
      narration: "요청 경로는 채널 정책, binding, session을 지나 run 접수까지다.",
      mentions: ["요청 경로"],
    },
    {
      label: "실행",
      title: "모델 해석과 loop, tool event",
      subtitle: "provider/model 해석",
      diagram: {
        nodes: [
          { id: "a", label: "요청 경로", role: "정책→접수", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "실행 경로", role: "loop·event", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**실행 경로**는 runtime loop를 지난다",
      narration: "실행 경로는 provider/model 해석 뒤 runtime loop와 tool event를 지난다.",
      mentions: ["실행 경로"],
    },
    {
      label: "효과",
      title: "허용과 위치와 증거",
      subtitle: "tool policy → sandbox",
      diagram: {
        nodes: [
          { id: "a", label: "요청 경로", role: "정책→접수", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "실행 경로", role: "loop·event", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "효과 경로", role: "결과·증거", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**효과 경로**는 외부 효과의 증거를 남긴다",
      narration: "효과 경로는 tool policy와 sandbox 위치를 지나 tool 결과와 외부 효과 증거를 남긴다.",
      mentions: ["효과 경로"],
    },
    {
      label: "전달",
      title: "원래 route와 receipt",
      subtitle: "terminal outcome",
      diagram: {
        nodes: [
          { id: "b", label: "실행 경로", role: "loop·event", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "효과 경로", role: "결과·증거", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "전달 경로", role: "receipt", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**전달 경로**는 원래 대화의 receipt로 닫힌다",
      narration: "전달 경로는 terminal outcome을 원래 source route로 보내고 delivery receipt를 확인한다.",
      mentions: ["전달 경로"],
    },
  ],
};
