import type { ShortDiagram, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 곁가지 글의 쇼츠 장면을 "앞 장면 그림에 상자를 더하는" 꼴로 적는 도구.
 * 상자는 [id, 이름, 역할, 칸(0·1), 줄(0~3), 색], 선은 [from, to, "dashed"?].
 */
export type StepBox = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];
export type StepLink = readonly [from: string, to: string, style?: "dashed"];

export interface Step {
  label: string;
  title: string;
  subtitle: string;
  add?: readonly StepBox[];
  link?: readonly StepLink[];
  /** 이번 장면에서 역할 문구를 바꾸는 상자 */
  roles?: Readonly<Record<string, string>>;
  focus: readonly string[];
  takeaway: string;
  narration: string;
}

const norm = (value: string) => value.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

export function branchSteps(steps: readonly Step[], zoom?: ShortDiagram["zoom"]): ShortScene[] {
  const boxes: StepBox[] = [];
  const links: StepLink[] = [];
  const roles: Record<string, string> = {};
  return steps.map((step) => {
    boxes.push(...(step.add ?? []));
    links.push(...(step.link ?? []));
    Object.assign(roles, step.roles);
    const nodes: ShortNode[] = boxes.map(([id, label, role, col, row, tone]) => ({
      id,
      label,
      role: roles[id] ?? role,
      x: C[col],
      y: R[row],
      tone: step.focus.includes(id) ? "accent" : (tone ?? "base"),
    }));
    const text = norm(`${step.takeaway} ${step.narration}`);
    return {
      label: step.label,
      title: step.title,
      subtitle: step.subtitle,
      diagram: {
        nodes,
        edges: links.map(([from, to, style]) => ({ from, to, dashed: style === "dashed" })),
        pulses: (step.link ?? []).slice(-1).map(([from, to]) => ({ from, to, kind: "request" as const })),
        highlight: [...step.focus],
        zoom,
      },
      takeaway: step.takeaway,
      narration: step.narration,
      mentions: nodes.map((node) => node.label).filter((name) => text.includes(norm(name))),
    };
  });
}
