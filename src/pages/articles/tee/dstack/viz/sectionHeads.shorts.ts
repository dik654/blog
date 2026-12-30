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

export const DEPLOYMENT: ShortExplainerSpec = {
  id: "te13-sdeployment",
  tag: "배포 명세",
  question: "같은 이름의 급여 앱을 어떻게 구별할까?",
  scenes: [
    {
      label: "실행 설정",
      title: "급여 앱의 실행 방법부터 찾는다",
      subtitle: "운영자가 준비한 파일을 연다",
      diagram: trace([["급여 앱", "배포 준비"], ["Compose 파일", "실행 설정"], ["이미지 이름", "payroll"]]),
      takeaway: "**Compose 파일**에서 실행할 이미지를 찾는다",
      narration: "급여 앱의 Compose 파일에는 컨테이너를 실행할 설정이 있다. 여기 적힌 이미지 이름은 payroll이다.",
      mentions: ["급여 앱", "Compose 파일", "이미지 이름"],
    },
    {
      label: "내용 비교",
      title: "이름이 같은 두 버전을 대조한다",
      subtitle: "설명을 위해 요약값을 가와 나로 줄여 썼다",
      diagram: trace([["이전 버전", "요약값 가"], ["새 버전", "요약값 나"], ["판정", "내용이 다름"]]),
      takeaway: "**새 버전**의 요약값이 달라지면 다시 확인한다",
      narration: "이전 버전의 요약값은 가, 새 버전의 요약값은 나다. 두 값이 다르므로 같은 앱으로 승인했던 판정을 그대로 적용할 수 없다.",
      mentions: ["이전 버전", "새 버전", "판정"],
    },
    {
      label: "배포 기준",
      title: "검토를 마친 새 버전을 기록한다",
      subtitle: "이 예에서는 새 버전을 허용했다",
      diagram: trace([["실행 설정", "형식 통일"], ["선택한 버전", "요약값 나"], ["운영 정책", "버전 3"], ["배포 명세", "대조할 기준"]]),
      takeaway: "실제로 시작한 앱을 **배포 명세**와 대조한다",
      narration: "실행 설정을 같은 형식으로 정리한다. 선택한 버전의 요약값 나와 운영 정책 버전 3을 배포 명세에 기록한다.",
      mentions: ["실행 설정", "선택한 버전", "운영 정책", "배포 명세"],
    },
  ],
};

export const REQUEST: ShortExplainerSpec = {
  id: "te13-srequest",
  tag: "실행 기록",
  question: "지금 접속한 곳이 급여 앱을 올린 서버일까?",
  scenes: [
    {
      label: "부팅",
      title: "가상 머신 2번에서 나온 보고서를 읽는다",
      subtitle: "서버를 교체한 뒤 처음 확인한다",
      diagram: trace([["가상 머신", "2번 부팅"], ["TDX 보고서", "측정값"], ["사건 기록", "시작 순서"], ["대조 결과", "기준 충족"]]),
      takeaway: "**사건 기록**과 측정값이 서로 맞는지 확인한다",
      narration: "가상 머신 2번이 시작됐다. TDX 보고서의 측정값과 운영체제가 남긴 사건 기록을 함께 살핀다. 이 예에서 대조 결과는 배포 기준에 맞는다.",
      mentions: ["가상 머신", "TDX 보고서", "사건 기록", "대조 결과"],
    },
    {
      label: "시점",
      title: "요청 17번에 응답한 자료인지 확인한다",
      subtitle: "지난 요청은 16번이었다",
      diagram: trace([["이번 요청", "17번"], ["증명 자료", "응답 확인"], ["키 관리 서비스", "조건 검토"], ["저장용 키", "발급 허용"]]),
      takeaway: "**이번 요청**의 자료여야 키를 받을 수 있다",
      narration: "키 관리 서비스는 증명 자료가 이번 요청에 대한 응답인지 확인한다. 17번에 해당하고 다른 조건도 모두 맞아 저장용 키를 허용했다. 번호는 요청을 구별하기 위한 예시다.",
      mentions: ["이번 요청", "증명 자료", "키 관리 서비스", "저장용 키"],
    },
    {
      label: "접속",
      title: "게이트웨이를 거쳐 급여 앱에 접속한다",
      subtitle: "사용자가 입력한 주소는 바뀌지 않았다",
      diagram: trace([["게이트웨이", "연결 전달"], ["인증서", "공개키 확인"], ["증명 자료", "같은 키 확인"], ["급여 앱", "연결 확인"]]),
      takeaway: "**인증서**의 공개키가 증명한 키와 맞아야 한다",
      narration: "게이트웨이가 연결을 전달한다. 사용자는 인증서의 공개키가 증명 자료에 연결된 키와 같은지 확인해 어느 급여 앱에 접속했는지 살핀다.",
      mentions: ["게이트웨이", "인증서", "증명 자료", "급여 앱"],
    },
  ],
};

export const RECEIPT: ShortExplainerSpec = {
  id: "te13-sreceipt",
  tag: "지급 기록",
  question: "17번 요청은 어디까지 처리됐을까?",
  scenes: [
    {
      label: "버전",
      title: "이미지 내용이 달라진 경우를 시험한다",
      subtitle: "승인한 요약값은 나다",
      diagram: trace([["배포 명세", "요약값 나"], ["실제 이미지", "요약값 가"], ["키 지급", "거절"], ["거절 사유", "버전 불일치"]]),
      takeaway: "**실제 이미지**가 바뀌면 확인한 차이를 남긴다",
      narration: "배포 명세에 적힌 요약값은 나인데 실제 이미지에서는 가가 나왔다. 키 지급을 거절하고 어떤 값이 달랐는지 거절 사유에 적는다.",
      mentions: ["배포 명세", "실제 이미지", "키 지급", "거절 사유"],
    },
    {
      label: "시점",
      title: "이번에는 지난 보고서가 도착했다",
      subtitle: "이미지는 승인한 버전으로 맞췄다",
      diagram: trace([["이번 요청", "17번"], ["지난 보고서", "16번 응답"], ["키 지급", "보류"]]),
      takeaway: "**지난 보고서**로 지금 상태를 판단할 수 없다",
      narration: "이번 요청은 17번이다. 16번에 대한 지난 보고서로는 이번에 허용 기준을 충족했는지 확인할 수 없어 키 지급을 보류한다.",
      mentions: ["이번 요청", "지난 보고서", "키 지급"],
    },
    {
      label: "수신",
      title: "조건을 모두 확인하고 키를 보냈다",
      subtitle: "보낸 직후 가상 머신이 멈췄다",
      diagram: trace([["요청 번호", "17번"], ["발급 기록", "세대 e1"], ["수신 기록", "미확인"], ["처리 재개", "대조 후 결정"]]),
      takeaway: "**수신 기록**을 대조하고 재개할 지점을 정한다",
      narration: "요청 번호 17번으로 찾은 발급 기록에는 세대 e1이 남아 있다. 앱의 수신 기록을 확인할 때까지 처리 재개를 미룬다.",
      mentions: ["요청 번호", "발급 기록", "수신 기록", "처리 재개"],
    },
  ],
};
