import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: asym(6절). DeepSeek-V4.1-Flash 카드: 백본 552B, 앞 20층 인과 인코더 + 뒤 20층 디코더, 활성 prefill 8B·decode 16B, 전역 KV는 인코더 마지막 은닉에서 투영.
 * (가정) 입력 100,000토큰·출력 1,000토큰: 8B × 100,000 + 16B × 1,000 = 8.16×10¹⁴, 전부 16B면 16B × 101,000 = 1.616×10¹⁵, 비 50.5%.
 */
export const TOTAL_ACTIVE_SPLIT_SHORT: ShortExplainerSpec = {
  id: "total-active-split",
  tag: "총량 대 활성량 · 입력과 출력의 비대칭",
  question: "입력이 출력보다 훨씬 긴 일에서 활성량을 둘로 나누면 무엇이 줄까?",
  scenes: [
    {
      label: "긴 입력",
      title: "에이전트 일은 입력이 출력보다 훨씬 깁니다",
      subtitle: "입력 100,000토큰에 출력 1,000토큰(가정)",
      diagram: {
        nodes: [
          { id: "in", label: "입력 10만 토큰", role: "한 번 읽음", x: C[0], y: R[0], tone: "accent" },
          { id: "out", label: "출력 1,000토큰", role: "하나씩 씀", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "in", to: "out" }],
        marks: [{ x: 144, y: 118, text: "입력이 100배 긴 경우", anchor: "middle", tone: "muted" }],
        highlight: ["in", "out"],
      },
      takeaway: "계산의 대부분은 **입력**을 읽는 데 듭니다",
      narration: "도구 결과와 파일을 계속 쌓는 에이전트 일을 입력 10만 토큰에 출력 1,000토큰이라 가정하면, 토큰 수는 입력이 100배 많습니다.",
      mentions: ["입력 10만 토큰", "출력 1,000토큰"],
    },
    {
      label: "앞 20층",
      title: "입력은 앞 20층이 읽습니다",
      subtitle: "인과 인코더, 한 번에 처리",
      diagram: {
        nodes: [
          { id: "in", label: "입력 10만 토큰", role: "한 번 읽음", x: C[0], y: R[0], tone: "base" },
          { id: "out", label: "출력 1,000토큰", role: "하나씩 씀", x: C[1], y: R[0], tone: "base" },
          { id: "enc", label: "앞 20층", role: "입력을 읽음", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "in", to: "out" }],
        highlight: ["enc"],
      },
      takeaway: "입력은 **앞 20층**을 지납니다",
      narration: "카드에 따르면 이 모델은 40층을 앞 20층의 인과 인코더와 나머지 20층의 디코더로 나누고, 입력을 읽는 prefill에는 앞 20층이 돕니다.",
      mentions: ["앞 20층"],
    },
    {
      label: "뒤 20층",
      title: "답은 뒤 20층이 씁니다",
      subtitle: "디코더의 전역 KV는 인코더 마지막 은닉에서 만듭니다",
      diagram: {
        nodes: [
          { id: "in", label: "입력 10만 토큰", role: "한 번 읽음", x: C[0], y: R[0], tone: "base" },
          { id: "out", label: "출력 1,000토큰", role: "하나씩 씀", x: C[1], y: R[0], tone: "base" },
          { id: "enc", label: "앞 20층", role: "입력을 읽음", x: C[0], y: R[1], tone: "base" },
          { id: "dec", label: "뒤 20층", role: "답을 씀", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "in", to: "out" }, { from: "enc", to: "dec" }],
        highlight: ["dec"],
      },
      takeaway: "답을 쓸 때는 **뒤 20층**이 더해집니다",
      narration: "디코더의 전역 KV가 인코더의 마지막 은닉 상태에서 투영되어 만들어지니, 답을 한 토큰씩 쓸 때는 뒤 20층의 계산이 더해집니다.",
      mentions: ["뒤 20층"],
    },
    {
      label: "활성량",
      title: "그래서 활성량이 입력 때 8B, 출력 때 16B입니다",
      subtitle: "백본 552B, 카드의 표기",
      diagram: {
        nodes: [
          { id: "in", label: "입력 10만 토큰", role: "한 번 읽음", x: C[0], y: R[0], tone: "base" },
          { id: "out", label: "출력 1,000토큰", role: "하나씩 씀", x: C[1], y: R[0], tone: "base" },
          { id: "enc", label: "앞 20층", role: "입력을 읽음", x: C[0], y: R[1], tone: "base" },
          { id: "dec", label: "뒤 20층", role: "답을 씀", x: C[1], y: R[1], tone: "base" },
          { id: "act", label: "prefill 8B / decode 16B", role: "카드의 활성량 표기", x: C[0], y: R[2], w: 284, tone: "accent" },
        ],
        edges: [{ from: "in", to: "out" }, { from: "enc", to: "dec" }],
        highlight: ["act"],
      },
      takeaway: "활성량이 **두 값**으로 갈립니다",
      narration: "카드는 prefill 8B / decode 16B라고 적었고, 두 값이 어떤 층에서 나뉘는지의 세부는 제가 열어 본 범위에서는 확인하지 못했습니다.",
      mentions: ["prefill 8B / decode 16B"],
    },
    {
      label: "곱해 보기",
      title: "활성량에 토큰 수를 곱하면 절반이 됩니다",
      subtitle: "(가정) 어텐션과 KV 읽기는 뺀 어림입니다",
      diagram: {
        nodes: [
          { id: "in", label: "입력 10만 토큰", role: "한 번 읽음", x: C[0], y: R[0], tone: "base" },
          { id: "out", label: "출력 1,000토큰", role: "하나씩 씀", x: C[1], y: R[0], tone: "base" },
          { id: "enc", label: "앞 20층", role: "입력을 읽음", x: C[0], y: R[1], tone: "base" },
          { id: "dec", label: "뒤 20층", role: "답을 씀", x: C[1], y: R[1], tone: "base" },
          { id: "act", label: "prefill 8B / decode 16B", role: "카드의 활성량 표기", x: C[0], y: R[2], w: 284, tone: "base" },
          { id: "calc", label: "활성 × 토큰 수", role: "8.16×10¹⁴ 대 1.616×10¹⁵", x: C[0], y: R[3], w: 284, tone: "accent" },
        ],
        edges: [{ from: "in", to: "out" }, { from: "enc", to: "dec" }],
        highlight: ["calc"],
      },
      takeaway: "합이 **50.5%**로 줄어듭니다",
      narration: "8B에 100,000을 곱한 8×10¹⁴에 16B에 1,000을 곱한 1.6×10¹³을 더하면 8.16×10¹⁴이고, 전부 16B였다면 1.616×10¹⁵이라 활성 × 토큰 수의 합이 50.5%입니다.",
      mentions: ["활성 × 토큰 수"],
    },
  ],
};
