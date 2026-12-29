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

export const SCOPE: ShortExplainerSpec = {
  id: "te02-sscope",
  tag: "목표별 범위",
  question: "호스트도 믿어야 할까?",
  scenes: [
    {
      label: "기밀성",
      title: "키를 누가 볼 수 있는지 살핀다",
      subtitle: "급여 계산용 기밀 가상 머신",
      diagram: trace([["급여 키", "비공개"], ["CPU 보안 회로", "신뢰"], ["TEE 모듈", "신뢰"], ["호스트", "평문 접근 제한"]]),
      takeaway: "이 설계에서는 **호스트**가 전용 메모리의 평문을 직접 읽지 못한다",
      narration: "급여 키를 비밀로 지키려면 CPU 보안 회로와 TEE 모듈이 제대로 작동해야 한다. 호스트가 전용 메모리의 평문을 직접 읽지 못하도록 설계한 예다.",
      mentions: ["급여 키", "CPU 보안 회로", "TEE 모듈", "호스트"],
    },
    {
      label: "입력",
      title: "공유 입출력의 내용도 살핀다",
      subtitle: "같은 기밀 가상 머신",
      diagram: trace([["호스트", "입출력 제공"], ["공유 입력", "해석 필요"], ["무결성", "별도 확인"]]),
      takeaway: "**공유 입력**을 해석할 때 호스트의 영향도 따진다",
      narration: "호스트가 제공한 공유 입력을 읽는다. 키를 비밀로 지켰어도 이 입력의 무결성은 따로 확인한다.",
      mentions: ["호스트", "공유 입력", "무결성"],
    },
    {
      label: "가용성",
      title: "계산에 필요한 시간이 주어지지 않는다",
      subtitle: "호스트가 실행을 멈춘 경우",
      diagram: trace([["호스트", "실행 시간 중단"], ["가상 머신", "작업 중단"], ["가용성", "유지 실패"]]),
      takeaway: "**가용성**을 따질 때는 실행 시간을 주는 쪽도 중요하다",
      narration: "호스트가 실행 시간을 주지 않으면 가상 머신에서 진행 중이던 계산이 멈춘다. 이 경우 서비스 가용성은 유지할 수 없다.",
      mentions: ["호스트", "가상 머신", "가용성"],
    },
  ],
};

export const RELEASE: ShortExplainerSpec = {
  id: "te02-srelease",
  tag: "배포 전 시험",
  question: "판정이 어긋나면 어떻게 할까?",
  scenes: [
    {
      label: "정상",
      title: "같은 기록으로 두 구성을 시험한다",
      subtitle: "초기값과 해시 뱅크도 같게 둔다",
      diagram: trace([["정상 기록", "승인한 항목"], ["기존 구성", "수락"], ["후보 구성", "수락"], ["사유 코드", "둘 다 남김"]]),
      takeaway: "**정상 기록**이 같은 판정을 받는지 비교한다",
      narration: "모든 기준을 충족한 정상 기록으로 시험한다. 기존 구성과 후보 구성은 모두 수락했다. 판정마다 사유 코드를 기록한다.",
      mentions: ["정상 기록", "기존 구성", "후보 구성", "사유 코드"],
    },
    {
      label: "누락",
      title: "측정한 항목이 로그에서 빠졌다",
      subtitle: "서명과 일회용 값은 정상이다",
      diagram: trace([["입력 로그", "항목 누락"], ["재계산", "PCR 불일치"], ["예상 판정", "거부"], ["사유 코드", "불일치 기록"]]),
      takeaway: "**재계산** 결과가 다르면 거부한다",
      narration: "입력 로그에서 항목이 빠져 재계산 결과가 서명된 PCR 값과 다르다. 예상 판정은 거부이고 사유 코드에는 불일치를 남긴다.",
      mentions: ["입력 로그", "재계산", "예상 판정", "사유 코드"],
    },
    {
      label: "철회",
      title: "버전이 낡아 승인을 철회한 경우다",
      subtitle: "이번에는 누적값이 일치한다",
      diagram: trace([["옛 이미지", "승인 철회"], ["재계산", "PCR 일치"], ["기준 대조", "철회 확인"], ["예상 판정", "거부"]]),
      takeaway: "**기준 대조**에서 철회를 확인한다",
      narration: "옛 이미지의 기록과 재계산 결과는 일치한다. 하지만 기준 대조에서 승인 철회가 확인돼 예상 판정은 거부다.",
      mentions: ["옛 이미지", "재계산", "기준 대조", "예상 판정"],
    },
  ],
};
