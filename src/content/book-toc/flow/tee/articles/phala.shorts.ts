// 장면 1 overview, 장면 2 execution-boundary, 장면 3 identity-key, 장면 4 release-gate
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
    zoom: { path: ["3권 서비스", "6장 실행"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "te15",
  tag: "외부 연산",
  question: "급여 요청은 어디까지 처리됐을까?",
  scenes: [
    {
      label: "등록",
      title: "급여를 계산할 작업자를 확인한다",
      subtitle: "2024년의 Phala 구조를 따른다",
      diagram: trace([["계약 실행", "급여 사례"], ["작업자", "W1"], ["증명 보고서", "측정값 확인"], ["등록부", "신원 기록"]]),
      takeaway: "**등록부**로 작업자의 신원을 확인한다",
      narration: "급여 계약 실행을 맡을 작업자 이름은 W1이다. 증명 보고서와 측정값을 확인해 등록부에 신원을 올려도 아직 키를 받은 것은 아니다.",
      mentions: ["계약 실행", "작업자", "증명 보고서", "등록부"],
    },
    {
      label: "호출",
      title: "체인에 남은 요청을 한 번 실행한다",
      subtitle: "허용된 범위의 키를 받은 뒤다",
      diagram: trace([["게이트키퍼", "키 지급"], ["요청자", "서명"], ["체인", "암호문 기록"], ["일회용 번호", "처음 사용"], ["작업자", "실행 한 번"]]),
      takeaway: "**일회용 번호**로 이전에 쓴 요청을 구별한다",
      narration: "게이트키퍼가 키를 준다. 요청자가 서명한 암호문과 일회용 번호를 체인에 기록한다. 작업자는 서명과 대상, 번호와 암호문을 확인해 한 번 실행한다.",
      mentions: ["게이트키퍼", "요청자", "체인", "일회용 번호", "작업자"],
    },
    {
      label: "용도",
      title: "급여 계약 안에서도 키를 나눈다",
      subtitle: "작업자와 계약을 그대로 둔다",
      diagram: trace([["작업자 W1", "급여 계약"], ["상태 저장", "키 A"], ["통신 채널", "키 C"]]),
      takeaway: "**통신 채널**에 쓰는 키와 상태를 저장할 키는 다르다",
      narration: "작업자 W1이 같은 급여 계약을 실행해도 상태 저장에는 키 A를 쓰고 통신 채널에는 키 C를 쓴다. 이름은 예시다.",
      mentions: ["작업자 W1", "상태 저장", "통신 채널"],
    },
    {
      label: "대조",
      title: "외부 요청에 응답이 오지 않았다",
      subtitle: "체인 밖에서 처리한 결과가 필요하다",
      diagram: trace([["상태 루트", "확정"], ["HTTP 요청", "전송"], ["응답", "시간 초과"], ["처리 결과", "미확인"]]),
      takeaway: "**처리 결과**를 모르면 재전송을 보류하고 기록을 대조한다",
      narration: "상태 루트를 확정한 뒤 HTTP 요청을 보냈다. 응답이 오지 않아 외부 처리 결과는 아직 모른다. 같은 작업을 다시 보내기 전에 기록부터 살핀다.",
      mentions: ["상태 루트", "HTTP 요청", "응답", "처리 결과"],
    },
  ],
};
