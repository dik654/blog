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

const cells2 = [["조회할 값", "코드 호출"], ["첫 실행", "계정 누락"], ["계정 증명", "블록 H"], ["둘째 실행", "슬롯 누락"], ["슬롯 증명", "슬롯 5"], ["저장값", "7"], ["셋째 실행", "성공"], ["출력", "0x…07"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc25-s2",
  tag: "재실행",
  question: "첫 시도에 값이 없다면?",
  scenes: [
    {
      label: "둘째 실행",
      title: "계정 A를 보충한다",
      subtitle: "계정과 슬롯을 미리 못 받은 예",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "**첫 실행**이 끝나면 블록 H에서 계정을 확인한다.",
      narration: "첫 실행에서 필요한 계정이 없었다. 계정 증명을 확인한 뒤 둘째 실행에 슬롯 누락이 드러난다.",
      mentions: ["첫 실행", "계정 증명", "둘째 실행", "슬롯 누락"],
    },
    {
      label: "저장값",
      title: "슬롯 5를 보충한다",
      subtitle: "계정과 슬롯을 미리 못 받은 예",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "**슬롯 증명**으로 값 7을 확인한다.",
      narration: "같은 블록 H에서 슬롯 5의 증명을 받아 저장값 7을 확인한다.",
      mentions: ["블록 H", "슬롯 5", "저장값"],
    },
    {
      label: "출력",
      title: "같은 조건으로 다시 실행한다",
      subtitle: "계정과 슬롯을 미리 못 받은 예",
      diagram: trace(cells2),
      takeaway: "**셋째 실행**에서 결과가 나온다.",
      narration: "셋째 실행이 성공하면 출력 0x…07을 돌려준다. 처음부터 자료가 충분하면 세 번까지 실행할 필요가 없다.",
      mentions: ["셋째 실행", "성공", "출력", "0x…07"],
    },
  ],
};

const cells3 = [["조회할 값", "코드 호출"], ["증명한 값", "상태 루트"], ["로컬 실행", "revm"], ["출력", "0x…07"], ["가스 추정", "사용량"], ["거래 기록", "영수증 루트"], ["해시 응답", "응답만 확인"], ["계산한 결과", "모의실행"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc25-s3",
  tag: "범위",
  question: "어디까지 확인했을까?",
  scenes: [
    {
      label: "출력",
      title: "모의실행의 출력을 본다",
      subtitle: "서로 다른 RPC의 근거",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "**revm**에서 출력 바이트가 나온다.",
      narration: "상태 루트로 증명한 값을 revm에 건네면 로컬 실행에서 출력 0x…07을 얻는다.",
      mentions: ["증명한 값", "상태 루트", "로컬 실행", "revm"],
    },
    {
      label: "거래 기록",
      title: "다른 RPC의 기준을 본다",
      subtitle: "서로 다른 RPC의 근거",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "**가스 추정**과 거래 기록의 근거를 구분한다.",
      narration: "가스 추정은 로컬 실행의 사용량이다. 거래 기록은 영수증 루트를 기준으로 확인한다.",
      mentions: ["로컬 실행", "가스 추정", "사용량", "거래 기록"],
    },
    {
      label: "계산한 결과",
      title: "요청 접수와 포함을 구분한다",
      subtitle: "서로 다른 RPC의 근거",
      diagram: trace(cells3),
      takeaway: "**해시 응답**은 거래 포함을 보장하지 않는다.",
      narration: "해시 응답은 제공자가 돌려준 답이다. 계산한 결과는 지정한 입력으로 모의실행한 범위에서만 해석한다.",
      mentions: ["해시 응답", "계산한 결과", "모의실행"],
    },
  ],
};
