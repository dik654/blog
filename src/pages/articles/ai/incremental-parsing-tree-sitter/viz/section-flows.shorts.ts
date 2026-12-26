import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/incremental-parsing-tree-sitter의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다. */
type Box = readonly [label: string, role: string];
type Scene = readonly [label: string, title: string, subtitle: string, protagonistRole: string, added: readonly Box[], takeaway: string, narration: string];
const SLOTS = [
  [C[1], R[0]], [C[1], R[1]], [C[0], R[1]], [C[0], R[2]], [C[1], R[2]], [C[1], R[3]], [C[0], R[3]],
] as const;
const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

/** 주인공에서 시작하는 한 길. 장면마다 그 장면의 상자만 끝에 더한다. */
function chain(protagonist: string, scenes: readonly Scene[], zoom?: ShortDiagram["zoom"]) {
  const boxes: Box[] = [];
  return scenes.map(([label, title, subtitle, role, added, takeaway, narration]) => {
    boxes.push(...added);
    const nodes: ShortNode[] = [{ id: "n0", label: protagonist, role, x: C[0], y: R[0], tone: added.length ? "base" : "accent" }];
    boxes.forEach(([boxLabel, boxRole], i) => {
      const fresh = i >= boxes.length - added.length;
      nodes.push({ id: `n${i + 1}`, label: boxLabel, role: boxRole, x: SLOTS[i][0], y: SLOTS[i][1], tone: fresh ? "accent" : "base" });
    });
    const edges = boxes.map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` }));
    const last = edges[edges.length - 1];
    const text = norm(takeaway + narration);
    return {
      label,
      title,
      subtitle,
      diagram: {
        nodes,
        edges,
        pulses: last ? [{ ...last, kind: "request" as const }] : [],
        highlight: [nodes[nodes.length - 1].id],
        ...(zoom ? { zoom } : {}),
      },
      takeaway,
      narration,
      mentions: [protagonist, ...boxes.map(([boxLabel]) => boxLabel)].filter((m) => text.includes(norm(m))),
    };
  });
}

/* decoder-boundary */
export const INC_DECODER: ShortExplainerSpec = {
  id: "inc-decoder",
  tag: "6절 경계",
  question: "둘은 뭐가 다를까?",
  scenes: chain("코드 한 줄", [
    ["parser", "이미 있는 source를 tree로 바꾼다", "출력은 tree", "source 입력", [["tree-sitter", "새 tree"], ["옛 tree", "선택 입력"]], "**tree-sitter**의 출력은 tree다", "코드 한 줄과 옛 tree를 받아 tree-sitter가 새 tree를 만든다."],
    ["matcher", "아직 없는 다음 token을 제한한다", "출력은 mask", "prefix 입력", [["decoder", "bitmask"]], "**decoder**의 출력은 mask다", "같은 코드 한 줄이 아직 prefix일 때 decoder matcher는 올 수 있는 token을 bitmask로 낸다."],
    ["함께", "제한하고 완성 뒤 다시 분석한다", "Code Mode", "완성된 program", [["다시 분석", "compiler"]], "**다시 분석**으로 둘을 함께 쓴다", "decoder가 코드의 겉모양을 제한한 뒤 완성본은 parser나 compiler로 다시 분석한다. 실행 권한을 주는 것은 아니다."],
  ]),
};
