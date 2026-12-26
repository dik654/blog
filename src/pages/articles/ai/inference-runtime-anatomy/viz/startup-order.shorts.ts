import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 본문 #startup-procedure 절 머리 그림. 고정 KV pool의 설명용 의사코드 순서다(extensible KV 모드는 다르다).
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, label, role, x: C[col], y: R[row], tone });
const WORKER = N("worker", "GPU 워커", "장치를 고름", 0, 0);
const WEIGHT = (tone: ShortNode["tone"] = "base") => N("weight", "가중치 적재", "17.5 GB", 0, 1, tone);
const PROFILE = (tone: ShortNode["tone"] = "base") => N("profile", "시험 실행", "최고 4.5 GB", 1, 1, tone);
const BLOCKS = (tone: ShortNode["tone"] = "base") => N("blocks", "블록 수", "rank 공통", 1, 2, tone);
const POOL = (tone: ShortNode["tone"] = "store") => N("pool", "KV 풀 할당", "주소 고정", 0, 2, tone);
const GRAPH = (tone: ShortNode["tone"] = "base") => N("graph", "그래프 기록", "warmup", 0, 3, tone);
const READY = N("ready", "ready", "대표 입력 시험", 1, 3, "accent");
const E1 = { from: "worker", to: "weight" };
const E2 = { from: "weight", to: "profile" };
const E3 = { from: "profile", to: "blocks" };
const E4 = { from: "blocks", to: "pool" };
const E5 = { from: "pool", to: "graph" };
const E6 = { from: "graph", to: "ready" };

export const STARTUP_ORDER_SHORT: ShortExplainerSpec = {
  id: "runtime-startup",
  tag: "기동 순서",
  question: "무엇부터 확정할까?",
  scenes: [
    {
      label: "적재", title: "가중치를 올려 GPU에 남는 크기부터 잰다",
      subtitle: "고정 KV pool의 준비 흐름",
      diagram: { nodes: [WORKER, WEIGHT("accent")], edges: [E1], pulses: [{ from: "worker", to: "weight", kind: "request" }], highlight: ["weight"] },
      takeaway: "**GPU 워커**는 먼저 **가중치 적재** 크기를 확인한다",
      narration: "GPU 워커는 장치를 고른 뒤 가중치 적재를 한다. GPU에 남는 17.5 GB와 storage에서 읽은 양은 다를 수 있으니 둘을 따로 적는다.",
      mentions: ["GPU 워커", "가중치 적재"],
    },
    {
      label: "측정", title: "시험 실행으로 실행 공간의 최고치를 잰다",
      subtitle: "profile run",
      diagram: { nodes: [WORKER, WEIGHT(), PROFILE("accent")], edges: [E1, E2], pulses: [{ from: "weight", to: "profile", kind: "request" }], highlight: ["profile"] },
      takeaway: "**시험 실행**이 최고 4.5 GB를 알려 준다",
      narration: "설정에 맞는 입력으로 시험 실행을 해 activation과 workspace의 최고치 4.5 GB를 잰다. 동시 요청 수에 최대 문맥을 곱한 크기로 정하지 않고 step의 token 상한을 따른다.",
      mentions: ["시험 실행", "4.5 GB"],
    },
    {
      label: "블록", title: "rank마다 잰 뒤 공통 블록 수를 정한다",
      subtitle: "driver가 확정한다",
      diagram: { nodes: [WORKER, WEIGHT(), PROFILE(), BLOCKS("accent"), POOL("accent")], edges: [E1, E2, E3, E4], pulses: [{ from: "profile", to: "blocks", kind: "payload" }], highlight: ["blocks", "pool"] },
      takeaway: "**블록 수**가 정해진 뒤 **KV 풀 할당**으로 주소를 고정한다",
      narration: "driver는 rank별 예산을 확인해 모두가 감당하는 블록 수를 정한다. 워커는 KV 풀 할당을 해 graph가 참조할 주소를 준비한다.",
      mentions: ["블록 수", "KV 풀 할당"],
    },
    {
      label: "ready", title: "주소가 고정된 뒤에 그래프를 뜨고 문을 연다",
      subtitle: "warmup과 ready",
      diagram: { nodes: [WORKER, WEIGHT(), PROFILE(), BLOCKS(), POOL(), GRAPH("accent"), READY], edges: [E1, E2, E3, E4, E5, E6], pulses: [{ from: "graph", to: "ready", kind: "request" }], highlight: ["graph", "ready"] },
      takeaway: "**그래프 기록**과 대표 입력 시험 뒤에 **ready**다",
      narration: "compile과 warmup, 그래프 기록을 마치고 실제 예약량을 다시 확인한다. driver가 대표 입력을 시험하고 나서야 ready가 된다.",
      mentions: ["그래프 기록", "ready"],
    },
  ],
};
