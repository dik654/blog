import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(1절, Gemma 3 1B 보고서 표의 302M 대 698M) → budget(2절, 입력·출력 단어표) →
 * depth-width(3절, 2,048×16층 대 1,536×28층) → per-layer(5절, 유효 2.3B 대 저장 5.1B) → tokens(7절, 같은 학습 연산).
 * 숫자는 ../../small-language-model-design.tsx 머리 주석의 공유 숫자표.
 */
export const SMALL_BUDGET_SHORT: ShortExplainerSpec = {
  id: "small-model-budget",
  tag: "소형 모델 · 예산 나누기",
  question: "10억 파라미터 안팎의 모델은 예산을 어디에 쓸까?",
  scenes: [
    {
      label: "단어표",
      title: "1B 모델에서 단어표가 차지하는 몫은 약 30%다",
      subtitle: "큰 모델에서는 5% 남짓이던 몫이다",
      diagram: {
        nodes: [
          { id: "table", label: "단어표", role: "302M · 30%", x: C[0], y: R[0], tone: "warn" },
          { id: "body", label: "층 몸통", role: "698M · 70%", x: C[1], y: R[0], tone: "base" },
        ],
        edges: [{ from: "table", to: "body" }],
        pulses: [{ from: "table", to: "body", kind: "payload" }],
        marks: [{ x: 144, y: 118, text: "Gemma 3 1B, 보고서의 표", anchor: "middle", tone: "muted" }],
        highlight: ["table"],
      },
      takeaway: "층보다 먼저 **단어표 302M**이 예산을 가져간다",
      narration: "Gemma 3 보고서의 표에서 10억짜리 모델은 임베딩인 단어표가 3억 200만이고 층 몸통이 6억 9,800만이다. 모델의 30퍼센트가 토큰 번호를 벡터로 바꾸는 표인 셈이다.",
      mentions: ["단어표", "층 몸통"],
    },
    {
      label: "공유",
      title: "출력 층이 같은 표를 다시 쓰면 한 벌이 절약된다",
      subtitle: "입력은 한 줄 조회, 출력은 전체 곱이다",
      diagram: {
        nodes: [
          { id: "table", label: "단어표", role: "302M 한 벌", x: C[0], y: R[0], tone: "store" },
          { id: "body", label: "층 몸통", role: "698M", x: C[1], y: R[0], tone: "base" },
          { id: "out", label: "출력 층", role: "같은 표를 다시 씀", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "table", to: "body" }, { from: "body", to: "out" }],
        pulses: [{ from: "body", to: "out", kind: "payload" }],
        highlight: ["out"],
      },
      takeaway: "묶으면 **출력 층**용 302M을 따로 두지 않아도 된다",
      narration: "입력에서는 토큰 번호로 단어표의 한 줄만 읽고, 층 몸통을 지난 벡터는 출력 층에서 표 전체와 곱해진다. 같은 표를 양쪽에 쓰면 두 벌이 필요하던 값이 한 벌로 줄어든다.",
      mentions: ["단어표", "출력 층", "층 몸통"],
    },
    {
      label: "깊이",
      title: "폭을 줄이면 단어표도 줄어 층을 더 쌓을 수 있다",
      subtitle: "층 몸통 크기는 거의 같다",
      diagram: {
        nodes: [
          { id: "table", label: "단어표", role: "262M → 197M", x: C[0], y: R[0], tone: "store" },
          { id: "body", label: "층 몸통", role: "805M → 793M", x: C[1], y: R[0], tone: "base" },
          { id: "depth", label: "은닉과 층", role: "2,048×16 → 1,536×28", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "depth", to: "table", dir: "none" }],
        marks: [{ x: 144, y: 138, text: "(가정) 어휘 128,000, 몸통 12·d²·층", anchor: "middle", tone: "muted" }],
        highlight: ["depth"],
      },
      takeaway: "몸통은 비슷한데 단어표가 **65M** 줄어 합이 7% 적다",
      narration: "은닉 2,048에 16층과 은닉 1,536에 28층은 층 몸통이 805M과 793M으로 비슷하다. 어휘를 128,000으로 가정하면 단어표는 262M에서 197M으로 줄어, 좁고 깊은 쪽이 합계에서 7퍼센트 적다.",
      mentions: ["단어표", "층 몸통"],
    },
    {
      label: "유효",
      title: "유효 2.3B와 저장 5.1B의 차이는 어디서 생길까?",
      subtitle: "층별 표는 한 줄만 읽는다",
      diagram: {
        nodes: [
          { id: "table", label: "단어표", role: "0.40B", x: C[0], y: R[0], tone: "base" },
          { id: "body", label: "층 몸통", role: "약 1.9B", x: C[1], y: R[0], tone: "base" },
          { id: "ple", label: "층별 표", role: "2.35B, 조회만", x: C[0], y: R[1], tone: "accent" },
          { id: "enc", label: "인코더", role: "0.45B", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "table", to: "ple", dir: "none" }, { from: "body", to: "enc", dir: "none" }],
        marks: [{ x: 144, y: 138, text: "유효 2.3B · 저장 5.1B", anchor: "middle", tone: "store" }],
        highlight: ["ple", "enc"],
      },
      takeaway: "층별 표 **2.35B**가 유효와 저장의 차이 대부분이다",
      narration: "Gemma 4 E2B는 어휘 262,144에 35층, 층마다 256개 값을 둔 층별 표가 2.35B이다. 유효 2.3B에 단어표 0.40B가 이미 들어 있다고 가정하면 층별 표와 인코더 0.45B를 더한 값이 카드의 저장 5.1B와 맞는다.",
      mentions: ["층별 표", "인코더", "유효 2.3B", "저장 5.1B"],
    },
    {
      label: "토큰",
      title: "같은 학습 연산이면 작게 오래, 크게 짧게",
      subtitle: "토큰당 계산량이 모델 크기에 비례한다고 가정한다",
      diagram: {
        nodes: [
          { id: "table", label: "3B 모델", role: "11.2T 토큰", x: C[0], y: R[0], tone: "accent" },
          { id: "body", label: "41B 모델", role: "0.82T 토큰", x: C[1], y: R[0], tone: "base" },
          { id: "cost", label: "학습 연산", role: "(가정) 2.0×10²³", x: C[0], y: R[1], tone: "store" },
          { id: "serve", label: "토큰당 계산", role: "1 대 13.7", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "table", to: "cost", dir: "none" }, { from: "body", to: "serve", dir: "none" }],
        highlight: ["cost", "serve"],
      },
      takeaway: "토큰당 계산량은 41B 쪽이 3B의 약 **13.7배**다",
      narration: "학습 연산은 6에 파라미터 수와 토큰 수를 곱해 어림하는데, 3B 모델에 11.2조 토큰이면 2.0×10²³이다. 파라미터당 20토큰으로 같은 연산을 쓰면 41B 모델이 되고, 토큰당 계산은 13.7배가 된다.",
      mentions: ["3B 모델", "41B 모델", "학습 연산", "토큰당 계산"],
    },
  ],
};
