import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #review-questions. 답은 넣지 않고 세 질문의 상황만 보인다. */
export const REVIEW_SHORT: ShortExplainerSpec = {
  id: "lnet-review",
  tag: "예측 질문",
  question: "무엇이 달라질까?",
  scenes: [
    {
      label: "ndots",
      title: "ndots를 2로 낮추면?",
      subtitle: "3절의 두 이름",
      diagram: {
        nodes: [
          { id: "nd", label: "ndots 2", role: "dnsConfig", x: C[0], y: R[0], tone: "accent" },
          { id: "api", label: "외부 이름", role: "질의 몇 개?", x: C[1], y: R[0], tone: "base" },
          { id: "data", label: "data", role: "질의 몇 개?", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "nd", to: "api" }],
        highlight: ["nd"],
      },
      takeaway: "**ndots 2**에서 **외부 이름**과 data의 질의 수를 따져 본다",
      narration: "ndots 2로 낮추면 외부 이름인 api.example.com과 같은 네임스페이스의 data는 각각 몇 번 물을까? 답은 3절에 있다.",
      mentions: ["ndots 2", "외부 이름", "data"],
    },
    {
      label: "/32",
      title: "경로 한 줄을 더하면?",
      subtitle: "6절의 표",
      diagram: {
        nodes: [
          { id: "nd", label: "/32 경로", role: "dev tunl0", x: C[0], y: R[0], tone: "accent" },
          { id: "api", label: "10.244.1.9", role: "어디로?", x: C[1], y: R[0], tone: "base" },
          { id: "data", label: "10.244.1.8", role: "어디로?", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "nd", to: "api" }],
        highlight: ["nd"],
      },
      takeaway: "**/32 경로**를 더하면 두 주소의 길이 어떻게 갈리는지 따져 본다",
      narration: "/32 경로 한 줄을 더했을 때 10.244.1.9와 10.244.1.8은 각각 어디로 갈까? 답은 6절에 있다.",
      mentions: ["/32 경로", "10.244.1.9", "10.244.1.8"],
    },
    {
      label: "DNAT",
      title: "노드 자신이 접속하면?",
      subtitle: "7절의 훅 자리",
      diagram: {
        nodes: [
          { id: "nd", label: "호스트", role: "프로세스", x: C[0], y: R[0], tone: "accent" },
          { id: "api", label: "ClusterIP", role: "접속", x: C[1], y: R[0], tone: "base" },
          { id: "data", label: "DNAT 자리", role: "어느 훅?", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "nd", to: "api" }, { from: "api", to: "data" }],
        pulses: [{ from: "nd", to: "api", kind: "request" }],
        highlight: ["nd"],
      },
      takeaway: "**호스트** 프로세스의 접속에서 **DNAT 자리**를 따져 본다",
      narration: "호스트 프로세스가 ClusterIP에 접속할 때 DNAT 자리는 다섯 훅 가운데 어디이고, PRE_ROUTING으로는 왜 안 될까? 답은 7절에 있다.",
      mentions: ["호스트", "ClusterIP", "DNAT 자리"],
    },
  ],
};
