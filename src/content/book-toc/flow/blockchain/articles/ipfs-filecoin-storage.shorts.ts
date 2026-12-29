// 장면 1 overview, 장면 2 identity-map, 장면 3 retrieve-path, 장면 4 retention, 장면 5 evidence-boundary
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["6권 파일 보관", "1부 보관 약속", "1장 파일과 계약"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc116",
  tag: "파일 주소",
  question: "맡긴 파일을 어떻게 찾을까?",
  scenes: [
    {
      label: "두 물음",
      title: "주소로 찾고, 보관은 따로 맡긴다",
      subtitle: "10 MiB 파일 하나를 따라간다.",
      diagram: trace([["파일 주소", "내용 주소"], ["받아 확인", "IPFS"], ["보관 증거", "Filecoin"]]),
      takeaway: "**받아 확인**하는 일과 **보관 증거**는 다른 물음이다.",
      narration: "내용 주소로 byte를 찾아 받아 확인하는 일은 IPFS가, 보관 증거를 남기는 일은 Filecoin이 맡는다.",
      mentions: ["받아 확인", "보관 증거"],
    },
    {
      label: "ID",
      title: "단계마다 다른 ID가 생긴다",
      subtitle: "같은 파일도 값은 여럿이다.",
      diagram: trace([["파일 주소", "root CID"], ["CAR", "묶은 digest"], ["PieceCID", "piece 값"], ["deal ID", "보관 번호"]]),
      takeaway: "**root CID**, **PieceCID**, **deal ID**를 연결표로 잇는다.",
      narration: "root CID에서 CAR, PieceCID, deal ID로 갈 때마다 값이 달라서 변환 규칙과 함께 적는다.",
      mentions: ["root CID", "CAR", "PieceCID", "deal ID"],
    },
    {
      label: "수신",
      title: "후보를 찾고 받은 byte를 검사한다",
      subtitle: "광고는 전송 성공이 아니다.",
      diagram: trace([["파일 주소", "root CID"], ["제공 후보", "광고한 peer"], ["block 수신", "Bitswap"], ["CID 검증", "다시 계산"]]),
      takeaway: "**CID 검증**을 통과해야 수신 성공으로 적는다.",
      narration: "제공 후보를 찾아 block 수신을 시도하고, 받은 byte의 CID 검증까지 마친다.",
      mentions: ["제공 후보", "block 수신", "CID 검증"],
    },
    {
      label: "보관",
      title: "pin과 deal, proof를 나눠 본다",
      subtitle: "남아 있다는 말의 범위가 다르다.",
      diagram: trace([["파일 주소", "root CID"], ["pin", "내 node"], ["deal", "보관 약속"], ["PoRep·PoSt", "보관 증거"]]),
      takeaway: "**pin**은 local, **deal**은 보관 약속이다.",
      narration: "pin은 내 node의 보존 정책이고 deal과 PoRep·PoSt는 Filecoin의 보관 증거다.",
      mentions: ["pin", "deal", "PoRep·PoSt"],
    },
    {
      label: "경계",
      title: "보관 증거와 지금 수신은 따로다",
      subtitle: "cache를 비우고 다시 받는다.",
      diagram: trace([["파일 주소", "root CID"], ["보관 증거", "deal·proof"], ["다시 받기", "cold 경로"], ["현재 결과", "성공·실패"]]),
      takeaway: "**보관 증거**가 있어도 **다시 받기**로 확인한다.",
      narration: "보관 증거만으로 지금 수신을 말할 수 없어서 다시 받기를 하고 현재 결과를 적는다.",
      mentions: ["보관 증거", "다시 받기", "현재 결과"],
    },
  ],
};
