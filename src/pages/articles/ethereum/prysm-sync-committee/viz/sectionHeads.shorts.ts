import { SHORT_COL as C, SHORT_ROW as R, type ShortExplainerSpec, type ShortNode, type ShortScene } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, column: 0 | 1, row: 0 | 1 | 2 | 3, from?: number];
interface Step {
  label: string;
  title: string;
  subtitle: string;
  add: readonly Box[];
  takeaway: string;
  narration: string;
  mentions: readonly string[];
}

// 장면마다 상자를 더한다. from은 앞서 놓은 상자의 번호이고, 그 상자에서 선을 잇는다.
function steps(list: readonly Step[]): ShortScene[] {
  const boxes: Box[] = [];
  return list.map(({ add, ...scene }) => {
    const first = boxes.length;
    boxes.push(...add);
    const nodes = boxes.map(([label, role, column, row], i): ShortNode => ({
      id: "n" + i, label, role, x: C[column], y: R[row], tone: i >= first ? "accent" : "base",
    }));
    const edges = boxes.flatMap(([, , , , from], i) => (from === undefined ? [] : [{ from: "n" + from, to: "n" + i }]));
    return { ...scene, diagram: { nodes, edges, highlight: nodes.slice(first).map((node) => node.id) } };
  });
}

// V37·position 5와 261·slot 100·R100은 본문의 설명용 예다.
export const PARTICIPATION: ShortExplainerSpec = {
  id: "sync-participation", tag: "위원회 서명", question: "누가 무엇에 서명할까?",
  scenes: steps([
    { label: "기간", title: "state가 두 위원회를 함께 보관한다", subtitle: "current와 next", add: [["이번 위원회", "current", 0, 0], ["다음 위원회", "next", 0, 1, 0]], takeaway: "**이번 위원회**와 **다음 위원회**가 state에 있다", narration: "이번 위원회는 지금 기간의 서명을 맡고, 기간 경계에서 다음 위원회가 그 자리를 잇는다.", mentions: ["이번 위원회", "다음 위원회"] },
    { label: "자리", title: "한 사람이 두 자리를 가질 수 있다", subtitle: "512자리 ≠ 512명", add: [["V37의 자리", "5와 261", 1, 0, 0]], takeaway: "**V37의 자리**는 예에서 두 곳이다", narration: "잔액에 비례해 뽑고 뽑힌 사람도 후보에서 빼지 않아서, V37의 자리가 position 5와 261 두 곳이 될 수 있다.", mentions: ["V37의 자리"] },
    { label: "대상", title: "head root에 역할 정보를 더한다", subtitle: "R100 + sync domain", add: [["대상 헤더", "R100", 1, 1], ["서명할 값", "sync domain", 1, 2, 3]], takeaway: "**서명할 값**은 R100에 sync 역할을 묶은 것이다", narration: "slot 100의 대상 헤더 R100에 sync-committee domain을 결합해 서명할 값을 만든다.", mentions: ["대상 헤더", "서명할 값"] },
    { label: "응답", title: "서명을 담아 위원회 응답을 보낸다", subtitle: "slot·root·index·서명", add: [["위원회 응답", "σ37", 0, 2, 4]], takeaway: "**위원회 응답**은 아직 finality가 아니다", narration: "V37의 자리에 배정된 V37이 서명할 값에 서명해 위원회 응답을 만들고, 속한 subnet으로 보낸다.", mentions: ["위원회 응답", "V37의 자리", "서명할 값"] },
  ]),
};
