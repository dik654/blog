// 장면 1 overview, 장면 2 worker-header, 장면 3 certificate-dag, 장면 4 release
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Step = readonly [label: string, role: string];
const path = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(steps: readonly Step[]): ShortDiagram {
  const nodes: ShortNode[] = steps.map(([label, role], i) => ({
    id: "s" + i, label, role, x: C[path[i][0]], y: R[path[i][1]],
    tone: i === 0 ? "accent" : i === steps.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["1권 합의", "2부 의견 모으기", "4장 병렬 전파"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc92",
  tag: "원문 보관",
  question: "d7은 누가 보관할까?",
  scenes: [
    {
      label: "위치",
      title: "A가 퍼뜨린 T1을 D가 나중에 찾는다",
      subtitle: "검증자 A·B·C·D와 거래 묶음 d7",
      diagram: trace([["전파한 묶음", "T1이 든 d7"], ["작업자", "원문 저장"], ["헤더 H8", "위치와 부모"], ["대표 투표", "세 곳에서 확인"], ["보관한 증거", "인증서로 찾기"]]),
      takeaway: "**작업자**가 원문을 저장하면 대표들은 헤더 H8을 확인해 투표한다",
      narration: "작업자 여럿이 d7을 저장한다. 헤더 H8에는 d7을 찾을 위치와 앞선 인증서가 담긴다. 대표 투표가 정족수를 채우면 D가 나중에 d7을 찾을 근거가 생긴다.",
      mentions: ["작업자", "헤더 H8", "대표 투표"],
    },
    {
      label: "저장",
      title: "A의 대표가 d7의 위치를 알게 됐다",
      subtitle: "아직 헤더를 인증하기 전",
      diagram: trace([["작업자 0", "T1과 d7"], ["동료 작업자", "같은 번호로 전파"], ["저장 확인", "A·B·C"], ["A의 대표", "위치 정보 수신"], ["헤더 작성", "d7과 번호 0"]]),
      takeaway: "**저장 확인**이 끝나야 A의 대표가 d7의 위치를 받는다",
      narration: "작업자 0은 다른 검증자에게 속한 작업자 0에게 원문을 보낸다. 저장 확인이 정족수를 채우면 A의 대표가 d7과 작업자 번호 0을 받아 헤더에 넣는다.",
      mentions: ["작업자 0", "저장 확인", "A의 대표"],
    },
    {
      label: "인증",
      title: "서명자 셋 중 몇 명이 원문을 줄 수 있을까?",
      subtitle: "복제본 4곳 · 비잔틴 장애 최대 1곳",
      diagram: trace([["7라운드", "부모 세 개"], ["8라운드", "헤더 H8"], ["검증과 서명", "A·B·C"], ["정상 보관자", "최소 두 명"], ["H8 인증서", "회수할 근거"]]),
      takeaway: "**정상 보관자**가 적어도 두 명 남지만 H8 인증서로는 실행 순서를 모른다",
      narration: "7라운드의 부모와 d7의 저장 위치를 확인한 세 명이 같은 헤더에 서명했다. 최대 한 명을 빼도 정상 보관자가 두 명 남는다. H8 인증서는 이들이 보관할 데이터를 찾는 근거다.",
      mentions: ["정상 보관자", "H8 인증서"],
    },
    {
      label: "복구",
      title: "D는 인증서만 있고 원문이 없다",
      subtitle: "거래를 실행하기 전",
      diagram: trace([["인증서 수신", "D가 H8 확인"], ["위치 조회", "작업자 0"], ["원문 요청", "d7 수신"], ["해시 대조", "같아야 통과"], ["다음 단계", "순서 결정과 실행"]]),
      takeaway: "**원문 요청** 뒤 해시 대조를 마쳐야 다음 단계로 갈 수 있다",
      narration: "D는 인증서 수신 뒤 d7이 빠졌다는 것을 알았다. 작업자 0에게 원문 요청을 보내고 해시 대조로 받은 바이트를 검증한다. 이때도 Bob의 잔액이 바뀌었는지는 실행 결과를 따로 봐야 한다.",
      mentions: ["원문 요청", "해시 대조"],
    },
  ],
};
