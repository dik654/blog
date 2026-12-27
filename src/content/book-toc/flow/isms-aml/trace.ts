import type { ShortScene, ShortZoom } from "../../../../components/viz/short-explainer-types.ts";
import { civicDiagram as compareRecords } from "../civic-diagram.ts";
import type { FlowScene } from "../types.ts";

type Proof = readonly [question: string, first: string, a: string, second: string, b: string];
type Cue = {
  title: string;
  subtitle: string;
  takeaway: string;
  narration: string;
  mentions: string[];
  compare: Proof;
};
type Decision = Cue & {
  target: string | null;
  node: [label: string, input: string, output: string];
};

// 왼쪽 위에는 한 건을 고정한다. 증거가 쌓일 때마다 다음 질문의 답이 드러난다.
// 아래 두 칸은 같은 사건에 관한 기록 두 가지다. 자료가 한쪽에서 다른 쪽으로 흐르지는 않는다.
export function trace(
  subject: string,
  firstRecord: string,
  initial: Cue,
  decisions: [Decision, Decision, Decision?],
  zoom?: ShortZoom,
): (ShortScene & FlowScene)[] {
  const step = ({ node: [label, before, after] }: Decision) => ({ label, before, after });
  const draw = compareRecords(subject, [step(decisions[0]), step(decisions[1]), decisions[2] && step(decisions[2])], zoom);
  const { compare, ...opening } = initial;
  const scenes: (ShortScene & FlowScene)[] = [
    { ...opening, target: null, label: subject, diagram: draw(0, firstRecord, compare) },
  ];
  for (const decision of decisions) {
    if (!decision) continue;
    const { node: [label, input, output], compare, target, ...scene } = decision;
    const diagram = draw(scenes.length, output, compare);
    scenes.push({
      ...scene, target, label, diagram,
      originNode: diagram.highlight?.[0],
      position: target?.includes("/") ? { input, label, output } : undefined,
    });
  }
  return scenes;
}
