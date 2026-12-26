import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림: 각 절(h2)의 흐름을 본문보다 먼저 보인다. 숫자는 그 절 본문의 값이다. */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const D = (nodes: ShortNode[], from: string, to: string, highlight: string[]): ShortDiagram => ({ nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight });

export const SPEC_OVER: ShortExplainerSpec = {
  id: "kvq-over",
  tag: "1절 KV 8비트",
  question: "무엇이 두 배일까?",
  scenes: [
    {
      label: "자리",
      title: "같은 pool에 token이 두 배",
      subtitle: "2 byte→1 byte",
      diagram: D([N("kv", "KV 숫자", "2→1 byte", 0, 0, "accent"), N("t", "token 수", "두 배", 0, 1, "base")], "kv", "t", ["kv", "t"]),
      takeaway: "**token 수**가 두 배가 된다",
      narration: "KV 숫자를 1 byte로 저장하면 같은 pool의 token 수가 두 배다.",
      mentions: ["token 수", "KV 숫자"],
    },
    {
      label: "새 지점",
      title: "나누고 곱하는 두 지점",
      subtitle: "쓰기와 읽기",
      diagram: D([N("kv", "KV 숫자", "2→1 byte", 0, 0, "accent"), N("t", "token 수", "두 배", 0, 1, "base"), N("s", "scale", "쓰기·읽기", 1, 1, "store")], "kv", "s", ["s"]),
      takeaway: "**scale**로 나누고 곱한다",
      narration: "쓸 때 scale로 나눠 넣고 읽을 때 곱해 되돌린다.",
      mentions: ["scale"],
    },
    {
      label: "맞바꿈",
      title: "잘게 둘수록 오차와 저장량이 바뀐다",
      subtitle: "scale 단위",
      diagram: D([N("kv", "KV 숫자", "2→1 byte", 0, 0, "accent"), N("t", "token 수", "두 배", 0, 1, "base"), N("s", "scale", "쓰기·읽기", 1, 1, "store"), N("a", "정확도", "저장량 맞바꿈", 1, 2, "base")], "s", "a", ["a"]),
      takeaway: "**정확도**와 저장량을 맞바꾼다",
      narration: "scale을 얼마나 잘게 두느냐가 정확도와 부가 저장량을 정한다.",
      mentions: ["정확도", "scale"],
    },
  ],
};

export const SPEC_BOX: ShortExplainerSpec = {
  id: "kvq-box",
  tag: "2절 상자 밖",
  question: "무엇이 바뀔까?",
  scenes: [
    {
      label: "계산",
      title: "모델은 BF16으로 계산한다",
      subtitle: "입출력은 그대로",
      diagram: D([N("c", "BF16 K·V", "계산 형식", 0, 0, "accent"), N("a", "attention", "BF16 결과", 0, 1, "base")], "c", "a", ["c", "a"]),
      takeaway: "**BF16 K·V**를 만들고 읽는다",
      narration: "모델은 BF16 K·V를 만들고 attention도 BF16 결과를 낸다.",
      mentions: ["BF16 K·V", "attention"],
    },
    {
      label: "보관",
      title: "사이의 형식만 바뀐다",
      subtitle: "FP8 보관",
      diagram: D([N("c", "BF16 K·V", "계산 형식", 0, 0, "accent"), N("a", "attention", "BF16 결과", 0, 1, "base"), N("f", "FP8 보관", "8비트", 1, 0, "store")], "c", "f", ["f"]),
      takeaway: "**FP8 보관**은 8비트다",
      narration: "저장할 때 줄이고 읽을 때 늘리는 FP8 보관만 바뀐다.",
      mentions: ["FP8 보관"],
    },
    {
      label: "가까운 값",
      title: "같은 값이 아니라 가까운 값이다",
      subtitle: "256칸",
      diagram: D([N("c", "BF16 K·V", "계산 형식", 0, 0, "accent"), N("a", "attention", "BF16 결과", 0, 1, "base"), N("f", "FP8 보관", "8비트", 1, 0, "store"), N("n", "가까운 값", "계약", 1, 1, "warn")], "f", "n", ["n"]),
      takeaway: "**가까운 값**이 계약이다",
      narration: "8비트는 256가지뿐이라 가까운 칸으로 옮겨진 가까운 값을 읽는다.",
      mentions: ["가까운 값"],
    },
  ],
};

export const SPEC_NAMES: ShortExplainerSpec = {
  id: "kvq-names",
  tag: "6절 이름",
  question: "누가 나누고 곱하나?",
  scenes: [
    {
      label: "쓰기",
      title: "나눠 넣는 것이 양자화",
      subtitle: "quantize",
      diagram: D([N("q", "양자화", "x÷s", 0, 0, "accent"), N("s", "scale", "함께 씀", 0, 1, "store")], "q", "s", ["q", "s"]),
      takeaway: "**양자화**는 쓰기다",
      narration: "값을 scale로 나눠 8비트에 넣는 것이 양자화다.",
      mentions: ["양자화", "scale"],
    },
    {
      label: "읽기",
      title: "곱해 되돌리는 것이 역양자화",
      subtitle: "dequantize",
      diagram: D([N("q", "양자화", "x÷s", 0, 0, "accent"), N("s", "scale", "함께 씀", 0, 1, "store"), N("d", "역양자화", "×s", 1, 0, "base")], "s", "d", ["d"]),
      takeaway: "**역양자화**는 읽기다",
      narration: "저장값에 같은 scale을 곱하는 것이 역양자화다.",
      mentions: ["역양자화", "양자화", "scale"],
    },
    {
      label: "정하기",
      title: "최댓값으로 scale을 정한다",
      subtitle: "calibration",
      diagram: D([N("q", "양자화", "x÷s", 0, 0, "accent"), N("s", "scale", "함께 씀", 0, 1, "store"), N("d", "역양자화", "×s", 1, 0, "base"), N("c", "보정", "최댓값", 1, 1, "base"), N("p", "포화", "상한에 멈춤", 1, 2, "warn")], "s", "c", ["c", "p"]),
      takeaway: "**보정**과 포화를 구분한다",
      narration: "처음 batch의 최댓값으로 scale을 정하는 보정 뒤에 상한을 넘으면 포화된다.",
      mentions: ["보정", "scale", "포화"],
    },
  ],
};

export const SPEC_TRACE: ShortExplainerSpec = {
  id: "kvq-trace",
  tag: "8절 key 하나",
  question: "scale을 몇 번 만날까?",
  scenes: [
    {
      label: "보정",
      title: "warmup에서 scale을 정한다",
      subtitle: "첫 batch",
      diagram: D([N("w", "warmup", "최대 4.0", 0, 0, "accent"), N("s", "scale", "0.02", 0, 1, "store")], "w", "s", ["w", "s"]),
      takeaway: "**scale** 0.02가 고정된다",
      narration: "첫 batch의 최댓값 4.0을 200에 맞춰 scale 0.02를 정한다.",
      mentions: ["scale"],
    },
    {
      label: "쓰기",
      title: "12.0이 448로 저장된다",
      subtitle: "slot 주소",
      diagram: D([N("w", "warmup", "최대 4.0", 0, 0, "accent"), N("s", "scale", "0.02", 0, 1, "store"), N("k", "쓰기 kernel", "12.0→448", 1, 1, "base")], "s", "k", ["k"]),
      takeaway: "**쓰기 kernel**이 나눠 넣는다",
      narration: "쓰기 kernel이 slot 주소를 구해 12.0을 448로 저장한다.",
      mentions: ["쓰기 kernel"],
    },
    {
      label: "읽기",
      title: "448이 8.96으로 읽힌다",
      subtitle: "다음 decode",
      diagram: D([N("w", "warmup", "최대 4.0", 0, 0, "accent"), N("s", "scale", "0.02", 0, 1, "store"), N("k", "쓰기 kernel", "12.0→448", 1, 1, "base"), N("r", "읽기 kernel", "448→8.96", 1, 2, "base")], "k", "r", ["r"]),
      takeaway: "**읽기 kernel**이 곱한다",
      narration: "다음 decode의 읽기 kernel이 448에 0.02를 곱해 8.96을 쓴다.",
      mentions: ["읽기 kernel"],
    },
  ],
};

export const SPEC_SOURCE: ShortExplainerSpec = {
  id: "kvq-source",
  tag: "9절 scale 출처",
  question: "scale은 어디서 오나?",
  scenes: [
    {
      label: "기본",
      title: "정하지 않으면 1.0이다",
      subtitle: "보정 없음",
      diagram: D([N("d", "기본 scale", "1.0", 0, 0, "accent"), N("r", "범위 상수", "K200·V100", 0, 1, "base")], "r", "d", ["d", "r"]),
      takeaway: "**기본 scale**은 1.0이다",
      narration: "scale을 따로 정하지 않은 층에는 기본 scale 1.0이 들어간다.",
      mentions: ["기본 scale"],
    },
    {
      label: "warmup",
      title: "첫 batch 최댓값으로 한 번",
      subtitle: "k_range 200",
      diagram: D([N("d", "기본 scale", "1.0", 0, 0, "accent"), N("r", "범위 상수", "K200·V100", 0, 1, "base"), N("w", "warmup 보정", "4.0÷200", 1, 1, "store")], "r", "w", ["w"]),
      takeaway: "**warmup 보정**은 한 번뿐이다",
      narration: "warmup 보정은 max|k|÷200을 정하고 플래그를 끈다.",
      mentions: ["warmup 보정"],
    },
    {
      label: "데이터셋",
      title: "llm-compressor가 권장이다",
      subtitle: "checkpoint",
      diagram: D([N("d", "기본 scale", "1.0", 0, 0, "accent"), N("r", "범위 상수", "K200·V100", 0, 1, "base"), N("w", "warmup 보정", "4.0÷200", 1, 1, "store"), N("c", "데이터셋 보정", "checkpoint", 1, 2, "base")], "w", "c", ["c"]),
      takeaway: "**데이터셋 보정**을 checkpoint에 넣는다",
      narration: "공식 문서의 권장은 데이터셋 보정으로 scale을 checkpoint에 넣는 것이다.",
      mentions: ["데이터셋 보정"],
    },
  ],
};

export const SPEC_KERNEL: ShortExplainerSpec = {
  id: "kvq-kernel",
  tag: "10절 쓰기 kernel",
  question: "어디서 값이 바뀌나?",
  scenes: [
    {
      label: "주소",
      title: "slot 주소는 그대로 구한다",
      subtitle: "327–344행",
      diagram: D([N("a", "slot 주소", "block·위치", 0, 0, "accent"), N("k", "복사 kernel", "token 하나", 0, 1, "base")], "a", "k", ["a", "k"]),
      takeaway: "**slot 주소**는 바뀌지 않는다",
      narration: "slot_mapping으로 block과 위치를 구하는 slot 주소 계산에는 양자화가 없다.",
      mentions: ["slot 주소"],
    },
    {
      label: "scale 모양",
      title: "[1] 또는 head 수만 받는다",
      subtitle: "351–397행",
      diagram: D([N("a", "slot 주소", "block·위치", 0, 0, "accent"), N("k", "복사 kernel", "token 하나", 0, 1, "base"), N("s", "scale 모양", "[1]·[heads]", 1, 1, "store")], "s", "k", ["s"]),
      takeaway: "**scale 모양**이 두 가지다",
      narration: "scale 모양이 [1]이면 모든 head가 같이, [num_heads]면 head마다 쓴다.",
      mentions: ["scale 모양"],
    },
    {
      label: "변환",
      title: "나눈 뒤 포화 변환한다",
      subtitle: "448 상한",
      diagram: D([N("a", "slot 주소", "block·위치", 0, 0, "accent"), N("k", "복사 kernel", "token 하나", 0, 1, "base"), N("s", "scale 모양", "[1]·[heads]", 1, 1, "store"), N("c", "포화 변환", "÷s 후 FP8", 1, 2, "base")], "k", "c", ["c"]),
      takeaway: "**포화 변환**으로 448에 멈춘다",
      narration: "half 값을 scale로 나눈 뒤 포화 변환해 FP8로 쓰고, 읽을 때 곱한다.",
      mentions: ["포화 변환"],
    },
  ],
};

export const SPEC_ENGINES: ShortExplainerSpec = {
  id: "kvq-engines",
  tag: "11절 엔진 단위",
  question: "엔진은 어디에 두나?",
  scenes: [
    {
      label: "하나",
      title: "TensorRT-LLM은 scale 하나다",
      subtitle: "모양 [1]",
      diagram: D([N("t", "TRT-LLM", "scale 1개", 0, 0, "accent"), N("k", "KV 저장", "INT8·FP8", 0, 1, "base")], "t", "k", ["t", "k"]),
      takeaway: "**TRT-LLM**은 tensor에 하나를 둔다",
      narration: "TRT-LLM 문서는 kv_cache_scaling_factor 모양 [1]을 적는다.",
      mentions: ["TRT-LLM"],
    },
    {
      label: "묶음",
      title: "llama.cpp는 32개마다 붙인다",
      subtitle: "q8_0",
      diagram: D([N("t", "TRT-LLM", "scale 1개", 0, 0, "accent"), N("k", "KV 저장", "INT8·FP8", 0, 1, "base"), N("l", "llama.cpp", "32개당 1개", 1, 0, "base")], "l", "t", ["l"]),
      takeaway: "**llama.cpp**는 원소 32개가 block이다",
      narration: "llama.cpp q8_0은 32개마다 FP16 scale을 붙여 원소당 1.0625 byte다.",
      mentions: ["llama.cpp"],
    },
    {
      label: "조건",
      title: "kernel 조건도 함께 확인한다",
      subtitle: "Flash Attention",
      diagram: D([N("t", "TRT-LLM", "scale 1개", 0, 0, "accent"), N("k", "KV 저장", "INT8·FP8", 0, 1, "base"), N("l", "llama.cpp", "32개당 1개", 1, 0, "base"), N("v", "V 양자화", "폭 32 배수", 1, 2, "warn")], "k", "v", ["v"]),
      takeaway: "**V 양자화**는 조건이 있다",
      narration: "llama.cpp의 V 양자화는 Flash Attention과 head 폭 32 배수가 필요하다.",
      mentions: ["V 양자화", "llama.cpp"],
    },
  ],
};

export const SPEC_KIVI: ShortExplainerSpec = {
  id: "kvq-kivi",
  tag: "12절 KIVI",
  question: "왜 다르게 묶나?",
  scenes: [
    {
      label: "분포",
      title: "key의 큰 값은 채널에 몰린다",
      subtitle: "Llama·Falcon",
      diagram: D([N("k", "key", "큰 채널", 0, 0, "accent"), N("v", "value", "패턴 없음", 0, 1, "base")], "k", "v", ["k", "v"]),
      takeaway: "**key**는 고정 채널이 크다",
      narration: "KIVI는 key에는 몇몇 큰 채널이, value에는 패턴이 없다고 보고한다.",
      mentions: ["key", "value"],
    },
    {
      label: "방향",
      title: "key는 채널, value는 token",
      subtitle: "묶는 방향",
      diagram: D([N("k", "key", "큰 채널", 0, 0, "accent"), N("v", "value", "패턴 없음", 0, 1, "base"), N("c", "채널 묶음", "key용", 1, 0, "base"), N("t", "token 묶음", "value용", 1, 1, "base")], "k", "c", ["c", "t"]),
      takeaway: "**채널 묶음**과 token 묶음이 갈린다",
      narration: "key는 채널 묶음, value는 token 방향으로 묶어 점수가 몰린 token을 지킨다.",
      mentions: ["채널 묶음", "key", "value", "token 묶음"],
    },
    {
      label: "residual",
      title: "최근 128 token은 원래 정밀도",
      subtitle: "G=32",
      diagram: D([N("k", "key", "큰 채널", 0, 0, "accent"), N("v", "value", "패턴 없음", 0, 1, "base"), N("c", "채널 묶음", "key용", 1, 0, "base"), N("t", "token 묶음", "value용", 1, 1, "base"), N("r", "residual", "R=128", 1, 2, "store")], "t", "r", ["r"]),
      takeaway: "**residual** 구간이 R=128이다",
      narration: "token이 여러 개 모여야 해서 최근 R=128은 residual로 두고 2비트로 바꾼다.",
      mentions: ["residual"],
    },
  ],
};

export const SPEC_BOUND: ShortExplainerSpec = {
  id: "kvq-bound",
  tag: "13절 한계",
  question: "두 배면 충분할까?",
  scenes: [
    {
      label: "처리량",
      title: "자리가 두 배라도 처리량은 따로다",
      subtitle: "측정 필요",
      diagram: D([N("t", "token 자리", "두 배", 0, 0, "accent"), N("s", "처리량", "측정 필요", 0, 1, "warn")], "t", "s", ["t", "s"]),
      takeaway: "**처리량**은 kernel에서 잰다",
      narration: "token 자리가 두 배라도 처리량은 kernel과 GPU에서 재야 한다.",
      mentions: ["처리량", "token 자리"],
    },
    {
      label: "품질",
      title: "모델마다 민감도가 다르다",
      subtitle: "sliding window",
      diagram: D([N("t", "token 자리", "두 배", 0, 0, "accent"), N("s", "처리량", "측정 필요", 0, 1, "warn"), N("q", "품질", "층별 예외", 1, 1, "warn")], "t", "q", ["q"]),
      takeaway: "**품질**은 층마다 다를 수 있다",
      narration: "sliding window 층은 더 민감해 원래 형식으로 둘 수 있고 품질은 모델마다 다르다.",
      mentions: ["품질"],
    },
    {
      label: "순서",
      title: "scale 출처, 출력, 지연 순서",
      subtitle: "확인 순서",
      diagram: D([N("t", "token 자리", "두 배", 0, 0, "accent"), N("s", "처리량", "측정 필요", 0, 1, "warn"), N("q", "품질", "층별 예외", 1, 1, "warn"), N("o", "출력 비교", "BF16 대비", 1, 2, "base")], "q", "o", ["o"]),
      takeaway: "**출력 비교**를 먼저 한다",
      narration: "scale 출처를 보고 BF16과 출력 비교를 한 다음 지연을 잰다.",
      mentions: ["출력 비교"],
    },
  ],
};
