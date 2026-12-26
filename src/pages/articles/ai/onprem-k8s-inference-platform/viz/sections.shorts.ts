import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/onprem-k8s-inference-platform의 절 머리 흐름 그림. 숫자는 해당 절 본문의 값만 쓴다. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 4절 two-level-scheduling */
export const TWO_LEVEL: ShortExplainerSpec = {
  id: "onprem-two-level",
  tag: "4절 두 층 선택",
  question: "누가 몇 번 고르나?",
  scenes: [
    {
      label: "선택기",
      title: "요청이 들어올 때 서버를 한 번 고른다",
      subtitle: "서버 단위로 한 번",
      diagram: { nodes: [N("req", "요청 하나", "300→200", C[0], R[0], "accent"), N("pick", "선택기", "1번 결정", C[0], R[1])], edges: [{ from: "req", to: "pick" }], pulses: [{ from: "req", to: "pick", kind: "request" }] },
      takeaway: "**선택기**는 요청마다 한 번만 고른다",
      narration: "입력 300 token, 출력 200 token인 요청 하나가 들어오면 선택기가 어느 서버로 보낼지 한 번 정한다.",
      mentions: ["선택기", "요청 하나"],
    },
    {
      label: "엔진",
      title: "서버 안에서는 실행마다 다시 고른다",
      subtitle: "30ms마다(가정)",
      diagram: { nodes: [N("req", "요청 하나", "300→200", C[0], R[0]), N("pick", "선택기", "1번 결정", C[0], R[1]), N("sch", "scheduler", "200번 넘게", C[0], R[2], "accent"), N("led", "KV 장부", "서버 안", C[1], R[2], "store")], edges: [{ from: "pick", to: "sch" }, { from: "led", to: "sch" }], pulses: [{ from: "led", to: "sch", kind: "payload" }], highlight: ["sch", "led"] },
      takeaway: "**scheduler**는 **KV 장부**를 곁에 두고 200번 넘게 고른다",
      narration: "서버 안 scheduler는 출력 token마다 batch를 다시 정한다. 필요한 KV 장부가 엔진 안에 있어서 이 결정은 밖으로 옮길 수 없다.",
      mentions: ["scheduler", "KV 장부"],
    },
    {
      label: "앞부분",
      title: "선택기는 캐시가 있을 곳을 어림한다",
      subtitle: "block hash로 세는 예상",
      diagram: { nodes: [N("req", "요청 하나", "300 token", C[0], R[0]), N("pick", "선택기", "hash 대조", C[0], R[1], "accent"), N("pa", "pod A", "예상 256", C[0], R[2], "store"), N("pb", "pod B", "예상 0", C[1], R[2], "muted")], edges: [{ from: "pick", to: "pa" }], pulses: [{ from: "pick", to: "pa", kind: "request" }], highlight: ["pick", "pa"] },
      takeaway: "같은 앞부분을 받은 **pod A**가 예상 적중을 얻는다",
      narration: "선택기는 token을 64개씩 잘라 hash를 비교한다. 예에서 같은 앞부분을 받았던 pod A는 256 token, 처음인 pod B는 0으로 어림한다.",
      mentions: ["pod A", "pod B", "선택기"],
    },
  ],
};
