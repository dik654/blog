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
    zoom: { path: ["2권 장치", "4장 ARM"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "te10",
  tag: "요청 처리",
  question: "급여 토큰을 만들어도 될까?",
  scenes: [
    {
      label: "연결",
      title: "일반 영역의 앱이 토큰 계산을 요청한다",
      subtitle: "OP-TEE에서 처리하는 예",
      diagram: trace([["앱 요청", "급여 토큰"], ["TA UUID", "실행할 앱"], ["세션", "대상 확인"], ["호출", "명령 전달"]]),
      takeaway: "**세션**에서 클라이언트와 대상 앱을 확인한다",
      narration: "앱 요청의 목적은 급여 토큰 계산이다. TA UUID로 대상 앱을 정하고 세션을 연 뒤 호출할 명령을 보낸다.",
      mentions: ["앱 요청", "TA UUID", "세션", "호출"],
    },
    {
      label: "전달",
      title: "요청이 보안 영역에 도착한다",
      subtitle: "전달과 업무 권한을 구별한다",
      diagram: trace([["드라이버", "요청 전달"], ["SMC", "영역 전환"], ["코어", "공유 인수 검사"], ["사용자 TA", "명령 처리"]]),
      takeaway: "**SMC**가 성공해도 업무 권한은 따로 확인한다",
      narration: "드라이버와 SMC를 통해 요청이 보안 영역에 도착한다. 코어가 공유 인수를 검사하고 사용자 TA가 허용된 명령을 처리하는 예다.",
      mentions: ["드라이버", "SMC", "코어", "사용자 TA"],
    },
    {
      label: "거부",
      title: "출력 전용 버퍼가 입력으로 표시됐다",
      subtitle: "다른 세 조건은 맞다고 가정한다",
      diagram: trace([["세션 S", "1"], ["명령 C", "1"], ["메모리 M", "0"], ["키 권한 K", "1"], ["결과 A", "0"]]),
      takeaway: "**메모리 M**이 0이라 결과를 반영하지 않는다",
      narration: "세션 S와 명령 C는 1이다. 메모리 M이 0이므로 키 권한 K가 1이어도 결과 A는 0이다.",
      mentions: ["세션 S", "명령 C", "메모리 M", "키 권한 K", "결과 A"],
    },
    {
      label: "저장",
      title: "허용한 요청을 저장하다 전원이 꺼졌다",
      subtitle: "재시작 뒤 두 객체가 섞였는지 확인한다",
      diagram: trace([["쓰기 허용", "네 조건 충족"], ["전원 차단", "기록 대조"], ["저장 결과", "이전 또는 새것"], ["처리 경계", "중복 반영 금지"]]),
      takeaway: "**저장 결과**는 이전 객체와 새 객체 중 하나여야 한다",
      narration: "쓰기 허용 뒤 전원 차단이 일어났다. 저장 결과가 한 객체 전체인지 확인한다. 처리 경계에서 작업 기록을 대조해 중복을 막는다.",
      mentions: ["쓰기 허용", "전원 차단", "저장 결과", "처리 경계"],
    },
  ],
};
