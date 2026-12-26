import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { big, box, dim } from "./shortKit.ts";

/**
 * 본문 대응: #case — 차이 −1, −2 → 제곱의 절반 0.5, 2 → 평균 1.25. 합계·절반 생략은 변화량의 크기를 바꾼다.
 */
const d1 = box("d1", "첫 차이", "1 − 2 = −1", 0, 0);
const d2 = box("d2", "둘째 차이", "2 − 4 = −2", 1, 0);
const s1 = box("s1", "첫 점수", "0.5", 0, 1, "accent");
const s2 = box("s2", "둘째 점수", "2", 1, 1, "accent");
const avg = box("avg", "평균 점수", "1.25", 0, 2, "store", true);
const warn = box("warn", "합계만 쓰면", "변화량 크기 변함", 0, 3, "warn", true);

export const SL_CASE_SHORT: ShortExplainerSpec = {
  id: "sl-case",
  tag: "지도학습 · 틀린 정도",
  question: "두 오차는 어떻게 한 점수가 되나?",
  scenes: [
    {
      label: "두 차이",
      title: "답에서 정답을 뺀 차이는 −1과 −2다",
      subtitle: "부호가 음수",
      diagram: { nodes: [big(d1), big(d2)], edges: [], highlight: ["d1", "d2"] },
      takeaway: "두 차이가 **서로 지워질** 수 있다",
      narration: "첫 차이는 답 1에 정답 2라서 −1이고, 둘째 차이는 답 2에 정답 4라서 −2다.",
      mentions: ["첫 차이", "둘째 차이"],
    },
    {
      label: "제곱 절반",
      title: "제곱하고 절반을 취해 점수로 만든다",
      subtitle: "½ × 차이²",
      diagram: {
        nodes: [dim(d1), dim(d2), s1, s2],
        edges: [{ from: "d1", to: "s1" }, { from: "d2", to: "s2" }],
        highlight: ["s1", "s2"],
      },
      takeaway: "점수는 **0.5와 2**가 된다",
      narration: "양수와 음수 오차가 지워지지 않게 제곱하고, 뒤 미분을 간단히 하려고 각각 절반을 취한다. 첫 점수는 0.5, 둘째 점수는 2다.",
      mentions: ["첫 점수", "둘째 점수"],
    },
    {
      label: "평균",
      title: "두 문제를 같은 비중으로 평균한다",
      subtitle: "(0.5 + 2) ÷ 2",
      diagram: { nodes: [dim(s1), dim(s2), avg], edges: [{ from: "s1", to: "avg" }, { from: "s2", to: "avg" }], highlight: ["avg"] },
      takeaway: "한 문제만 맞히는 쪽으로 가지 않게 **1.25**로 모은다",
      narration: "한 문제만 잘 맞히는 쪽으로 움직이지 않도록 두 점수를 같은 비중으로 평균하면 평균 점수는 1.25다. 이 선택은 정의다.",
      mentions: ["평균 점수"],
    },
    {
      label: "다른 정의",
      title: "절반이나 평균을 빼면 이동 크기가 달라진다",
      subtitle: "순위는 같아도 크기가 다름",
      diagram: { nodes: [dim(avg), warn], edges: [{ from: "avg", to: "warn", dashed: true }], highlight: ["warn"] },
      takeaway: "정의를 바꾸면 **이동 크기**도 함께 본다",
      narration: "절반을 빼거나 합계만 쓰면 틀린 순위는 같더라도 변화량의 크기가 달라지므로, 이동 크기도 함께 살펴야 한다.",
      mentions: ["합계만 쓰면"],
    },
  ],
};
