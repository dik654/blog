import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { big, box, dim } from "./shortKit.ts";

/**
 * 본문 대응: #source-update — Deep Learning 5.9절 식 (5.98)·(5.99)에 m′=2, ε=0.1, g=−2.5를 넣는다.
 */
const book = box("book", "원문 5.9절", "식 5.98, 5.99", 0, 0);
const m = box("m", "묶음 크기", "m′ = 2", 0, 1, "accent");
const g = box("g", "평균 기울기 g", "(−1−4)/2 = −2.5", 1, 1, "accent");
const eps = box("eps", "이동 크기 ε", "0.1", 0, 2, "accent");
const upd = box("upd", "θ 갱신", "1 → 1.25", 1, 2, "store");
const avoid = box("avoid", "평균 손실", "θ에서 빼지 않음", 0, 3, "warn", true);

export const SL_SOURCEUPDATE_SHORT: ShortExplainerSpec = {
  id: "sl-source-update",
  tag: "지도학습 · 원문 식",
  question: "원문 식에 두 행을 넣으면?",
  scenes: [
    {
      label: "원문 식",
      title: "원문은 평균 기울기를 만든 뒤 θ를 옮긴다",
      subtitle: "149–150쪽",
      diagram: { nodes: [big(book, true)], edges: [], highlight: ["book"] },
      takeaway: "식 5.98로 **g**를, 식 5.99로 **θ**를 구한다",
      narration: "원문 5.9절, 곧 Deep Learning 5.9절의 식 (5.98)은 m′개 문제의 손실 변화율을 평균하고, 식 (5.99)은 그 평균 g의 반대 방향으로 θ를 움직인다.",
      mentions: ["원문 5.9절"],
    },
    {
      label: "평균 기울기",
      title: "두 행의 기여를 m′=2로 나눈다",
      subtitle: "식 (5.98)",
      diagram: { nodes: [dim(book), m, g], edges: [{ from: "m", to: "g" }], highlight: ["m", "g"] },
      takeaway: "전체 자료가 아니라 **이번 두 행**의 평균이다",
      narration: "묶음 크기 m′은 전체 자료 크기가 아니라 이번에 계산하는 두 행이다. 기여 −1과 −4를 2로 나누면 평균 기울기 g는 −2.5다.",
      mentions: ["묶음 크기", "평균 기울기 g"],
    },
    {
      label: "갱신",
      title: "ε=0.1에 g를 곱해 θ에서 뺀다",
      subtitle: "식 (5.99)",
      diagram: { nodes: [dim(m), dim(g), eps, upd], edges: [{ from: "g", to: "upd" }, { from: "eps", to: "upd" }], highlight: ["upd"] },
      takeaway: "원문의 ε는 이 글의 **η와 같은 역할**이다",
      narration: "원문은 이동 크기 ε를 쓰며 이 글의 η와 같은 역할이다. 0.1에 −2.5를 곱해 θ=1에서 빼는 θ 갱신의 결과는 1.25다.",
      mentions: ["이동 크기 ε", "θ 갱신"],
    },
    {
      label: "혼동 주의",
      title: "평균 손실을 θ에서 빼는 것이 아니다",
      subtitle: "g를 먼저 만든다",
      diagram: { nodes: [dim(g), dim(upd), avoid], edges: [{ from: "upd", to: "avoid", dashed: true }], highlight: ["avoid"] },
      takeaway: "먼저 **g=−2.5**를 만든 뒤 θ=1을 바꾼다",
      narration: "원문 순서대로 g=−2.5를 먼저 만든 뒤 θ=1을 1.25로 바꾼다. 평균 손실 자체를 θ에서 빼는 계산이 아니다.",
      mentions: ["평균 손실"],
    },
  ],
};
