import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #overview — 증상에서 두 장부(출발 포트, accept 대기열)와 흔한 처방까지. 값은 본문 그대로다. */
const API = (role: string): ShortNode => ({ id: "api", label: "API 서버", role, x: C[0], y: R[0] });
const UP = (role: string): ShortNode => ({ id: "up", label: "upstream", role, x: C[1], y: R[0] });
const POOL = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "pool", label: "출발 포트", role, x: C[0], y: R[1], tone });
const QUEUE = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "q", label: "accept 줄", role, x: C[1], y: R[1], tone });
const FIN = (role: string): ShortNode => ({ id: "fin", label: "fin_timeout", role, x: C[0], y: R[2], tone: "warn" });

export const TCP_OVERVIEW: ShortExplainerSpec = {
  id: "tcp-symptom",
  tag: "증상",
  question: "CPU는 왜 한가할까?",
  scenes: [
    {
      label: "오류",
      title: "1분이 안 되어 connect가 실패한다",
      subtitle: "초당 600개의 짧은 호출",
      diagram: { nodes: [API("초당 600개"), UP("짧은 HTTP"), POOL("28,232개")], edges: [{ from: "api", to: "up" }], pulses: [{ from: "api", to: "up", kind: "request" }], highlight: ["api"] },
      takeaway: "**API 서버**가 새 연결을 열다가 CPU와 상관없이 막힌다",
      narration: "API 서버가 같은 upstream으로 연결을 초당 600개 연다. 'Cannot assign requested address'가 쏟아지는데 CPU와 메모리는 절반도 쓰지 않았다.",
      mentions: ["API 서버", "upstream", "600개"],
    },
    {
      label: "포트",
      title: "먼저 끊은 쪽이 포트를 60초 쥔다",
      subtitle: "28,232칸이 48초에 소진",
      diagram: { nodes: [API("먼저 끊음"), UP("짧은 HTTP"), POOL("48초에 소진", "accent")], edges: [{ from: "api", to: "up" }, { from: "api", to: "pool" }], highlight: ["pool"] },
      takeaway: "**출발 포트** 28,232개가 **48초**째에 바닥난다",
      narration: "TIME_WAIT가 60초 동안 연결을 들고 있어 같은 목적지로 가는 출발 포트를 다시 쓰지 못한다. 그래서 48초째에 소진된다.",
      mentions: ["출발 포트", "48초"],
    },
    {
      label: "대기열",
      title: "받는 쪽에도 같은 모양의 한계가 있다",
      subtitle: "줄이 차면 SYN을 버린다",
      diagram: { nodes: [API("1초 뒤 재전송"), UP("accept() 늦음"), POOL("48초에 소진"), QUEUE("차면 버림", "accent")], edges: [{ from: "api", to: "up" }, { from: "api", to: "pool" }, { from: "up", to: "q" }], highlight: ["q"] },
      takeaway: "**accept 줄**이 차면 커널은 SYN을 조용히 버린다",
      narration: "handshake를 마친 연결은 accept 줄에 선다. 줄이 차면 SYN이 버려지고 클라이언트는 1초 뒤 재전송을 한다.",
      mentions: ["accept 줄", "1초 뒤 재전송"],
    },
    {
      label: "처방",
      title: "흔한 처방은 다른 타이머를 만진다",
      subtitle: "FIN_WAIT_2의 시간",
      diagram: { nodes: [API("1초 뒤 재전송"), UP("accept() 늦음"), POOL("48초에 소진"), QUEUE("차면 버림"), FIN("FIN_WAIT_2용")], edges: [{ from: "api", to: "up" }, { from: "api", to: "pool" }, { from: "up", to: "q" }], highlight: ["fin"] },
      takeaway: "**fin_timeout**을 낮춰도 TIME_WAIT는 줄지 않는다",
      narration: "tcp_fin_timeout(그림의 fin_timeout)은 FIN_WAIT_2라는 다른 상태의 시간이다. Linux v6.12 소스의 두 줄로 확인한다.",
      mentions: ["fin_timeout", "FIN_WAIT_2"],
    },
  ],
};
