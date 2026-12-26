import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 본문 #memory-plan 절 머리 그림. 80 GB·0.9·17.5·4.5·1·49 GB와 token당 40 KB는 본문의 설명용 가정이다.
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode =>
  ({ id, label, role, x: C[col], y: R[row], tone });
const GPU = N("gpu", "GPU 한 장", "80 GB", 0, 0);
const BUDGET = (tone: ShortNode["tone"] = "base") => N("budget", "예산", "72 GB", 0, 1, tone);
const WEIGHT = (tone: ShortNode["tone"] = "base") => N("weight", "가중치", "17.5 GB", 1, 0, tone);
const PEAK = (tone: ShortNode["tone"] = "base") => N("peak", "실행 최고치", "4.5 GB", 1, 1, tone);
const GRAPH = (tone: ShortNode["tone"] = "base") => N("graph", "그래프", "1 GB", 1, 2, tone);
const KV = (tone: ShortNode["tone"] = "store") => N("kv", "KV 풀", "49 GB", 0, 2, tone);
const TOKEN = N("token", "들어갈 양", "약 120만 token", 0, 3, "accent");
const E = { from: "gpu", to: "budget", label: "×0.9" };

export const MEMORY_MAP_SHORT: ShortExplainerSpec = {
  id: "runtime-memory",
  tag: "메모리 지도",
  question: "KV 몫은 어떻게 남을까?",
  scenes: [
    {
      label: "예산", title: "GPU 80 GB를 다 쓰지 않고 상한을 먼저 정한다",
      subtitle: "사용 비율 0.9를 가정",
      diagram: { nodes: [GPU, BUDGET("accent")], edges: [E], pulses: [{ from: "gpu", to: "budget", kind: "payload" }], highlight: ["budget"] },
      takeaway: "**GPU 한 장**의 **예산**은 72 GB다",
      narration: "GPU 한 장의 용량 80 GB에 사용 비율 0.9를 곱하면 runtime이 쓸 수 있는 예산 72 GB가 나온다. 남는 8 GB는 뒤늦게 생기는 할당을 받는 여유다.",
      mentions: ["GPU 한 장", "예산"],
    },
    {
      label: "가중치", title: "올린 가중치와 실행 중 최고치를 먼저 뺀다",
      subtitle: "변하지 않는 것과 잠깐 커지는 것",
      diagram: { nodes: [GPU, BUDGET(), WEIGHT("accent"), PEAK("accent")], edges: [E], highlight: ["weight", "peak"] },
      takeaway: "**가중치** 17.5 GB와 **실행 최고치** 4.5 GB를 뺀다",
      narration: "가중치 17.5 GB는 기동 뒤 변하지 않는다. 실행 최고치 4.5 GB는 profile 입력에서 잰 activation과 workspace의 최고 byte이고, 모든 입력의 최댓값을 보장하지는 않는다.",
      mentions: ["가중치", "실행 최고치"],
    },
    {
      label: "남김", title: "그래프까지 뺀 나머지가 KV 풀이다",
      subtitle: "72 − 17.5 − 4.5 − 1",
      diagram: { nodes: [GPU, BUDGET(), WEIGHT(), PEAK(), GRAPH("accent"), KV()], edges: [E], highlight: ["graph", "kv"] },
      takeaway: "**그래프** 1 GB까지 빼면 **KV 풀**은 49 GB다",
      narration: "CUDA graph가 쥐는 버퍼 1 GB, 곧 그래프 몫까지 빼면 KV 풀에 49 GB가 남는다. 통신 버퍼처럼 allocator 밖에서 잡히는 메모리는 실제 운영 예산에 따로 더해야 한다.",
      mentions: ["그래프", "KV 풀"],
    },
    {
      label: "토큰", title: "token당 40 KB면 약 120만 token이 들어간다",
      subtitle: "scheduler가 받는 상한",
      diagram: {
        nodes: [GPU, BUDGET(), WEIGHT(), PEAK(), GRAPH(), KV("accent"), TOKEN],
        edges: [E, { from: "kv", to: "token" }], pulses: [{ from: "kv", to: "token", kind: "payload" }], highlight: ["token"],
      },
      takeaway: "**KV 풀**이 정해지면 **들어갈 양**도 정해진다",
      narration: "70B GQA 모델의 token 하나가 GPU마다 40 KB를 쓴다고 가정하면 KV 풀에는 약 120만 token이 들어갈 양이다. scheduler는 이 수를 넘겨 받지 않는다.",
      mentions: ["KV 풀", "들어갈 양"],
    },
  ],
};
