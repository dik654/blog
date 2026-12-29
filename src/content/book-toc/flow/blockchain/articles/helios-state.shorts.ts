// 장면 1 overview, 장면 2 proof-trace, 장면 3 mpt-traversal, 장면 4 proof-db
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["2권 이더리움", "2부 외부 결과", "5장 응답 확인"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc24",
  tag: "계정 조회",
  question: "슬롯 5의 7은 맞을까?",
  scenes: [
    {
      label: "고정",
      title: "같은 블록에서 두 증명을 받는다",
      subtitle: "A의 저장 슬롯 5를 읽는 요청",
      diagram: trace([["조회할 값", "주소와 블록"], ["실행 블록", "H"], ["상태 루트", "R"], ["계정 주소", "A"], ["저장 슬롯", "5"], ["서버 응답", "값 7"], ["검사 대상", "증명 두 건"]]),
      takeaway: "**H**의 상태를 기준으로 값 7을 확인한다.",
      narration: "실행 블록 H에서 상태 루트 R을 읽는다. 계정 주소 A의 저장 슬롯 5에 있다는 값 7과 증명 두 건을 받았다.",
      mentions: ["실행 블록", "상태 루트", "계정 주소", "저장 슬롯"],
    },
    {
      label: "대조",
      title: "첫 증명의 결과가 다음 기준이 된다",
      subtitle: "같은 블록 H의 응답",
      diagram: trace([["조회할 값", "주소와 블록"], ["상태 루트", "R"], ["계정 증명", "주소 A"], ["네 항목", "대조"], ["저장소 루트", "S"], ["저장소 증명", "슬롯 5"], ["기대값", "7"], ["대조 결과", "일치"]]),
      takeaway: "**저장소 루트** S가 두 증명을 이어 준다.",
      narration: "상태 루트 R에 계정 증명을 대조한 뒤 저장소 루트 S로 슬롯 5의 기대값 7을 확인한다.",
      mentions: ["상태 루트", "계정 증명", "대조", "저장소 루트"],
    },
    {
      label: "경로",
      title: "64자리를 나눠 읽는다",
      subtitle: "니블과 트라이 모양은 가정",
      diagram: trace([["조회할 값", "주소와 블록"], ["저장소", "S"], ["경로 길이", "64자리"], ["분기", "1자리"], ["확장", "2자리"], ["잎", "61자리"], ["값 대조", "RLP(7)"], ["포함 확인", "7"]]),
      takeaway: "**1자리**와 2자리, 61자리를 더하면 64자리다.",
      narration: "분기에서 1자리, 확장에서 2자리, 잎에서 61자리를 읽는다. 마지막에 RLP(7)을 대조한다.",
      mentions: ["분기", "1자리", "확장", "2자리"],
    },
    {
      label: "재사용",
      title: "H1의 값을 H2에서 다시 쓸 수 있을까?",
      subtitle: "S와 C가 모두 같다고 가정",
      diagram: trace([["조회할 값", "주소와 블록"], ["변경 전", "H1"], ["변경 후", "H2"], ["계정 증명", "다시 확인"], ["같은 루트", "S"], ["같은 해시", "C"], ["저장값", "슬롯 5"], ["확인한 값", "7"]]),
      takeaway: "**H2**의 계정에서 S와 C를 확인해야 저장값과 코드를 다시 쓸 수 있다.",
      narration: "H1에서 H2로 바뀌면 계정 증명을 다시 확인한다. 같은 루트 S와 같은 해시 C가 맞다면 저장값 7과 코드를 다시 쓴다.",
      mentions: ["H1", "H2", "계정 증명", "다시 확인"],
    },
  ],
};
