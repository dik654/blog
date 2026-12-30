// 장면 1 strategy, 장면 2 fabric-tiers, 장면 3 placement, 장면 4 scaling, 장면 5 overlap-bottleneck, 장면 6 procedure
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/parallelism-strategy-and-placement(2권 2부 5장 5.2절). 장 층(chapter:split-across-gpus)의 "배치 고르기" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(6개, 순서 그대로): 위 주석의 목록과 같다. 장 계약은 .ops-logs/flow_ch36_contract.md의 5.2.
 * 무대 틀: 주인공 "추론 배치"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고 "배치 고르기" 칸도 장 층과 같은 자리다.
 * 숫자는 모두 글에 있는 값이다: 70B FP16 140 GB, 80 GB GPU 8장 node 두 대, decode batch 64, 900 GB/s · 50 GB/s,
 * TPOT A 11 ms · C 6.3 ms, 통신 8.4 ms · 1.1 ms, 효율 83% · 24%, 비율 3.2 · 0.21, 최소 5장, TP 8 × DP 2.
 * 질문 하나: 16장을 어느 축에 몇 장씩, 어느 GPU에 놓을까?
 */
const ZOOM = { path: ["2권 추론", "GPU 여러 장", "배치 고르기"], origin: { x: 222, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = N("req", "추론 배치", "batch 64 decode", C[0], R[0], "accent");
const PLACE = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => N("place", "배치 고르기", role, C[1], R[1], tone);
const AXIS = N("axis", "나누는 축", "통신량이 다름", C[1], R[0], "muted");
const IN = (tone: ShortNode["tone"] = "base") => N("nv", "node 안", "900 GB/s", C[0], R[1], tone);
const OUT = (tone: ShortNode["tone"] = "base") => N("ib", "node 사이", "50 GB/s", C[0], R[2], tone);
const BOTTOM = (label: string, role: string, x: number, tone: ShortNode["tone"] = "base") => N(x === C[0] ? "low" : "high", label, role, x, R[3], tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "head-placement",
  tag: "5장 배치",
  question: "16장을 어떻게 놓을까?",
  scenes: [
    {
      label: "mesh",
      title: "같은 GPU 16장도 mesh가 여러 가지다",
      subtitle: "1절 · 전략과 mesh",
      diagram: {
        nodes: [REQ, AXIS, PLACE("TP 16 등 셋"), N("mesh", "후보 셋", "A · B · C", C[1], R[2], "store")],
        edges: [{ from: "req", to: "axis" }, { from: "axis", to: "place" }, { from: "place", to: "mesh" }],
        pulses: [{ from: "req", to: "axis", kind: "request" }],
        zoom: ZOOM,
        highlight: ["place", "mesh"],
      },
      takeaway: "**배치 고르기**는 16장을 어느 축에 몇 장 줄지 정한다",
      narration: "70B FP16은 weight가 140 GB라 80 GB GPU 한 장에 담기지 않아서, 8장짜리 node 두 대의 16장에 나눠 올린다. 같은 추론 배치를 처리할 GPU 구성은 후보 셋이다. TP 16, TP 8 × PP 2, TP 8 × DP 2다.",
      mentions: ["추론 배치", "후보 셋", "TP 16"],
      // TP 8·DP 2는 후보 B·C의 이름으로만 부른다. 상자는 절차 장면에서 그린다.
      textOnly: ["TP 8", "DP 2"],
    },
    {
      label: "계층",
      title: "node 안과 node 밖은 대역폭이 18배 다르다",
      subtitle: "2절 · 두 fabric 계층",
      diagram: {
        nodes: [REQ, PLACE("TP 16 등 셋", "muted"), IN("accent"), OUT("warn")],
        edges: [{ from: "req", to: "nv" }, { from: "nv", to: "ib", dashed: true }],
        pulses: [{ from: "nv", to: "ib", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["nv", "ib"],
      },
      takeaway: "**node 사이**는 **node 안**보다 18배 좁다",
      narration: "node 안의 8장은 NVSwitch로 이어져 GPU당 900 GB/s로 통신한다. node 사이는 400 Gb/s InfiniBand라 방향당 50 GB/s다. 어느 축이 이 경계를 건너게 둘지가 배치의 첫 문제다.",
      mentions: ["node 안", "node 사이"],
    },
    {
      label: "배치",
      title: "TP 8을 node 안에 두고 DP 2로 복제한다",
      subtitle: "3절 · shard placement",
      diagram: {
        nodes: [REQ, PLACE("TP 8 × DP 2"), IN("accent"), OUT("muted"), N("tpot", "토큰 시간", "6.3 ms", C[1], R[2], "store")],
        edges: [{ from: "place", to: "nv" }, { from: "place", to: "tpot" }],
        pulses: [{ from: "place", to: "nv", kind: "request" }],
        zoom: ZOOM,
        highlight: ["place", "tpot"],
      },
      takeaway: "**TP 8 × DP 2**는 node 경계를 건너지 않아 6.3 ms다",
      narration: "후보 C는 replica 하나가 node 하나에 들어가서, layer마다의 통신이 node 안에서 끝나고 토큰 시간은 6.3 ms다. TP 16은 통신 ring이 node를 건너므로 11 ms가 된다.",
      mentions: ["TP 8 × DP 2", "node 안", "토큰 시간"],
      // TP 16은 비교 대상이라 글로만 부른다. 상자는 scaling 장면에서 그린다.
      textOnly: ["TP 16"],
    },
    {
      label: "scaling",
      title: "TP 8의 효율은 83%, TP 16은 24%다",
      subtitle: "4절 · strong과 weak scaling",
      diagram: {
        nodes: [REQ, PLACE("TP 8 × DP 2", "muted"), BOTTOM("TP 8", "효율 83%", C[0], "store"), BOTTOM("TP 16", "효율 24%", C[1], "warn")],
        edges: [{ from: "req", to: "place" }, { from: "place", to: "low" }, { from: "place", to: "high" }],
        zoom: ZOOM,
        highlight: ["low", "high"],
      },
      takeaway: "GPU를 두 배로 늘린 **TP 16**은 효율이 **24%**다",
      narration: "GPU 한 장이 42 ms라고 가정하면 TP 8은 6.3 ms라 효율 83%다. TP 16은 11 ms라 24%에 그친다. DP 2는 요청을 두 배로 받아도 토큰 시간이 그대로라 weak scaling이 약 100%다.",
      mentions: ["TP 8", "TP 16", "효율"],
      // 여기의 토큰 시간은 효율 계산에 쓴 말이고 상자는 앞 장면에서 그렸다.
      textOnly: ["토큰 시간"],
    },
    {
      label: "비율",
      title: "통신이 계산의 3.2배면 병목이 link다",
      subtitle: "5절 · 통신 대 계산 비율",
      diagram: {
        nodes: [REQ, PLACE("TP 8 × DP 2", "muted"), IN("muted"), OUT("warn"), BOTTOM("TP 8", "비율 0.21", C[0], "store"), BOTTOM("TP 16", "비율 3.2", C[1], "warn")],
        edges: [{ from: "nv", to: "ib", dashed: true }, { from: "ib", to: "low" }, { from: "ib", to: "high" }],
        pulses: [{ from: "ib", to: "high", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["high"],
      },
      takeaway: "**TP 16**에서는 통신과 계산의 시간 **비율**이 3.2다",
      narration: "한 단계의 통신 시간을 계산 시간으로 나눈 비율은 TP 8 × DP 2에서 0.21, TP 16에서 3.2다. 통신과 계산이 겹치지 않는 이 예에서는 TP 16이 통신을 기다리는 데 더 오래 걸린다.",
      mentions: ["비율", "TP 16", "TP 8"],
    },
    {
      label: "절차",
      title: "memory로 TP, node로 PP, 남는 GPU로 DP",
      subtitle: "6절 · degree 고르는 순서",
      diagram: {
        nodes: [REQ, PLACE("TP 8 × DP 2"), N("need", "최소 5장", "memory 조건", C[1], R[2], "store"), BOTTOM("TP 8", "node 안 8장", C[0], "accent"), BOTTOM("DP 2", "16 ÷ 8", C[1], "accent")],
        edges: [{ from: "need", to: "place", dir: "forward" }, { from: "need", to: "low" }, { from: "need", to: "high" }],
        zoom: ZOOM,
        highlight: ["need", "low", "high"],
      },
      takeaway: "**배치 고르기**의 답은 **TP 8**과 **DP 2**다",
      narration: "배치 고르기에서는 가중치 140 GB와 KV 200 GB를 균등하게 나눈다고 가정한다. 장당 72 GB를 쓰면 최소 5장이 필요하다. 한 노드 안에서 2의 거듭제곱인 TP 8을 택하고 PP 1로 둔다. 다른 노드에도 한 벌을 올리면 DP 2가 된다.",
      mentions: ["최소 5장", "TP 8", "DP 2", "배치 고르기"],
    },
  ],
};
