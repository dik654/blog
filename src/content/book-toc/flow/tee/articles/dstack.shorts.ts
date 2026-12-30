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
    zoom: { path: ["3권 서비스", "5장 배포"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "te13",
  tag: "앱 배포",
  question: "급여 앱을 새 서버로 옮길 때 무엇을 확인할까?",
  scenes: [
    {
      label: "명세",
      title: "옮길 앱의 버전을 먼저 고정한다",
      subtitle: "같은 이름으로 여러 버전을 올릴 수 있다",
      diagram: trace([["급여 앱", "이전 대상"], ["설정 파일", "실행 방법"], ["이미지", "요약값"], ["배포 명세", "비교 기준"]]),
      takeaway: "**배포 명세**에 실행할 버전과 설정을 남긴다",
      narration: "급여 앱을 새 서버로 옮긴다. 설정 파일에서 실행 방법을 읽고 이미지의 요약값을 확인한다. 두 가지를 배포 명세에 적어 둔다.",
      mentions: ["급여 앱", "설정 파일", "이미지", "배포 명세"],
    },
    {
      label: "실행",
      title: "새 서버에서 어떤 앱을 실행했을까?",
      subtitle: "허용한 환경과 지금 접속한 곳을 대조한다",
      diagram: trace([["가상 머신", "2번"], ["증명 보고서", "이번 요청"], ["실행 기록", "기준과 일치"], ["연결 상대", "공개키 대조"]]),
      takeaway: "**연결 상대**가 확인한 앱과 같은지 살핀다",
      narration: "가상 머신 2번의 증명 보고서가 이번 요청에 해당하는지 확인한다. 실행 기록과 측정값을 기준에 맞춰 본 뒤 연결 상대의 공개키까지 대조한다.",
      mentions: ["가상 머신", "증명 보고서", "실행 기록", "연결 상대"],
    },
    {
      label: "이전",
      title: "기존 급여 파일을 다시 열 수 있을까?",
      subtitle: "같은 루트 키 아래에서 이전을 허용한 사례다",
      diagram: trace([["가상 머신", "1번에서 2번"], ["앱과 용도", "급여 앱 저장"], ["키 세대", "e1 그대로"], ["저장용 키", "키 A 유지"]]),
      takeaway: "이 예에서 새 서버는 같은 **저장용 키**를 얻는다",
      narration: "두 가상 머신에서 앱과 용도, 키 세대가 같다. 이 예에서는 서버를 바꿔도 저장용 키 A를 다시 얻는다. A는 설명을 위해 붙인 이름이다.",
      mentions: ["가상 머신", "앱과 용도", "키 세대", "저장용 키"],
    },
    {
      label: "기록",
      title: "키를 보낸 직후 서버가 멈췄다",
      subtitle: "같은 요청 번호로 양쪽 기록을 찾는다",
      diagram: trace([["요청 번호", "17번"], ["지급 기록", "키 A 발급"], ["수신 기록", "확인 전"], ["배포 기록", "재개점 보류"]]),
      takeaway: "**지급 기록**만으로 앱이 키를 받았다고 볼 수 없다",
      narration: "요청 번호 17번의 지급 기록은 남았지만 앱의 수신 기록은 찾지 못했다. 배포 기록에 확인한 사실을 남기고 어디서 다시 시작할지 정한다.",
      mentions: ["요청 번호", "지급 기록", "수신 기록", "배포 기록"],
    },
  ],
};
