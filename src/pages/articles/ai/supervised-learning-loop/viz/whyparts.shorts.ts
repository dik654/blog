import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { big, box, dim } from "./shortKit.ts";

/**
 * 본문 대응: #why-parts — 입력 2로 답을 만드는 쪽에는 정답 4를 주지 않고, 두 문제가 같은 θ를 쓴 뒤 한 번 고친다.
 */
const inp = box("inp", "입력 2", "문제", 0, 0);
const make = box("make", "답 만들기", "입력만 받음", 1, 0, "accent");
const tgt = box("tgt", "정답 4", "채점에만 쓰임", 0, 1);
const grade = box("grade", "채점", "답과 정답 비교", 1, 1, "accent");
const copy = box("copy", "정답을 읽으면", "새 문제에 못 씀", 0, 2, "warn", true);
const shared = box("shared", "공통 수", "두 문제가 같이 씀", 0, 3, "store");
const once = box("once", "한 번 갱신", "기여를 모은 뒤", 1, 3, "accent");

export const SL_WHYPARTS_SHORT: ShortExplainerSpec = {
  id: "sl-why-parts",
  tag: "지도학습 · 숨김과 공유",
  question: "정답은 왜 채점에만 주나?",
  scenes: [
    {
      label: "입력만",
      title: "답을 만드는 쪽에는 입력만 전달한다",
      subtitle: "정답 4는 보내지 않는다",
      diagram: { nodes: [big(inp), big(make)], edges: [{ from: "inp", to: "make" }], pulses: [{ from: "inp", to: "make", kind: "payload" }], highlight: ["make"] },
      takeaway: "답 만들기는 **입력 2**만 안다",
      narration: "입력 2로 답을 만드는 부분에는 입력만 전달한다. 정답을 읽을 수 없어야 곱셈 규칙을 배운다.",
      mentions: ["답 만들기", "입력 2"],
    },
    {
      label: "채점에서",
      title: "정답은 채점하는 부분에서 따로 비교한다",
      subtitle: "답과 정답 4",
      diagram: { nodes: [dim(inp), dim(make), tgt, grade], edges: [{ from: "make", to: "grade", label: "답" }, { from: "tgt", to: "grade" }], highlight: ["grade"] },
      takeaway: "정답은 **채점에서만** 쓰인다",
      narration: "채점하는 부분이 답 만들기에서 나온 답과 정답 4를 따로 비교한다.",
      mentions: ["정답 4", "채점"],
    },
    {
      label: "복사 위험",
      title: "정답을 읽을 수 있으면 규칙을 배우지 않는다",
      subtitle: "정답을 그대로 복사",
      diagram: { nodes: [dim(tgt), dim(make), copy], edges: [{ from: "make", to: "copy", dashed: true }, { from: "tgt", to: "copy", dashed: true }], highlight: ["copy"] },
      takeaway: "정답을 모르는 **새 문제**에서는 같은 동작을 못 한다",
      narration: "답을 만드는 계산이 정답을 읽으면 정답 4를 곱셈 규칙 없이 그대로 복사할 수 있다. 그러면 새 문제에서 같은 동작을 할 수 없다.",
      mentions: ["정답을 읽으면"],
    },
    {
      label: "공유와 갱신",
      title: "두 문제는 같은 곱셈 수를 쓰고 한 번 고친다",
      subtitle: "채점 중에는 고정",
      diagram: { nodes: [dim(make), shared, once], edges: [{ from: "shared", to: "once" }], highlight: ["shared", "once"] },
      takeaway: "기여를 모은 **다음에 한 번** 바꾼다",
      narration: "첫 문제용 수와 둘째 문제용 수를 따로 저장하면 새 입력에 쓸 공통 규칙이 사라진다. 답을 읽는 동안 공통 수를 고정하고, 두 기여를 모은 뒤 한 번 갱신한다.",
      mentions: ["공통 수", "한 번 갱신"],
    },
  ],
};
