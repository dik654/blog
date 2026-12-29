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
    zoom: { path: ["2권 장치", "4장 ARM"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "te11",
  tag: "영역 분리",
  question: "G1은 언제 렐름 소유가 될까?",
  scenes: [
    {
      label: "급여 업무",
      title: "급여 가상 머신을 렐름에서 실행한다",
      subtitle: "Arm CCA로 메모리를 구별한다",
      diagram: trace([["처리 경계", "급여 업무"], ["호스트", "자원 관리"], ["렐름", "기밀 게스트"], ["전용 메모리", "호스트 접근 제한"]]),
      takeaway: "**호스트**가 자원을 관리해도 전용 메모리의 내용은 읽지 못한다",
      narration: "앞에서 살핀 처리 경계를 급여 업무 전체에 적용한다. 호스트는 자원을 관리하고 렐름은 게스트를 실행한다. 전용 메모리는 게스트를 위해 보호한다.",
      mentions: ["처리 경계", "호스트", "렐름", "전용 메모리"],
    },
    {
      label: "호출",
      title: "요청 방향에 따라 인터페이스가 달라진다",
      subtitle: "생성과 증명 요청을 비교한다",
      diagram: trace([["호스트", "생성 요청"], ["RMI", "관리 호출"], ["RMM", "상태 중재"], ["렐름", "증명 요청"], ["RSI", "서비스 호출"]]),
      takeaway: "관리 요청은 **RMI**로, 서비스 요청은 RSI로 보낸다",
      narration: "호스트가 RMI로 생성을 요청하면 RMM이 상태 변화를 중재한다. 이후 렐름은 RSI로 증명을 요청한다.",
      mentions: ["호스트", "RMI", "RMM", "렐름", "RSI"],
    },
    {
      label: "위임",
      title: "G1은 전용으로 쓰고 G2는 공유한다",
      subtitle: "두 메모리 단위의 쓰임새가 다르다",
      diagram: trace([["G1", "기존 접근 정리"], ["위임", "렐름 소유"], ["호스트 읽기", "거부"], ["G2", "공유 버퍼"], ["입력", "다시 검사"]]),
      takeaway: "**G2**의 값은 호스트도 쓸 수 있어 다시 검사한다",
      narration: "G1의 기존 접근을 정리하고 위임을 끝내면 호스트 읽기는 거부된다. 공유한 G2에서 가져온 입력은 사용하기 전에 검사한다.",
      mentions: ["G1", "위임", "호스트 읽기", "G2", "입력"],
    },
    {
      label: "토큰",
      title: "두 서명이 맞아도 이번 요청인지 본다",
      subtitle: "확인값이 다른 경우",
      diagram: trace([["렐름 토큰", "서명 유효"], ["플랫폼 토큰", "서명 유효"], ["확인값", "요청과 다름"], ["키 지급", "0회"]]),
      takeaway: "**확인값**이 맞지 않으면 급여 키를 주지 않는다",
      narration: "렐름 토큰과 플랫폼 토큰의 서명은 모두 맞는다. 확인값은 이번 요청과 달라 키 지급은 0회다.",
      mentions: ["렐름 토큰", "플랫폼 토큰", "확인값", "키 지급"],
    },
    {
      label: "버전",
      title: "모니터를 업데이트한 뒤 다시 확인한다",
      subtitle: "기준 명세와 버전이 다르다",
      diagram: trace([["기준 명세", "허용 버전"], ["RMM", "버전 불일치"], ["시험 배포", "중단"], ["분리한 환경", "이전 구성 복구"]]),
      takeaway: "**시험 배포** 단계에서 모니터 버전의 차이를 확인한다",
      narration: "기준 명세에 적힌 버전과 RMM 버전이 달라 시험 배포를 중단한다. 분리한 환경을 이전에 확인한 구성으로 되돌린다.",
      mentions: ["기준 명세", "RMM", "시험 배포", "분리한 환경"],
    },
  ],
};
