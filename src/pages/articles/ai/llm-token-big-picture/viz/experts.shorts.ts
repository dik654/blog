import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: moe(j, Dense vs MoE) → moe-batch(k, 배치 안 전문가 선택).
 * 숫자: FFN 4→8→4는 곱셈 32+32=64번, Llama 3.1 8B FFN 4,096→14,336→4,096.
 *       Qwen3-32B 32.8B(BF16 약 66GB) 대 Qwen3-30B-A3B 30.5B 저장·3.3B 활성, 128개 중 8개(BF16 약 61GB).
 * FFN 자리를 확대하는 장면(모델 › 2층 › FFN 자리)을 쓴다.
 */

// ── j. Dense와 MoE ───────────────────────────────────────────────
const ATTN: ShortNode = { id: "attn", label: "어텐션", role: "KV 그대로", x: 2, y: R[0], w: 90 };
const FFN = (role: string): ShortNode => ({ id: "ffn", label: "FFN", role, x: 126, y: R[0], w: 160, tone: "accent" });
const FFN_ZOOM = { path: ["모델", "2층", "FFN 자리"], origin: { x: 206, y: 23 } } as const;
// FFN 자리 안: 왼쪽 라우터가 가운데 세로줄 전문가 넷 가운데 몇을 골라 오른쪽에서 합친다.
const ROUTER: ShortNode = { id: "router", label: "라우터", role: "전문가 고름", x: C[0], y: 61 };
const ex = (n: number): ShortNode => ({ id: `e${n}`, label: `전문가 ${n}`, x: C[1], y: 2 + (n - 1) * 44, w: 80, h: 28 });
const EXPERTS = [ex(1), ex(2), ex(3), ex(4)];
const MIX: ShortNode = { id: "mix", label: "합친 출력", role: "고른 것만", x: C[2], y: 61, tone: "store" };
const ROUTER_EDGES = EXPERTS.map((e) => ({ from: "router", to: e.id, dashed: e.id !== "e1" && e.id !== "e3" }));
const MORE = { x: 144, y: 176, text: "… Qwen3-30B-A3B는 128개" } as const;

export const MOE_SHORT: ShortExplainerSpec = {
  id: "moe",
  tag: "j · Dense와 MoE",
  question: "MoE는 층의 어디를 바꾸고, 무엇이 늘고 무엇이 그대로일까?",
  scenes: [
    {
      label: "Dense FFN",
      title: "FFN은 곱셈 두 번입니다",
      subtitle: "입력 → 중간 → 출력",
      diagram: {
        nodes: [ATTN, FFN("4 → 8 → 4")],
        edges: [{ from: "attn", to: "ffn" }],
        marks: [{ x: 206, y: 62, text: "4×8 + 8×4 = 64번 곱셈", tone: "accent" }],
        highlight: ["ffn"],
      },
      takeaway: "FFN 연산 = **입력×중간 + 중간×출력**",
      narration: "어텐션 다음의 FFN은 입력을 중간 크기로 넓혔다가 다시 줄입니다. 4 → 8 → 4라면 4×8과 8×4, 합해서 64번 곱셈입니다.",
      mentions: ["어텐션", "FFN", "4 → 8 → 4", "64번"],
    },
    {
      label: "실제 크기",
      title: "실제 FFN은 훨씬 넓습니다",
      subtitle: "Llama 3.1 8B 공식 설정",
      diagram: {
        nodes: [ATTN, FFN("4,096 → 14,336 → 4,096")],
        edges: [{ from: "attn", to: "ffn" }],
        marks: [{ x: 286, y: 62, text: "Llama 3.1 8B · 토큰마다 층마다 실행", tone: "accent", anchor: "end" }],
        highlight: ["ffn"],
      },
      takeaway: "Llama 3.1 8B의 FFN은 **4,096 → 14,336 → 4,096**",
      narration: "Llama 3.1 8B의 FFN은 4,096 → 14,336 → 4,096입니다. 토큰마다, 층마다 이 FFN 전체가 실행되는 구조를 dense라고 부릅니다.",
      mentions: ["Llama 3.1 8B", "4,096 → 14,336 → 4,096", "FFN"],
    },
    {
      label: "FFN 자리 확대",
      title: "MoE는 FFN 자리만 바꿉니다",
      subtitle: "작은 FFN 여러 개 + 고르는 라우터",
      diagram: {
        nodes: [ROUTER, ...EXPERTS],
        edges: ROUTER_EDGES.map((e) => ({ ...e, dashed: false })),
        marks: [MORE, { x: 286, y: 200, text: "어텐션·KV는 그대로", tone: "store", anchor: "end" }],
        zoom: FFN_ZOOM,
        highlight: ["router"],
      },
      takeaway: "어텐션은 그대로, **FFN 자리만** 전문가 여럿",
      narration: "FFN 자리를 확대하면 전문가라 부르는 작은 FFN이 여럿 있고, 라우터가 토큰마다 쓸 전문가를 고릅니다. 어텐션과 KV 캐시는 dense와 같습니다.",
      mentions: ["FFN 자리", "전문가", "라우터", "어텐션"],
    },
    {
      label: "k개 실행",
      title: "고른 전문가만 계산합니다",
      subtitle: "이 그림에서는 k = 2(설명용)",
      diagram: {
        nodes: [ROUTER, ...EXPERTS, MIX],
        edges: [...ROUTER_EDGES, { from: "e1", to: "mix" }, { from: "e3", to: "mix" }],
        pulses: [{ from: "router", to: "e1", kind: "payload" }, { from: "router", to: "e3", kind: "payload", delay: 0.3 }],
        marks: [MORE],
        zoom: FFN_ZOOM,
        highlight: ["e1", "e3", "mix"],
      },
      takeaway: "전문가 k개를 실행하면 연산도 **k배**",
      narration: "라우터가 전문가 1과 전문가 3을 고르면 둘만 계산해 합친 출력을 만듭니다. 전문가 하나의 연산에 실행한 개수 k를 곱한 만큼 계산합니다.",
      mentions: ["라우터", "전문가 1", "전문가 3", "합친 출력"],
    },
    {
      label: "저장 대 연산",
      title: "저장은 전부, 계산은 일부",
      subtitle: "공식 모델 카드의 매개변수 수",
      diagram: {
        nodes: [ROUTER, ...EXPERTS, MIX],
        edges: [...ROUTER_EDGES, { from: "e1", to: "mix" }, { from: "e3", to: "mix" }],
        marks: [
          { x: 2, y: 180, text: "Qwen3-32B: 32.8B 전부 계산 · 약 66GB", anchor: "start" },
          { x: 2, y: 198, text: "Qwen3-30B-A3B: 30.5B 중 3.3B · 약 61GB", anchor: "start", tone: "accent" },
        ],
        zoom: FFN_ZOOM,
        highlight: ["mix"],
      },
      takeaway: "저장은 **전체 전문가**, 연산은 **실행한 전문가**만",
      narration: "Qwen3-32B는 32.8B를 모두 계산하고, Qwen3-30B-A3B는 30.5B를 저장하지만 128개 중 8개 전문가만 실행해 3.3B만 계산합니다. BF16 가중치는 약 66GB와 61GB로 비슷합니다.",
      mentions: ["Qwen3-32B", "Qwen3-30B-A3B", "32.8B", "3.3B", "61GB"],
    },
  ],
};

// ── k. 배치 안 전문가 선택 ─────────────────────────────────────────
// 왼쪽 토큰 넷 → 가운데 전문가 → 오른쪽 가중치 메모리에서 전문가마다 가중치 한 세트를 읽어 온다.
const TY = [2, 48, 94, 140] as const;
const tok = (n: number): ShortNode => ({ id: `t${n}`, label: `토큰 ${n}`, x: 2, y: TY[n - 1], w: 70, h: 28 });
const TOKENS = [tok(1), tok(2), tok(3), tok(4)];
const MEM: ShortNode = { id: "mem", label: "가중치 메모리", role: "전문가별 1세트", x: 190, y: 81, w: 96, tone: "store" };
const pe = (n: number, y: number): ShortNode => ({ id: `pe${n}`, label: `전문가 ${n}`, x: 100, y, w: 72, h: 28 });

export const MOE_BATCH_SHORT: ShortExplainerSpec = {
  id: "moe-batch",
  tag: "k · 배치 안 전문가",
  question: "연산 횟수가 같은데 MoE 배치는 왜 속도가 다를까?",
  scenes: [
    {
      label: "토큰 4개",
      title: "한 스텝에 토큰 4개가 옵니다",
      subtitle: "요청 넷의 다음 토큰",
      diagram: {
        nodes: [...TOKENS, MEM],
        highlight: ["mem"],
      },
      takeaway: "한 스텝에 **토큰 4개**가 같은 층에 도착합니다",
      narration: "배치로 묶인 토큰 1부터 토큰 4까지가 같은 층의 FFN 자리에 도착합니다. 전문가 가중치는 가중치 메모리에 있습니다.",
      mentions: ["토큰 1", "토큰 4", "가중치 메모리"],
    },
    {
      label: "같은 전문가",
      title: "두 토큰씩 같은 전문가를 고르면",
      subtitle: "전문가는 2개만 깨어납니다",
      diagram: {
        nodes: [...TOKENS, MEM, pe(2, 25), pe(5, 117)],
        edges: [
          { from: "t1", to: "pe2" }, { from: "t2", to: "pe2" }, { from: "t3", to: "pe5" }, { from: "t4", to: "pe5" },
          { from: "mem", to: "pe2" }, { from: "mem", to: "pe5" },
        ],
        pulses: [{ from: "mem", to: "pe2", kind: "payload" }, { from: "mem", to: "pe5", kind: "payload", delay: 0.4 }],
        marks: [{ x: 286, y: 140, text: "가중치 2세트 읽기", tone: "accent", anchor: "end" }],
        highlight: ["pe2", "pe5"],
      },
      takeaway: "전문가 2개면 가중치 **2세트**를 읽어 두 번씩 씁니다",
      narration: "토큰 1과 2가 전문가 2를, 토큰 3과 4가 전문가 5를 고릅니다. 가중치 메모리에서 2세트만 읽고 한 세트로 토큰 둘을 계산합니다.",
      mentions: ["전문가 2", "전문가 5", "2세트", "가중치 메모리"],
    },
    {
      label: "다른 전문가",
      title: "넷이 모두 다른 전문가를 고르면",
      subtitle: "전문가 4개가 깨어납니다",
      diagram: {
        nodes: [...TOKENS, MEM, pe(1, TY[0]), pe(2, TY[1]), pe(5, TY[2]), pe(7, TY[3])],
        edges: [
          { from: "t1", to: "pe1" }, { from: "t2", to: "pe2" }, { from: "t3", to: "pe5" }, { from: "t4", to: "pe7" },
          { from: "mem", to: "pe1" }, { from: "mem", to: "pe2" }, { from: "mem", to: "pe5" }, { from: "mem", to: "pe7" },
        ],
        pulses: [
          { from: "mem", to: "pe1", kind: "payload" },
          { from: "mem", to: "pe2", kind: "payload", delay: 0.3 },
          { from: "mem", to: "pe5", kind: "payload", delay: 0.6 },
          { from: "mem", to: "pe7", kind: "payload", delay: 0.9 },
        ],
        marks: [{ x: 286, y: 140, text: "가중치 4세트 읽기", tone: "warn", anchor: "end" }],
        highlight: ["pe1", "pe7"],
      },
      takeaway: "다른 전문가 4개면 가중치 **4세트**를 읽습니다",
      narration: "토큰마다 전문가 1, 전문가 2, 전문가 5, 전문가 7로 갈리면 가중치 4세트를 읽어야 하고, 한 세트는 토큰 하나에만 쓰입니다.",
      mentions: ["전문가 1", "전문가 7", "4세트"],
    },
    {
      label: "같은 연산",
      title: "연산 4번은 같아도 속도는 다릅니다",
      subtitle: "다른 GPU에 있는 전문가라면 토큰을 보내야 합니다",
      diagram: {
        nodes: [...TOKENS, MEM, pe(1, TY[0]), pe(2, TY[1]), pe(5, TY[2]), { ...pe(7, 150), x: 190, w: 96, role: "다른 GPU", h: 42, tone: "warn" }],
        edges: [
          { from: "t1", to: "pe1" }, { from: "t2", to: "pe2" }, { from: "t3", to: "pe5" }, { from: "t4", to: "pe7", label: "GPU 사이 통신", dir: "both" },
          { from: "mem", to: "pe1" }, { from: "mem", to: "pe2" }, { from: "mem", to: "pe5" },
        ],
        pulses: [
          { from: "t4", to: "pe7", kind: "request" },
          { from: "pe7", to: "t4", kind: "payload", delay: 1.0 },
        ],
        marks: [{ x: 144, y: 205, text: "연산 4번은 같음", tone: "accent" }],
        highlight: ["pe7"],
      },
      takeaway: "연산 수가 같아도 **가중치 재사용과 통신**이 속도를 가릅니다",
      narration: "두 경우 모두 전문가 연산은 4번입니다. 하지만 읽는 가중치가 2세트인지 4세트인지, 전문가 7처럼 다른 GPU에 있어 토큰을 보내고 결과를 받아야 하는지에 따라 걸리는 시간이 달라집니다.",
      mentions: ["전문가 7", "다른 GPU", "4번", "통신"],
    },
  ],
};
