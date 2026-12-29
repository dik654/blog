// 장면 1 block-program, 장면 2 launch-and-autotune, 장면 3 jit-specialization, 장면 4 compiler-pipeline, 장면 5 tradeoff, 장면 6 evidence
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const points = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

function draw(cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "slot" + i, x: C[points[i][0]], y: R[points[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })),
  };
}

const zoom = { path: ["2권 GPU 실행", "데이터 이동", "마지막 묶음"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp28-main", tag: "마지막 묶음", question: "원소 98,432개를 묶음으로 처리하면 누가 마지막 128개를 맡을까?",
  scenes: [
    {
      label: "묶음", title: "마지막 묶음은 98,304번부터다", subtitle: "1,024개씩 몇 묶음일까?",
      diagram: { ...draw([["입력 배열", "98,432개"], ["올림", "96.125 → 97"], ["마지막", "98,304번부터"], ["마스크", "128개만 참"]]), zoom },
      takeaway: "마스크가 거짓인 896자리를 건너뛴다",
      narration: "1,024로 나눠 올림하면 97묶음이다. 마지막 묶음에서 실제 값은 128개다. 마스크로 나머지 896자리를 거른다.",
      mentions: ["올림", "마지막", "마스크"],
    },
    {
      label: "배정", title: "워프당 2,048개를 맡는다", subtitle: "스레드마다 누산값이 몇 개일까?",
      diagram: { ...draw([["입력 배열", "128 × 128칸"], ["출력", "16,384개"], ["워프당", "2048개"], ["스레드당", "64개"]]), zoom },
      takeaway: "스레드당 누산값 64개가 필요하다",
      narration: "출력 16,384개를 워프 여덟 개에 나눈다. 한 워프의 32개 스레드가 2,048개를 나누면 스레드당 64개다.",
      mentions: ["출력", "16,384개", "스레드당", "64개"],
    },
    {
      label: "캐시", title: "평가 12건에 컴파일은 몇 번일까", subtitle: "평가마다 코드를 새로 만들까?",
      diagram: { ...draw([["입력 배열", "두 가지 모양"], ["후보", "여섯 개씩"], ["평가", "총 12건"], ["컴파일", "6회 또는 12회"]]), zoom },
      takeaway: "컴파일은 캐시 키에 달렸다",
      narration: "각 모양에서 후보 여섯 개씩 시험한다. 두 모양의 키가 모두 일치하면 첫 여섯 번만 컴파일하고, 모두 다르면 열두 번 한다.",
      mentions: ["후보", "여섯 개씩", "컴파일"],
    },
    {
      label: "변환", title: "FP32 값 네 개는 128비트다", subtitle: "누가 어느 값을 맡을까?",
      diagram: { ...draw([["입력 배열", "연속한 주소"], ["배치", "한 스레드에 4개"], ["FP32", "4 × 32비트"], ["벡터화", "한 번에 읽기"]]), zoom },
      takeaway: "벡터화에는 정렬 조건이 따른다",
      narration: "한 스레드에 연속된 값 네 개를 배치한다. 주소가 잘 정렬되는 등 조건이 맞으면 벡터화로 128비트를 한 번에 읽는다.",
      mentions: ["배치", "벡터화"],
    },
    {
      label: "선택", title: "CUDA로 워프마다 값을 모은다", subtitle: "소프트맥스를 어떻게 구현할까?",
      diagram: { ...draw([["입력 배열", "한 행"], ["트라이튼", "블록 연산"], ["CUDA", "부분합 직접 처리"], ["비교", "같은 GPU와 크기"]]), zoom },
      takeaway: "비교할 조건부터 맞춘다",
      narration: "트라이튼에서 한 행을 묶어 최댓값과 지수, 합을 구한다. 같은 GPU와 크기로 실행 시간을 비교한다. 개발 비용과 직접 제어할 범위도 따진다.",
      mentions: ["한 행", "트라이튼", "비교", "같은 GPU와 크기"],
    },
    {
      label: "근거", title: "공식 예제에서 마지막 묶음을 본다", subtitle: "어느 설명이 지금도 맞을까?",
      diagram: { ...draw([["입력 배열", "블록 연산"], ["2019년", "타일 중심 설계"], ["공식 예제", "벡터 덧셈"], ["고정 판본", "19a5c66"]]), zoom },
      takeaway: "고정 판본으로 변환 순서를 확인한다",
      narration: "2019년 논문에서 타일로 계산을 표현하는 설계를 확인한다. 고정 판본에서 캐시 키와 변환 순서를 읽고 설치한 버전과 대조한다.",
      mentions: ["2019년", "고정 판본"],
    },
  ],
};
