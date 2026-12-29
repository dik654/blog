// 장면 1 overview, 장면 2 execution-trace, 장면 3 rpc-methods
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
    zoom: { path: ["2권 이더리움", "2부 외부 결과", "5장 응답 확인"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc25",
  tag: "호출 결과",
  question: "호출 결과는 어디서 나올까?",
  scenes: [
    {
      label: "입력",
      title: "계약 A의 저장 슬롯 5를 읽는다",
      subtitle: "모의실행 한 건의 조건",
      diagram: trace([["조회할 값", "코드 호출"], ["계약", "A"], ["기준 블록", "H"], ["저장 슬롯", "5"], ["호출", "T"], ["포크", "f"], ["대체 상태", "O"], ["예상한 값", "0x…07"]]),
      takeaway: "블록 **H**의 환경을 포함해 입력을 고정한다.",
      narration: "계약 A에서 저장 슬롯 5를 읽는다. 기준 블록 H와 호출 T, 포크 f와 대체 상태 O를 함께 정한다.",
      mentions: ["계약", "기준 블록", "저장 슬롯", "호출"],
    },
    {
      label: "재실행",
      title: "두 번 보충하고 세 번째에 끝난다",
      subtitle: "계정과 슬롯을 미리 못 받은 예",
      diagram: trace([["조회할 값", "코드 호출"], ["첫 실행", "계정 누락"], ["계정 증명", "블록 H"], ["둘째 실행", "슬롯 누락"], ["슬롯 증명", "슬롯 5"], ["저장값", "7"], ["셋째 실행", "성공"], ["출력", "0x…07"]]),
      takeaway: "**셋째 실행**에서도 블록 H와 호출 입력은 그대로다.",
      narration: "첫 실행에 계정이 빠졌고 둘째 실행에 슬롯이 빠졌다. 블록 H의 증명으로 두 값을 채워 셋째 실행에서 출력 0x…07을 얻는다.",
      mentions: ["첫 실행", "블록 H", "둘째 실행", "셋째 실행"],
    },
    {
      label: "범위",
      title: "실행 결과와 거래 기록은 어디에서 확인할까?",
      subtitle: "서로 다른 RPC의 근거",
      diagram: trace([["조회할 값", "코드 호출"], ["증명한 값", "상태 루트"], ["로컬 실행", "revm"], ["출력", "0x…07"], ["가스 추정", "사용량"], ["거래 기록", "영수증 루트"], ["해시 응답", "응답만 확인"], ["계산한 결과", "모의실행"]]),
      takeaway: "**0x…07**은 지정한 환경에서 얻은 결과다. 거래의 포함이나 확정은 별개다.",
      narration: "로컬 실행으로 출력 0x…07과 가스 사용량을 얻는다. 거래 기록은 영수증 루트로, 제출 요청은 해시 응답으로 확인한다.",
      mentions: ["로컬 실행", "출력", "0x…07", "사용량"],
    },
  ],
};
