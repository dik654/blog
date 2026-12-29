import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const cells2 = [["기준 블록", "메인넷"], ["직접 지정", "값 없음"], ["로컬 저장", "기록 없음"], ["기본값", "출처 확인"], ["루트 C", "승인 기록"], ["응답 지연", "접속점 변경"], ["기준 유지", "C로 재시도"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc21-s2",
  tag: "기준 출처",
  question: "기준값은 어디서 고를까?",
  scenes: [
    {
      label: "기본값",
      title: "설정과 저장 기록을 확인한다",
      subtitle: "저장된 값도 없다고 가정한다.",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "둘 다 없으면 **기본값**을 본다.",
      narration: "직접 지정한 값도 로컬 저장 기록도 없는 메인넷 사례다.",
      mentions: ["메인넷", "직접 지정", "로컬 저장"],
    },
    {
      label: "응답 지연",
      title: "신뢰하기로 한 값을 적는다",
      subtitle: "저장된 값도 없다고 가정한다.",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "승인한 **루트 C**가 기준이다.",
      narration: "기본값의 출처 확인 뒤 루트 C를 승인한다. 응답 지연이 생겼다.",
      mentions: ["기본값", "출처 확인", "루트 C", "응답 지연"],
    },
    {
      label: "기준 유지",
      title: "접속점만 바꾼다",
      subtitle: "저장된 값도 없다고 가정한다.",
      diagram: trace(cells2),
      takeaway: "**같은 C**를 다시 요청한다.",
      narration: "응답 지연으로 접속점을 바꿔도 기준 유지가 필요하다.",
      mentions: ["응답 지연", "기준 유지"],
    },
  ],
};

const cells4 = [["기준 블록", "시도 b-17"], ["접속점 A", "C로 요청"], ["시간 초과", "응답 없음"], ["접속점 B", "다시 요청"], ["기준 C", "그대로 유지"], ["자료 수신", "형식 확인"], ["증명 검사", "이제 시작"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "bc21-s4",
  tag: "재요청",
  question: "B에는 무엇을 요청할까?",
  scenes: [
    {
      label: "접속점 B",
      title: "첫 접속점에서 답이 없다",
      subtitle: "네트워크와 루트가 요청 기준이다.",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "**응답 시간**을 넘겼다.",
      narration: "접속점 A에서 시간 초과가 발생해 접속점 B를 고른다.",
      mentions: ["접속점 A", "시간 초과", "접속점 B"],
    },
    {
      label: "자료 수신",
      title: "시작할 때의 기준을 확인한다",
      subtitle: "네트워크와 루트가 요청 기준이다.",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "네트워크와 **C**를 유지한다.",
      narration: "기준 C를 그대로 유지하고 다시 요청해 자료 수신을 확인한다.",
      mentions: ["다시 요청", "기준 C", "그대로 유지", "자료 수신"],
    },
    {
      label: "증명 검사",
      title: "형식과 증명을 나눠 본다",
      subtitle: "네트워크와 루트가 요청 기준이다.",
      diagram: trace(cells4),
      takeaway: "**형식 확인**은 검증 전 단계다.",
      narration: "형식 확인 뒤에야 증명 검사를 시작한다.",
      mentions: ["형식 확인", "증명 검사"],
    },
  ],
};

const cells5 = [["기준 블록", "응답 한 건"], ["헤더 H", "상태 루트 R"], ["위원회 K", "공개 키"], ["확인 경로 B", "이웃 값"], ["세 항목", "함께 검사"], ["실행 상태", "진행 기록"], ["메모리", "따로 측정"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "bc21-s5",
  tag: "세 항목",
  question: "세 항목은 왜 필요할까?",
  scenes: [
    {
      label: "확인 경로 B",
      title: "받은 자료를 나눈다",
      subtitle: "체크포인트 파일에는 루트만 남길 수도 있다.",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "**헤더와 위원회**가 같은 응답에 있다.",
      narration: "응답 한 건에서 헤더 H와 위원회 K, 확인 경로 B를 찾는다.",
      mentions: ["응답 한 건", "헤더 H", "위원회 K", "확인 경로 B"],
    },
    {
      label: "실행 상태",
      title: "실행 중에 쓰는 값도 본다",
      subtitle: "체크포인트 파일에는 루트만 남길 수도 있다.",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "**진행 기록**도 필요하다.",
      narration: "세 항목을 함께 검사하고 실행 상태에는 진행 기록을 붙인다.",
      mentions: ["세 항목", "함께 검사", "실행 상태", "진행 기록"],
    },
    {
      label: "메모리",
      title: "실제 사용량은 따로 잰다",
      subtitle: "체크포인트 파일에는 루트만 남길 수도 있다.",
      diagram: trace(cells5),
      takeaway: "파일만 보고 **메모리**를 정하지 않는다.",
      narration: "실행 상태를 구성하는 자료까지 포함해 메모리를 따로 측정한다.",
      mentions: ["실행 상태", "메모리", "따로 측정"],
    },
  ],
};

const cells8 = [["기준 블록", "첫 상태 S1"], ["위원회 K", "검증 기준"], ["서명 기간", "범위 확인"], ["다음 위원회", "증거 확인"], ["참여 수", "조건 대조"], ["확정 경로", "별도 확인"], ["항목별 갱신", "조건을 충족"]] as const;

export const SECTION_8: ShortExplainerSpec = {
  id: "bc21-s8",
  tag: "첫 갱신",
  question: "첫 갱신은 무엇을 바꿀까?",
  scenes: [
    {
      label: "다음 위원회",
      title: "검증할 위원회를 정한다",
      subtitle: "첫 갱신은 S1에 저장한 위원회 K로 확인한다.",
      diagram: trace(cells8.slice(0, 4)),
      takeaway: "첫 기준은 **K**다.",
      narration: "위원회 K로 서명 기간을 확인하고 다음 위원회의 증거를 본다.",
      mentions: ["위원회 K", "서명 기간", "다음 위원회"],
    },
    {
      label: "확정 경로",
      title: "참여와 확정을 구분한다",
      subtitle: "첫 갱신은 S1에 저장한 위원회 K로 확인한다.",
      diagram: trace(cells8.slice(0, 6)),
      takeaway: "**확정 경로**를 따로 본다.",
      narration: "참여 수가 조건에 맞는지 살핀 뒤 확정 경로를 확인한다.",
      mentions: ["참여 수", "확정 경로"],
    },
    {
      label: "항목별 갱신",
      title: "해당하는 항목만 바꾼다",
      subtitle: "첫 갱신은 S1에 저장한 위원회 K로 확인한다.",
      diagram: trace(cells8),
      takeaway: "**조건을 충족**한 값이 바뀐다.",
      narration: "첫 상태 S1에서 시작해 검사 결과에 따라 항목별 갱신을 진행한다.",
      mentions: ["첫 상태 S1", "항목별 갱신"],
    },
  ],
};

const cells9 = [["기준 블록", "초기 응답"], ["경로 결과", "불일치"], ["헤더 결과", "C와 일치"], ["오류 확인", "경로 불일치"], ["검증 중단", "적용 안 함"], ["새 상태", "만들지 않음"], ["기존 상태", "그대로 유지"]] as const;

export const SECTION_9: ShortExplainerSpec = {
  id: "bc21-s9",
  tag: "중단 사유",
  question: "경로가 맞지 않으면?",
  scenes: [
    {
      label: "오류 확인",
      title: "두 결과가 다르다",
      subtitle: "기존 상태가 있는 경우를 가정한다.",
      diagram: trace(cells9.slice(0, 4)),
      takeaway: "**경로 불일치**가 확인됐다.",
      narration: "헤더 결과는 C와 일치하지만 경로 결과는 불일치다.",
      mentions: ["경로 결과", "불일치", "헤더 결과", "C와 일치"],
    },
    {
      label: "새 상태",
      title: "적용 직전에 멈춘다",
      subtitle: "기존 상태가 있는 경우를 가정한다.",
      diagram: trace(cells9.slice(0, 6)),
      takeaway: "새 상태를 **만들지 않는다**.",
      narration: "검증 중단으로 새 상태를 만들지 않는다.",
      mentions: ["검증 중단", "새 상태"],
    },
    {
      label: "기존 상태",
      title: "이전 상태를 유지한다",
      subtitle: "기존 상태가 있는 경우를 가정한다.",
      diagram: trace(cells9),
      takeaway: "일부 값만 **교체하지 않는다**.",
      narration: "새 상태가 생기지 않아 기존 상태를 그대로 유지한다.",
      mentions: ["새 상태", "기존 상태", "그대로 유지"],
    },
  ],
};
