import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: native(5절). 값은 설명용 가정이다. 가중치 (0, 1, −1, 1), 입력 (3, 5, 2, 4), 배율 0.125.
 *   0 × 3은 건너뛰고 +5, −2, +4 → 정수 합 7, 배율을 한 번 곱해 7 × 0.125 = 0.875. 곱셈 0번(배율 한 번 제외).
 */
export const SUB4_TERNARY_DOT_SHORT: ShortExplainerSpec = {
  id: "ternary-dot-product",
  tag: "삼진 가중치 · 내적",
  question: "곱셈 없이 계산할까?",
  scenes: [
    {
      label: "가중치",
      title: "가중치는 −1, 0, +1 셋뿐이다",
      subtitle: "네 개짜리 행 (0, 1, −1, 1)",
      diagram: {
        nodes: [
          { id: "w", label: "가중치", role: "0 1 −1 1", x: C[0], y: R[0], tone: "accent" },
          { id: "x", label: "입력", role: "3 5 2 4", x: C[1], y: R[0], tone: "base" },
          { id: "dot", label: "내적", role: "구할 값", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "w", to: "dot" }, { from: "x", to: "dot" }],
        highlight: ["w", "x"],
      },
      takeaway: "가중치 행과 입력 행의 **내적**을 구한다",
      narration: "가중치는 0, 1, −1, 1이고 입력은 3, 5, 2, 4다. 보통은 네 번 곱한 뒤 더해 내적을 구한다.",
      mentions: ["가중치", "입력", "내적"],
    },
    {
      label: "고르기",
      title: "곱하지 않고 고른다",
      subtitle: "0은 건너뛰고 1은 더한다",
      diagram: {
        nodes: [
          { id: "w", label: "가중치", role: "0 1 −1 1", x: C[0], y: R[0], tone: "muted" },
          { id: "add", label: "더하기", role: "1이면 더함", x: C[1], y: R[0], tone: "accent" },
          { id: "skip", label: "건너뛰기", role: "0이면 안 함", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "w", to: "add" }, { from: "w", to: "skip" }],
        highlight: ["add", "skip"],
      },
      takeaway: "곱셈이 **고르기**로 바뀐다",
      narration: "가중치가 0이면 건너뛰기, 1이면 더하기를 고른다. 둘째 값 5와 넷째 값 4는 더하고 첫째 값 3은 그냥 건너뛴다.",
      mentions: ["더하기", "건너뛰기"],
    },
    {
      label: "빼기",
      title: "−1이면 뺀다",
      subtitle: "셋째 값 2가 여기에 걸린다",
      diagram: {
        nodes: [
          { id: "w", label: "가중치", role: "0 1 −1 1", x: C[0], y: R[0], tone: "muted" },
          { id: "add", label: "더하기", role: "1이면 더함", x: C[1], y: R[0], tone: "muted" },
          { id: "skip", label: "건너뛰기", role: "0이면 안 함", x: C[0], y: R[1], tone: "muted" },
          { id: "sub", label: "빼기", role: "−1이면 뺌", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "w", to: "add" }, { from: "w", to: "sub" }],
        highlight: ["sub"],
      },
      takeaway: "곱셈이 **더하기와 빼기**로 바뀐다",
      narration: "가중치가 −1이면 빼기를 고른다. 셋째 값 2가 빼기에 해당하니, 더하기·빼기·건너뛰기 셋 가운데 하나만 하면 곱셈이 필요 없다.",
      mentions: ["빼기", "더하기", "건너뛰기"],
    },
    {
      label: "합",
      title: "정수 합은 7이다",
      subtitle: "5 − 2 + 4",
      diagram: {
        nodes: [
          { id: "add", label: "더하기", role: "5 + 4", x: C[0], y: R[0], tone: "accent" },
          { id: "sub", label: "빼기", role: "2", x: C[1], y: R[0], tone: "warn" },
          { id: "sum", label: "정수 합", role: "7", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "add", to: "sum" }, { from: "sub", to: "sum" }],
        highlight: ["sum"],
      },
      takeaway: "곱셈은 **한 번도 없었다**",
      narration: "5와 4는 더하기, 2는 빼기로 처리하면 정수 합이 7이 된다. 그동안 곱셈은 쓰지 않았다.",
      mentions: ["정수 합", "더하기", "빼기"],
    },
    {
      label: "배율",
      title: "배율은 마지막에 한 번 곱한다",
      subtitle: "7 × 0.125 = 0.875",
      diagram: {
        nodes: [
          { id: "sum", label: "정수 합", role: "7", x: C[0], y: R[0], tone: "muted" },
          { id: "scale", label: "배율", role: "0.125", x: C[1], y: R[0], tone: "base" },
          { id: "out", label: "출력", role: "0.875", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "sum", to: "out" }, { from: "scale", to: "out" }],
        highlight: ["out"],
      },
      takeaway: "배율은 행마다 **한 번**만 곱한다",
      narration: "행 전체에 공통인 배율 0.125를 정수 합에 곱하면 출력이 0.875다. 곱셈은 행당 한 번뿐이다.",
      mentions: ["정수 합", "배율", "출력"],
    },
    {
      label: "전용 길",
      title: "일반 길에서는 이득이 사라진다",
      subtitle: "16비트로 풀어 곱하면 같은 일이다",
      diagram: {
        nodes: [
          { id: "gen", label: "일반 라이브러리", role: "16비트로 풂", x: C[0], y: R[0], tone: "warn" },
          { id: "ded", label: "전용 런타임", role: "더하기·빼기", x: C[1], y: R[0], tone: "accent" },
          { id: "out", label: "출력", role: "0.875", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "gen", to: "ded", dir: "none", dashed: true }, { from: "ded", to: "out", label: "효율 이득", labelSide: "flip" }],
        highlight: ["gen", "ded"],
      },
      takeaway: "이득은 **전용 런타임**에서만 나온다",
      narration: "모델 카드는 일반 라이브러리로 돌리면 효율 이득을 기대하지 말고 전용 런타임을 쓰라고 적었다. 효율 이득은 전용 길에서만 나온다.",
      mentions: ["일반 라이브러리", "전용 런타임", "효율 이득"],
    },
  ],
};
