// 장면 1 overview, 장면 2 threat-properties, 장면 3 roots-resilience, 장면 4 memory-boot-attestation, 장면 5 release-gate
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
    zoom: { path: ["1권 신뢰", "1장 경계"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "te01",
  tag: "보호 대상",
  question: "급여 키를 언제 내줄까?",
  scenes: [
    {
      label: "급여 계산",
      title: "급여 계산을 기밀 가상 머신에 맡긴다",
      subtitle: "호스트 운영체제를 믿지 않는 경우",
      diagram: trace([["작업 한 건", "급여 계산"], ["기밀 VM", "파일 처리"], ["지킬 정보", "키와 평문"], ["별도 위험", "프로그램 오류"]]),
      takeaway: "급여 파일을 여는 키와 평문이 **지킬 정보**다",
      narration: "회사가 작업 한 건을 기밀 VM에 맡긴다. 지킬 정보는 급여 파일의 키와 평문이다. 프로그램 오류는 별도 위험으로 적는다.",
      mentions: ["작업 한 건", "기밀 VM", "지킬 정보", "별도 위험"],
    },
    {
      label: "최신성",
      title: "예전 증거가 섞이면 키 지급이 멈춘다",
      subtitle: "네 조건 중 하나만 0인 예",
      diagram: trace([["기밀성 C", "1"], ["무결성 I", "1"], ["최신성 F", "0"], ["업무 규칙 P", "1"], ["지급 A", "0"]]),
      takeaway: "**최신성 F**가 0이면 나머지를 통과해도 키를 주지 않는다",
      narration: "기밀성 C와 무결성 I는 1이다. 업무 규칙 P도 만족한다. 하지만 최신성 F가 0이므로 이 네 항목이 모두 필요한 자동 지급 A는 0이다.",
      mentions: ["기밀성 C", "무결성 I", "최신성 F", "업무 규칙 P", "지급 A"],
    },
    {
      label: "부팅",
      title: "서명 확인 뒤의 변화도 살핀다",
      subtitle: "실행 중 변경을 가정한다",
      diagram: trace([["부팅 ROM", "신뢰의 뿌리"], ["펌웨어", "검증 통과"], ["실행 중", "변경 탐지"], ["복구", "정상 이미지"]]),
      takeaway: "부팅을 마친 뒤에도 변경을 탐지하고 **복구**할 방법이 필요하다",
      narration: "부팅 ROM이 펌웨어를 검증했다. 그 뒤 실행 중에 상태가 달라진다면 실패 기록을 남기고 정상 이미지로 복구한다.",
      mentions: ["부팅 ROM", "펌웨어", "실행 중", "복구"],
    },
    {
      label: "지급",
      title: "현재 상태를 검증한 뒤 세션 키를 준다",
      subtitle: "같은 환경과 정책을 기준으로 확인한다",
      diagram: trace([["메모리 보호", "전용 영역"], ["보안 부팅", "실행 허용"], ["원격 증명", "현재 상태 확인"], ["네 조건", "모두 1"], ["세션 키", "채널에 묶어 지급"]]),
      takeaway: "**원격 증명**을 확인한 뒤에도 업무 규칙에 맞아야 키를 준다",
      narration: "메모리 보호가 되는지와 보안 부팅의 허용 여부를 확인한다. 원격 증명과 업무 규칙까지 검사해 네 조건이 다 맞으면 통신 채널에 묶어 세션 키를 준다.",
      mentions: ["메모리 보호", "보안 부팅", "원격 증명", "네 조건", "세션 키"],
    },
    {
      label: "도입",
      title: "호스트가 멈췄을 때 두 결과를 남긴다",
      subtitle: "키 지급과 가용성을 따로 기록한다",
      diagram: trace([["호스트 정지", "계산 중단"], ["키 지급", "0건"], ["가용성", "실패"], ["보호 범위", "비밀은 유지"]]),
      takeaway: "**보호 범위**를 정할 때 키를 지킨 일과 서비스를 마친 일을 나눈다",
      narration: "호스트 정지 상황에서는 키 지급 건수가 0이어도 가용성에는 문제가 있다. 보호 범위를 기록할 때 두 결과를 함께 남긴다.",
      mentions: ["호스트 정지", "키 지급", "가용성", "보호 범위"],
    },
  ],
};
