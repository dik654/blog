import type { ShortDiagram, ShortNode, ShortScene, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 4권 14·15장 글의 절 머리 흐름 그림과 글 머리 큰 그림이 같이 쓰는 굽는 길: (C0,R0)→(C1,R0)→(C1,R1)→(C0,R1)→(C0,R2)→(C1,R2)→(C1,R3)→(C0,R3)
const PATH = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

type Kind = "request" | "payload";
const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function diagram(boxes: readonly (readonly [string, string])[], active: number, kind: Kind, zoom?: ShortZoom, notes: readonly string[] = []): ShortDiagram {
  const nodes = boxes.map(([label, role], i): ShortNode => ({
    id: "s" + i,
    label,
    role,
    x: C[PATH[i][0]],
    y: R[PATH[i][1]],
    tone: i === active ? "accent" : i < active || zoom ? "base" : "muted",
  }));
  const edges = nodes.slice(1, zoom ? nodes.length : active + 1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  const pulses = active > 0 ? [{ from: "s" + (active - 1), to: "s" + active, kind }] : [];
  const marks = notes.map((text, i) => ({ x: 144, y: 108 + i * 28, text, anchor: "middle" as const, tone: "muted" as const }));
  return { nodes, edges, pulses, highlight: ["s" + active], ...(marks.length ? { marks } : {}), ...(zoom ? { zoom } : {}) };
}

/** 절 머리 그림 한 장면: [상자 이름, 역할, 장면 이름, 제목, 부제, 결론, 설명]. 상자는 처음부터 흐리게 놓고 장면마다 하나씩 켠다. */
export type HeadStep = readonly [box: string, role: string, label: string, title: string, subtitle: string, takeaway: string, narration: string];

export function headScenes(steps: readonly HeadStep[]): ShortScene[] {
  return steps.map(([, , label, title, subtitle, takeaway, narration], k) => ({
    label,
    title,
    subtitle,
    diagram: diagram(steps.map(([box, role]) => [box, role] as const), k, "payload"),
    takeaway,
    narration,
    mentions: [steps[k][0]].filter((m) => norm(takeaway + narration).includes(norm(m))),
  }));
}

/**
 * 글 머리 큰 그림 한 장면. add는 새 상자(길의 다음 자리), set은 이미 있는 상자(자리 번호)의 이름·역할을 바꾼다.
 * 0번 자리는 장 그림에서 이어받는 주인공 ‘공개 모델’(속이 빈 분홍 원 점)이다.
 */
export interface BigStep {
  add?: readonly [string, string];
  set?: Readonly<Record<number, readonly [string, string]>>;
  label: string;
  title: string;
  subtitle: string;
  takeaway: string;
  narration: string;
  mentions: readonly string[];
  /** 상자가 첫 줄에만 있는 장면에서 무대 가운데에 적는 짧은 메모(최대 두 줄) */
  notes?: readonly string[];
}

export function bigScenes(zoom: ShortZoom, hero: string, steps: readonly BigStep[]): ShortScene[] {
  const boxes: [string, string][] = [["공개 모델", hero]];
  return steps.map((step) => {
    if (step.add) boxes.push([step.add[0], step.add[1]]);
    let changed = boxes.length - 1;
    for (const [key, value] of Object.entries(step.set ?? {})) {
      boxes[Number(key)] = [value[0], value[1]];
      if (!step.add) changed = Number(key);
    }
    return {
      label: step.label,
      title: step.title,
      subtitle: step.subtitle,
      diagram: diagram(boxes.map((b) => [...b] as const), changed, "request", zoom, step.notes),
      takeaway: step.takeaway,
      narration: step.narration,
      mentions: step.mentions,
    };
  });
}
