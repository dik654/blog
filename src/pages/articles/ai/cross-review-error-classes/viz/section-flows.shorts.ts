/** ai/cross-review-error-classes의 guarantee·overgeneralization·boundary 절 머리 흐름 그림. 다른 절은 기존 그림이 절 머리에 있다. 값은 모두 글의 (가정)이다. */
import type { ShortDiagram, ShortExplainerSpec, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Box = [label: string, role: string, tone?: ShortTone];
/** 상자를 차례대로 잇는 흐름. 마지막 상자가 이번 장면의 주인공이다. */
function chain(boxes: Box[], zoom?: ShortDiagram["zoom"]): ShortDiagram {
  const nodes = boxes.map(([label, role, tone], i) => ({ id: `n${i}`, label, role, x: 44, y: R[i], w: 200, tone: tone ?? (i === boxes.length - 1 ? ("accent" as const) : ("base" as const)) }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ ...last, kind: "request" }], highlight: [last.to], zoom };
}

export const XREV_GUARANTEE: ShortExplainerSpec = {
  id: "xrev-guarantee",
  tag: "유형 2 · 보장",
  question: "언제나 그럴까?",
  scenes: [
    {
      label: "문장",
      title: "대개 그렇다는 사실에서 출발한다",
      subtitle: "장치 하나에 기댐",
      diagram: chain([["장치 문서", "기능 이름"], ["내 문장", "정확해진다"]]),
      takeaway: "**내 문장**은 아직 보장이 아니다",
      narration: "장치 문서의 기능 이름만 보고 과금이 정확해진다고 내 문장에 적는다.",
      mentions: ["장치 문서", "내 문장"],
    },
    {
      label: "뒤집기",
      title: "깨지는 조건을 적어 본다",
      subtitle: "하나도 못 대면 미확인",
      diagram: chain([["장치 문서", "기능 이름"], ["내 문장", "정확해진다"], ["깨질 조건", "부정형으로"]]),
      takeaway: "**깨질 조건**을 못 대면 모르는 것이다",
      narration: "문장을 부정형으로 뒤집어 깨질 조건을 적고, 문서에서 보장 범위를 찾는다.",
      mentions: ["깨질 조건"],
    },
    {
      label: "다시 씀",
      title: "조건을 붙이고 별도 장치를 둔다",
      subtitle: "돈과 정합성은 따로",
      diagram: chain([["장치 문서", "기능 이름"], ["내 문장", "정확해진다"], ["깨질 조건", "부정형으로"], ["조건 문장", "별도 장치"]]),
      takeaway: "결과는 **조건 문장**이다",
      narration: "어떤 조건에서 어느 수준까지인지 적은 조건 문장으로 다시 쓰고, 돈이 걸리면 별도 장치로 다시 받는다.",
      mentions: ["조건 문장", "별도 장치"],
    },
  ],
};

export const XREV_OVER: ShortExplainerSpec = {
  id: "xrev-over",
  tag: "유형 3 · 일반화",
  question: "한 번 고치면 끝?",
  scenes: [
    {
      label: "표",
      title: "표를 맞춰도 위의 문장이 남는다",
      subtitle: "한 겹씩 벗겨짐",
      diagram: chain([["원고", "한 주장"], ["표 맞춤", "같은 분모"]]),
      takeaway: "**표 맞춤**만으로는 안 끝난다",
      narration: "원고의 한 주장은 표 맞춤으로 분모를 고쳐도 끝나지 않는다.",
      mentions: ["원고", "표 맞춤"],
    },
    {
      label: "임계값",
      title: "그 위의 임계값을 지운다",
      subtitle: "계약마다 다름",
      diagram: chain([["원고", "한 주장"], ["표 맞춤", "같은 분모"], ["임계값", "계약마다"]]),
      takeaway: "**임계값**은 보편 기준이 아니다",
      narration: "표 위에 얹은 임계값은 계약마다 달라서 지운다.",
      mentions: ["임계값"],
    },
    {
      label: "순서",
      title: "그 아래 순서도 관찰로 내린다",
      subtitle: "조건을 함께 적음",
      diagram: chain([["원고", "한 주장"], ["표 맞춤", "같은 분모"], ["임계값", "계약마다"], ["순서", "조건부 정책"]]),
      takeaway: "남은 **순서**도 조건을 붙인다",
      narration: "자체 용량, 탄력 임대, 외부라는 순서는 비용 분류에서 따라 나오지 않아 조건부 정책으로 적는다.",
      mentions: ["순서", "조건부 정책"],
    },
  ],
};

export const XREV_LIMIT: ShortExplainerSpec = {
  id: "xrev-limit",
  tag: "해석 범위",
  question: "어디까지 말하나?",
  scenes: [
    {
      label: "기록",
      title: "한쪽이 쓰고 다른 쪽이 읽었다",
      subtitle: "한 방향",
      diagram: chain([["작성", "원고"], ["검증", "지적"]]),
      takeaway: "**검증**의 지적도 틀릴 수 있다",
      narration: "작성한 원고를 다른 쪽이 검증했을 뿐이다. 지적도 출처를 열어 확인한 뒤에 반영한다.",
      mentions: ["작성", "검증"],
    },
    {
      label: "우열",
      title: "역할을 바꾼 실험이 없다",
      subtitle: "우열은 판정 불가",
      diagram: chain([["작성", "원고"], ["검증", "지적"], ["우열 판정", "할 수 없음", "warn"]]),
      takeaway: "지금은 **우열 판정**을 못 한다",
      narration: "역할을 바꾸면 결과도 달라질 수 있어 우열 판정은 할 수 없다.",
      mentions: ["우열 판정"],
    },
    {
      label: "비중",
      title: "유형 비중은 직접 세어야 한다",
      subtitle: "글 종류별 분류",
      diagram: chain([["작성", "원고"], ["검증", "지적"], ["우열 판정", "할 수 없음", "warn"], ["유형 분류", "비율 세기"]]),
      takeaway: "비중은 **유형 분류**로 잰다",
      narration: "세 유형의 비중은 여기의 가정 값으로 말할 수 없고, 글 종류별 유형 분류를 해야 나온다.",
      mentions: ["유형 분류"],
    },
  ],
};
