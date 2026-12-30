// 장면 1 overview, 장면 2 kv-cache, 장면 3 spec-vllm-hybrid
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/hybrid-kv-cache-allocation. 장 흐름(chapter:kv-memory)의 블록을 나눠 주는 칸에서
 * 갈라지는 글이다.
 */
const ZOOM = { path: ["2권 추론", "KV 자리", "층별 KV"], origin: { x: 222, y: 99 } } as const;
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const D = (nodes: ShortNode[], from: string, to: string, highlight: string[], links: ShortDiagram["edges"] = []): ShortDiagram => ({ nodes, edges: [{ from, to }, ...links], pulses: [{ from, to, kind: "payload" }], highlight, zoom: ZOOM });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-hybrid-kv",
  tag: "3장 곁가지",
  question: "층마다 KV는 얼마나?",
  scenes: [
    {
      label: "갈라짐",
      title: "8층이 32,768칸이냐 14,336칸이냐",
      subtitle: "KV 자리에서 갈라짐",
      diagram: D([N("req", "요청 하나", "T=4,096", 0, 0, "accent"), N("local", "local 6층", "창 1,024", 1, 1)], "req", "local", ["req", "local"]),
      takeaway: "**요청 하나**의 **local 6층**은 창만 읽는다",
      narration: "요청 하나의 길이가 4,096인데 local 6층은 최근 1,024개만 읽는다. 읽기가 줄어도 block을 돌려주지 않으면 memory는 그대로다.",
      mentions: ["요청 하나", "local 6층"],
    },
    {
      label: "보존 길이",
      title: "창 밖을 회수하면 local 층은 min(T, W)개를 보존한다",
      subtitle: "2.1 · 식과 allocator",
      diagram: D([N("req", "요청 하나", "T=4,096", 0, 0, "muted"), N("local", "local 6층", "6×1,024", 1, 1), N("global", "global 2층", "2×4,096", 0, 2), N("sum", "layer-token", "합 14,336", 1, 3, "store")], "local", "sum", ["local", "global", "sum"], [{ from: "req", to: "local" }, { from: "req", to: "global" }, { from: "global", to: "sum" }]),
      takeaway: "**layer-token** 14,336은 회수할 때만 성립한다",
      narration: "local 6층은 6×1,024, global 2층은 2×4,096을 보존해 layer-token 합이 14,336이다. 회수하지 않으면 32,768이다.",
      mentions: ["layer-token", "local 6층", "global 2층"],
    },
    {
      label: "runtime",
      title: "구조가 같아도 엔진이 회수해야 줄어든다",
      subtitle: "3 · runtime 확인",
      diagram: D([N("local", "local 6층", "읽기는 1,024씩", 1, 1), N("eng", "엔진", "full이면 전부", 0, 2, "warn"), N("sum", "layer-token", "8×4,096=32,768", 1, 3, "store")], "eng", "sum", ["eng", "sum"], [{ from: "local", to: "eng" }]),
      takeaway: "**엔진**이 full로 잡으면 절감은 사라진다",
      narration: "엔진이 local 6층에도 전체 길이만큼 할당하면 창 밖의 블록도 남아 총 32,768칸을 쓴다. 로그와 cache spec, 길이별 기울기로 확인해야 한다.",
      mentions: ["엔진", "local 6층"],
    },
  ],
};
