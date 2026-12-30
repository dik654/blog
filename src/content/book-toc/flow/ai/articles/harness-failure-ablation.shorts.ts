// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-experiment, 장면 5 classify, 장면 6 ablation-terms,
// 장면 7 ablation, 장면 8 paper-harness-ablation, 장면 9 boundary
/** 글 머리 큰 그림: ai/harness-failure-ablation(3권 곁가지). 16장 흐름의 '실패 복구' 칸에서 갈라진다. 숫자는 글의 (가정) 값이다. */
import type { ShortDiagram, ShortExplainerSpec, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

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
  id: "art-harness-abl",
  tag: "ablation",
  question: "무엇을 고칠까?",
  scenes: [
    {
      label: "갈라짐",
      title: "틀린 답의 원인을 하나씩 가른다",
      subtitle: "16장 실패 복구 칸에서 갈라짐",
      diagram: chain([["요청 하나", "문서 찾기"], ["실패 복구", "16장 칸", "muted"], ["고칠 곳", "어디인가"]], ZOOM),
      takeaway: "**고칠 곳**부터 가린다",
      narration: "16장 실패 복구 칸에서 갈라지는 글이다. 필요한 문서를 못 찾아 틀린 답을 낸 요청 하나에서 고칠 곳을 찾는다.",
      mentions: ["요청 하나", "실패 복구", "고칠 곳"],
    },
    {
      label: "절차",
      title: "하나만 바꿔 같은 작업을 다시 실행",
      subtitle: "조건은 미리 정함",
      diagram: chain([["실패 고정", "입력·결과"], ["변경 하나", "안내 고침"], ["전후 비교", "같은 작업"], ["채택 조건", "미리 정함"]], ZOOM),
      takeaway: "**변경 하나**만 바꿔 비교한다",
      narration: "실패 고정 뒤 변경 하나를 넣고 전후 비교를 한 다음 미리 정한 채택 조건을 적용한다.",
      mentions: ["실패 고정", "변경 하나", "전후 비교", "채택 조건"],
    },
    {
      label: "결과",
      title: "성공은 늘고 새 실패도 생겼다",
      subtitle: "숫자는 가정",
      diagram: chain([["대상 12개", "3→9 성공"], ["기존 20개", "1개 실패", "warn"], ["채택", "거절"]], ZOOM),
      takeaway: "**기존 20개**의 실패 때문에 거절이다",
      narration: "대상 12개의 성공은 3개에서 9개로 늘었지만 기존 20개 중 1개가 깨져 채택은 거절이다(가정).",
      mentions: ["대상 12개", "기존 20개", "거절"],
    },
    {
      label: "기록",
      title: "전후를 작업마다 한 쌍으로",
      subtitle: "바꾼 곳은 한 곳",
      diagram: chain([["같은 조건", "입력·모델"], ["변경 하나", "안내 한 곳"], ["작업별 쌍", "전·후 결과"]], ZOOM),
      takeaway: "**작업별 쌍**을 남긴다",
      narration: "같은 조건에서 변경 하나만 두고, 결과를 작업별 쌍으로 남긴다.",
      mentions: ["같은 조건", "변경 하나", "작업별 쌍"],
    },
    {
      label: "분류",
      title: "실패 위치마다 수정이 다르다",
      subtitle: "흔적부터 본다",
      diagram: chain([["실행 흔적", "먼저 확인"], ["자료 없음", "안내 고침"], ["접근 거부", "권한 확인"]], ZOOM),
      takeaway: "**접근 거부**는 문장으로 못 고친다",
      narration: "실행 흔적을 보고 가른다. 자료 없음은 안내를 고치고, 접근 거부는 허용 범위와 승인을 확인한다.",
      mentions: ["실행 흔적", "자료 없음", "접근 거부"],
    },
    {
      label: "이름",
      title: "하는 일에 이름을 붙인다",
      subtitle: "ablation·fixture",
      diagram: chain([["fixture", "고정 입력"], ["ablation", "하나만 바꿈"], ["regression", "되던 것 깨짐"]], ZOOM),
      takeaway: "하나만 바꾸는 실험이 **ablation**이다",
      narration: "고정 입력 묶음이 replay fixture, 하나만 바꾸는 비교가 ablation, 되던 것이 깨지면 regression이다.",
      mentions: ["fixture", "ablation", "regression"],
    },
    {
      label: "계산",
      title: "개선과 회귀를 따로 센다",
      subtitle: "분모가 다르다",
      diagram: {
        nodes: [
          { id: "n0", label: "개선", role: "3/12 → 9/12", x: C[0], y: R[0] },
          { id: "n1", label: "회귀", role: "1/20 = 0.05", x: C[1], y: R[0], tone: "warn" },
          { id: "n2", label: "판정 G", role: "0 · 허용치 초과", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n2" }, { from: "n1", to: "n2" }],
        pulses: [{ from: "n0", to: "n2", kind: "payload" }, { from: "n1", to: "n2", kind: "payload" }],
        highlight: ["n2"],
        zoom: ZOOM,
      },
      takeaway: "두 조건 중 하나가 어긋나 **판정 G**는 0이다",
      narration: "12개 중 성공한 수가 3개에서 9개로 늘었다. 개선 폭은 0.50, 즉 50%p다. 기존 성공 20개 중 하나가 실패했다. 회귀 비율 0.05가 허용치 0을 넘어 판정 G는 0이다(가정).",
      mentions: ["개선", "회귀", "판정 G"],
    },
    {
      label: "원문",
      title: "한 요소씩 제거하는 절차",
      subtitle: "Anthropic 2026-03-24",
      diagram: chain([["원문 절차", "하나씩 제거"], ["이 실험", "안내 한 곳"], ["다른 모델", "다시 확인"]], ZOOM),
      takeaway: "**다른 모델**에서는 다시 확인한다",
      narration: "원문 절차는 구성 요소를 하나씩 제거한다. 이 실험의 결과가 다른 모델에 그대로 통하지는 않는다.",
      mentions: ["원문 절차", "다른 모델"],
    },
    {
      label: "한계",
      title: "한 번의 재생은 증명이 아니다",
      subtitle: "반복과 새 작업",
      diagram: chain([["한 번 재생", "차이 관찰"], ["반복 실행", "변동 확인"], ["새 작업", "과적합 확인"]], ZOOM),
      takeaway: "**새 작업**에서도 확인한다",
      narration: "한 번 재생의 차이만으로는 모자라, 반복 실행으로 변동을 보고 새 작업에서도 확인한다.",
      mentions: ["한 번 재생", "반복 실행", "새 작업"],
    },
  ],
};
