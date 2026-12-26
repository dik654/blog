// 장면 1 problem, 2 paired-maps, 3 mechanism, 4 properties, 5 boundary
import { chain } from "./branch-chain.ts";

/** 글 머리 큰 그림: 15장 긴 문맥의 '토큰 기록' 칸에서 갈라지는 곁가지. 볼 곳의 점수 자체를 바꾼다. 숫자는 글에 있는 값이다. */
export const ARTICLE_FLOW_SPEC = {
  id: "flow-diff-attn",
  ...chain({
    tag: "차분 어텐션",
    question: "잡음 점수를 지울까?",
    zoom: { path: ["1권 이론", "넓히기", "긴 문맥"], origin: { x: 66, y: 25 } },
    branch: true,
    nodes: [
      ["from", "토큰 기록", "15장의 칸"],
      ["score", "점수 분포", "key 4개"],
      ["two", "두 지도", "신호·잡음"],
      ["diff", "λ 뺄셈", "λ=0.8"],
      ["head", "head 반감", "24 → 12"],
      ["found", "측정", "정답 0.27"],
      ["limit", "조건·한계", "저자 비교"],
    ],
    scenes: [
      { label: "갈림", title: "점수가 무관한 곳에도 새어 나간다", subtitle: "15장 토큰 기록 칸의 곁가지", show: 3, on: ["score"],
        takeaway: "**점수 분포**의 새는 몫이 attention noise다",
        narration: "15장의 토큰 기록 칸에서 갈라진다. softmax의 점수 분포는 무관한 위치에도 0이 아닌 값을 준다.", mentions: ["토큰 기록", "점수 분포"] },
      { label: "두 지도", title: "query·key를 반씩 나눠 지도 둘", subtitle: "2절 · paired attention maps", show: 3, on: ["two"], set: { two: "A1과 A2" },
        takeaway: "**두 지도**는 계산식이 같고 역할만 다르다",
        narration: "같은 입력에서 두 지도를 따로 만든다. 남기는 쪽이 신호, 빼는 쪽이 잡음이다.", mentions: ["두 지도"] },
      { label: "뺄셈", title: "0.70만 0.50으로 남고 나머지는 음수", subtitle: "3절 · λ와 head 예산", show: 5, on: ["diff", "head"], set: { two: "A1−λA2", diff: "합 0.20" },
        takeaway: "**λ 뺄셈**의 합은 1−λ로 줄어든다",
        narration: "λ=0.8의 λ 뺄셈을 하면 세 자리는 −0.10이 된다. head 반감으로 head 수는 12개다.", mentions: ["λ 뺄셈", "head 반감"] },
      { label: "결과", title: "정답 점수 0.03이 0.27로", subtitle: "4절 · 4K 문서 측정", show: 6, on: ["found"], set: { found: "0.03→0.27" },
        takeaway: "**측정**값은 저자의 3B 대조 비교다",
        narration: "4K 다중 문서에서 정답 span의 점수는 표준 0.03, differential 0.27이었다. 저자의 측정이다.", mentions: ["측정"] },
      { label: "한계", title: "FLOPs는 줄지 않고 재현은 없다", subtitle: "5절 · 어디까지 말할 수 있나", show: 7, on: ["limit"], set: { head: "FLOPs 비슷", limit: "재현 없음" },
        takeaway: "**조건·한계**를 벗어난 일반화는 근거가 없다",
        narration: "두 번의 softmax로 FLOPs는 줄지 않고, 독립 재현은 확인되지 않았다. 이것이 조건·한계다.", mentions: ["조건·한계"] },
    ],
  }),
};
