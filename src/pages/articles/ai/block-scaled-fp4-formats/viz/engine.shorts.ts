import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: hardware — 저장 형식이 속도가 되려면 거쳐야 하는 조건. 조건 값은 vLLM 문서(2026-12-25에 읽음). */
const FMT: ShortNode = { id: "fmt", label: "4비트 형식", role: "저장 형식", x: C[0], y: R[0], tone: "store" };
const KER: ShortNode = { id: "ker", label: "커널", role: "형식을 알아야", x: C[1], y: R[0], tone: "accent" };

export const FP4_ENGINE_SHORT: ShortExplainerSpec = {
  id: "fp4-engine-need",
  tag: "4비트 · 하드웨어",
  question: "4비트면 빨라질까?",
  scenes: [
    {
      label: "커널",
      title: "저장 형식만으로는 빨라지지 않는다",
      subtitle: "연산기와 커널",
      diagram: {
        nodes: [FMT, KER],
        edges: [{ from: "fmt", to: "ker" }],
        marks: [{ x: 144, y: R[1] + 24, text: "Blackwell 처리는 공급자 주장", tone: "muted", anchor: "middle" }],
        highlight: ["ker"],
      },
      takeaway: "**커널**이 형식을 알아야 속도가 난다",
      narration: "4비트 형식은 저장 형식일 뿐이라 커널과 연산기가 알아야 빨라진다. 5세대 Blackwell 처리 설명은 NVIDIA의 주장이다.",
      mentions: ["커널", "4비트 형식", "Blackwell"],
    },
    {
      label: "조건",
      title: "엔진은 조건을 하나라도 어기면 멈춘다",
      subtitle: "vLLM NVFP4 KV",
      diagram: {
        nodes: [FMT, KER, { id: "cond", label: "조건", role: "SM100·BF16", x: C[1], y: R[1], tone: "warn" }],
        edges: [{ from: "fmt", to: "ker" }, { from: "ker", to: "cond" }],
        marks: [{ x: 70, y: R[1] + 24, text: "어긋나면 시작 오류", tone: "warn", anchor: "middle" }],
        highlight: ["cond"],
      },
      takeaway: "**조건**이 하나라도 어긋나면 시작에서 멈춘다",
      narration: "vLLM의 NVFP4 KV는 SM100 또는 SM103 GPU, BF16 활성값, FlashInfer 0.7.4 이상 같은 조건을 요구한다. 어긋나면 시작할 때 오류가 난다.",
      mentions: ["조건", "SM100", "BF16"],
    },
    {
      label: "이득",
      title: "지금 이득은 용량과 대역폭에 있다",
      subtitle: "곱셈은 FP8 그대로",
      diagram: {
        nodes: [FMT, KER, { id: "mem", label: "메모리", role: "용량·대역폭", x: C[0], y: R[1], tone: "accent" }, { id: "mul", label: "곱셈", role: "FP8로 되돌림", x: C[1], y: R[1], tone: "muted" }],
        edges: [{ from: "fmt", to: "mem" }],
        marks: [{ x: 144, y: R[2] + 24, text: "FP4×FP8 = FP8×FP8 처리량", tone: "muted", anchor: "middle" }],
        highlight: ["mem"],
      },
      takeaway: "**메모리** 이득이지 곱셈 이득은 아직 아니다",
      narration: "DeepSeek-V4 보고서는 FP4×FP8 처리량이 현재 하드웨어에서 FP8×FP8과 같다고 적는다. KV의 곱셈도 FP8로 되돌려 하므로 이득은 메모리 쪽이다.",
      mentions: ["메모리", "곱셈"],
    },
  ],
};
