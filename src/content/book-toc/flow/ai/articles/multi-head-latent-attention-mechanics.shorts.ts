// 장면 1 problem, 2 kv-projection, 3 decoupled-rope, 4 content-position, 5 weight-absorption, 6 boundary
import { chain } from "./branch-chain.ts";

/** 글 머리 큰 그림: 15장 긴 문맥의 '토큰 기록' 칸에서 갈라지는 곁가지. 토큰 하나의 KV 폭을 latent로 줄인다. 숫자는 DeepSeek-V2 설정이다. */
const route = chain({
  tag: "MLA 압축",
  question: "토큰마다 무엇을 저장할까?",
  zoom: { path: ["1권 이론", "늘리고 바꾸기", "긴 문맥"], origin: { x: 66, y: 25 } },
  branch: true,
  nodes: [
    ["from", "토큰 기록", "입력 5,120차원"],
    ["kv", "표준 K·V", "원소 32,768개"],
    ["lat", "잠재 벡터", "원소 512개"],
    ["pos", "위치 키", "원소 64개"],
    ["score", "점수 합", "내용+위치"],
    ["abs", "흡수", "미리 곱함"],
    ["cost", "저장량", "합계 576개"],
  ],
  scenes: [
    { label: "갈림", title: "한 층에서 토큰 하나를 기록하는 데 원소가 몇 개 필요할까?", subtitle: "15장 토큰 기록 칸의 곁가지", show: 3, on: ["kv"],
      takeaway: "이 예의 **표준 K·V**는 토큰마다 한 층에 원소 32,768개를 남긴다",
      narration: "15장의 토큰 기록 칸에서 저장하는 원소 수를 따져 보자. 입력 상태가 5,120차원인 예다. 헤드가 128개이고 키와 값이 각각 128차원이면 표준 K·V의 원소 수는 128×128×2=32,768개다. MLA에서 저장하는 두 벡터와 비교해 보자.", mentions: ["토큰 기록", "표준 K·V"] },
    { label: "압축", title: "내용을 담은 잠재 벡터 하나에는 원소가 512개다", subtitle: "2절 · 차원을 줄였다가 다시 늘린다", show: 3, on: ["lat"],
      takeaway: "128개 헤드가 **잠재 벡터** 한 개를 함께 쓴다",
      narration: "같은 입력 상태에서 출발해 내용을 512차원 잠재 벡터 하나로 압축한다. 헤드별로 키와 값이 필요할 때는 이 벡터에서 꺼내 쓸 수 있다.", mentions: ["잠재 벡터"] },
    { label: "위치", title: "위치 키 한 개에는 원소가 64개다", subtitle: "3절 · 위치에 따른 회전은 따로 처리한다", show: 4, on: ["pos"],
      takeaway: "**위치 키**는 모든 헤드가 공유하므로 원소 64개만 더 저장한다",
      narration: "위치마다 회전이 달라질 때는 내용을 복원하는 행렬을 미리 다른 행렬과 합치기 어렵다. 같은 입력에서 잠재 벡터와 별도로 위치 키를 만들고 위치를 나타내는 부분에만 회전 방식인 RoPE를 쓴다.", mentions: ["위치 키", "잠재 벡터"] },
    { label: "점수", title: "내용과 위치에서 구한 두 점수를 더한다", subtitle: "4절 · 이어 붙인 내적", show: 5, on: ["score"],
      takeaway: "**점수 합**은 내용을 나타내는 부분끼리, 위치를 나타내는 부분끼리 구한 두 내적의 합이다",
      narration: "질의와 키를 비교할 때 내용끼리의 내적과 위치끼리의 내적을 따로 구한다. 이 점수 합은 각 벡터에서 두 부분을 이어 붙인 뒤 계산한 내적과 같다.", mentions: ["점수 합"] },
    { label: "흡수", title: "복원 행렬을 질의와 출력 쪽 행렬에 미리 곱한다", subtitle: "5절 · 행렬을 곱할 때 묶는 순서를 바꾼다", show: 6, on: ["abs"],
      takeaway: "가중치 **흡수**를 적용하면 토큰을 생성할 때마다 헤드별 키와 값을 복원할 필요가 없다",
      narration: "행렬 곱의 결합법칙을 이용한다. 키의 복원 행렬은 질의 쪽에, 값의 복원 행렬은 출력 쪽에 미리 합친다. 이 과정을 가중치 흡수라고 한다. 그러면 캐시에서 읽은 잠재 벡터로 직접 계산할 수 있다.", mentions: ["흡수", "잠재 벡터"] },
    { label: "대가", title: "512개와 64개를 저장하고 내용 내적의 길이를 네 배로 늘린다", subtitle: "6절 · 캐시를 덜 읽는 대신 곱셈은 늘어난다", show: 7, on: ["cost"],
      takeaway: "이 예의 **저장량**은 원소 576개다. 표준 방식이 약 56.9배 많다",
      narration: "내용 512개와 위치 64개를 합한 저장량은 원소 576개다. 표준 방식은 32,768개다. 복원 행렬을 미리 합치면 헤드마다 내용 점수를 구하는 내적이 128차원에서 512차원으로 늘어 그 부분의 곱셈이 네 배가 된다. 메모리를 읽느라 토큰 생성이 늦어질 때 유리한 방법이다.", mentions: ["저장량"] },
  ],
});

// 표준 방식은 비교 기준이다. MLA는 같은 입력에서 내용과 위치를 따로 구해 두 점수를 더한다.
const paths = [
  { from: "from", to: "kv", dashed: true },
  { from: "from", to: "lat" },
  { from: "from", to: "pos" },
  { from: "lat", to: "score" },
  { from: "pos", to: "score" },
  { from: "score", to: "abs" },
  { from: "abs", to: "cost" },
];
export const ARTICLE_FLOW_SPEC = {
  id: "flow-mla",
  ...route,
  scenes: route.scenes.map((scene) => {
    const { diagram } = scene;
    const edges = paths.filter(({ to }) => diagram.nodes.some((node) => node.id === to));
    const pulses = edges.filter(({ to }) => diagram.highlight?.includes(to))
      .map(({ from, to }) => ({ from, to, kind: "request" as const }));
    return { ...scene, diagram: { ...diagram, edges, pulses } };
  }),
};
