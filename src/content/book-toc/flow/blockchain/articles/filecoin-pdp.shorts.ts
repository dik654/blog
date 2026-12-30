// 장면 1 overview, 장면 2 dataset-artifact, 장면 3 challenge-proof, 장면 4 period-state, 장면 5 release-gate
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
    zoom: { path: ["6권 파일 보관", "3부 자료 이용", "6장 자료 복원"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-filecoin-pdp",
  tag: "보관 확인",
  question: "전체 73번은 어느 조각에 있을까?",
  scenes: [
    {
      label: "표본",
      title: "두 조각에서 검사할 리프를 찾는다",
      subtitle: "A의 60개 뒤에 B의 40개",
      diagram: trace([["보관 확인", "리프 100개"], ["조각 A", "0–59"], ["조각 B", "60–99"], ["전체 73번", "B의 13번"], ["지정한 표본", "모두 통과"], ["보관 영수증", "이번 기간"]]),
      takeaway: "**보관 영수증**에는 이번 검사 결과가 남는다",
      narration: "리프 100개는 검사할 데이터를 100칸으로 나눈 것이다. 전체 73번은 B의 13번이다. 이곳을 비롯해 지정한 표본을 모두 제때 확인하면 보관 영수증이 남는다.",
      mentions: ["리프 100개", "전체 73번", "B의 13번", "보관 영수증"],
    },
    {
      label: "순서",
      title: "B를 먼저 놓으면 73번이 바뀐다",
      subtitle: "B의 40개 뒤에 A의 60개",
      diagram: trace([["보관 확인", "리프 100개"], ["조각 B", "0–39"], ["조각 A", "40–99"], ["전체 73번", "73 − 40"], ["새 위치", "A의 33번"]]),
      takeaway: "**조각 순서**에 따라 같은 번호의 위치가 바뀐다",
      narration: "조각 B를 먼저 놓으면 첫 40칸을 차지한다. 조각 A는 40번부터 시작한다. 전체 73번에서 40을 빼면 A의 33번이다.",
      mentions: ["조각 B", "조각 A", "전체 73번", "A의 33번"],
    },
    {
      label: "대조",
      title: "제출한 리프가 B의 13번일까?",
      subtitle: "다시 A를 먼저 등록한 경우",
      diagram: trace([["보관 확인", "리프 100개"], ["예약 시점", "첫 증명"], ["전체 73번", "73 − 60"], ["B의 13번", "리프와 경로"], ["계산한 값", "B의 루트 대조"]]),
      takeaway: "**B의 루트**는 등록할 때 기록해 둔 값이다",
      narration: "예약 시점에 뽑힌 전체 73번에서 A의 60칸을 빼면 B의 13번이다. 제공자가 낸 리프와 경로로 계산한 값을 B의 루트와 대조한다.",
      mentions: ["예약 시점", "전체 73번", "B의 13번", "리프와 경로"],
    },
    {
      label: "일정",
      title: "같은 기간에 두 번 내면 어떻게 될까?",
      subtitle: "표본이 맞아도 달라지는 판정",
      diagram: trace([["보관 확인", "리프 100개"], ["허용 시간", "표본 수 충족"], ["첫 제출", "서비스 승인"], ["같은 기간", "두 번째 제출"], ["중복 제출", "서비스 거부"]]),
      takeaway: "같은 기간의 **중복 제출**은 거부된다",
      narration: "허용 시간 안에 필요한 표본을 모두 맞춘 첫 제출은 승인된다. 같은 기간에 같은 증명을 또 내면 서비스는 중복 제출로 보고 거부한다.",
      mentions: ["허용 시간", "첫 제출", "같은 기간", "중복 제출"],
    },
    {
      label: "기록",
      title: "파일 전체를 받을 수 있을까?",
      subtitle: "보관 기록과 전송 시험",
      diagram: trace([["보관 확인", "리프 100개"], ["등록 버전", "일정 일치"], ["증명 K개", "모두 통과"], ["체인 기록", "거래 확인"], ["보관 영수증", "이번 기간"], ["파일 전달", "속도 따로 측정"]]),
      takeaway: "**파일 전달**은 실제로 내려받아 확인한다",
      narration: "등록 버전과 일정을 맞춰 보고 증명 K개와 거래가 남은 체인 기록까지 확인한다. 보관 영수증으로 알 수 없는 파일 전달 여부와 속도는 따로 시험한다.",
      mentions: ["등록 버전", "증명 K개", "체인 기록", "보관 영수증", "파일 전달"],
    },
  ],
};
