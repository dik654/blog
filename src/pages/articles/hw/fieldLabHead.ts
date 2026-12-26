import type { ShortNode, ShortScene } from "../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../components/viz/short-explainer-types.ts";

/** 현장 드릴 절(#field-lab) 머리 그림의 공통 틀: 확인 항목 → 명령 → 정상·실패 출력 → 조치 순서로 상자를 하나씩 더한다. */
type Box = readonly [label: string, role: string];
type Words = Omit<ShortScene, "diagram" | "footnote">;

export function fieldLabScenes(spec: {
  boxes: { items: Box; command: Box; normal: Box; failure: Box; action: Box };
  scenes: readonly [Words, Words, Words, Words];
}): ShortScene[] {
  const node = (id: string, [label, role]: Box, col: 0 | 1, row: 0 | 1 | 2, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
  const nodes = [
    node("items", spec.boxes.items, 0, 0),
    node("command", spec.boxes.command, 0, 1),
    node("normal", spec.boxes.normal, 0, 2, "store"),
    node("failure", spec.boxes.failure, 1, 1, "warn"),
    node("action", spec.boxes.action, 1, 2, "accent"),
  ];
  const links = [["items", "command"], ["command", "normal"], ["command", "failure"], ["failure", "action"]];
  const steps = [
    { count: 2, highlight: "command", link: 0 },
    { count: 3, highlight: "normal", link: 1 },
    { count: 4, highlight: "failure", link: 2 },
    { count: 5, highlight: "action", link: 3 },
  ];
  return spec.scenes.map((words, i) => {
    const step = steps[i];
    const edges = links.slice(0, step.link + 1).map(([from, to]) => ({ from, to }));
    return {
      ...words,
      // 출력 값은 읽는 법을 보이는 예시라서 값이 나오는 장면마다 조건을 적는다.
      ...(i > 0 ? { footnote: "예시 출력이며 실측이 아니다" } : {}),
      diagram: {
        nodes: nodes.slice(0, step.count),
        edges,
        pulses: [{ ...edges[step.link], kind: "request" as const }],
        highlight: [step.highlight],
      },
    };
  });
}
