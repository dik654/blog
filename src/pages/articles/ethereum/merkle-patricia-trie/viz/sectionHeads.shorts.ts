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
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const cells3 = [["명령과 주소", "하위 노드"], ["직렬화", "RLP"], ["첫 길이", "31바이트"], ["첫 참조", "원문 그대로"], ["둘째 길이", "32바이트"], ["둘째 참조", "해시 사용"], ["루트 계산", "항상 해시"], ["헤더와 대조", "R과 일치"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc09-s3",
  tag: "길이",
  question: "32바이트부터 왜 다를까?",
  scenes: [
    {
      label: "첫 참조",
      title: "31바이트에서 쓰는 값",
      subtitle: "같은 형식으로 적은 뒤 바이트 수를 비교한다",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "**첫 참조**는 바이트 자체다.",
      narration: "하위 노드를 RLP로 적었을 때 첫 길이가 31바이트라면 원문 그대로 넣는다.",
      mentions: ["하위 노드", "RLP", "첫 길이", "31바이트"],
    },
    {
      label: "둘째 참조",
      title: "32바이트인 경우의 차이",
      subtitle: "같은 형식으로 적은 뒤 바이트 수를 비교한다",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "**둘째 참조**에는 해시가 들어간다.",
      narration: "둘째 길이는 32바이트다. 경계에 걸친 이 경우부터 해시를 쓴다.",
      mentions: ["둘째 길이", "32바이트"],
    },
    {
      label: "헤더와 대조",
      title: "맨 위에서 한 번 더 대조한다",
      subtitle: "같은 형식으로 적은 뒤 바이트 수를 비교한다",
      diagram: trace(cells3),
      takeaway: "**루트 계산**에는 길이 조건이 없다.",
      narration: "항상 해시를 구해 헤더와 대조한다. R과 일치해야 경로를 계속 읽을 수 있다.",
      mentions: ["항상 해시", "헤더와 대조", "R과 일치"],
    },
  ],
};

const cells6 = [["명령과 주소", "기존 잔액"], ["바뀐 값", "10에서 11"], ["문서", "경로 규칙"], ["옐로 페이퍼", "상하이 판"], ["구현", "6bb0588"], ["변경된 잎", "다시 계산"], ["새 루트", "참조 갱신"], ["계정의 상태", "새 잔액 11"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "bc09-s6",
  tag: "근거",
  question: "어떤 자료로 확인할까?",
  scenes: [
    {
      label: "옐로 페이퍼",
      title: "바뀐 잔액을 표현하는 규칙",
      subtitle: "문서에서 확인할 규칙과 코드에서 볼 동작을 가른다",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "**문서**에서 경로와 노드 표현을 찾는다.",
      narration: "바뀐 값은 11이다. 옐로 페이퍼 상하이 판은 계정 상태를 어떻게 표현하는지 명세한다.",
      mentions: ["바뀐 값", "옐로 페이퍼", "상하이 판"],
    },
    {
      label: "변경된 잎",
      title: "고정한 버전에서 갱신을 본다",
      subtitle: "문서에서 확인할 규칙과 코드에서 볼 동작을 가른다",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "**변경된 잎**의 바이트부터 달라진다.",
      narration: "구현을 6bb0588로 정해 변경된 잎을 어떻게 처리하는지 확인한다.",
      mentions: ["구현", "6bb0588", "변경된 잎"],
    },
    {
      label: "계정의 상태",
      title: "루트까지 참조를 바꾼다",
      subtitle: "문서에서 확인할 규칙과 코드에서 볼 동작을 가른다",
      diagram: trace(cells6),
      takeaway: "**새 루트**에 새 계정 값이 이어진다.",
      narration: "새 루트는 새 잔액 11에 연결된다. 다른 가지의 해시는 다시 사용할 수 있다.",
      mentions: ["새 루트", "새 잔액 11"],
    },
  ],
};
