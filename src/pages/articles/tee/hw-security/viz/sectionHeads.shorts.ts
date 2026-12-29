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

export const RULE: ShortExplainerSpec = {
  id: "te01-srule",
  tag: "네 조건",
  question: "한 조건을 모르면 줄까?",
  scenes: [
    {
      label: "기준",
      title: "네 조건이 모두 1이다",
      subtitle: "같은 요청과 정책으로 판정한다",
      diagram: trace([["기밀성", "1"], ["무결성", "1"], ["최신성", "1"], ["업무 규칙", "1"], ["자동 지급", "1"]]),
      takeaway: "**자동 지급**은 네 조건을 전부 확인했을 때만 허용한다",
      narration: "기밀성과 무결성이 모두 1이다. 최신성까지 확인하고 업무 규칙을 만족하면 자동 지급 조건이 모두 맞는다.",
      mentions: ["기밀성", "무결성", "최신성", "업무 규칙", "자동 지급"],
    },
    {
      label: "예전 증거",
      title: "이번 요청에 해당하는지 확인한다",
      subtitle: "나머지 세 조건은 그대로다",
      diagram: trace([["요청", "이번 일회용 값"], ["증거", "예전 값"], ["최신성", "0"], ["자동 지급", "0"]]),
      takeaway: "**최신성**을 통과하지 못하면 키를 주지 않는다",
      narration: "요청에 넣은 일회용 값과 받은 증거가 맞지 않는다. 최신성이 0이므로 자동 지급도 0이다.",
      mentions: ["요청", "증거", "최신성", "자동 지급"],
    },
    {
      label: "판정 불명",
      title: "실행 이미지와 비교할 기준이 없다",
      subtitle: "모르는 값을 1로 세지 않는다",
      diagram: trace([["기준 명세", "없음"], ["무결성", "판정 불명"], ["자동 지급", "0"], ["후속 조치", "거절 또는 검토"]]),
      takeaway: "**무결성**을 확인하지 못해도 자동 지급을 멈춘다",
      narration: "기준 명세가 없어 무결성을 확인할 수 없다. 자동 지급은 0이다. 후속 조치는 거절이나 담당자 검토다.",
      mentions: ["기준 명세", "무결성", "자동 지급", "후속 조치"],
    },
  ],
};

export const TRIAL: ShortExplainerSpec = {
  id: "te01-strial",
  tag: "도입 시험",
  question: "언제 기존 구성으로 돌아갈까?",
  scenes: [
    {
      label: "비교",
      title: "시험 조건을 같게 맞춘다",
      subtitle: "결과를 짝지어 비교할 준비",
      diagram: trace([["실행 이미지", "같은 버전"], ["호스트 펌웨어", "같은 버전"], ["정책 명세", "같은 버전"], ["비교 대상", "기존과 후보"]]),
      takeaway: "**비교 대상** 외의 조건은 같게 둔다",
      narration: "실행 이미지와 호스트 펌웨어, 정책 명세의 버전을 맞춘다. 비교 대상은 현재 쓰는 구성과 새로 제안한 구성이다.",
      mentions: ["실행 이미지", "호스트 펌웨어", "정책 명세", "비교 대상"],
    },
    {
      label: "중단",
      title: "호스트가 실행을 멈춘 상황을 기록한다",
      subtitle: "키를 내주지 않은 예",
      diagram: trace([["급여 계산", "중단"], ["키 지급", "0건"], ["가용성", "실패"], ["복구 시간", "따로 기록"]]),
      takeaway: "**가용성**과 비밀 보호를 별개로 기록한다",
      narration: "급여 계산이 중단됐다. 키 지급 건수는 0이어도 가용성은 실패다. 이때 복구 시간도 따로 기록한다.",
      mentions: ["급여 계산", "키 지급", "가용성", "복구 시간"],
    },
    {
      label: "되돌리기",
      title: "허가 없는 지급이 한 건 나왔다",
      subtitle: "판정이 빨라져도 같은 규칙을 적용한다",
      diagram: trace([["시험 결과", "오승인 1건"], ["증거 요약값", "기록"], ["후보 구성", "도입 중단"], ["기존 구성", "다시 적용"]]),
      takeaway: "**시험 결과**에 오승인이 한 건이라도 있으면 되돌린다",
      narration: "시험 결과에 허가하지 않은 지급이 한 건 보였다. 증거 요약값을 남기고 후보 구성 도입을 멈춘 뒤 기존 구성으로 되돌린다.",
      mentions: ["시험 결과", "증거 요약값", "후보 구성", "기존 구성"],
    },
  ],
};
