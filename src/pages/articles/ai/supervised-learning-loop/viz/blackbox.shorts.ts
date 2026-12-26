import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { big, box, dim } from "./shortKit.ts";

/**
 * 본문 대응: #black-box — 현재 답(1, 2) → 틀린 정도 1.25 → 변화 방향 −2.5 → 새 곱셈 수 1.25.
 * 가운데 1.25(손실)와 마지막 1.25(θ′)는 값만 같고 역할이 다르다.
 */
const a = box("make", "현재 답", "1, 2", 0, 0, "accent");
const b = box("score", "틀린 정도", "1.25", 1, 1, "accent");
const c = box("dir", "변화 방향", "−2.5", 0, 2, "accent");
const d = box("fix", "새 곱셈 수", "1.25", 1, 3, "store");
const w = box("warn", "같은 1.25", "역할이 다름", 0, 2, "warn", true);

export const SL_BLACKBOX_SHORT: ShortExplainerSpec = {
  id: "sl-blackbox",
  tag: "지도학습 · 네 부분",
  question: "네 부분은 어떤 순서로 이어지나?",
  scenes: [
    {
      label: "답 만들기",
      title: "두 문제에 현재 규칙으로 답한다",
      subtitle: "입력 1, 2 → 답 1, 2",
      diagram: { nodes: [big(a, true)], edges: [], highlight: ["make"] },
      takeaway: "첫 부분은 **현재 규칙으로 답**을 만든다",
      narration: "두 문제를 받아 현재 곱하는 수로 답을 만든다. 이 시점의 현재 답은 1과 2다.",
      mentions: ["현재 답"],
    },
    {
      label: "점수 내기",
      title: "정답과의 차이를 점수 하나로 모은다",
      subtitle: "틀린 정도 1.25",
      diagram: { nodes: [dim(a), b], edges: [{ from: "make", to: "score" }], highlight: ["score"] },
      takeaway: "두 차이가 **하나의 점수**가 된다",
      narration: "정답과의 차이를 하나의 점수로 모은 것이 틀린 정도이고, 이번 값은 1.25다.",
      mentions: ["틀린 정도"],
    },
    {
      label: "방향 구하기",
      title: "숫자를 움직이면 점수가 어떻게 변하나",
      subtitle: "변화 방향 −2.5",
      diagram: { nodes: [dim(a), dim(b), c], edges: [{ from: "score", to: "dir" }], highlight: ["dir"] },
      takeaway: "규칙의 숫자를 움직일 **방향**을 계산한다",
      narration: "규칙의 숫자를 움직일 때 점수가 어느 방향으로 변하는지 계산한다. 이번 변화 방향은 −2.5다.",
      mentions: ["변화 방향"],
    },
    {
      label: "한 번 고치기",
      title: "그 방향으로 규칙의 숫자를 고친다",
      subtitle: "새 곱셈 수 1.25",
      diagram: { nodes: [dim(a), dim(b), dim(c), d], edges: [{ from: "dir", to: "fix" }], highlight: ["fix"] },
      takeaway: "마지막에 **한 번만** 숫자를 바꾼다",
      narration: "변화 방향을 이용해 곱하는 수를 한 번 고치면 새 곱셈 수가 1.25다.",
      mentions: ["새 곱셈 수"],
    },
    {
      label: "같은 1.25",
      title: "틀린 정도 1.25와 새 곱셈 수 1.25는 다르다",
      subtitle: "값은 같고 역할은 다름",
      diagram: { nodes: [b, w, d], edges: [{ from: "score", to: "warn", dashed: true }, { from: "fix", to: "warn", dashed: true }], highlight: ["warn"] },
      takeaway: "두 값을 **한 변수에 덮어쓰지** 않는다",
      narration: "같은 1.25가 두 번 나온다. 가운데 1.25는 틀린 정도이고 마지막 1.25는 새 곱셈 수다. 숫자는 우연히 같지만 역할과 단위가 다르다.",
      mentions: ["같은 1.25"],
    },
  ],
};
