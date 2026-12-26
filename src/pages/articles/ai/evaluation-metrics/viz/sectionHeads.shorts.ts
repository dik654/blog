import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/evaluation-metrics의 절 머리 흐름 그림. 절 안 기존 그림이 절 전체를 보이지 않는 절에만 둔다. 숫자는 해당 절 본문의 가정 값이다. */
const SLOTS = [
  { id: "a", x: C[0], y: R[0] },
  { id: "b", x: C[0], y: R[2] },
  { id: "c", x: C[1], y: R[2] },
  { id: "d", x: C[1], y: R[0] },
] as const;

type Box = readonly [label: string, role: string];
type Step = readonly [label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

/** 장면마다 상자 하나가 더 붙는다. 첫 장면은 두 상자, 마지막 장면은 네 상자다. */
function chain(boxes: readonly Box[], steps: readonly Step[]) {
  return steps.map(([label, title, subtitle, takeaway, narration], k) => {
    const nodes: ShortNode[] = boxes.slice(0, k + 2).map(([name, role], i) => ({ ...SLOTS[i], label: name, role, tone: i === k + 1 ? "accent" : "base" }));
    const edges = nodes.slice(1).map((node, i) => ({ from: SLOTS[i].id, to: node.id }));
    const text = norm(takeaway + narration);
    return {
      label,
      title,
      subtitle,
      diagram: { nodes, edges, pulses: [{ ...edges[edges.length - 1], kind: "payload" as const }], highlight: [SLOTS[k + 1].id] },
      takeaway,
      narration,
      mentions: nodes.map((node) => node.label).filter((name) => text.includes(norm(name))),
    };
  });
}

export const EV_ACTION: ShortExplainerSpec = {
  id: "evh-action",
  tag: "2절 행동 비용",
  question: "점수가 비용이 되려면?",
  scenes: chain(
    [["점수 0.73", "prediction"], ["정책 0.70", "넘으면 심사"], ["실제 결과", "action과 견줌"], ["평균 비용", "배포 사례"]],
    [
      ["행동", "점수에 정책을 대면 행동이 나온다", "p≥.70이면 review", "**점수 0.73**은 **정책 0.70**을 만나 행동이 된다", "점수 0.73은 아직 행동이 아니다. 정책 0.70을 넘으므로 수동 심사로 간다."],
      ["비교", "행동을 실제 결과와 견줘 비용을 낸다", "20 대 1의 비용", "**실제 결과**와 만나야 비용이 생긴다", "정책 0.70이 낸 행동을 실제 결과와 견줘 한 건의 비용을 매긴다."],
      ["평균", "배포에서 만날 사례의 비용을 평균한다", "population risk", "**평균 비용**이 offline metric의 목표다", "실제 결과로 낸 비용을 배포 사례에 걸쳐 모은 것이 평균 비용이다."],
    ],
  ),
};

export const EV_MAP: ShortExplainerSpec = {
  id: "evh-map",
  tag: "4절 갈림길",
  question: "다음은 무엇을 읽나?",
  scenes: chain(
    [["출력 평가", "품질 재기"], ["회귀·분류", "오차와 문턱"], ["검색 평가", "순서와 query"], ["출시 선택", "정책 고정"]],
    [
      ["갈래", "출력 형태에 맞춰 오차를 묻는다", "숫자와 점수", "**출력 평가**는 **회귀·분류**로 갈린다", "출력 평가는 회귀·분류처럼 출력 형태에 맞는 오차를 묻는다."],
      ["순서", "목록을 내는 문제는 순서를 묻는다", "rank와 judgment", "**검색 평가**는 순서를 본다", "회귀·분류와 달리 검색 평가는 query마다 목록의 순서를 본다."],
      ["출시", "측정값을 받아 정책을 고른다", "다른 종류의 일", "**출시 선택**은 지표가 아니라 절차다", "검색 평가까지의 측정값을 받아 정책 하나를 고정하는 것이 출시 선택이다."],
    ],
  ),
};
