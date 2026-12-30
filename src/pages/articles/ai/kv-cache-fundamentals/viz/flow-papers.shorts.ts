import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #paper-mqa, #paper-gqa, #boundary
 * 상자 셋은 길 C0·R0 → C0·R2 → C1·R2 → C1·R0에 놓고 장면마다 하나씩 더한다.
 */
type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "a", x: C[0], y: R[0] },
  { id: "b", x: C[0], y: R[2] },
  { id: "c", x: C[1], y: R[2] },
  { id: "d", x: C[1], y: R[0] },
] as const;

function scene(label: string, title: string, subtitle: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = boxes.map(([name, role, tone], i) => ({ ...SLOTS[i], label: name, role, tone: tone ?? (i === boxes.length - 1 ? "accent" : "base") }));
  const edges = boxes.slice(1).map((_, i) => ({ from: SLOTS[i].id, to: SLOTS[i + 1].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "payload" as const }], highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const KV_MQA_SHORT: ShortExplainerSpec = {
  id: "kv-mqa",
  tag: "MQA 논문",
  question: "head 축을 없애면?",
  scenes: [
    scene("줄이기", "K·V의 head를 하나로 줄인다", "§3",
      [["여러 head", "Q·K·V"], ["K·V head", "2 → 1"]],
      "**여러 head** 가운데 **K·V head**를 하나로 둔다",
      "MQA는 여러 head 가운데 K·V head 축만 없앤다. 우리 사례는 K·V head가 2개에서 1개가 된다.",
      ["여러 head", "K·V head"]),
    scene("저장", "저장이 48에서 24byte가 된다", "작은 사례",
      [["여러 head", "Q·K·V"], ["K·V head", "2 → 1"], ["남는 저장", "48→24byte", "store"]],
      "**남는 저장**이 절반이 된다",
      "사례의 남는 저장은 48→24byte가 된다.",
      ["남는 저장", "48→24byte"]),
    scene("Q", "Q의 여러 head는 그대로다", "바뀌지 않는 것",
      [["여러 head", "Q·K·V"], ["K·V head", "2 → 1"], ["남는 저장", "48→24byte", "store"], ["Q head", "4개 유지"]],
      "**Q head**는 4개를 유지한다",
      "Q head 4개는 그대로 두므로 질문의 관점은 줄지 않는다.",
      ["Q head", "4개"]),
  ],
};

export const KV_GQA_SHORT: ShortExplainerSpec = {
  id: "kv-gqa",
  tag: "GQA 논문",
  question: "4개를 2묶음으로?",
  scenes: [
    scene("묶기", "Q head를 두 묶음으로 나눈다", "§2.2",
      [["Q head 4개", "묶음 2개"], ["가중치", "같은 묶음"]],
      "**Q head 4개**를 묶어 **가중치**를 모은다",
      "Q head 4개를 0·1과 2·3으로 묶고 같은 묶음의 K·V 변환 가중치를 모은다.",
      ["Q head 4개", "가중치"]),
    scene("평균", "같은 묶음의 가중치를 평균낸다", "계산한 KV가 아니다",
      [["Q head 4개", "묶음 2개"], ["가중치", "같은 묶음"], ["평균", "출발점"]],
      "**평균**낸 가중치가 출발점이다",
      "가중치 평균이 새 KV head의 출발점이다. 이미 계산한 KV를 평균내는 것이 아니다.",
      ["평균", "가중치"]),
    scene("학습", "추가 학습과 평가를 거친다", "품질 확인",
      [["Q head 4개", "묶음 2개"], ["가중치", "같은 묶음"], ["평균", "출발점"], ["추가 학습", "품질 평가", "warn"]],
      "**추가 학습** 없이는 품질을 말할 수 없다",
      "논문은 평균 뒤에 추가 학습을 하고 품질을 다시 평가한다.",
      ["추가 학습"]),
  ],
};

export const KV_CHECK_SHORT: ShortExplainerSpec = {
  id: "kv-check",
  tag: "확인할 것",
  question: "다시 써도 될까?",
  scenes: [
    scene("조건", "같은 조건에서만 다시 쓴다", "재사용 조건",
      [["과거 KV", "계산 상태", "store"], ["같은 조건", "모델·앞부분"]],
      "**과거 KV**는 **같은 조건**에서만 다시 쓴다",
      "과거 KV는 같은 모델과 앞부분·위치 조건에서 만든 계산 상태라 같은 조건이 맞아야 한다.",
      ["과거 KV", "같은 조건"]),
    scene("층별", "층마다 head와 보존 길이를 본다", "byte 계산",
      [["과거 KV", "계산 상태", "store"], ["같은 조건", "모델·앞부분"], ["층별 셈", "head·보존"]],
      "**층별 셈**을 확인한다",
      "층별 셈에서는 head 수가 같은지, local 기록을 회수하는지 확인한다.",
      ["층별 셈"]),
    scene("코드", "실제 write 지점까지 따라간다", "원문",
      [["과거 KV", "계산 상태", "store"], ["같은 조건", "모델·앞부분"], ["층별 셈", "head·보존"], ["write 지점", "실제 코드"]],
      "**write 지점**까지 따라간다",
      "마지막에는 코드에서 저장하는 write 지점을 확인한다.",
      ["write 지점"]),
  ],
};
