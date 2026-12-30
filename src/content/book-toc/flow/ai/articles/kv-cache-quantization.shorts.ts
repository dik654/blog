// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 round-trip, 장면 5 why-scale, 장면 6 names
// 장면 7 granularity, 장면 8 trace, 장면 9 scale-source, 장면 10 write-kernel, 장면 11 engines, 장면 12 kivi
// 장면 13 boundary
import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/kv-cache-quantization. 장 흐름(chapter:kv-memory)의 "블록 나눔" 칸에서 갈라지는 글. KV 숫자 하나가 저장 형식을 지나며 바뀐다. 숫자는 글의 가정 값이다. */
const ZOOM = { path: ["2권 추론", "KV 자리", "블록 나눔"], origin: { x: 222, y: 99 } } as const;

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const D = (nodes: ShortNode[], from: string, to: string, highlight: string[]): ShortDiagram => ({ nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight, zoom: ZOOM });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-kv-quant",
  tag: "3장 곁가지",
  question: "KV를 더 적은 비트로 저장하면 용량과 오차가 어떻게 달라질까?",
  scenes: [
    {
      label: "갈라짐",
      title: "KV 숫자를 2 byte에서 1 byte로 둔다",
      subtitle: "블록 나눔에서 갈라짐",
      diagram: D([N("kv", "KV 기록", "BF16→FP8", 0, 0, "accent"), N("pool", "같은 pool", "token 2배", 0, 1, "base")], "kv", "pool", ["kv", "pool"]),
      takeaway: "**KV 기록**이 반으로 줄어든다",
      narration: "블록에 쌓이는 KV 기록의 숫자를 8비트로 저장하면 무엇이 두 배가 되고 무엇이 새로 생길까?",
      mentions: ["KV 기록"],
    },
    {
      label: "두 지점",
      title: "쓸 때 나누고 읽을 때 곱한다",
      subtitle: "2절 · 형식 전환",
      diagram: D([N("kv", "KV 기록", "BF16→FP8", 0, 0, "accent"), N("pool", "같은 pool", "token 2배", 0, 1, "base"), N("s", "scale", "나누고 곱함", 1, 1, "store")], "kv", "s", ["s"]),
      takeaway: "**scale** 하나가 두 kernel 사이에 낀다",
      narration: "계산은 BF16으로 하고 보관할 때만 FP8로 줄인다. 그 사이에 scale이 낀다.",
      mentions: ["scale"],
    },
    {
      label: "byte",
      title: "128KiB가 64KiB가 된다",
      subtitle: "3절 · 40GiB",
      diagram: D([N("kv", "KV 기록", "64KiB", 0, 0, "accent"), N("pool", "같은 pool", "token 2배", 0, 1, "base"), N("s", "scale", "나누고 곱함", 1, 1, "store")], "kv", "pool", ["kv"]),
      takeaway: "**같은 pool**은 327,680에서 655,360 token",
      narration: "token 하나의 KV 기록이 64KiB가 되면 같은 pool에 들어가는 token이 두 배다. 처리량 두 배는 아니다.",
      mentions: ["같은 pool", "KV 기록"],
    },
    {
      label: "왕복",
      title: "12.0은 8.96으로 돌아온다",
      subtitle: "4절 · 네 값",
      diagram: D([N("kv", "KV 기록", "64KiB", 0, 0, "accent"), N("pool", "같은 pool", "token 2배", 0, 1, "base"), N("s", "scale", "나누고 곱함", 1, 1, "store"), N("v", "큰 값 12.0", "→8.96", 0, 2, "warn")], "s", "v", ["v"]),
      takeaway: "**큰 값 12.0**만 25%가 사라진다",
      narration: "key 네 값을 0.02로 나눠 저장하면 작은 값은 2–3% 오차지만 큰 값 12.0은 상한 448에 걸려 8.96이 된다.",
      mentions: ["큰 값 12.0"],
    },
    {
      label: "형식",
      title: "FP8은 비율 1로도 버틴다",
      subtitle: "5절 · 지수 자리",
      diagram: D([N("kv", "KV 기록", "64KiB", 0, 0, "accent"), N("pool", "같은 pool", "token 2배", 0, 1, "base"), N("s", "scale", "나누고 곱함", 1, 1, "store"), N("v", "큰 값 12.0", "→8.96", 0, 2, "warn"), N("f", "FP8 칸", "상한 448", 1, 2, "base")], "s", "f", ["f"]),
      takeaway: "**448**을 넘는 값은 잘린다",
      narration: "FP8은 지수가 있어 비율 없이도 상대 오차가 작지만 448을 넘는 값은 잘린다. INT8은 비율 맞춤이 필수다.",
      mentions: ["448"],
    },
    {
      label: "이름",
      title: "비율의 이름은 scale이다",
      subtitle: "6절 · 용어",
      diagram: D([N("kv", "KV 기록", "64KiB", 0, 0, "accent"), N("pool", "같은 pool", "token 2배", 0, 1, "base"), N("s", "scale", "보정으로 정함", 1, 1, "store"), N("v", "큰 값 12.0", "→8.96", 0, 2, "warn"), N("f", "FP8 칸", "상한 448", 1, 2, "base")], "pool", "s", ["s"]),
      takeaway: "**scale**을 정하는 일이 보정이다",
      narration: "저장을 양자화, 복원을 역양자화라 하고 둘이 함께 쓰는 비율이 scale이다.",
      mentions: ["scale"],
    },
    {
      label: "단위",
      title: "묶음이 작을수록 scale 몫이 커진다",
      subtitle: "7절 · 오차와 byte",
      diagram: D([N("kv", "KV 기록", "64KiB", 0, 0, "accent"), N("pool", "같은 pool", "token 2배", 0, 1, "base"), N("s", "scale", "보정으로 정함", 1, 1, "store"), N("f", "FP8 칸", "상한 448", 1, 2, "base"), N("g", "묶는 단위", "1 vs 1.0625", 0, 2, "base")], "s", "g", ["g"]),
      takeaway: "**묶는 단위**가 byte를 바꾼다",
      narration: "tensor마다 하나면 몫이 거의 0, 32개마다 하나면 원소당 1.0625 byte가 되는 묶는 단위다.",
      mentions: ["묶는 단위"],
    },
    {
      label: "경로",
      title: "보정, 쓰기, 읽기에서 scale을 만난다",
      subtitle: "8절 · 세 번",
      diagram: D([N("kv", "KV 기록", "64KiB", 0, 0, "accent"), N("pool", "같은 pool", "token 2배", 0, 1, "base"), N("s", "scale", "보정으로 정함", 1, 1, "store"), N("f", "FP8 칸", "상한 448", 1, 2, "base"), N("v", "key 12.0", "448→8.96", 0, 2, "base")], "s", "v", ["v"]),
      takeaway: "**key**는 448로 저장돼 8.96이 된다",
      narration: "warmup에서 scale 0.02를 정하고 key를 쓸 때 448, 읽을 때 8.96이 된다.",
      mentions: ["key", "scale"],
    },
    {
      label: "출처",
      title: "첫 batch 최댓값을 200에 놓는다",
      subtitle: "9절 · vLLM",
      diagram: D([N("kv", "KV 기록", "64KiB", 0, 0, "accent"), N("pool", "같은 pool", "token 2배", 0, 1, "base"), N("s", "scale", "보정으로 정함", 1, 1, "store"), N("v", "key 12.0", "448→8.96", 0, 2, "base"), N("c", "보정", "4.0÷200", 1, 2, "store")], "c", "s", ["c"]),
      takeaway: "**보정**은 한 번뿐이다",
      narration: "vLLM은 첫 batch의 최댓값을 200 자리에 맞추고 보정 플래그를 끈다.",
      mentions: ["보정"],
    },
    {
      label: "kernel",
      title: "주소는 그대로, 값만 바꾼다",
      subtitle: "10절 · 쓰기",
      diagram: D([N("kv", "KV 기록", "64KiB", 0, 0, "accent"), N("pool", "같은 pool", "token 2배", 0, 1, "base"), N("s", "scale", "보정으로 정함", 1, 1, "store"), N("v", "key 12.0", "448→8.96", 0, 2, "base"), N("c", "보정", "4.0÷200", 1, 2, "store"), N("w", "slot 주소", "그대로", 1, 0, "base")], "w", "pool", ["w"]),
      takeaway: "**slot 주소**는 BF16과 같다",
      narration: "cache kernel은 slot 주소를 그대로 구하고 값을 쓸 때만 scale로 나눠 바꾼다.",
      mentions: ["slot 주소", "scale"],
    },
    {
      label: "엔진",
      title: "단위가 엔진마다 다르다",
      subtitle: "11절 · 세 엔진",
      diagram: D([N("kv", "KV 기록", "64KiB", 0, 0, "accent"), N("pool", "같은 pool", "token 2배", 0, 1, "base"), N("s", "scale", "보정으로 정함", 1, 1, "store"), N("c", "보정", "4.0÷200", 1, 2, "store"), N("w", "slot 주소", "그대로", 1, 0, "base"), N("g", "엔진 단위", "[1]·32개", 0, 2, "base")], "s", "g", ["g"]),
      takeaway: "**엔진 단위**를 먼저 확인한다",
      narration: "TensorRT-LLM은 모양 [1], llama.cpp는 32개마다 scale을 두는 식으로 엔진 단위가 다르다.",
      mentions: ["엔진 단위", "scale"],
    },
    {
      label: "방향",
      title: "key는 채널, value는 token 방향이다",
      subtitle: "12절 · KIVI",
      diagram: D([N("kv", "KV 기록", "64KiB", 0, 0, "accent"), N("pool", "같은 pool", "token 2배", 0, 1, "base"), N("s", "scale", "보정으로 정함", 1, 1, "store"), N("c", "보정", "4.0÷200", 1, 2, "store"), N("w", "slot 주소", "그대로", 1, 0, "base"), N("g", "묶는 방향", "key·value", 0, 2, "base")], "s", "g", ["g"]),
      takeaway: "**묶는 방향**이 큰 채널을 가른다",
      narration: "KIVI는 key를 채널, value를 token 방향으로 묶어 2비트로 저장한다. 저자 측정이다.",
      mentions: ["묶는 방향"],
    },
    {
      label: "판정",
      title: "두 배 자리는 두 배 처리량이 아니다",
      subtitle: "13절 · 확인 순서",
      diagram: D([N("kv", "KV 기록", "64KiB", 0, 0, "accent"), N("pool", "같은 pool", "token 2배", 0, 1, "base"), N("s", "scale", "보정으로 정함", 1, 1, "store"), N("w", "slot 주소", "그대로", 1, 0, "base"), N("g", "묶는 방향", "key·value", 0, 2, "base"), N("o", "출력 분포", "BF16 대비", 1, 2, "warn")], "s", "o", ["o"]),
      takeaway: "**출력 분포**를 BF16과 비교한다",
      narration: "scale 출처를 확인하고 같은 평가 세트로 BF16 KV와 출력 분포를 비교한 뒤 지연을 잰다.",
      mentions: ["출력 분포", "scale"],
    },
    {
      label: "점검",
      title: "최댓값과 저장 형식, 묶는 방향을 바꾸면 어떻게 될까?",
      subtitle: "14절 · 예측",
      diagram: {
        nodes: [
          N("q0", "최댓값 16.0", "4.0 대신", 0, 0, "base"),
          N("q1", "q8_0 KV", "40GiB pool", 1, 0, "base"),
          N("q2", "묶는 방향", "큰 채널 위치", 1, 1, "accent"),
        ],
        edges: [{ from: "q0", to: "q1" }, { from: "q1", to: "q2" }],
        pulses: [{ from: "q0", to: "q1", kind: "request" }, { from: "q1", to: "q2", kind: "request" }],
        highlight: ["q2"], zoom: ZOOM,
      },
      takeaway: "2비트로 저장할 때는 값이 큰 채널의 위치와 **묶는 방향**을 함께 본다",
      narration: "최댓값을 4.0에서 16.0으로 바꾸면 12.0과 0.47 중 어느 쪽의 오차가 커질까? 40GiB를 q8_0 KV로 채우면 몇 토큰이 들어갈까? 키와 값을 모두 토큰 방향으로 묶으면 왜 불리할까?",
      mentions: ["묶는 방향"],
    },
  ],
};
