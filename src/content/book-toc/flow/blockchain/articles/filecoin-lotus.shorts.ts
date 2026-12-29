// 장면 1 overview, 장면 2 process-map, 장면 3 artifact-handoff, 장면 4 operations, 장면 5 release-gate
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
    zoom: { path: ["6권 파일 보관", "1부 보관 약속", "1장 파일과 계약"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-filecoin-lotus",
  tag: "파일 보관",
  question: "파일 D7은 어디까지 처리됐을까?",
  scenes: [
    {
      label: "접수",
      title: "파일 D7에 작업 번호가 생긴다",
      subtitle: "업로드부터 파일을 돌려받기까지",
      diagram: trace([["파일 보관", "파일 D7"], ["Curio", "작업 701"], ["노드 27", "섹터 42"], ["Lotus", "메시지 M42"], ["체인", "영수증 R42"], ["사용자", "파일 확인"]]),
      takeaway: "Curio가 **작업 701**을 등록하면 노드 27이 섹터 42를 준비한다.",
      narration: "사용자가 파일 D7을 올린다. Curio에서 작업을 맡은 노드 27이 섹터 42를 준비한다. Lotus를 통해 메시지 M42를 보낸 뒤 체인에서 영수증 R42를 찾는다. 마지막으로 돌려받은 파일을 확인한다.",
      mentions: ["파일 D7", "작업 701", "메시지 M42"],
    },
    {
      label: "기록",
      title: "작업과 체인 기록을 따로 찾는다",
      subtitle: "같은 파일을 다루는 네 곳",
      diagram: trace([["파일 보관", "파일 D7"], ["HarmonyDB", "작업 701"], ["저장 경로", "섹터 42"], ["Lotus", "블록 묶음 T"], ["전달 기록", "받은 바이트"]]),
      takeaway: "작업은 **HarmonyDB**에서, 블록 묶음 T는 Lotus에서 찾는다.",
      narration: "작업 701을 누가 맡았는지는 HarmonyDB에 남는다. 섹터 42의 산출물은 저장 경로에 있다. 돌려받은 바이트는 전달 기록에서 따로 확인한다.",
      mentions: ["HarmonyDB", "저장 경로", "전달 기록"],
    },
    {
      label: "재개",
      title: "노드 27이 계산 직후 꺼졌다",
      subtitle: "작업 701을 어디부터 이어 갈까?",
      diagram: trace([["파일 보관", "파일 D7"], ["노드 27", "TreeR 계산"], ["저장 경로", "요약값 있음"], ["제출 기록", "M42 있음"], ["체인 영수증", "아직 없음"], ["재개 지점", "영수증 확인"]]),
      takeaway: "제출 기록이 있다면 **체인 영수증**부터 찾는다.",
      narration: "노드 27이 꺼졌지만 저장 경로에 계산한 결과의 요약값이 있고 메시지 M42를 제출한 기록도 남았다고 하자. 처음부터 계산하거나 다시 보내지 않고 체인 영수증을 확인한다.",
      mentions: ["노드 27", "제출 기록", "체인 영수증"],
    },
    {
      label: "완료",
      title: "체인 반영 뒤에도 확인할 일이 남는다",
      subtitle: "다섯 단계에 남는 영수증",
      diagram: trace([["파일 보관", "파일 D7"], ["업로드", "조각 D7"], ["계산", "증명 생성"], ["제출", "메시지 M42"], ["체인", "영수증 R42"], ["전달", "CID 일치"]]),
      takeaway: "**영수증 R42**가 있어도 받은 파일의 CID를 대조해야 한다.",
      narration: "업로드와 계산을 마친 뒤 메시지 M42를 제출한다. 영수증 R42로 체인 반영을 확인한다. 돌려받은 파일의 내용 식별자(CID)가 원래 값과 일치해야 전달이 끝난다.",
      mentions: ["메시지 M42", "영수증 R42", "전달"],
    },
    {
      label: "배포",
      title: "같은 파일로 버전 조합을 시험한다",
      subtitle: "일부 장비에서 배포와 복구 확인",
      diagram: trace([["파일 보관", "파일 D7"], ["Lotus", "v1.38.3"], ["Curio", "v1.29.0"], ["증명 설정", "같은 조건"], ["장애 재현", "노드 종료"], ["복구", "이전 조합"]]),
      takeaway: "**이전 조합**으로 되돌릴 때는 DB와 증명 설정도 확인한다.",
      narration: "Lotus v1.38.3과 Curio v1.29.0을 함께 시험한다. 노드 종료를 재현하고 파일을 다시 받을 때까지 기록을 대조한다. 문제가 생기면 실행 파일과 DB, 증명 설정을 함께 확인해 이전 조합으로 복구한다.",
      mentions: ["Lotus", "Curio", "이전 조합"],
    },
  ],
};
