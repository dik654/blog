// 장면 1 overview, 2 fixed-vs-learned, 3 scoring, 4 indexer-small, 5 training, 6 cost, 7 compress, 8 share, 9 claims, 10 limits
import { chain } from "./branch-chain.ts";

/** 글 머리 큰 그림: 15장 긴 문맥의 '창·희소' 칸에서 갈라지는 곁가지. 주인공은 장 흐름과 같은 '토큰 기록'이다. 숫자는 글에 있는 값(가정 포함)만 쓴다. */
const route = chain({
  tag: "학습된 희소",
  question: "몇 칸을 읽어야 할까?",
  zoom: { path: ["1권 이론", "늘리고 바꾸기", "긴 문맥"], origin: { x: 222, y: 99 } },
  branch: true,
  nodes: [
    ["from", "창·희소", "15장의 칸"],
    ["rec", "토큰 기록", "100만 칸"],
    ["idx", "인덱서", "작은 점수기"],
    ["main", "본 어텐션", "고른 칸만"],
    ["cost", "읽는 양", "바이트"],
    ["comp", "압축", "4칸을 1개로"],
    ["share", "층 공유", "4층에 1번"],
    ["check", "비교 조건", "평가·한계"],
  ],
  scenes: [
    { label: "갈림", title: "100만 칸 기록을 다 읽어야 할까", subtitle: "15장 창·희소 칸의 곁가지", show: 3, on: ["rec"],
      takeaway: "**토큰 기록**에서 읽을 칸을 배워서 고른다",
      narration: "15장의 창·희소 칸은 볼 곳을 규칙으로 정했다. 이 글은 거기서 갈라져, 쌓인 토큰 기록 가운데 읽을 칸을 점수로 고른다.", mentions: ["창·희소", "토큰 기록"] },
    { label: "비교", title: "규칙은 늘 같은 칸, 점수는 질문 따라", subtitle: "2절 · 무엇이 다른가", show: 3, on: ["idx"], set: { from: "규칙 희소", idx: "쿼리마다" },
      takeaway: "**인덱서**는 쿼리마다 다른 칸을 고른다",
      narration: "창·희소는 설정한 규칙대로 같은 칸을 보지만, 인덱서는 쿼리와 키에서 점수를 내어 볼 칸을 정한다.", mentions: ["창·희소", "인덱서"] },
    { label: "손계산", title: "8칸 중 3번 1.15와 6번 0.95를 고른다", subtitle: "3절 · 점수를 손으로", show: 4, on: ["main"], set: { rec: "예시 8칸", idx: "3번·6번", main: "두 칸만" },
      takeaway: "**본 어텐션**은 고른 두 칸만 다시 계산한다",
      narration: "설명용 8칸에서 인덱서는 3번에 1.15, 6번에 0.95를 준다. 본 어텐션은 이 두 칸만 읽어 소프트맥스를 한다.", mentions: ["인덱서", "본 어텐션"] },
    { label: "작은 점수기", title: "한 칸에서 순위를 매기는 데 128바이트, 본 계산에 576바이트를 읽는다", subtitle: "4절 · 작고 거칠게", show: 4, on: ["idx"], set: { rec: "칸당 576B", idx: "키 128B", main: "칸당 576B" },
      takeaway: "**인덱서**가 읽는 키는 칸당 128바이트다",
      narration: "인덱서는 본 어텐션이 읽을 칸의 순위를 매긴다. 한 원소를 8비트로 저장한다고 가정하자. 인덱서가 읽는 키는 칸당 128바이트이고 본 어텐션이 읽는 기록은 칸당 576바이트다.", mentions: ["인덱서", "본 어텐션"] },
    { label: "학습", title: "밀집 어텐션의 분포를 따라 배운다", subtitle: "5절 · 점수기 학습", show: 4, on: ["idx", "main"], set: { idx: "분포 모방", main: "언어 손실" },
      takeaway: "**인덱서**와 **본 어텐션**은 다른 손실로 배운다",
      narration: "정답표가 없어서 인덱서는 밀집 어텐션의 분포를 흉내 내며 배운다. 선택을 켠 뒤에도 본 어텐션 쪽은 언어 모델링 손실만 받는다.", mentions: ["인덱서", "본 어텐션"] },
    { label: "바이트", title: "칸을 약 0.2%만 골라도 129.1 MiB를 읽는 이유는 뭘까?", subtitle: "6절 · 읽는 양 세기", show: 5, on: ["cost"], set: { rec: "1,048,576칸", idx: "128 MiB", main: "1.125 MiB", cost: "약 22.4%" },
      takeaway: "인덱서까지 합친 **읽는 양**은 원래의 약 22.4%다",
      narration: "한 층에서 토큰 하나를 만들 때 모든 칸을 읽으면 576 MiB가 든다. 본 어텐션이 약 0.2%만 골라 1.125 MiB를 읽어도 인덱서는 128 MiB를 읽는다. 처음 읽는 양 576 MiB는 두 값의 합인 129.125 MiB의 약 4.46배다.", mentions: ["인덱서", "본 어텐션", "읽는 양"] },
    { label: "압축", title: "네 칸씩 압축하면 후보가 262,144개 남는다", subtitle: "7절 · 먼저 묶기", show: 6, on: ["comp"], set: { idx: "32 MiB", cost: "33.1 MiB" },
      takeaway: "**압축**은 훑는 후보와 저장을 함께 줄인다",
      narration: "먼저 압축만 해 보자. 네 칸씩 묶으면 후보가 262,144개다. 인덱서가 읽는 양은 32 MiB가 되고 본 어텐션까지 합치면 33.125 MiB다. 압축한 항목만 남기면 저장 공간도 줄어든다.", mentions: ["압축", "인덱서"] },
    { label: "공유", title: "네 층이 한 목록을 공유해도 층당 평균 약 33.1 MiB다", subtitle: "8절 · 층 사이 공유", show: 7, on: ["share"], set: { comp: "이번엔 생략", idx: "층 평균 32 MiB", cost: "약 33.1 MiB" },
      takeaway: "**층 공유**만 해도 이 예에서 읽는 양은 전부 읽을 때의 약 17.4분의 1이다",
      narration: "이번에는 원래 1,048,576칸에서 시작한다. 이웃한 층이 고르는 칸이 많이 겹쳐서 네 층마다 한 번만 인덱서를 돌리고 고른 목록을 함께 쓴다고 하자. 층 공유만 하면 한 층이 평균 32 + 1.125 = 33.125 MiB를 읽는다. 앞의 압축까지 함께 하면 8 + 1.125 = 9.125 MiB다.", mentions: ["층 공유", "인덱서"] },
    { label: "주장", title: "읽는 양이 17.4분의 1이면 속도도 17.4배가 될까?", subtitle: "9절 · 누가 어떤 조건에서", show: 8, on: ["check"], set: { check: "저자 평가", rec: "문맥 길이", idx: "점수 계산", main: "선택한 칸", cost: "비교 기준", comp: "묶음 크기", share: "공유 간격" },
      takeaway: "읽는 양과 실제 속도를 연결하려면 **비교 조건**도 확인해야 한다",
      narration: "앞에서 계산한 읽기 비율과 저자가 보고한 실행 속도는 서로 다른 수치다. 속도를 비교할 때는 문맥 길이와 사용한 모델 등 비교 조건을 함께 살핀다.", mentions: ["비교 조건"] },
    { label: "한계", title: "인덱서가 놓친 칸은 이번 계산에서 빠진다", subtitle: "10절 · 어디서 깨지나", show: 8, on: ["check", "idx"], set: { idx: "선택 오류", check: "선택만 하면 유지" },
      takeaway: "**인덱서**가 칸을 고르기만 하면 읽지 않은 칸의 기록도 남겨 둔다",
      narration: "인덱서가 필요한 칸을 놓치면 본 어텐션은 이번 질의에서 그 칸을 읽지 못한다. 다음 질의가 같은 칸을 고를 수 있어 기록은 남겨 둔다. 문맥이 짧으면 고르는 비용이 더 클 수도 있다. 따라서 문맥 길이도 중요한 비교 조건이다.", mentions: ["인덱서", "비교 조건"] },
  ],
});

// 압축만 할 때와 네 층이 공유만 할 때 모두 같은 읽기 비용에서 출발한다.
function fromCost<T extends { from: string; to: string }>(edge: T) {
  return edge.to === "share" ? { ...edge, from: "cost" } : edge;
}

export const ARTICLE_FLOW_SPEC = {
  id: "flow-learned-sp",
  ...route,
  scenes: route.scenes.map((scene) => {
    const { diagram } = scene;
    return {
      ...scene,
      diagram: { ...diagram, edges: diagram.edges?.map(fromCost), pulses: diagram.pulses?.map(fromCost) },
    };
  }),
};
