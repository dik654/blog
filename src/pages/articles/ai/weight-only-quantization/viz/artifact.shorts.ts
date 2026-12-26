import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #artifact-boundary — 파일 이름만으로는 알 수 없는 층들. 예(AWQ·INT4·W4A16·GGUF)는 학습 계약의 분류 예다. */
const M: ShortNode = { id: "m", label: "method", role: "AWQ", x: C[0], y: R[0], tone: "accent" };
const F: ShortNode = { id: "f", label: "format", role: "INT4", x: C[1], y: R[0], tone: "store" };
const P: ShortNode = { id: "p", label: "profile", role: "W4A16", x: C[0], y: R[1], tone: "base" };
const G: ShortNode = { id: "c", label: "container", role: "GGUF", x: C[1], y: R[1], tone: "warn" };
const K: ShortNode = { id: "k", label: "kernel", role: "실제 실행 확인", x: C[0], y: R[2], tone: "accent" };

export const WOQ_ARTIFACT_SHORT: ShortExplainerSpec = {
  id: "woq-layers",
  tag: "파일 이름의 한계",
  question: "4-bit 파일이면 충분할까?",
  scenes: [
    {
      label: "두 층",
      title: "보정 방법과 숫자 형식은 다른 층이다",
      subtitle: "AWQ와 INT4",
      diagram: {
        nodes: [M, F],
        edges: [{ from: "m", to: "f", dir: "none", dashed: true }],
        marks: [{ x: 144, y: R[1] + 24, text: "보정 절차 ≠ 숫자 표기", tone: "muted", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "같은 4-bit여도 다르다", tone: "warn", anchor: "middle" }],
        highlight: ["m", "f"],
      },
      takeaway: "**method**와 **format**은 따로 확인한다",
      narration: "method는 low-bit weight를 만드는 보정 절차이고 format은 code가 값을 적는 방식이다. AWQ는 method, INT4는 format이다.",
      mentions: ["method", "format", "AWQ", "INT4"],
    },
    {
      label: "실행 조합",
      title: "실행 dtype 조합도 따로 정한다",
      subtitle: "W4A16",
      diagram: {
        nodes: [M, F, P, G],
        marks: [{ x: 144, y: R[2] + 24, text: "GGUF는 상자일 뿐", tone: "warn", anchor: "middle" }],
        highlight: ["p", "c"],
      },
      takeaway: "**container** 이름은 method를 알려 주지 않는다",
      narration: "W4A16은 weight 4-bit와 activation 16-bit를 적은 profile이다. GGUF는 여러 tensor type을 담는 container라 이름만으로는 method를 알 수 없다.",
      mentions: ["W4A16", "profile", "container", "GGUF"],
    },
    {
      label: "kernel",
      title: "마지막에 kernel이 실제로 도는지 본다",
      subtitle: "정확한 artifact",
      diagram: {
        nodes: [M, F, P, G, K],
        edges: [{ from: "c", to: "k" }],
        marks: [{ x: 226, y: R[2] + 24, text: "품질·속도 따로", tone: "muted", anchor: "middle" }],
        highlight: ["k"],
      },
      takeaway: "**kernel**까지 확인해야 배포할 수 있다",
      narration: "method, format, profile, container가 정해져도 지원 kernel이 실제로 도는지는 따로 확인한다. 이 kernel의 품질과 속도는 측정해야 한다.",
      mentions: ["kernel"],
    },
  ],
};
