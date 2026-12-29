// 장면 1 overview, 장면 2 tcb-closure, 장면 3 secure-measured-boot, 장면 4 pcr-log-appraisal, 장면 5 release-gate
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
    zoom: { path: ["1권 신뢰", "1장 경계"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "te02",
  tag: "신뢰 범위",
  question: "급여 키를 맡겨도 될까?",
  scenes: [
    {
      label: "측정 주체",
      title: "급여 파일을 여는 키부터 살핀다",
      subtitle: "기밀 가상 머신에 맡긴 계산",
      diagram: trace([["보호 범위", "급여 키"], ["이미지", "예상값 일치"], ["부팅 펌웨어", "측정 담당"], ["증명 모듈", "서명 담당"]]),
      takeaway: "**부팅 펌웨어**와 증명 키를 다루는 모듈까지 확인한다",
      narration: "보호 범위에 급여 키를 넣었다. 이미지 해시값이 예상과 같아도 그 값을 계산한 부팅 펌웨어와 보고서에 서명한 증명 모듈을 믿을 수 있어야 한다.",
      mentions: ["보호 범위", "이미지", "부팅 펌웨어", "증명 모듈"],
    },
    {
      label: "목표",
      title: "키를 지켜도 계산은 멈출 수 있다",
      subtitle: "호스트를 믿지 않는 예",
      diagram: trace([["호스트", "실행 중단"], ["급여 키", "평문 비공개"], ["급여 계산", "중단"], ["가용성", "호스트에 의존"]]),
      takeaway: "**가용성**까지 따지면 신뢰할 대상이 달라진다",
      narration: "호스트가 실행을 멈춰도 급여 키는 드러나지 않을 수 있다. 하지만 급여 계산도 멈추므로 가용성은 호스트에 의존한다.",
      mentions: ["호스트", "급여 키", "급여 계산", "가용성"],
    },
    {
      label: "부팅",
      title: "허용한 두 부트로더 중 A를 고른다",
      subtitle: "펌웨어를 먼저 측정했다",
      diagram: trace([["보안 부팅", "A와 B 허용"], ["측정 부팅", "A를 기록"], ["로그", "펌웨어 다음 A"], ["누적값", "PCR₂"]]),
      takeaway: "**로그**에 적힌 선택과 순서를 PCR 값에 반영한다",
      narration: "보안 부팅은 A와 B를 모두 허용했다. 측정 부팅 기록을 보니 로그에는 펌웨어 다음에 A가 나온다. 이 순서대로 해시를 계산한 누적값이 PCR₂다.",
      mentions: ["보안 부팅", "측정 부팅", "로그", "누적값"],
    },
    {
      label: "대조",
      title: "새로 승인한 항목이 명세에 빠졌다",
      subtitle: "이전 명세를 그대로 쓴 경우",
      diagram: trace([["보고서 서명", "정상"], ["일회용 값", "이번 요청"], ["재계산", "PCR 일치"], ["기준 명세", "새 항목 없음"], ["판정", "잘못 거부"]]),
      takeaway: "**기준 명세**가 낡으면 정상 업데이트도 거부할 수 있다",
      narration: "보고서 서명과 일회용 값이 맞고 재계산 결과도 같다. 그런데 기준 명세에 새로 승인한 항목이 없어 잘못된 거부 판정이 나왔다.",
      mentions: ["보고서 서명", "일회용 값", "재계산", "기준 명세", "판정"],
    },
    {
      label: "배포",
      title: "검증 결과를 같은 조건에서 비교한다",
      subtitle: "급여 키를 맡기기 전에 남길 기록",
      diagram: trace([["기존 구성", "같은 표본"], ["후보 구성", "같은 표본"], ["오판", "사유 확인"], ["신뢰한 구성", "버전 기록"]]),
      takeaway: "**오판**의 원인을 설명하지 못하면 배포를 멈춘다",
      narration: "기존 구성과 후보 구성으로 같은 표본을 검증한다. 오판의 사유를 확인하고 신뢰한 구성의 버전을 기록한다. 정상 업데이트를 이유 없이 거부하면 배포를 보류한다.",
      mentions: ["기존 구성", "후보 구성", "오판", "신뢰한 구성"],
    },
  ],
};
