// 장면 1 overview, 장면 2 architecture, 장면 3 memory-lifecycle, 장면 4 measurement-attestation, 장면 5 release-gate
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
    zoom: { path: ["2권 장치", "3장 격리"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "te07",
  tag: "인클레이브",
  question: "급여 계산을 어디서 할까?",
  scenes: [
    {
      label: "분리",
      title: "급여 프로그램에서 두 일만 안으로 옮긴다",
      subtitle: "인텔 SGX로 일부를 격리한 예",
      diagram: trace([["프로그램", "급여 처리"], ["호스트", "입출력 담당"], ["인클레이브", "계산과 키 관리"], ["운영체제", "실행 순서 관리"]]),
      takeaway: "**인클레이브**에서 급여를 계산하고 키를 다룬다",
      narration: "급여 프로그램에서 호스트는 입출력을 맡는다. 인클레이브 안에 급여 계산과 키 관리만 두고 운영체제에는 실행 순서를 맡긴다.",
      mentions: ["프로그램", "호스트", "인클레이브", "운영체제"],
    },
    {
      label: "접근",
      title: "운영체제가 메모리 한 쪽을 배정한다",
      subtitle: "EPC 페이지 4KB의 예",
      diagram: trace([["운영체제", "페이지 관리"], ["EPC", "전용 메모리"], ["CPU", "소유자 확인"], ["접근 권한", "별도 확인"]]),
      takeaway: "페이지를 배정해도 **접근 권한**이 저절로 생기지 않는다",
      narration: "운영체제가 전용 메모리인 EPC의 페이지를 관리한다. CPU가 이 페이지의 소유자와 종류, 접근 권한을 확인한다.",
      mentions: ["운영체제", "EPC", "CPU", "접근 권한"],
    },
    {
      label: "재시작",
      title: "출력을 복사하다가 멈췄다",
      subtitle: "작업 번호 7의 기록이 남은 경우",
      diagram: trace([["요청 7", "상태 확정 1회"], ["출력 복사", "중단"], ["재시작", "작업 기록 대조"], ["확정 횟수", "1회 유지"]]),
      takeaway: "**재시작**해도 같은 계산을 두 번 반영하지 않는다",
      narration: "요청 7을 한 번 반영한 뒤 출력 복사 중에 멈췄다. 재시작할 때 기록으로 완료를 확인하니 확정 횟수는 1회 그대로다.",
      mentions: ["요청 7", "출력 복사", "재시작", "확정 횟수"],
    },
    {
      label: "증명",
      title: "예전 보고서는 이번 요청에 맞지 않는다",
      subtitle: "서명과 보조 자료가 유효한 경우",
      diagram: trace([["초기 측정값", "일치"], ["보고서 서명", "유효"], ["일회용 값", "불일치"], ["키 지급", "0회"]]),
      takeaway: "**일회용 값**으로 이번 요청에 대한 보고서인지 확인한다",
      narration: "초기 측정값과 보고서 서명은 맞는다. 그런데 일회용 값이 이번 요청과 달라 키 지급은 0회다.",
      mentions: ["초기 측정값", "보고서 서명", "일회용 값", "키 지급"],
    },
    {
      label: "용량",
      title: "전용 메모리가 부족해 처리가 늦어졌다",
      subtitle: "기밀성과 가용성을 따로 기록한다",
      diagram: trace([["EPC 부족", "페이지 교체"], ["처리 시간", "p99 지연"], ["가용성", "목표 미달"], ["격리한 부분", "평문 노출 없음"]]),
      takeaway: "**격리한 부분**의 평문을 지켰어도 처리 지연은 남는다",
      narration: "EPC 부족으로 페이지를 자주 교체해 처리 시간이 늘었다. 가용성 목표는 놓쳤지만 격리한 부분의 평문은 노출되지 않은 예다.",
      mentions: ["EPC 부족", "처리 시간", "가용성", "격리한 부분"],
    },
  ],
};
