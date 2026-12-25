import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: npu(4절)·heat(5절).
 * arXiv 2605.27435: Snapdragon 8 Gen 3, llama.cpp b7588, Q4_0. decode MUL_MAT 연산 하나는 NPU가 1.55~1.67배 빠르지만 전체는 1.05~1.2배,
 *   전부 NPU로 넘기면 에너지가 프롬프트 약 321·641·1,281토큰에서 22·32·51% 늘어(Llama-3.2-3B).
 * arXiv 2607.05475: 같은 NPU에서 엔진만 바꾸면 Qwen2.5-1.5B prefill이 1,463.7 대 115.1토큰/초(OnePlus 15).
 * arXiv 2603.23640 초록: iPhone 16 Pro는 반복 두 번 만에 처리량이 절반 가까이 떨어졌다(Qwen2.5 1.5B 4비트, 258토큰 프롬프트, 20회).
 */
export const ONDEVICE_ACCEL_SHORT: ShortExplainerSpec = {
  id: "ondevice-accel",
  tag: "온디바이스 · NPU와 발열",
  question: "NPU로 넘기고 오래 돌리면 폰의 속도와 전력은 어떻게 될까?",
  scenes: [
    {
      label: "두 일",
      title: "프롬프트를 읽는 일과 글자를 만드는 일은 성격이 다릅니다",
      subtitle: "앞은 큰 계산 덩어리, 뒤는 토큰마다 가중치 읽기입니다",
      diagram: {
        nodes: [
          { id: "pre", label: "prefill", role: "한꺼번에 계산", x: C[0], y: R[0], tone: "accent" },
          { id: "dec", label: "decode", role: "토큰마다 읽기", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "pre", to: "dec" }],
        marks: [{ x: 144, y: 118, text: "NPU의 이득이 일마다 다름", anchor: "middle", tone: "muted" }],
        highlight: ["pre", "dec"],
      },
      takeaway: "NPU의 이득은 **두 일에서 다르게** 나옵니다",
      narration: "프롬프트를 한꺼번에 처리하는 prefill은 계산이 무겁고, 글자를 하나씩 만드는 decode는 가중치를 읽는 시간이 지배합니다.",
      mentions: ["prefill", "decode"],
    },
    {
      label: "연산 하나",
      title: "행렬 곱 연산 하나만 보면 NPU가 1.6배쯤 빠릅니다",
      subtitle: "Snapdragon 8 Gen 3, decode의 행렬 곱 한 번",
      diagram: {
        nodes: [
          { id: "pre", label: "prefill", role: "한꺼번에 계산", x: C[0], y: R[0], tone: "base" },
          { id: "dec", label: "decode", role: "토큰마다 읽기", x: C[1], y: R[0], tone: "base" },
          { id: "op", label: "연산 하나", role: "NPU 1.6배 안팎", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "pre", to: "dec" }, { from: "dec", to: "op" }],
        highlight: ["op"],
      },
      takeaway: "연산 하나는 **1.6배**쯤 빠릅니다",
      narration: "논문의 표에서 decode의 행렬 곱 한 번은 모델 네 종 모두 NPU가 1.55배에서 1.67배 빨랐으니 연산 하나는 1.6배 안팎입니다.",
      mentions: ["연산 하나"],
    },
    {
      label: "전체",
      title: "그런데 토큰 하나의 전체 시간은 1.05~1.2배만 줄었습니다",
      subtitle: "행렬 곱이 아닌 부분은 그대로라서입니다",
      diagram: {
        nodes: [
          { id: "pre", label: "prefill", role: "한꺼번에 계산", x: C[0], y: R[0], tone: "base" },
          { id: "dec", label: "decode", role: "토큰마다 읽기", x: C[1], y: R[0], tone: "base" },
          { id: "op", label: "연산 하나", role: "NPU 1.6배 안팎", x: C[1], y: R[1], tone: "base" },
          { id: "all", label: "토큰 전체", role: "1.05~1.2배", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "pre", to: "dec" }, { from: "dec", to: "op" }, { from: "op", to: "all" }],
        highlight: ["all"],
      },
      takeaway: "전체는 **1.05~1.2배**에 그칩니다",
      narration: "연산 하나가 1.67배인데 토큰 전체가 1.14배라면 가속된 부분이 시간의 약 31%라는 계산이 나옵니다. 논문은 스케줄링과 백엔드 전환의 오버헤드도 원인으로 듭니다.",
      mentions: ["토큰 전체", "1.05~1.2배"],
    },
    {
      label: "엔진 차",
      title: "같은 NPU라도 엔진이 다르면 prefill이 열 배 넘게 갈립니다",
      subtitle: "Qwen2.5-1.5B, 한 기기에서 1,463.7 대 115.1토큰/초",
      diagram: {
        nodes: [
          { id: "pre", label: "prefill", role: "한꺼번에 계산", x: C[0], y: R[0], tone: "base" },
          { id: "dec", label: "decode", role: "토큰마다 읽기", x: C[1], y: R[0], tone: "base" },
          { id: "op", label: "연산 하나", role: "NPU 1.6배 안팎", x: C[1], y: R[1], tone: "base" },
          { id: "all", label: "토큰 전체", role: "1.05~1.2배", x: C[0], y: R[1], tone: "base" },
          { id: "fw", label: "엔진 차이", role: "prefill 12.7배", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "pre", to: "dec" }, { from: "dec", to: "op" }, { from: "op", to: "all" }],
        highlight: ["fw"],
      },
      takeaway: "NPU가 빠른지는 **엔진이 정합니다**",
      narration: "한 논문에서 어떤 엔진은 행렬 가속 장치를 쓰고 어떤 엔진은 벡터 장치만 써서 같은 칩과 같은 모델에서 prefill 12.7배의 엔진 차이가 났습니다. decode는 23.0과 22.8로 거의 같았습니다.",
      mentions: ["엔진 차이", "prefill 12.7배"],
    },
    {
      label: "열",
      title: "오래 돌리면 처리량이 내려갑니다",
      subtitle: "한 휴대폰은 반복 두 번 만에 절반 가까이 떨어졌습니다",
      diagram: {
        nodes: [
          { id: "pre", label: "prefill", role: "한꺼번에 계산", x: C[0], y: R[0], tone: "base" },
          { id: "dec", label: "decode", role: "토큰마다 읽기", x: C[1], y: R[0], tone: "base" },
          { id: "op", label: "연산 하나", role: "NPU 1.6배 안팎", x: C[1], y: R[1], tone: "base" },
          { id: "all", label: "토큰 전체", role: "1.05~1.2배", x: C[0], y: R[1], tone: "base" },
          { id: "fw", label: "엔진 차이", role: "prefill 12.7배", x: C[0], y: R[2], tone: "base" },
          { id: "heat", label: "연속 질문", role: "2번에 절반", x: C[1], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "pre", to: "dec" }, { from: "dec", to: "op" }, { from: "op", to: "all" }],
        highlight: ["heat"],
      },
      takeaway: "처음 속도는 **열이 차기 전** 값입니다",
      narration: "같은 질문을 스무 번 반복한 측정에서 한 휴대폰은 연속 질문 2번 만에 처리량이 절반 가까이 내려갔고, 다른 휴대폰은 운영체제가 주파수를 묶어 추론이 끝내 멈췄습니다.",
      mentions: ["연속 질문"],
    },
    {
      label: "전기",
      title: "NPU에 많이 넘길수록 전기는 오히려 더 썼습니다",
      subtitle: "Llama-3.2-3B, 전부 위임하면 프롬프트 길이에 따라 +22~51%",
      diagram: {
        nodes: [
          { id: "pre", label: "prefill", role: "한꺼번에 계산", x: C[0], y: R[0], tone: "base" },
          { id: "dec", label: "decode", role: "토큰마다 읽기", x: C[1], y: R[0], tone: "base" },
          { id: "op", label: "연산 하나", role: "NPU 1.6배 안팎", x: C[1], y: R[1], tone: "base" },
          { id: "all", label: "토큰 전체", role: "1.05~1.2배", x: C[0], y: R[1], tone: "base" },
          { id: "fw", label: "엔진 차이", role: "prefill 12.7배", x: C[0], y: R[2], tone: "base" },
          { id: "heat", label: "연속 질문", role: "2번에 절반", x: C[1], y: R[2], tone: "base" },
          { id: "en", label: "전부 NPU로", role: "에너지 22~51% 증가", x: C[0], y: R[3], w: 284, tone: "accent" },
        ],
        edges: [{ from: "pre", to: "dec" }, { from: "dec", to: "op" }, { from: "op", to: "all" }],
        highlight: ["en"],
      },
      takeaway: "빠르지 않은데 **전기는 더** 듭니다",
      narration: "한 논문에서 Llama-3.2-3B를 전부 NPU로 돌리자 CPU만 쓸 때보다 에너지가 프롬프트 약 321토큰에서 22%, 약 1,281토큰에서 51% 늘었고 긴 프롬프트일수록 컸습니다.",
      mentions: ["전부 NPU로"],
    },
  ],
};
