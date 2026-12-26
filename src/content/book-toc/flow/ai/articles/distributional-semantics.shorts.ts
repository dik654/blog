import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 2장 아래쪽 ‘분포 의미론’ 칸을 펼친다. 네 절 모두 같은 19개 관측쌍을 쓴다.
// 3절은 PPMI를 압축한 결과다. 4절은 처음 관측한 쌍에서 다시 출발한다.
const zoom = { path: ["1권", "2장", "분포 의미론"], origin: { x: 222, y: 173 } } as const;
const cat: ShortNode = { id: "cat", label: "고양이", role: "반려·먹이·공전", x: C[0], y: R[0], tone: "accent" };
const counts: ShortNode = { id: "counts", label: "빈도 벡터", role: "[4, 3, 0]", x: C[1], y: R[0], tone: "store" };
const dog: ShortNode = { id: "dog", label: "강아지", role: "반려·먹이·공전", x: C[0], y: R[1] };
const score: ShortNode = { id: "score", label: "연관도", role: "PMI ≈ 0.439", x: C[1], y: R[1], tone: "store" };
const pair: ShortNode = { id: "pair", label: "고양이·반려", role: "19쌍 중 4쌍", x: C[0], y: R[0], tone: "accent" };

export const DISTRIBUTIONAL_SEMANTICS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-distributional",
  tag: "분포 의미론",
  question: "‘고양이’와 ‘강아지’가 비슷한 문맥에 쓰인다는 걸 어떻게 잴까?",
  scenes: [
    {
      label: "세기",
      title: "두 단어 곁에 어떤 말이 몇 번씩 나왔는지 센다",
      subtitle: "1절 · 주변 단어의 출현 횟수로 벡터 만들기",
      diagram: {
        nodes: [cat, counts, dog, { id: "other", label: "빈도 벡터", role: "[3, 4, 0]", x: C[1], y: R[1], tone: "store" }],
        edges: [{ from: "cat", to: "counts" }, { from: "dog", to: "other" }],
        pulses: [{ from: "cat", to: "counts", kind: "payload" }, { from: "dog", to: "other", kind: "payload" }],
        zoom,
        highlight: ["counts", "other"],
      },
      takeaway: "**고양이**와 **강아지** 모두 공전과는 한 번도 함께 나오지 않았다",
      narration: "이 예시에서는 반려·먹이·공전 순서로 함께 나온 횟수를 적는다. 고양이의 빈도 벡터는 [4, 3, 0]이고 강아지는 [3, 4, 0]이다. 두 벡터의 마지막 수가 모두 0이다.",
      mentions: ["고양이", "강아지", "빈도 벡터", "반려·먹이·공전", "[4, 3, 0]", "[3, 4, 0]"],
    },
    {
      label: "연관도",
      title: "고양이와 반려는 우연만으로 예상한 횟수보다 자주 나왔다",
      subtitle: "2절 · 실제 횟수와 두 단어가 독립일 때의 기댓값 비교",
      diagram: {
        nodes: [
          pair,
          { id: "ratio", label: "실제 ÷ 기대", role: "약 1.55배", x: C[1], y: R[0] },
          { id: "expected", label: "기대 횟수", role: "49/19 ≈ 2.58", x: C[0], y: R[1] },
          score,
        ],
        edges: [{ from: "pair", to: "ratio" }, { from: "expected", to: "ratio" }, { from: "ratio", to: "score", label: "자연로그" }],
        pulses: [{ from: "ratio", to: "score", kind: "payload" }],
        zoom,
        highlight: ["ratio", "score"],
      },
      takeaway: "관측한 네 번은 **기대 횟수**의 **약 1.55배**다",
      narration: "고양이·반려가 함께 나온 경우는 19쌍 중 4쌍이다. 고양이와 반려가 각각 일곱 번 나오므로 두 말이 독립이라면 기대 횟수는 7 곱하기 7을 19로 나눈 값이다. 실제 횟수를 기대 횟수로 나눈 뒤 자연로그를 취하면 연관도는 약 0.439다.",
      mentions: ["고양이·반려", "19쌍 중 4쌍", "기대 횟수", "약 1.55배", "자연로그", "연관도"],
    },
    {
      label: "압축",
      title: "두 방향만 남기자 고양이와 강아지의 차이가 사라졌다",
      subtitle: "3절 · 벡터를 압축하기 전후의 코사인 유사도",
      diagram: {
        nodes: [
          { id: "before", label: "세 방향", role: "코사인 0.616", x: C[0], y: R[0] },
          { id: "svd", label: "SVD", role: "큰 두 축만 남김", x: C[1], y: R[0] },
          { id: "lost", label: "빠진 축", role: "반려와 먹이 차이", x: C[0], y: R[1], tone: "warn" },
          { id: "after", label: "두 방향", role: "코사인 1", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "before", to: "svd" }, { from: "svd", to: "after" }, { from: "svd", to: "lost", dashed: true }],
        pulses: [{ from: "svd", to: "after", kind: "payload" }],
        zoom,
        highlight: ["lost", "after"],
      },
      takeaway: "**빠진 축**에 두 단어를 구별하는 정보가 있었다",
      narration: "앞에서 구한 값을 표에 채우고 음수를 0으로 바꾸면 두 단어의 코사인 유사도는 약 0.616이다. SVD로 세 방향 중 큰 두 방향을 남기면 반려와 먹이의 비율 차이가 사라진다. 코사인 1이 나와도 두 단어의 뜻이 같다고 결론 내릴 수 없다.",
      mentions: ["SVD", "세 방향", "두 방향", "빠진 축", "코사인 1"],
    },
    {
      label: "예측",
      title: "같은 단어 쌍으로 예측을 학습하면 점수가 달라진다",
      subtitle: "4절 · 관측한 쌍과 무작위로 뽑은 쌍을 구별하는 SGNS",
      diagram: {
        nodes: [
          pair,
          { id: "noise", label: "잡음 표본", role: "한 쌍당 5개", x: C[1], y: R[0] },
          { ...score, x: C[0] },
          { id: "opt", label: "이론상 점수", role: "약 −1.171", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "pair", to: "score" }, { from: "score", to: "opt" }, { from: "noise", to: "opt" }],
        pulses: [{ from: "score", to: "opt", kind: "payload" }],
        zoom,
        highlight: ["opt"],
      },
      takeaway: "**잡음 표본**을 다섯 개 쓰면 **연관도**에서 ln 5를 뺀다",
      narration: "다시 고양이·반려 쌍을 보자. 주변 단어의 출현 비율대로 잡음 표본을 한 쌍당 5개 뽑는다고 하자. 각 쌍의 점수를 따로 최적화할 수 있다고 가정하면 이론상 점수는 연관도에서 5의 자연로그를 뺀 약 −1.171이다.",
      mentions: ["고양이·반려", "잡음 표본", "한 쌍당 5개", "연관도", "이론상 점수", "약 −1.171"],
    },
  ],
};
