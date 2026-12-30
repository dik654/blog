import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(4권 9장). 부 그림의 9장 칸 확대이고, 장면은 도입 1(target null) + 본문 글 6편이다.
 * 본문 대응: image-classification-pipeline → image-backbone-scaling → image-training-stages → image-probability-decisions → vision-transformer → vision-backbone-selection.
 * 주인공 ‘상품 사진’은 분홍 원 점이고 이 장에서는 사진 한 장의 모습이다. 더 읽기·사례 글은 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["4권 만들기", "과제별 모델", "이미지 분류"], origin: { x: 222, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "상품 사진", role: "사진 한 장", x: C[0], y: R[0] },
  { id: "a1", label: "데이터 경계", role: "같은 대상 묶음", x: C[1], y: R[0] },
  { id: "a2", label: "백본 비용", role: "해상도·깊이·폭", x: C[1], y: R[1] },
  { id: "a3", label: "학습 조건", role: "하나씩 바꿈", x: C[0], y: R[1] },
  { id: "a4", label: "확률 판정", role: "점수에서 행동", x: C[0], y: R[2] },
  { id: "a5", label: "ViT", role: "조각의 순서열", x: C[1], y: R[2] },
  { id: "a6", label: "백본 선택", role: "과제로 거름", x: C[1], y: R[3] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. example은 이 글에서 다룰 대상과 시작값이다. */
function focus(active: number, example?: readonly [label: string, role: string]) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    label: i === 0 && example ? example[0] : slot.label,
    role: i === 0 && example ? example[1] : slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  // ViT는 판정 결과 대신 224px 사진을 읽는다. 마지막은 운동화 사진으로 같은 상품을 찾는 별도 과제다.
  const edges = active >= 5
    ? []
    : SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const PRACTICAL_CV_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-imgcls",
  tag: "9장 이미지",
  question: "사진은 어떻게 판정?",
  scenes: ([
    {
      label: "사진",
      title: "사진 한 장이 분류기에 들어온다",
      subtitle: "데이터에서 백본까지",
      diagram: focus(0),
      takeaway: "**상품 사진**을 분류하기 전에 검증할 자료부터 정한다",
      narration: "사진 한 장을 올려 상품을 찾는다고 하자. 검증할 자료를 정한 뒤 계산 비용과 학습 조건을 비교하고, 판정 기준과 백본을 고른다.",
      mentions: ["상품 사진", "사진 한 장"],
    },
    {
      label: "9.1",
      title: "같은 상품의 사진은 한쪽에만 둔다",
      subtitle: "9.1 · 검증이 새 대상을 보게",
      diagram: focus(1, ["상품 사진", "파일 네 장"]),
      takeaway: "**데이터 경계**는 파일 말고 대상으로 나눈다",
      narration: "같은 상품을 여러 장 찍으면 파일은 늘어도 대상은 하나다. 데이터 경계를 상품 식별자로 긋지 않으면 모델이 그 상품을 외워도 검증 점수가 오른다.",
      mentions: ["데이터 경계"],
    },
    {
      label: "9.2",
      title: "한 변을 키우면 비용은 더 빠르게 는다",
      subtitle: "9.2 · 해상도·깊이·폭",
      diagram: focus(2, ["입력 사진", "224px 사진"]),
      takeaway: "**백본 비용**은 해상도와 섞는 방식이 정한다",
      narration: "224px 사진의 한 변을 두 배로 키우면 CNN이 훑는 위치는 네 배, 전역 attention의 비교 항목은 열여섯 배가 된다. 백본 비용은 이름만으로 알 수 없다.",
      mentions: ["백본 비용"],
    },
    {
      label: "9.3",
      title: "해상도와 임시 label을 따로 바꾼다",
      subtitle: "9.3 · 학습 run 하나 따라가기",
      diagram: focus(3, ["학습 실행", "run img-cls-07"]),
      takeaway: "**학습 조건**을 하나씩 바꿔야 원인이 보인다",
      narration: "학습 run 하나가 160px에서 320px로 checkpoint를 넘기고, 그다음에 label 없는 사진을 들인다. 학습 조건을 한꺼번에 바꾸면 무엇이 결과를 움직였는지 모른다.",
      mentions: ["학습 조건"],
    },
    {
      label: "9.4",
      title: "가장 큰 점수가 곧 자동 처리는 아니다",
      subtitle: "9.4 · 보정, 결합, 기준",
      diagram: focus(4, ["분류 예측", "점수 4·2·0"]),
      takeaway: "**확률 판정**은 기준을 넘을 때만 자동 처리한다",
      narration: "한 예측의 신발 확률을 보정하고 결합하니 .6935다. 자동 분류 기준이 .700이면 확률 판정은 검토 대기가 된다. 두 값은 설명용 가정이다.",
      mentions: ["확률 판정"],
    },
    {
      label: "9.5",
      title: "사진을 조각 내어 순서열로 읽는다",
      subtitle: "9.5 · patch와 [CLS]",
      diagram: focus(5, ["입력 이미지", "224×224×3"]),
      takeaway: "**ViT**는 사진 조각을 token으로 읽는다",
      narration: "사진 한 장을 ViT가 읽는 과정을 보자. 가로세로 224픽셀인 사진을 한 변이 16픽셀인 조각으로 나누면 196개다. ViT는 여기에 [CLS] 하나를 붙인 197개의 token을 Transformer에 넣는다.",
      mentions: ["ViT"],
    },
    {
      label: "9.6",
      title: "과제를 먼저 적고 후보를 좁혀 고른다",
      subtitle: "9.6 · 선택에서 교체 비용까지",
      diagram: focus(6, ["상품 검색", "운동화 사진"]),
      takeaway: "**백본 선택**은 입력과 출력의 모양에서 시작한다",
      narration: "이번 과제는 운동화 사진을 받아 같은 상품을 찾는 일이다. 출력은 상품의 순위다. 백본 선택은 그에 맞는 후보를 남기고, 같은 조건에서 재고, 교체 비용을 더해 정한다.",
      mentions: ["백본 선택"],
    },
  ] satisfies ShortScene[]).map(withBranches("practical-cv")),
};
