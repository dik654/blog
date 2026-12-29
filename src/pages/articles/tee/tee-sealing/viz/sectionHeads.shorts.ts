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

export const SEAL: ShortExplainerSpec = {
  id: "te05-sseal",
  tag: "봉인과 복구",
  question: "재부팅 뒤 무엇이 남을까?",
  scenes: [
    {
      label: "준비",
      title: "급여 서명 키를 보호할 범위를 정한다",
      subtitle: "같은 플랫폼의 빌드 v1을 허용한다",
      diagram: trace([["실행 환경", "v1 인클레이브"], ["쓸 곳", "급여 서명"], ["자료 형식", "g1"], ["봉인 키", "조건에 맞게 파생"]]),
      takeaway: "**봉인 키**에 프로그램과 용도, 자료 세대를 반영한다",
      narration: "실행 환경은 v1 인클레이브다. 키를 쓸 곳은 급여 서명이고 자료 형식은 g1이다. 이 조건을 반영한 봉인 키를 만든다.",
      mentions: ["실행 환경", "쓸 곳", "자료 형식", "봉인 키"],
    },
    {
      label: "저장",
      title: "서명 키를 봉인해 저장한다",
      subtitle: "프로그램이 끝나도 남길 자료",
      diagram: trace([["급여 서명 키", "암호화"], ["부가 정보", "용도와 세대"], ["인증 태그", "내용과 용도"], ["저장 자료", "한 번에 반영"]]),
      takeaway: "**인증 태그**로 암호문과 부가 정보를 함께 확인할 수 있다",
      narration: "급여 서명 키를 암호화한다. 용도와 세대 같은 부가 정보까지 묶어 인증 태그를 만들고 저장 자료를 한꺼번에 기록한다.",
      mentions: ["급여 서명 키", "부가 정보", "인증 태그", "저장 자료"],
    },
    {
      label: "읽기",
      title: "재부팅 뒤 같은 조건으로 요청한다",
      subtitle: "허용한 버전과 최신 자료인 경우",
      diagram: trace([["빌드 v1", "같은 측정값"], ["봉인 키", "같은 값"], ["정책과 태그", "검사 통과"], ["서명 작업", "필요할 때만"]]),
      takeaway: "**정책과 태그**를 검증한 뒤 서명에 필요한 동안만 평문을 쓴다",
      narration: "빌드 v1이 같은 조건으로 봉인 키를 다시 얻는다. 정책과 태그 검사를 통과하면 서명 작업에 필요한 동안만 평문을 쓴다.",
      mentions: ["빌드 v1", "봉인 키", "정책과 태그", "서명 작업"],
    },
  ],
};

export const RECOVER: ShortExplainerSpec = {
  id: "te05-srecover",
  tag: "이전 시험",
  question: "어느 자료를 남겨야 할까?",
  scenes: [
    {
      label: "시작",
      title: "이전 작업의 출발점을 기록한다",
      subtitle: "원본을 열어도 되는지 먼저 검사한다",
      diagram: trace([["기존 자료", "g1 완전"], ["검증", "정책과 태그"], ["이전 시도", "기록"], ["새 자료", "g2 예정"]]),
      takeaway: "**이전 시도**를 기록해 어디서 멈췄는지 살핀다",
      narration: "기존 자료 g1의 정책과 태그 검증을 마치면 이전 시도를 기록하고 새 자료 g2를 준비한다.",
      mentions: ["기존 자료", "검증", "이전 시도", "새 자료"],
    },
    {
      label: "중단",
      title: "쓰기 도중 프로그램이 멈춘다",
      subtitle: "새 자료는 아직 불완전하다",
      diagram: trace([["기존 자료", "g1 완전"], ["쓰기 중단", "g2 일부"], ["완료 표시", "없음"], ["삭제", "보류"]]),
      takeaway: "**쓰기 중단** 뒤에는 어느 쪽도 바로 지우지 않는다",
      narration: "기존 자료가 온전히 남아 있다. 쓰기 중단 때문에 g2는 일부만 있고 완료 표시도 없다. 어느 세대를 쓸지 확인할 때까지 삭제를 보류한다.",
      mentions: ["기존 자료", "쓰기 중단", "완료 표시", "삭제"],
    },
    {
      label: "대조",
      title: "두 세대를 모두 저장한 경우다",
      subtitle: "기록에 남은 식별값으로 확인한다",
      diagram: trace([["기존 자료", "g1 확인"], ["새 자료", "g2 확인"], ["작업 기록", "시도와 완료"], ["복구 판단", "쓸 세대 확인"]]),
      takeaway: "**작업 기록**으로 어느 세대가 최종 상태인지 확인한다",
      narration: "기존 자료와 새 자료가 모두 남았다. 어느 세대를 쓸지 복구 판단을 내리려면 작업 기록에 남은 작업 시작과 완료 여부를 대조한다.",
      mentions: ["기존 자료", "새 자료", "작업 기록", "복구 판단"],
    },
  ],
};
