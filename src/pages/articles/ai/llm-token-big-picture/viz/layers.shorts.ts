import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: layers(d, 32층과 한 층 확대) → inside-layer(e, Q·K·V 숫자 예) → previous-tokens(f, 이전 토큰 표).
 * 숫자: Q=[1,0], K_A=[2,0], K_B=[0,2] → 점수 2, 0 → ÷√2 → 1.41, 0 → e^ → 4.11, 1 → ÷5.11 → 0.80, 0.20.
 * 확대 단계(diagram.zoom)를 쓰는 묶음이다: 모델 › 2층, 모델 › 2층 › 어텐션.
 */

// ── d. 층 구조와 한 층 확대 ──────────────────────────────────────
// 위 줄을 오른쪽으로, 오른쪽 칸을 아래로 내려간다: 토큰 벡터 → 1층 → 2층 → (…) 32층 → LM head → 다음 토큰.
const VEC: ShortNode = { id: "vec", label: "토큰 벡터", role: "숫자 4,096개", x: C[0], y: R[0] };
const L1: ShortNode = { id: "l1", label: "1층", x: C[1], y: R[0], h: 42 };
const L2: ShortNode = { id: "l2", label: "2층", x: C[2], y: R[0], h: 42 };
const L32: ShortNode = { id: "l32", label: "32층", x: C[2], y: R[1], h: 42 };
const HEAD: ShortNode = { id: "head", label: "LM head", role: "어휘별 점수", x: C[2], y: R[2] };
const NEXT: ShortNode = { id: "next", label: "다음 토큰", role: "하나 고름", x: C[1], y: R[2], tone: "accent" };
const CHAIN = [
  { from: "vec", to: "l1" },
  { from: "l1", to: "l2" },
  { from: "l2", to: "l32", label: "… ×32", labelSide: "flip" },
] as const;

// 2층 안: 왼쪽 들어온 벡터 → 위 어텐션 → 아래 FFN → 오른쪽 나가는 벡터
const Z_IN: ShortNode = { id: "zin", label: "들어온 벡터", role: "1층이 넘김", x: C[0], y: R[1] };
const Z_ATT: ShortNode = { id: "zatt", label: "어텐션", role: "다른 토큰 봄", x: C[1], y: R[0] };
const Z_FFN: ShortNode = { id: "zffn", label: "FFN", role: "토큰 혼자", x: C[1], y: R[2] };
const Z_OUT: ShortNode = { id: "zout", label: "나가는 벡터", role: "갱신된 벡터", x: C[2], y: R[1] };
const ZOOM_EDGES = [
  { from: "zin", to: "zatt" },
  { from: "zatt", to: "zffn", label: "+ 원래 값" },
  { from: "zffn", to: "zout" },
] as const;
const L2_CENTER = { x: 246, y: 23 };
const MODEL_MARK = { x: 42, y: 58, text: "Llama 3.1 8B" } as const;

export const LAYERS_SHORT: ShortExplainerSpec = {
  id: "layers",
  tag: "d · 층 구조",
  question: "토큰 벡터는 32개 층을 지나며 무엇이 될까?",
  scenes: [
    {
      label: "1층으로",
      title: "토큰 벡터가 첫 층에 들어갑니다",
      subtitle: "토큰 하나 = 숫자 4,096개짜리 벡터 하나",
      diagram: {
        nodes: [VEC, L1],
        edges: [CHAIN[0]],
        pulses: [{ from: "vec", to: "l1", kind: "payload" }],
        marks: [MODEL_MARK],
        highlight: ["l1"],
      },
      takeaway: "토큰 벡터가 **1층**으로 들어갑니다",
      narration: "앞에서 꺼낸 토큰 벡터가 1층으로 들어갑니다. Llama 3.1 8B라면 숫자 4,096개입니다.",
      mentions: ["토큰 벡터", "1층", "4,096"],
    },
    {
      label: "32층까지",
      title: "같은 벡터가 층을 차례로 지납니다",
      subtitle: "층은 위로 쌓인 같은 모양의 블록 32개",
      diagram: {
        nodes: [VEC, L1, L2, L32],
        edges: [...CHAIN],
        pulses: [{ from: "l1", to: "l2", kind: "payload" }, { from: "l2", to: "l32", kind: "payload", delay: 0.8 }],
        marks: [MODEL_MARK],
        highlight: ["l2", "l32"],
      },
      takeaway: "같은 벡터가 **1층 → 32층**을 차례로 지납니다",
      narration: "1층이 고친 벡터를 2층이 받고, 그렇게 32층까지 이어집니다. 층 수는 모델 설정에 적혀 있습니다.",
      mentions: ["1층", "2층", "32층"],
    },
    {
      label: "2층 확대",
      title: "층 하나를 열어 봅니다",
      subtitle: "모든 층의 안은 같은 모양입니다",
      diagram: {
        nodes: [Z_IN, Z_ATT, Z_FFN, Z_OUT],
        edges: [...ZOOM_EDGES],
        pulses: [{ from: "zin", to: "zatt", kind: "payload" }, { from: "zffn", to: "zout", kind: "payload", delay: 0.9 }],
        zoom: { path: ["모델", "2층"], origin: L2_CENTER },
        highlight: ["zatt", "zffn"],
      },
      takeaway: "층 하나 = **어텐션 + FFN** 한 블록",
      narration: "2층을 확대하면 어텐션이 다른 토큰을 보고 정보를 섞고, FFN이 그 결과를 토큰 혼자 가공합니다. 단계마다 원래 값을 더해 두어 앞의 정보가 사라지지 않습니다.",
      mentions: ["2층", "어텐션", "FFN"],
    },
    {
      label: "층의 출력",
      title: "층이 내보내는 것은 토큰이 아닙니다",
      subtitle: "같은 자리, 고쳐진 숫자",
      diagram: {
        nodes: [Z_IN, Z_ATT, Z_FFN, Z_OUT],
        edges: [...ZOOM_EDGES],
        pulses: [{ from: "zffn", to: "zout", kind: "payload" }],
        marks: [{ x: 246, y: 56, text: "토큰 ID 아님", tone: "warn" }, { x: 246, y: 72, text: "숫자 4,096개" }],
        zoom: { path: ["모델", "2층", "출력"], origin: { x: 246, y: 108 } },
        highlight: ["zout"],
      },
      takeaway: "층의 출력은 같은 토큰의 **갱신된 벡터**입니다",
      narration: "나가는 벡터는 들어온 벡터와 크기가 같은 숫자 4,096개이고, 여전히 같은 토큰 자리를 뜻합니다. 토큰을 고르는 일은 층 안에서 일어나지 않습니다.",
      mentions: ["나가는 벡터", "들어온 벡터", "4,096", "갱신된 벡터"],
    },
    {
      label: "LM head",
      title: "32층 뒤에서 처음으로 토큰을 고릅니다",
      subtitle: "마지막 벡터 → 어휘 수만큼 점수 → 하나",
      diagram: {
        nodes: [VEC, L1, L2, L32, HEAD, NEXT],
        edges: [...CHAIN, { from: "l32", to: "head", label: "128,256개", labelSide: "flip" }, { from: "head", to: "next" }],
        pulses: [{ from: "l32", to: "head", kind: "payload" }, { from: "head", to: "next", kind: "payload", delay: 0.9 }],
        marks: [MODEL_MARK],
        highlight: ["head", "next"],
      },
      takeaway: "32층 뒤 **LM head**가 점수를 매겨 하나를 고릅니다",
      narration: "32층을 나온 마지막 벡터를 LM head가 128,256개 점수로 바꾸고, 그 점수로 다음 토큰 하나를 고릅니다.",
      mentions: ["32층", "LM head", "128,256", "다음 토큰"],
    },
  ],
};

// ── e. 한 층 안: Q·K·V와 어텐션 비중 ─────────────────────────────
// 토큰 A 줄(위)과 토큰 B 줄(아래)이 K → 점수 → V로 흐르고, 가운데 줄 오른쪽 출력으로 V가 모인다.
const ATT_ZOOM = { path: ["모델", "2층", "어텐션"], origin: { x: 144, y: 108 } } as const;
const KX = 2;
const SX = 108;
const VX = 216;
const KA: ShortNode = { id: "ka", label: "K_A = [2, 0]", role: "토큰 A", x: KX, y: R[0], w: 88 };
const Q: ShortNode = { id: "q", label: "Q = [1, 0]", role: "지금 찾는 것", x: KX, y: R[1], w: 88 };
const KB: ShortNode = { id: "kb", label: "K_B = [0, 2]", role: "토큰 B", x: KX, y: R[2], w: 88 };
const VA: ShortNode = { id: "va", label: "V_A", role: "A의 내용", x: VX, y: R[0], w: 70 };
const VB: ShortNode = { id: "vb", label: "V_B", role: "B의 내용", x: VX, y: R[2], w: 70 };
const score = (id: "sa" | "sb", label: string, role: string): ShortNode => ({
  id,
  label,
  role,
  x: SX,
  y: id === "sa" ? R[0] : R[2],
  w: 90,
  tone: "accent",
});
const SCORE_EDGES = [
  { from: "ka", to: "sa" },
  { from: "sa", to: "va" },
  { from: "kb", to: "sb" },
  { from: "sb", to: "vb" },
] as const;
const PAIR_A = { from: "ka", to: "va", label: "토큰 A의 한 쌍", dashed: true, dir: "none" } as const;
const PAIR_B = { from: "kb", to: "vb", label: "토큰 B의 한 쌍", dashed: true, dir: "none" } as const;
const ROLE_MARKS = [
  { x: 2, y: 62, text: "K = 검색용 설명", anchor: "start" },
  { x: 286, y: 62, text: "V = 가져올 내용", tone: "accent", anchor: "end" },
] as const;
const ATT_OUT: ShortNode = { id: "out", label: "출력", role: "V 섞은 값", x: VX, y: R[1], w: 70, tone: "store" };

export const ATTENTION_SHORT: ShortExplainerSpec = {
  id: "attention",
  tag: "e · 한 층 안의 어텐션",
  question: "어텐션은 숫자로 무엇을 계산할까?",
  scenes: [
    {
      label: "세 역할",
      title: "같은 벡터에서 세 가지를 만듭니다",
      subtitle: "학습된 가중치 W를 곱해서",
      diagram: {
        nodes: [Q, KA, VA],
        edges: [PAIR_A],
        marks: [...ROLE_MARKS],
        zoom: ATT_ZOOM,
        highlight: ["q", "ka", "va"],
      },
      takeaway: "**Q**는 찾는 것, **K**는 검색용 설명, **V**는 가져올 내용",
      narration: "토큰 벡터 x에 학습된 가중치를 곱해 Q, K, V를 만듭니다. Q는 지금 찾는 것, K는 각 토큰의 검색용 설명, V는 실제로 가져올 내용입니다.",
      mentions: ["Q", "K", "V", "검색용 설명", "가져올 내용"],
    },
    {
      label: "토큰 B",
      title: "토큰마다 K와 V가 한 쌍씩",
      subtitle: "앞 토큰 A, B가 있다고 둡니다",
      diagram: {
        nodes: [Q, KA, VA, KB, VB],
        edges: [PAIR_A, PAIR_B],
        marks: [...ROLE_MARKS],
        zoom: ATT_ZOOM,
        highlight: ["kb", "vb"],
      },
      takeaway: "토큰마다 **K와 V**가 한 쌍씩 있습니다",
      narration: "토큰 A에는 K_A와 V_A, 토큰 B에는 K_B와 V_B가 있습니다. Q는 지금 처리하는 토큰의 것 하나뿐입니다.",
      mentions: ["K_A", "V_A", "K_B", "V_B", "Q"],
    },
    {
      label: "점수",
      title: "Q와 K를 자리끼리 곱해 더합니다",
      subtitle: "점수가 클수록 그 토큰이 찾는 것과 가깝습니다",
      diagram: {
        nodes: [Q, KA, VA, KB, VB, score("sa", "점수 2", "Q·K_A"), score("sb", "점수 0", "Q·K_B")],
        edges: [...SCORE_EDGES],
        zoom: ATT_ZOOM,
        highlight: ["sa", "sb"],
      },
      takeaway: "Q·K_A = **2**, Q·K_B = **0**",
      narration: "Q = [1, 0]과 K_A = [2, 0]은 1×2 + 0×0 = 2, K_B = [0, 2]와는 1×0 + 0×2 = 0입니다. 이 숫자가 점수입니다.",
      mentions: ["Q = [1, 0]", "K_A = [2, 0]", "K_B = [0, 2]"],
    },
    {
      label: "√d_k",
      title: "차원 수의 제곱근으로 나눕니다",
      subtitle: "차원이 크면 점수가 크게 벌어지기 때문",
      diagram: {
        nodes: [Q, KA, VA, KB, VB, score("sa", "1.41", "2 ÷ √2"), score("sb", "0", "0 ÷ √2")],
        edges: [...SCORE_EDGES],
        marks: [{ x: 153, y: 108, text: "d_k = 2 (설명용)" }],
        zoom: ATT_ZOOM,
        highlight: ["sa", "sb"],
      },
      takeaway: "점수를 **√2**로 나눠 **1.41과 0**이 됩니다",
      narration: "K의 차원 d_k가 2이므로 √2로 나눕니다. 차원이 128처럼 크면 곱해 더한 점수가 크게 벌어져 한 토큰에만 쏠리므로 미리 줄여 둡니다.",
      mentions: ["d_k", "√2"],
    },
    {
      label: "비중",
      title: "e^를 씌우고 합으로 나눕니다",
      subtitle: "모두 양수, 합은 1",
      diagram: {
        nodes: [Q, KA, VA, KB, VB, score("sa", "비중 0.80", "4.11 ÷ 5.11"), score("sb", "비중 0.20", "1 ÷ 5.11")],
        edges: [...SCORE_EDGES],
        marks: [{ x: 153, y: 108, text: "e^1.41 = 4.11" }],
        zoom: ATT_ZOOM,
        highlight: ["sa", "sb"],
      },
      takeaway: "e^ 뒤 합 5.11로 나누면 비중 **0.80 : 0.20**",
      footnote: "W_Q 같은 모델 가중치는 음수도 되는 학습된 값, 어텐션 비중은 0~1이고 합이 1입니다.",
      narration: "e^1.41은 4.11, e^0은 1입니다. 음수 점수도 e^를 거치면 양수가 되므로 합 5.11로 나눠 비중을 만들 수 있습니다. A가 0.80, B가 0.20입니다.",
      mentions: ["4.11", "5.11", "0.80", "0.20"],
    },
    {
      label: "V 섞기",
      title: "비중대로 V를 섞습니다",
      subtitle: "이것이 어텐션의 출력",
      diagram: {
        nodes: [Q, KA, VA, KB, VB, score("sa", "비중 0.80", "V_A에 곱함"), score("sb", "비중 0.20", "V_B에 곱함"), ATT_OUT],
        edges: [...SCORE_EDGES, { from: "va", to: "out" }, { from: "vb", to: "out" }],
        pulses: [{ from: "va", to: "out", kind: "payload" }, { from: "vb", to: "out", kind: "payload", delay: 0.7 }],
        zoom: ATT_ZOOM,
        highlight: ["out"],
      },
      takeaway: "출력 = **0.80·V_A + 0.20·V_B**",
      narration: "V_A에 0.80, V_B에 0.20을 곱해 더한 것이 출력입니다. K는 채점에만 쓰고, 실제로 섞여 들어오는 값은 V입니다.",
      mentions: ["V_A", "V_B", "0.80", "0.20", "출력"],
    },
  ],
};

// ── f. "이전 토큰들"의 표 ──────────────────────────────────────
const RX = 98;
const RA: ShortNode = { id: "ra", label: "A 행", role: "K_A로 채점 · V_A", x: RX, y: R[0], w: 104 };
const RB: ShortNode = { id: "rb", label: "B 행", role: "K_B로 채점 · V_B", x: RX, y: R[1], w: 104 };
const RC: ShortNode = { id: "rc", label: "C 행", role: "K_C로 채점 · V_C", x: RX, y: R[2], w: 104 };
const QC = (label: string, role: string): ShortNode => ({ id: "qc", label, role, x: 2, y: R[1], w: 76, tone: "accent" });
const POUT = (label: string): ShortNode => ({ id: "pout", label, role: "섞은 V", x: 222, y: R[1], w: 64, tone: "store" });
const WEIGHT_MARK = { x: 40, y: 146, text: "비중(가정)" } as const;

export const PREVIOUS_SHORT: ShortExplainerSpec = {
  id: "prev-tokens",
  tag: "f · 이전 토큰들",
  question: "'이전 토큰을 본다'는 말은 그림으로 무엇일까?",
  scenes: [
    {
      label: "표 한 줄",
      title: "토큰마다 표 한 줄",
      subtitle: "A → B → C 순서로 들어왔습니다",
      diagram: {
        nodes: [RA, RB, RC],
        highlight: ["ra", "rb", "rc"],
      },
      takeaway: "표 한 줄 = **토큰 하나**의 K와 V",
      narration: "A, B, C 세 토큰이 순서대로 들어왔습니다. 토큰마다 A 행, B 행, C 행이 하나씩 있고, 행에는 그 토큰의 K와 V가 들어 있습니다.",
      mentions: ["A 행", "B 행", "C 행"],
    },
    {
      label: "채점",
      title: "C의 Q가 세 줄을 모두 봅니다",
      subtitle: "C 자신의 줄도 포함",
      diagram: {
        nodes: [RA, RB, RC, QC("C의 Q", "지금 찾는 것")],
        edges: [
          { from: "qc", to: "ra", label: "0.2" },
          { from: "qc", to: "rb", label: "0.5" },
          { from: "qc", to: "rc", label: "0.3" },
        ],
        marks: [WEIGHT_MARK],
        highlight: ["qc"],
      },
      takeaway: "C의 Q가 **A·B·C 자신**의 K와 각각 비교됩니다",
      narration: "C의 Q가 A 행, B 행, C 행의 K와 하나씩 비교되어 비중 0.2, 0.5, 0.3이 나옵니다. 숫자는 설명용입니다.",
      mentions: ["C의 Q", "A 행", "B 행", "C 행", "0.2", "0.5", "0.3"],
    },
    {
      label: "섞기",
      title: "K로 채점하고 V로 섞습니다",
      subtitle: "한 줄이 두 번 쓰입니다",
      diagram: {
        nodes: [RA, RB, RC, QC("C의 Q", "지금 찾는 것"), POUT("C의 출력")],
        edges: [
          { from: "qc", to: "ra", label: "0.2" },
          { from: "qc", to: "rb", label: "0.5" },
          { from: "qc", to: "rc", label: "0.3" },
          { from: "ra", to: "pout" },
          { from: "rb", to: "pout" },
          { from: "rc", to: "pout" },
        ],
        pulses: [
          { from: "ra", to: "pout", kind: "payload" },
          { from: "rb", to: "pout", kind: "payload", delay: 0.4 },
          { from: "rc", to: "pout", kind: "payload", delay: 0.8 },
        ],
        marks: [WEIGHT_MARK],
        highlight: ["pout"],
      },
      takeaway: "K로 채점하고 **V로 섞어** C의 출력을 만듭니다",
      narration: "각 행의 K로 비중을 정하고, 같은 행의 V를 그 비중대로 더하면 C의 출력이 됩니다.",
      mentions: ["C의 출력"],
    },
    {
      label: "Q가 바뀌면",
      title: "묻는 Q가 바뀌면 비중이 바뀝니다",
      subtitle: "표의 K·V는 그대로",
      diagram: {
        nodes: [RA, RB, RC, QC("새 Q", "다른 질문"), POUT("새 출력")],
        edges: [
          { from: "qc", to: "ra", label: "0.6" },
          { from: "qc", to: "rb", label: "0.1" },
          { from: "qc", to: "rc", label: "0.3" },
          { from: "ra", to: "pout" },
          { from: "rb", to: "pout" },
          { from: "rc", to: "pout" },
        ],
        pulses: [{ from: "ra", to: "pout", kind: "payload" }],
        marks: [WEIGHT_MARK],
        highlight: ["qc", "pout"],
      },
      takeaway: "같은 K·V라도 **Q가 바뀌면** 비중이 바뀝니다",
      narration: "다음 토큰처럼 새 Q가 오면 같은 A 행, B 행, C 행을 다시 채점해 비중이 0.6, 0.1, 0.3으로 바뀝니다. 그래서 K·V는 저장해 두고 다시 써도 됩니다.",
      mentions: ["새 Q", "A 행", "0.6", "0.1"],
    },
  ],
};
