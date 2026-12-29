// 장면 1 overview, 장면 2 reed-solomon, 장면 3 two-dimensional, 장면 4 comparison
import {
  SHORT_COL as C,
  SHORT_ROW as R,
  type ShortDiagram,
  type ShortExplainerSpec,
  type ShortNode,
} from "../../../../../components/viz/short-explainer-types.ts";

const received: ShortNode = {
  id: "received", x: C[0], y: R[0], label: "도착한 조각", role: "10개 중 6개", tone: "accent",
};
const gaps: ShortNode = {
  id: "gaps", x: C[1], y: R[0], label: "빈 자리", role: "2·4·7·9번", tone: "warn",
};
const original: ShortNode = {
  id: "original", x: C[0], y: R[1], label: "원본 조각", role: "100 MiB씩 6개",
};
const rule: ShortNode = {
  id: "rule", x: C[1], y: R[1], label: "복원 조건", role: "빈칸 4개까지",
};

// 격자에서 행과 열을 채우는 세 번째 장면은 파일 한 줄을 복원하는 예와 따로 읽는다.
function diagram(step: number): ShortDiagram {
  const zoom = { path: ["6권 파일 보관", "3부 자료 이용", "6장 자료 복원"], origin: { x: 222, y: 25 } };
  if (step === 3) {
    return {
      zoom,
      nodes: [
        { ...received, role: "8×8 격자" },
        { ...gaps, role: "17칸" },
        { id: "rows", x: C[1], y: R[1], label: "행에서 복원", role: "2칸" },
        { id: "cols", x: C[0], y: R[1], label: "열에서 복원", role: "15칸", tone: "store" },
      ],
      edges: [{ from: "received", to: "gaps" }, { from: "gaps", to: "rows" }, { from: "rows", to: "cols" }],
      highlight: ["rows", "cols"],
      pulses: [{ from: "rows", to: "cols", kind: "payload" }],
    };
  }
  const nodes: ShortNode[] = [received, gaps, rule];
  if (step >= 2) nodes.push(original);
  if (step === 4) {
    nodes.push(
      { id: "check", x: C[0], y: R[2], label: "원본 대조", role: "바이트 일치" },
      { id: "file", x: C[1], y: R[2], label: "복원한 자료", role: "600 MiB", tone: "store" },
    );
  }
  const edges = nodes.slice(1).map((node, index) => ({ from: nodes[index].id, to: node.id }));
  return {
    zoom, nodes, edges,
    highlight: nodes.slice(-2).map((node) => node.id),
    pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "payload" as const })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc112",
  tag: "자료 조각",
  question: "열 조각 중 여섯 조각으로 600 MiB 파일을 읽을 수 있을까?",
  scenes: [
    {
      label: "수신",
      title: "열 조각을 요청했는데 여섯 조각만 왔다",
      subtitle: "원본 여섯 조각에 복구용 네 조각을 더해 저장했다.",
      diagram: diagram(1),
      takeaway: "**도착한 조각**의 번호를 보면 어디가 비었는지 알 수 있다.",
      narration: "도착한 조각 여섯 개의 번호를 0번부터 9번까지 대조하니 빈 자리는 2·4·7·9번이다. 이제 네 곳이 비어도 복원 조건에 맞는지 확인한다.",
      mentions: ["도착한 조각", "빈 자리", "복원 조건"],
    },
    {
      label: "복원",
      title: "네 곳이 비어도 여섯 조각이 온전하다",
      subtitle: "리드·솔로몬 (10,6) 부호를 썼다.",
      diagram: diagram(2),
      takeaway: "**복원 조건**이 맞아 100 MiB짜리 원본 조각 여섯 개를 되찾는다.",
      narration: "도착한 조각 여섯 개의 위치가 모두 다르고 값도 맞다. 빈 자리가 네 곳이므로 복원 조건을 충족해 원본 조각을 되찾을 수 있다.",
      mentions: ["도착한 조각", "복원 조건", "원본 조각"],
    },
    {
      label: "격자",
      title: "격자에서는 행을 채운 뒤 열을 다시 본다",
      subtitle: "별도의 8×8 예시에서 한 줄에 네 칸이 남으면 된다.",
      diagram: diagram(3),
      takeaway: "**행에서 복원**한 2칸 덕분에 남은 15칸도 채울 수 있다.",
      narration: "도착한 조각을 격자에 놓으니 빈 자리가 17칸이다. 행에서 복원한 2칸을 포함해 세로로 읽으면 남은 15칸은 열에서 복원할 수 있다. 몇 칸의 응답만으로 전체 복원 여부를 알기는 어렵다.",
      mentions: ["도착한 조각", "빈 자리", "행에서 복원", "열에서 복원"],
    },
    {
      label: "대조",
      title: "같은 파일을 세 가지 방식으로 복원해 본다",
      subtitle: "600 MiB 파일로 돌아와 RS와 RaptorQ, LDPC를 비교한다.",
      diagram: diagram(4),
      takeaway: "**복원한 자료**가 원본과 일치하는지 확인한 뒤 처리량을 비교한다.",
      narration: "그림은 여섯 조각으로 복원한 리드·솔로몬 예다. 방식마다 복원 조건이 달라도 원본 대조는 똑같이 한다. 복원한 자료의 바이트가 맞고 실패 이유도 정확히 구분했는지 살핀다.",
      mentions: ["복원 조건", "원본 대조", "복원한 자료"],
    },
  ],
};
