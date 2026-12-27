// 장면 1 overview, 장면 2 keypair-signing, 장면 3 handshake-flow, 장면 4 finish-verify
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

// 왼쪽 위에서 시작해 줄마다 방향을 바꾼다. 마지막 칸에는 이번에 확인한 결과를 둔다.
function trace(...cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["2권 요청과 수신", "상대 확인", "Noise"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-noise",
  tag: "Noise",
  question: "접속한 상대가 밥일까?",
  scenes: [
    {
      label: "연결",
      title: "밥의 주소로 TCP를 연결한다",
      subtitle: "포트 4001로 연결한 예",
      diagram: trace(
        ["파일 한 조각", "상대 확인"], ["앨리스", "연결 요청"],
        ["TCP", "포트 4001"], ["Noise", "신원 확인"],
        ["상위 계층", "밥의 ID 대조"]),
      takeaway: "**TCP**가 연결된 뒤에도 신원을 확인해야 한다",
      narration: "앨리스가 밥의 주소로 TCP를 연결한다. Noise가 확인한 신원을 상위 계층이 밥의 ID와 맞춰 본다.",
      mentions: ["앨리스", "TCP", "Noise", "상위 계층"],
    },
    {
      label: "대조",
      title: "서명이 맞으면 바로 넘겨도 될까?",
      subtitle: "요청한 ID는 밥이다",
      diagram: trace(
        ["파일 한 조각", "받은 정보"], ["고정 공개 키", "서명 대상"],
        ["신원 공개 키", "서명 검사"], ["PeerId", "상대 ID"],
        ["밥의 ID", "일치 확인"]),
      takeaway: "서명을 확인한 뒤 **밥의 ID**와 비교한다",
      narration: "고정 공개 키에 대한 서명을 신원 공개 키로 확인한다. 그 키에서 얻은 PeerId가 밥의 ID와 같아야 연결을 넘긴다.",
      mentions: ["고정 공개 키", "신원 공개 키", "PeerId", "밥의 ID"],
    },
    {
      label: "왕복",
      title: "세 번 주고받아 양쪽을 확인한다",
      subtitle: "XX의 메시지 순서",
      diagram: trace(
        ["파일 한 조각", "TCP 연결"], ["첫 메시지", "앨리스의 e"],
        ["둘째 메시지", "밥의 신원"], ["셋째 메시지", "앨리스 신원"],
        ["양방향", "전송 준비"]),
      takeaway: "밥이 앨리스를 확인하려면 **셋째 메시지**가 필요하다",
      narration: "첫 메시지에 앨리스는 임시 공개 키만 담는다. 둘째 메시지에서 앨리스가 밥을, 셋째 메시지에서 밥이 앨리스를 확인할 수 있다.",
      mentions: ["첫 메시지", "둘째 메시지", "셋째 메시지"],
    },
    {
      label: "길이",
      title: "100,000바이트를 나눠 보낸다",
      subtitle: "0.47.0에서 프레임마다 2바이트 길이",
      diagram: trace(
        ["파일 한 조각", "전송 준비"], ["암호문 상한", "65,535"],
        ["남긴 공간", "1,024"], ["첫 평문", "64,511"],
        ["남은 평문", "35,489"]),
      takeaway: "평문은 프레임 하나당 **64,511바이트**까지다",
      narration: "암호문 상한에서 남긴 공간을 빼면 첫 평문은 64,511바이트다. 남은 평문 35,489바이트는 다음 프레임에 담는다.",
      mentions: ["암호문 상한", "남긴 공간", "첫 평문", "남은 평문"],
    },
  ],
};
