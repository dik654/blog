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
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const WORK: ShortExplainerSpec = {
  id: "te15-swork",
  tag: "작업자 등록",
  question: "누가 급여를 계산할까?",
  scenes: [
    {
      label: "신원",
      title: "급여 계약을 맡을 작업자를 등록한다",
      subtitle: "등록 정보부터 확인한다",
      diagram: trace([["작업자", "W1"], ["증명", "측정값"], ["체인", "신원 기록"]]),
      takeaway: "**체인**은 작업자의 신원을 기록한다",
      narration: "급여 계산을 맡을 작업자 W1이 증명 자료와 키를 낸다. 이를 확인하면 체인에 등록한다. W1은 예시다.",
      mentions: ["작업자", "증명", "체인"],
    },
    {
      label: "키",
      title: "등록한 작업자가 키를 요청한다",
      subtitle: "허용 여부는 따로 판단한다",
      diagram: trace([["게이트키퍼", "범위 확인"], ["계약", "급여"], ["에포크", "현재 세대"], ["키", "조건부 지급"]]),
      takeaway: "**게이트키퍼**가 사용 범위를 확인한다",
      narration: "게이트키퍼가 등록된 신원을 확인한다. 급여 계약과 에포크까지 맞아야 키를 지급한다.",
      mentions: ["게이트키퍼", "계약", "에포크", "키"],
    },
    {
      label: "기록",
      title: "급여 계약이 외부에 요청을 보낸다",
      subtitle: "두 결과를 따로 기록한다",
      diagram: trace([["작업자", "계약 실행"], ["상태 루트", "계산 결과"], ["외부 요청", "HTTP"], ["시도 기록", "별도 보관"]]),
      takeaway: "**시도 기록**으로 외부 작업의 진행 상황을 확인한다",
      narration: "작업자는 급여를 계산해 상태 루트를 남긴다. HTTP로 외부 요청을 보내면 시도 기록을 따로 남겨 처리 결과와 맞춰 본다.",
      mentions: ["작업자", "상태 루트", "외부 요청", "시도 기록"],
    },
  ],
};

export const RETRY: ShortExplainerSpec = {
  id: "te15-sretry",
  tag: "배포 시험",
  question: "이미 처리한 요청일까?",
  scenes: [
    {
      label: "거부",
      title: "이미 사용한 번호가 들어온다",
      subtitle: "실행 전에 차단한다",
      diagram: trace([["일회용 번호", "사용함"], ["호출", "거부"], ["상태 확정", "0건"], ["외부 처리", "0건"]]),
      takeaway: "**호출**하기 전에 같은 번호를 걸러 낸다",
      narration: "이미 쓴 일회용 번호를 다시 받으면 호출을 거부한다. 상태 확정과 외부 처리 모두 0건이다.",
      mentions: ["일회용 번호", "호출", "상태 확정", "외부 처리"],
    },
    {
      label: "대상",
      title: "요청한 대상이 허용 범위를 벗어난다",
      subtitle: "실행과 키 지급 조건을 확인한다",
      diagram: trace([["작업자", "등록 정보"], ["대상 계약", "식별값"], ["키 지급", "조건 검사"]]),
      takeaway: "**키 지급**은 작업자와 계약이 모두 맞을 때만 허용한다",
      narration: "작업자 등록 정보가 오래됐으면 계약을 배정하지 않는다. 대상 계약이 다르면 메시지 처리를 거부한다. 두 경우 모두 키 지급을 거부한다.",
      mentions: ["작업자", "대상 계약", "키 지급"],
    },
    {
      label: "보류",
      title: "전송한 요청에 답이 오지 않는다",
      subtitle: "실패로 단정하지 않는다",
      diagram: trace([["시도 ID", "기록 확인"], ["멱등성 키", "같은 작업"], ["외부 결과", "대조"], ["재전송", "일단 보류"]]),
      takeaway: "**멱등성 키**로 같은 작업인지 확인한다",
      narration: "시도 ID와 멱등성 키를 써서 외부 결과를 대조한다. 이미 처리했을 수 있으므로 확인할 때까지 재전송을 보류한다.",
      mentions: ["시도 ID", "멱등성 키", "외부 결과", "재전송"],
    },
  ],
};
