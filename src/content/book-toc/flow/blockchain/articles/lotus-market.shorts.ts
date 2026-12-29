// 장면 1 overview, 장면 2 deal-artifact, 장면 3 activation, 장면 4 retrieval, 장면 5 release-gate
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
    zoom: { path: ["6권 파일 보관", "1부 보관 약속", "1장 파일과 계약"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc106",
  tag: "보관 계약",
  question: "맡긴 파일을 받았을까?",
  scenes: [
    {
      label: "구별",
      title: "보관 완료와 실제 전달을 나눠 본다",
      subtitle: "의뢰한 파일 하나를 끝까지 따라간다.",
      diagram: trace([["의뢰한 파일", "8 MiB"], ["보관 계약", "요청 승인"], ["저장 완료", "작업 끝"], ["실제 전달", "따로 확인"]]),
      takeaway: "**저장 완료**가 **실제 전달**까지 뜻하지는 않는다.",
      narration: "요청을 승인해 저장 완료까지 가도 나중의 실제 전달은 별도 요청으로 다시 확인한다.",
      mentions: ["저장 완료", "실제 전달"],
    },
    {
      label: "상태",
      title: "요청한 작업마다 완료를 확인한다",
      subtitle: "저장과 검색 준비를 함께 요청한 예다.",
      diagram: trace([["의뢰한 파일", "8 MiB"], ["요청 승인", "accepted"], ["데이터 검증", "piece P"], ["저장 작업", "sector 42"], ["검색 준비", "index"]]),
      takeaway: "**요청 승인**만으로는 저장 작업이 끝나지 않는다.",
      narration: "요청 승인 뒤에 데이터 검증, 저장 작업, 검색 준비가 모두 끝났는지 확인한다.",
      mentions: ["요청 승인", "데이터 검증", "저장 작업", "검색 준비"],
    },
    {
      label: "활성화",
      title: "파일 조각이 sector에 들어간다",
      subtitle: "선택적 contract 검증은 활성화와 다른 단계다.",
      diagram: trace([["의뢰한 파일", "8 MiB"], ["piece P", "입력 검증"], ["선택 검증", "verifyDeal"], ["sector 42", "데이터 배치"], ["증명 제출", "두 메시지"], ["활성화", "active"]]),
      takeaway: "**선택 검증**을 통과해도 **활성화**가 끝난 것은 아니다.",
      narration: "piece P를 sector 42에 배치하고 증명 제출을 거쳐야 활성화 기록이 남는다. 선택 검증은 그 전의 별도 확인이다.",
      mentions: ["선택 검증", "piece P", "sector 42", "증명 제출", "활성화"],
    },
    {
      label: "전달",
      title: "CID Q를 요청해 되돌려 받는다",
      subtitle: "검색 결과는 후보일 뿐이다.",
      diagram: trace([["의뢰한 파일", "CID Q"], ["제공자 탐색", "후보 목록"], ["현재 상태", "가용성"], ["데이터 전송", "8 MiB"], ["내용 검증", "CID 일치"], ["전달 완료", "검증 뒤"]]),
      takeaway: "받은 내용을 **CID 일치**까지 확인해야 전달이 끝난다.",
      narration: "제공자 탐색으로 후보를 찾고 현재 상태를 확인한 뒤 데이터 전송과 내용 검증을 거친다.",
      mentions: ["CID 일치", "제공자 탐색", "현재 상태", "데이터 전송", "내용 검증"],
    },
    {
      label: "전환",
      title: "같은 파일로 새 경로를 대조한다",
      subtitle: "이전 기록은 읽기 전용으로 남긴다.",
      diagram: trace([["의뢰한 파일", "같은 입력"], ["버전 고정", "기존과 새것"], ["두 경로", "재현"], ["결과 대조", "확인 기록"], ["실패 시험", "중단·누락"], ["전환 판단", "통과·중지"]]),
      takeaway: "상태 이름이 아니라 **확인 기록**을 비교해 **전환 판단**을 한다.",
      narration: "버전 고정 뒤 두 경로에 같은 입력을 넣고 결과 대조와 실패 시험을 거쳐 전환 판단을 한다.",
      mentions: ["확인 기록", "전환 판단", "버전 고정", "두 경로", "결과 대조", "실패 시험"],
    },
  ],
};
