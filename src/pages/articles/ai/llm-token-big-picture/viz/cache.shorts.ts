import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: kv-cache(g) → kv-size(h) → batch(i).
 * 숫자: Llama 3.1 8B 32층 × KV 헤드 8 × K·V 2 × 128 × 2바이트 = 토큰당 128 KiB,
 *       8,192토큰 1 GiB, 131,072토큰 16 GiB. 8,192토큰 ×4 요청과 32,768토큰 ×1 요청은 KV 4 GiB로 같고,
 *       20ms 스텝에 200 토큰/s 대 50 토큰/s.
 * KV 캐시 읽기 장면은 요청(분홍 원)과 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */

// ── g. KV 캐시 ────────────────────────────────────────────────
// 왼쪽 세로줄: 입력 → 층 계산 → 출력. 층 계산 오른쪽에 KV 캐시를 두고, 두 칸 사이를 넓혀(76)
// 쓰기·읽기 화살표 위아래에 라벨이 들어가게 한다. D의 Q는 캐시 아래 칸이다.
const LW = 104; // 왼쪽 줄 상자 폭
const CX = 182; // KV 캐시 칸의 왼쪽 x
const IN = (label: string, role: string): ShortNode => ({ id: "in", label, role, x: 2, y: R[0], w: LW });
const COMPUTE: ShortNode = { id: "gpu", label: "층 계산", role: "Q·K·V 계산", x: 2, y: R[1], w: LW };
const CACHE = (role: string): ShortNode => ({ id: "cache", label: "KV 캐시", role, x: CX, y: R[1], w: LW, tone: "store" });
const OUT = (label: string, role: string): ShortNode => ({ id: "out", label, role, x: 2, y: R[2], w: LW, tone: "accent" });
const QD: ShortNode = { id: "qd", label: "D의 Q", role: "이번 스텝만", x: CX, y: R[2], w: LW, tone: "warn" };
const BASE_EDGES = [
  { from: "in", to: "gpu" },
  { from: "gpu", to: "cache" },
] as const;
const PREFILL = { x: 62, y: 62, text: "prefill", tone: "accent", anchor: "start" } as const;

export const KV_SHORT: ShortExplainerSpec = {
  id: "kv-cache",
  tag: "g · KV 캐시",
  question: "KV 캐시에는 언제 무엇이 쌓이고, 무엇을 읽을까?",
  scenes: [
    {
      label: "prefill 쓰기",
      title: "질문 토큰의 K·V를 적어 둡니다",
      subtitle: "질문 A, B를 한 번에 처리하는 prefill",
      diagram: {
        nodes: [IN("입력 A, B", "질문 토큰"), COMPUTE, CACHE("A·B의 K·V")],
        edges: [...BASE_EDGES],
        pulses: [{ from: "gpu", to: "cache", kind: "payload", label: "쓰기" }],
        marks: [PREFILL],
        highlight: ["cache"],
      },
      takeaway: "prefill에서 **A·B의 K·V**를 KV 캐시에 씁니다",
      narration: "질문 토큰 A와 B를 prefill에서 한 번에 계산하고, 층마다 나온 A·B의 K·V를 KV 캐시에 씁니다.",
      mentions: ["prefill", "A·B의 K·V", "KV 캐시"],
    },
    {
      label: "C 선택",
      title: "첫 출력 C가 나옵니다",
      subtitle: "A·B를 모두 본 결과",
      diagram: {
        nodes: [IN("입력 A, B", "질문 토큰"), COMPUTE, CACHE("A·B의 K·V"), OUT("출력 C", "고른 토큰")],
        edges: [...BASE_EDGES, { from: "gpu", to: "out" }],
        pulses: [{ from: "gpu", to: "out", kind: "payload" }],
        marks: [PREFILL],
        highlight: ["out"],
      },
      takeaway: "A·B를 다 보고 첫 출력 **C**를 고릅니다",
      narration: "층 계산이 끝나면 출력 C 하나를 고릅니다. C를 다시 넣어 D를 고르는 한 스텝이 더 지나면, C의 K·V도 캐시에 들어갑니다.",
      mentions: ["층 계산", "출력 C"],
    },
    {
      label: "D 처리",
      title: "D를 넣으면 캐시를 읽습니다",
      subtitle: "앞 토큰의 K·V는 다시 계산하지 않습니다",
      diagram: {
        nodes: [IN("입력 D", "방금 고름"), COMPUTE, CACHE("A·B·C의 K·V"), OUT("계산 중", "D의 Q·K·V")],
        edges: [{ from: "in", to: "gpu" }, { from: "gpu", to: "cache", dir: "both" }, { from: "gpu", to: "out" }],
        pulses: [
          { from: "gpu", to: "cache", kind: "request", label: "읽어 줘" },
          { from: "cache", to: "gpu", kind: "payload", delay: 0.95, label: "K·V 값", labelSide: "flip" },
        ],
        highlight: ["in"],
      },
      takeaway: "D는 캐시에서 **A·B·C**를 읽고 **D의 Q·K·V**만 새로 계산합니다",
      narration: "입력 D가 오면 층 계산은 KV 캐시에 읽어 달라는 요청을 보내고, 캐시는 A·B·C의 K·V 값을 돌려줍니다. 새로 계산하는 것은 D의 Q·K·V뿐입니다.",
      mentions: ["입력 D", "KV 캐시", "A·B·C의 K·V", "D의 Q·K·V"],
    },
    {
      label: "E 선택",
      title: "E를 고르고 D의 K·V를 붙입니다",
      subtitle: "캐시는 토큰마다 한 줄씩 자랍니다",
      diagram: {
        nodes: [IN("입력 D", "방금 고름"), COMPUTE, CACHE("A·B·C·D의 K·V"), OUT("출력 E", "다음 토큰")],
        edges: [...BASE_EDGES, { from: "gpu", to: "out" }],
        pulses: [
          { from: "gpu", to: "cache", kind: "payload", label: "D 추가" },
          { from: "gpu", to: "out", kind: "payload", delay: 0.6 },
        ],
        highlight: ["out", "cache"],
      },
      takeaway: "E를 고른 뒤 캐시에는 **A·B·C·D**의 K·V가 있습니다",
      narration: "D의 K·V를 캐시에 한 줄 추가하고 출력 E를 고릅니다. 이제 KV 캐시에는 A·B·C·D의 K·V가 있습니다.",
      mentions: ["출력 E", "KV 캐시", "A·B·C·D의 K·V"],
    },
    {
      label: "Q는 버림",
      title: "Q는 저장하지 않습니다",
      subtitle: "다음 토큰은 자기 Q로 다시 묻습니다",
      diagram: {
        nodes: [IN("입력 D", "방금 고름"), COMPUTE, CACHE("A·B·C·D의 K·V"), OUT("출력 E", "다음 토큰"), QD],
        edges: [...BASE_EDGES, { from: "gpu", to: "out" }, { from: "gpu", to: "qd", dashed: true }],
        marks: [{ x: 234, y: 214, text: "저장 안 함", tone: "warn" }],
        highlight: ["qd"],
      },
      takeaway: "**D의 Q**는 버립니다: 다음 토큰은 새 Q로 묻습니다",
      narration: "D의 Q는 D가 찾는 것이라 이번 스텝의 채점에만 씁니다. E를 처리할 때는 E의 새 Q가 필요하므로 저장하지 않고, 이후 모든 토큰이 다시 읽는 K·V만 남깁니다.",
      mentions: ["D의 Q", "저장"],
    },
  ],
};

// ── h. 실제 크기 ────────────────────────────────────────────────
// 위 두 줄: 헤드 하나 → KV 헤드 ×8 → (아래로) 층 ×32. 셋째 줄은 토큰 수, 넷째 줄은 그 숫자가 만드는 두 문제.
const HEAD1: ShortNode = { id: "h1", label: "헤드 하나", role: "K·V 128개씩", x: C[0], y: R[0] };
const KVH: ShortNode = { id: "kvh", label: "KV 헤드 ×8", role: "Q 헤드 32개", x: C[1], y: R[0] };
const LYR: ShortNode = { id: "lyr", label: "층 ×32", role: "층마다 따로", x: C[1], y: R[1] };
const T8K: ShortNode = { id: "t8k", label: "8,192토큰", role: "1 GiB", x: C[0], y: R[2], tone: "store" };
const T128K: ShortNode = { id: "t128k", label: "131,072토큰", role: "16 GiB", x: C[1], y: R[2], tone: "store" };
const CAP: ShortNode = { id: "cap", label: "용량", role: "동시 요청 수", x: C[0], y: R[3] };
const BW: ShortNode = { id: "bw", label: "대역폭", role: "토큰마다 읽는 양", x: C[1], y: R[3] };
const BF16 = { x: 2, y: 62, text: "BF16 = 숫자당 2바이트", tone: "accent", anchor: "start" } as const;
const PER_TOKEN = { x: 66, y: 99, text: "토큰당 128 KiB =", tone: "store" } as const;
const SIZE_EDGES = [{ from: "h1", to: "kvh" }, { from: "kvh", to: "lyr" }] as const;

export const SIZE_SHORT: ShortExplainerSpec = {
  id: "kv-size",
  tag: "h · KV 캐시 크기",
  question: "토큰 하나의 K·V는 실제로 몇 바이트일까?",
  scenes: [
    {
      label: "헤드 하나",
      title: "가장 작은 단위부터 셉니다",
      subtitle: "Llama 3.1 8B 공식 설정 기준",
      diagram: {
        nodes: [HEAD1],
        marks: [BF16, { x: 2, y: 84, text: "K·V 256개 × 2바이트 = 512바이트", anchor: "start" }],
        highlight: ["h1"],
      },
      takeaway: "헤드 하나의 K와 V는 **128개씩**, 숫자당 2바이트",
      narration: "한 층의 헤드 하나는 토큰마다 K 128개와 V 128개를 가집니다. BF16으로 저장하면 숫자 하나가 2바이트라 256개 × 2바이트 = 512바이트입니다.",
      mentions: ["헤드 하나", "128개", "BF16", "2바이트"],
    },
    {
      label: "KV 헤드 8",
      title: "K·V 헤드는 8개뿐입니다",
      subtitle: "Q 헤드 4개가 K·V 헤드 하나를 나눠 씀",
      diagram: {
        nodes: [HEAD1, KVH],
        edges: [SIZE_EDGES[0]],
        marks: [BF16, { x: 2, y: 84, text: "Q 헤드 4개가 KV 헤드 1개를 같이 씀", anchor: "start" }],
        highlight: ["kvh"],
      },
      takeaway: "GQA라 KV 헤드는 32개가 아니라 **8개**입니다",
      footnote: "GQA: Grouped-Query Attention. Q 헤드 여럿이 K·V 헤드 하나를 같이 씁니다.",
      narration: "Llama 3.1 8B는 Q 헤드 32개를 쓰지만 KV 헤드 ×8, 곧 8개만 둡니다. Q 헤드 4개가 K·V를 나눠 쓰는 GQA 덕분에 저장량이 4분의 1입니다.",
      mentions: ["Q 헤드 32개", "KV 헤드 ×8"],
    },
    {
      label: "층 32",
      title: "층마다 따로 저장합니다",
      subtitle: "곱하면 토큰 하나의 크기",
      diagram: {
        nodes: [HEAD1, KVH, LYR],
        edges: [...SIZE_EDGES],
        marks: [
          BF16,
          PER_TOKEN,
        ],
        highlight: ["lyr"],
      },
      takeaway: "32 × 8 × 2 × 128 × 2바이트 = **토큰당 128 KiB**",
      narration: "층 ×32, KV 헤드 8, K와 V 둘, 숫자 128개, 2바이트를 곱하면 131,072바이트, 곧 토큰당 128 KiB입니다.",
      mentions: ["층 ×32", "토큰당 128 KiB"],
    },
    {
      label: "토큰 수",
      title: "토큰이 늘면 그대로 곱해집니다",
      subtitle: "요청 하나의 캐시 크기",
      diagram: {
        nodes: [HEAD1, KVH, LYR, T8K, T128K],
        edges: [...SIZE_EDGES],
        marks: [PER_TOKEN],
        highlight: ["t8k", "t128k"],
      },
      takeaway: "8,192토큰이면 **1 GiB**, 131,072토큰이면 **16 GiB**",
      narration: "128 KiB에 8,192토큰을 곱하면 1 GiB, 최대 문맥 131,072토큰을 곱하면 16 GiB입니다. 요청 하나가 이만큼을 차지합니다.",
      mentions: ["8,192토큰", "1 GiB", "131,072토큰", "16 GiB"],
    },
    {
      label: "용량·대역폭",
      title: "같은 숫자가 두 문제를 만듭니다",
      subtitle: "얼마나 담나, 매번 얼마나 읽나",
      diagram: {
        nodes: [HEAD1, KVH, LYR, T8K, T128K, CAP, BW],
        edges: [...SIZE_EDGES, { from: "t8k", to: "cap" }, { from: "t128k", to: "bw" }],
        pulses: [{ from: "t128k", to: "bw", kind: "payload", label: "16 GiB 읽기" }],
        marks: [PER_TOKEN],
        highlight: ["cap", "bw"],
      },
      takeaway: "용량은 **동시 요청 수**, 대역폭은 **토큰마다 읽는 양**",
      narration: "GPU 메모리의 용량은 이런 요청을 동시에 몇 개 담을지를 정하고, 대역폭은 토큰 하나를 만들 때마다 캐시 전체를 읽는 시간을 정합니다. 16 GiB 요청은 토큰마다 16 GiB를 읽습니다.",
      mentions: ["용량", "대역폭", "토큰마다 읽는", "16 GiB"],
    },
  ],
};

// ── i. 배치 ────────────────────────────────────────────────────
// 왼쪽 세로줄은 짧은 요청 4개, 오른쪽 세로줄은 긴 요청 1개. 같은 높이의 상자끼리 비교한다.
const REQ_L: ShortNode = { id: "reql", label: "요청 4개", role: "각 8,192토큰", x: C[0], y: R[0] };
const STEP_L: ShortNode = { id: "stepl", label: "스텝 20ms", role: "요청마다 1토큰", x: C[0], y: R[1] };
const OUT_L: ShortNode = { id: "outl", label: "200 토큰/s", x: C[0], y: R[2], h: 46, tone: "accent" };
const BIG: ShortNode = { id: "big", label: "요청 1개", role: "32,768토큰", x: C[1], y: R[0] };
const STEP_R: ShortNode = { id: "stepr", label: "스텝 20ms", role: "1토큰", x: C[1], y: R[1] };
const OUT_R: ShortNode = { id: "outr", label: "50 토큰/s", x: C[1], y: R[2], h: 46, tone: "warn" };
// 오른쪽 줄 라벨은 무대 밖으로 나가지 않게 선의 왼쪽(두 칸 사이)에 둔다.
const LEFT_EDGE = { from: "reql", to: "stepl", label: "KV 4 GiB" } as const;
const RIGHT_EDGE = { from: "big", to: "stepr", label: "KV 4 GiB", labelSide: "flip" } as const;

export const BATCH_SHORT: ShortExplainerSpec = {
  id: "kv-batch",
  tag: "i · 배치",
  question: "KV 총량이 같은데 왜 서버 출력은 네 배나 다를까?",
  scenes: [
    {
      label: "요청 4개",
      title: "짧은 요청 4개를 한 스텝에 묶습니다",
      subtitle: "요청마다 8,192토큰",
      diagram: {
        nodes: [REQ_L, STEP_L],
        edges: [LEFT_EDGE],
        highlight: ["stepl"],
      },
      takeaway: "8,192토큰 요청 **4개**를 한 스텝에 묶습니다",
      narration: "8,192토큰짜리 요청 4개를 한 스텝 20ms에 같이 처리합니다. KV는 요청마다 1 GiB라 합계 4 GiB입니다.",
      mentions: ["요청 4개", "스텝 20ms", "4 GiB"],
    },
    {
      label: "요청 1개",
      title: "긴 요청 하나와 나란히 놓습니다",
      subtitle: "32,768토큰 한 개",
      diagram: {
        nodes: [REQ_L, STEP_L, BIG, STEP_R],
        edges: [LEFT_EDGE, RIGHT_EDGE],
        highlight: ["big", "stepr"],
      },
      takeaway: "32,768토큰 요청 **1개**도 KV 합계는 **4 GiB**",
      narration: "오른쪽은 32,768토큰짜리 요청 1개입니다. 128 KiB에 토큰 수를 곱하면 이쪽도 4 GiB로 같습니다.",
      mentions: ["요청 1개", "32,768", "4 GiB"],
    },
    {
      label: "같은 읽기",
      title: "읽는 양도 비교 횟수도 같습니다",
      subtitle: "새 Q가 캐시의 모든 K와 비교",
      diagram: {
        nodes: [REQ_L, STEP_L, BIG, STEP_R],
        edges: [LEFT_EDGE, RIGHT_EDGE],
        pulses: [
          { from: "reql", to: "stepl", kind: "payload" },
          { from: "big", to: "stepr", kind: "payload", delay: 0.15 },
        ],
        highlight: ["stepl", "stepr"],
      },
      takeaway: "두 쪽 모두 스텝마다 **4 GiB**를 읽고 같은 횟수를 비교합니다",
      narration: "왼쪽은 요청마다 8,192번씩 네 번, 오른쪽은 32,768번 한 번 비교합니다. 합은 같고, 읽는 KV도 4 GiB로 같습니다.",
      mentions: ["4 GiB", "8,192", "32,768"],
    },
    {
      label: "출력",
      title: "그런데 나오는 토큰 수가 다릅니다",
      subtitle: "스텝 하나에 요청마다 1토큰",
      diagram: {
        nodes: [REQ_L, STEP_L, BIG, STEP_R, OUT_L, OUT_R],
        edges: [LEFT_EDGE, RIGHT_EDGE, { from: "stepl", to: "outl" }, { from: "stepr", to: "outr" }],
        pulses: [{ from: "stepl", to: "outl", kind: "payload" }, { from: "stepr", to: "outr", kind: "payload" }],
        highlight: ["outl", "outr"],
      },
      takeaway: "20ms마다 4토큰 대 1토큰 → **200 대 50 토큰/s**",
      narration: "스텝 하나에 요청마다 한 토큰이 나오므로 20ms에 왼쪽은 4토큰, 오른쪽은 1토큰입니다. 1초면 200 토큰/s와 50 토큰/s입니다.",
      mentions: ["200 토큰/s", "50 토큰/s"],
    },
  ],
};
