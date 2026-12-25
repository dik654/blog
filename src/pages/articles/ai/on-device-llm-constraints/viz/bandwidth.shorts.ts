import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: bandwidth(2절). 가중치 크기 843,750,000바이트 ≈ 0.84GB는 (가정) 1.5B × 4.5비트 ÷ 8.
 * 대역폭 60GB/s는 (가정)이고 arXiv 2607.05475의 CPU·GPU DDR 읽기 57~60GB/s에서 가져왔다. NPU 읽기 39.7GB/s는 같은 논문의 측정.
 * 상한 60 ÷ 0.84 ≈ 71, 39.7 ÷ 0.84 ≈ 47, 8비트 1.59GB는 60 ÷ 1.59 ≈ 38. 실측 23.0토큰/초는 같은 논문 Qwen2.5-1.5B NPU decode.
 */
export const ONDEVICE_BANDWIDTH_SHORT: ShortExplainerSpec = {
  id: "ondevice-bandwidth",
  tag: "온디바이스 · 읽는 속도가 정하는 한계",
  question: "폰에서 토큰이 나오는 속도의 한계는 어디서 정해질까?",
  scenes: [
    {
      label: "한 바퀴",
      title: "토큰 하나마다 가중치를 처음부터 끝까지 읽습니다",
      subtitle: "배치가 1이라 읽은 값을 다른 요청과 나누지 못합니다",
      diagram: {
        nodes: [
          { id: "mem", label: "메모리", role: "가중치 0.84GB", x: C[0], y: R[0], tone: "store" },
          { id: "chip", label: "연산 장치", role: "곱셈은 금방", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "mem", to: "chip" }],
        pulses: [{ from: "mem", to: "chip", kind: "payload" }],
        marks: [{ x: 144, y: 118, text: "배치 1: 같이 쓸 요청이 없음", anchor: "middle", tone: "muted" }],
        highlight: ["chip"],
      },
      takeaway: "토큰 하나에 **가중치 한 바퀴**를 읽습니다",
      narration: "배치가 1이면 새로 들어오는 토큰이 하나뿐이라 연산 장치의 곱셈은 금방 끝나고, 시간은 메모리에서 가중치 0.84GB를 꺼내 오는 데 듭니다.",
      mentions: ["메모리", "연산 장치", "가중치 0.84GB"],
    },
    {
      label: "읽기 폭",
      title: "메모리에서 초당 읽을 수 있는 양이 정해져 있습니다",
      subtitle: "가정한 60GB/s는 한 논문이 잰 DDR 읽기 57~60GB/s에서 가져왔습니다",
      diagram: {
        nodes: [
          { id: "mem", label: "메모리", role: "가중치 0.84GB", x: C[0], y: R[0], tone: "store" },
          { id: "chip", label: "연산 장치", role: "곱셈은 금방", x: C[1], y: R[0], tone: "base" },
          { id: "bw", label: "읽기 폭", role: "60GB/s(가정)", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "mem", to: "chip" }],
        highlight: ["bw"],
      },
      takeaway: "읽기 폭이 **초당 몇 바퀴**를 정합니다",
      narration: "연산 장치가 아무리 빨라도 가중치는 읽기 폭 60GB/s(가정)보다 빨리 오지 않으니, 한 바퀴 도는 시간의 하한이 여기서 나옵니다.",
      mentions: ["읽기 폭", "60GB/s(가정)"],
    },
    {
      label: "상한",
      title: "60을 0.84로 나누면 초당 71토큰입니다",
      subtitle: "KV 읽기와 소프트웨어 낭비는 뺀 이상적인 값입니다",
      diagram: {
        nodes: [
          { id: "mem", label: "메모리", role: "가중치 0.84GB", x: C[0], y: R[0], tone: "store" },
          { id: "chip", label: "연산 장치", role: "곱셈은 금방", x: C[1], y: R[0], tone: "base" },
          { id: "bw", label: "읽기 폭", role: "60GB/s(가정)", x: C[0], y: R[1], tone: "base" },
          { id: "cap", label: "상한", role: "71토큰/초", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "mem", to: "chip" }, { from: "bw", to: "cap" }],
        highlight: ["cap"],
      },
      takeaway: "상한은 **71토큰/초**입니다",
      narration: "읽기 폭 60GB/s(가정)를 가중치 0.84GB로 나눈 값이 초당 가능한 바퀴 수이고, 바퀴 하나가 토큰 하나이니 상한은 71토큰/초입니다.",
      mentions: ["상한", "71토큰/초"],
    },
    {
      label: "8비트",
      title: "비트를 늘리면 읽을 양이 늘어 상한이 내려갑니다",
      subtitle: "같은 모델을 8비트로 두면 가중치가 1.59GB입니다",
      diagram: {
        nodes: [
          { id: "mem", label: "메모리", role: "가중치 0.84GB", x: C[0], y: R[0], tone: "store" },
          { id: "chip", label: "연산 장치", role: "곱셈은 금방", x: C[1], y: R[0], tone: "base" },
          { id: "bw", label: "읽기 폭", role: "60GB/s(가정)", x: C[0], y: R[1], tone: "base" },
          { id: "cap", label: "상한", role: "71토큰/초", x: C[1], y: R[1], tone: "base" },
          { id: "b8", label: "8비트", role: "38토큰/초", x: C[0], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "mem", to: "chip" }, { from: "bw", to: "cap" }],
        highlight: ["b8"],
      },
      takeaway: "비트가 두 배면 속도는 **거의 절반**입니다",
      narration: "8비트로 두면 1.5B 모델의 가중치가 1.59GB가 되어, 같은 읽기 폭에서 상한이 38토큰/초로 내려갑니다.",
      mentions: ["8비트", "38토큰/초"],
    },
    {
      label: "NPU 길",
      title: "NPU 쪽 읽기 폭은 더 좁게 측정됐습니다",
      subtitle: "같은 논문의 DDR 읽기: CPU·GPU 57~60GB/s, NPU 39.7GB/s",
      diagram: {
        nodes: [
          { id: "mem", label: "메모리", role: "가중치 0.84GB", x: C[0], y: R[0], tone: "store" },
          { id: "chip", label: "연산 장치", role: "곱셈은 금방", x: C[1], y: R[0], tone: "base" },
          { id: "bw", label: "읽기 폭", role: "60GB/s(가정)", x: C[0], y: R[1], tone: "base" },
          { id: "cap", label: "상한", role: "71토큰/초", x: C[1], y: R[1], tone: "base" },
          { id: "b8", label: "8비트", role: "38토큰/초", x: C[0], y: R[2], tone: "base" },
          { id: "npu", label: "NPU 읽기", role: "47토큰/초", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "mem", to: "chip" }, { from: "bw", to: "cap" }],
        highlight: ["npu"],
      },
      takeaway: "NPU 경로의 상한은 **47토큰/초**입니다",
      narration: "마이크로벤치마크에서 NPU 읽기 폭은 39.7GB/s였고, 같은 식에 넣으면 상한이 47토큰/초 안팎으로 내려옵니다.",
      mentions: ["NPU 읽기", "47토큰/초"],
    },
    {
      label: "실측",
      title: "실제 NPU decode는 초당 23토큰이었습니다",
      subtitle: "같은 논문의 Qwen2.5-1.5B, 두 엔진에서 23.0과 22.8",
      diagram: {
        nodes: [
          { id: "mem", label: "메모리", role: "가중치 0.84GB", x: C[0], y: R[0], tone: "store" },
          { id: "chip", label: "연산 장치", role: "곱셈은 금방", x: C[1], y: R[0], tone: "base" },
          { id: "bw", label: "읽기 폭", role: "60GB/s(가정)", x: C[0], y: R[1], tone: "base" },
          { id: "cap", label: "상한", role: "71토큰/초", x: C[1], y: R[1], tone: "base" },
          { id: "b8", label: "8비트", role: "38토큰/초", x: C[0], y: R[2], tone: "base" },
          { id: "npu", label: "NPU 읽기", role: "47토큰/초", x: C[1], y: R[2], tone: "base" },
          { id: "real", label: "실측 23토큰/초", role: "NPU 상한의 절반쯤", x: C[0], y: R[3], w: 284, tone: "warn" },
        ],
        edges: [{ from: "mem", to: "chip" }],
        highlight: ["real"],
      },
      takeaway: "상한의 **절반쯤**이 실제로 나옵니다",
      narration: "실측 23토큰/초를 NPU 상한 47토큰/초로 나누면 약 49%입니다. 남은 절반은 KV 읽기와 작은 연산, 실행 환경의 낭비가 나눠 가진다고 읽을 수 있지만 논문이 항목별로 가른 것은 아닙니다.",
      mentions: ["실측 23토큰/초"],
    },
  ],
};
