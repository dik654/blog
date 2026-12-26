// 장면 1 overview, 장면 2 unit-mismatch, 장면 3 guarantee, 장면 4 overgeneralization, 장면 5 repeated-fix, 장면 6 boundary
/** 글 머리 큰 그림: ai/cross-review-error-classes(3권 곁가지). 16장 흐름의 '실패 복구' 칸에서 갈라진다. 구체물은 조사 결과물 원고 하나이고 건수는 글의 (가정) 값이다. */
import type { ShortDiagram, ShortExplainerSpec, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "실패 복구", "갈라짐"], origin: { x: 222, y: 25 } };
type Box = [label: string, role: string, tone?: ShortTone];
/** 상자를 차례대로 잇는 흐름. 마지막 상자가 이번 장면의 주인공이다. */
function chain(boxes: Box[], zoom?: ShortDiagram["zoom"]): ShortDiagram {
  const nodes = boxes.map(([label, role, tone], i) => ({ id: `n${i}`, label, role, x: 44, y: R[i], w: 200, tone: tone ?? (i === boxes.length - 1 ? ("accent" as const) : ("base" as const)) }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ ...last, kind: "request" }], highlight: [last.to], zoom };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-cross-review",
  tag: "교차 검증",
  question: "무엇이 또 틀리나?",
  scenes: [
    {
      label: "갈라짐",
      title: "원고를 검증자에게 맡긴 기록",
      subtitle: "16장 실패 복구 칸에서 갈라짐",
      diagram: chain([["요청 하나", "원고 검증"], ["실패 복구", "16장 칸", "muted"], ["지적 49건", "25+16+8 가정"]], ZOOM),
      takeaway: "건수보다 **지적 49건**의 모양을 본다",
      narration: "16장 실패 복구 칸에서 갈라지는 글이다. 조사 원고를 검증해 달라는 요청 하나에서 세 라운드의 지적 49건이 나왔다고 가정하고 오류의 모양을 본다.",
      mentions: ["요청 하나", "실패 복구", "지적 49건"],
    },
    {
      label: "분모",
      title: "다른 자로 잰 두 값을 나란히 놓음",
      subtitle: "8%가 81%로",
      diagram: chain([["원고", "표 한 줄"], ["한쪽만", "60% 가동"], ["8% 차이", "분모 다름"], ["81% 차이", "분모 같음"]], ZOOM),
      takeaway: "분모를 맞추면 **81% 차이**다",
      narration: "표 한 줄에서 한쪽만 가동률로 나누자 8% 차이로 보였고, 둘 다 나누자 81% 차이가 됐다(가정).",
      mentions: ["한쪽만", "8% 차이", "81% 차이"],
    },
    {
      label: "보장",
      title: "대개 그렇다를 언제나로 적음",
      subtitle: "깨지는 조건을 댄다",
      diagram: chain([["원고", "한 문장"], ["중복 제거", "배경 병합"], ["깨질 조건", "뒤집어 보기"]], ZOOM),
      takeaway: "**깨질 조건**을 대 본다",
      narration: "중복 제거가 과금을 정확하게 만든다는 문장은 보장이 아니다. 문장을 뒤집어 깨질 조건을 적어 본다.",
      mentions: ["중복 제거", "깨질 조건"],
    },
    {
      label: "일반화",
      title: "한 사례를 규칙으로 올림",
      subtitle: "조건을 떼지 않는다",
      diagram: chain([["원고", "한 관찰"], ["임계값", "계약마다 다름"], ["계산식", "조건을 넣음"]], ZOOM),
      takeaway: "**임계값** 대신 **계산식**을 적는다",
      narration: "한 조건에서 나온 임계값은 계약마다 다르다. 규칙 대신 그 값을 만든 계산식을 적는다.",
      mentions: ["임계값", "계산식"],
    },
    {
      label: "새 오류",
      title: "고치는 과정에서 다시 생긴다",
      subtitle: "셋째 라운드 8건 가정",
      diagram: chain([["원고 v1", "처음 원고"], ["고침", "지적 반영"], ["원고 v2", "미검증"], ["새 오류", "8건 (가정)", "warn"]], ZOOM),
      takeaway: "**원고 v2**는 다시 검증한다",
      narration: "지적을 반영한 원고 v2는 아직 검증되지 않았다. 새로 생긴 것만 찾게 하자 새 오류 8건이 나온다(가정).",
      mentions: ["원고 v2", "새 오류"],
    },
    {
      label: "한계",
      title: "무엇을 말할 수 없는가",
      subtitle: "비교 실험이 아니다",
      diagram: chain([["원고", "한 건"], ["한 방향", "쓰고 읽음"], ["우열 판정", "할 수 없음", "warn"]], ZOOM),
      takeaway: "**한 방향**으로는 우열 판정을 못 한다",
      narration: "한쪽이 쓰고 다른 쪽이 읽은 한 방향 기록이라 우열 판정은 할 수 없고, 수치는 설명용 가정이다.",
      mentions: ["한 방향", "우열 판정"],
    },
  ],
};
