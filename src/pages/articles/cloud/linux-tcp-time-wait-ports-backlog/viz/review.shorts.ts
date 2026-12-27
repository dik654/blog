import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/* #review-questions */
export const TCP_REVIEW: ShortExplainerSpec = {
  id: "tcp-review",
  tag: "13절 점검",
  question: "바꾸면 어떻게 될까?",
  scenes: [
    {
      label: "도착률",
      title: "초당 400개만 연다면",
      subtitle: "문제 1",
      diagram: { nodes: [{ id: "a", label: "초당 400개", role: "도착률 감소", x: C[0], y: R[0], tone: "accent" }, { id: "k", label: "포트", role: "바닥날까", x: C[1], y: R[0], tone: "base" }, { id: "i", label: "HTTP/1.0", role: "서버가 먼저 끊음", x: C[0], y: R[1], tone: "muted" }], edges: [{ from: "a", to: "k" }], highlight: ["a"] },
      takeaway: "**초당 400개**일 때 **포트**가 남는지 계산한다",
      narration: "초당 400개만 연다면 포트가 바닥날까? 서버가 먼저 끊는 HTTP/1.0이면 기다리는 쪽은 어디가 될까?",
      mentions: ["초당 400개", "포트", "HTTP/1.0"],
    },
    {
      label: "설정",
      title: "tcp_fin_timeout을 내렸다면",
      subtitle: "문제 2",
      diagram: { nodes: [{ id: "a", label: "fin_timeout", role: "60 → 10", x: C[0], y: R[0], tone: "accent" }, { id: "k", label: "TIME_WAIT 수", role: "줄지 않음", x: C[1], y: R[0], tone: "base" }, { id: "i", label: "커널 소스", role: "어느 두 줄?", x: C[0], y: R[1], tone: "muted" }], edges: [{ from: "a", to: "k" }], highlight: ["a"] },
      takeaway: "**fin_timeout**이 줄인 것이 무엇인지 소스에서 찾는다",
      narration: "tcp_fin_timeout을 내렸는데 TIME_WAIT 수가 그대로였다. 커널 소스의 어느 두 줄 때문일까?",
      mentions: ["fin_timeout", "TIME_WAIT", "커널 소스"],
    },
    {
      label: "대기열",
      title: "listen에 65535를 줬다면",
      subtitle: "문제 3",
      diagram: { nodes: [{ id: "a", label: "listen", role: "65535 요청", x: C[0], y: R[0], tone: "accent" }, { id: "k", label: "Send-Q", role: "4096", x: C[1], y: R[0], tone: "base" }, { id: "i", label: "Recv-Q", role: "4097이면?", x: C[0], y: R[1], tone: "muted" }], edges: [{ from: "a", to: "k" }], highlight: ["a"] },
      takeaway: "**Send-Q**가 4096인 까닭과 **Recv-Q**의 뜻을 따진다",
      narration: "listen에 65535를 줬는데 ss -lnt의 Send-Q가 4096이다. 왜 그럴까? Recv-Q가 4097이면 무슨 일일까?",
      mentions: ["listen", "Send-Q", "Recv-Q"],
    },
  ],
};
