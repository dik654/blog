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

export const BATCH: ShortExplainerSpec = {
  id: "bc146-sbatch",
  tag: "변경 묶음",
  question: "어느 루트가 바뀔까?",
  scenes: [
    {
      label: "쓰기",
      title: "새 값을 묶음에 적는다",
      subtitle: "Alice 10과 Bob 15",
      diagram: trace([["현재 상태", "R6"], ["새 묶음", "batch-7"], ["두 번 쓰기", "10과 15"], ["조회 결과", "이전 상태"]]),
      takeaway: "**새 묶음**의 내용을 지금 조회할 수 있는 상태와 구분한다",
      narration: "현재 상태가 R6일 때 새 묶음을 만든다. 두 번 쓰기를 마쳐도 조회 결과는 이전과 같다.",
      mentions: ["현재 상태", "새 묶음", "두 번 쓰기", "조회 결과"],
    },
    {
      label: "계산",
      title: "미리 계산한 결과가 R7이다",
      subtitle: "merkleize를 호출한 직후",
      diagram: trace([["현재 루트", "R6"], ["묶음 내용", "두 건 반영 가정"], ["계산 결과", "R7 후보"], ["디스크", "R6"]]),
      takeaway: "**계산 결과**는 적용했을 때 나올 루트다",
      narration: "현재 루트에 묶음 내용을 반영한다고 가정하자. 계산 결과로 R7을 얻었지만 디스크는 아직 R6이다.",
      mentions: ["현재 루트", "묶음 내용", "계산 결과", "디스크"],
    },
    {
      label: "적용",
      title: "이력이 맞으면 조회 루트가 바뀐다",
      subtitle: "검사를 통과해 apply_batch를 마친 뒤",
      diagram: trace([["부모 이력", "R6과 일치"], ["검사 통과", "적용 가능"], ["연산 로그", "두 건 반영"], ["조회 루트", "R7"], ["디스크", "R6 유지"]]),
      takeaway: "**조회 루트** 변경 뒤에도 영구 저장 단계가 남는다",
      narration: "부모 이력이 맞아 검사 통과 후 두 건을 연산 로그에 넣는다. 조회 루트가 R7이 됐다. 디스크에는 아직 R6이 남아 있다.",
      mentions: ["부모 이력", "검사 통과", "연산 로그", "조회 루트"],
    },
  ],
};

export const EVID: ShortExplainerSpec = {
  id: "bc146-sevid",
  tag: "보장 범위",
  question: "기록에서 무엇을 읽을까?",
  scenes: [
    {
      label: "적용",
      title: "적용한 상태를 읽는다",
      subtitle: "Current의 apply_batch 확인",
      diagram: trace([["이력 검사", "통과"], ["연산 로그", "두 건 추가"], ["현재 조회", "R7"], ["저장 여부", "별도 확인"]]),
      takeaway: "**현재 조회**가 바뀌어도 영구 저장 여부는 따로 확인한다",
      narration: "이력 검사 뒤 변경을 적용하면 연산 로그가 바뀐다. 현재 조회 결과와 저장 여부를 확인하는 메서드는 서로 다르다.",
      mentions: ["이력 검사", "연산 로그", "현재 조회", "저장 여부"],
    },
    {
      label: "기록",
      title: "저널에 변경을 남긴다",
      subtitle: "commit을 선택한 경우",
      diagram: trace([["적용 상태", "R7"], ["저널 기록", "commit 완료"], ["장애 발생", "재시작"], ["복구 절차", "필요할 수 있음"]]),
      takeaway: "**저널 기록**이 남아도 복구 절차를 거칠 수 있다",
      narration: "적용 상태가 R7일 때 저널 기록을 마친다. 장애 발생 뒤 재시작하면 복구 절차가 필요할 수도 있다.",
      mentions: ["적용 상태", "저널 기록", "장애 발생", "복구 절차"],
    },
    {
      label: "동기화",
      title: "메타데이터도 디스크에 쓴다",
      subtitle: "sync를 선택한 경우",
      diagram: trace([["데이터 상태", "R7"], ["비트맵 정보", "함께 기록"], ["저장 완료", "sync 종료"], ["다음 시작", "복구 불필요"]]),
      takeaway: "**비트맵 정보**까지 저장해 다시 시작할 때 복구할 필요가 없다",
      narration: "데이터 상태와 비트맵 정보를 함께 기록한다. 저장 완료 뒤에는 다음 시작 때 복구할 필요가 없다.",
      mentions: ["데이터 상태", "비트맵 정보", "저장 완료", "다음 시작"],
    },
  ],
};

export const QUIZ: ShortExplainerSpec = {
  id: "bc146-squiz",
  tag: "현재 값",
  question: "처음 값은 왜 남아 있을까?",
  scenes: [
    {
      label: "처음",
      title: "두 값이 기록에 들어갔다",
      subtitle: "처음 두 연산을 적용한 뒤",
      diagram: trace([["0번 연산", "Alice 10"], ["1번 연산", "Bob 15"], ["활성 비트", "1과 1"], ["현재 값", "10과 15"]]),
      takeaway: "**활성 비트**가 둘 다 1이라 처음 두 연산이 모두 유효하다",
      narration: "0번 연산과 1번 연산을 마치고 활성 비트를 읽는다. 이때 두 사람의 현재 값은 10과 15다.",
      mentions: ["0번 연산", "1번 연산", "활성 비트", "현재 값"],
    },
    {
      label: "추가",
      title: "2번 연산이 Alice의 값을 바꾼다",
      subtitle: "Bob의 값은 건드리지 않았다",
      diagram: trace([["추가 연산", "Alice 8"], ["0번 연산", "이력에 보존"], ["0번 비트", "1에서 0"], ["1번 비트", "1 유지"], ["2번 비트", "새로 1"]]),
      takeaway: "**0번 비트**가 바뀌어도 0번 연산은 이력에 남는다",
      narration: "추가 연산이 끝나면 0번 비트는 0으로 바뀐다. 1번 비트는 여전히 1이다. 새 2번 비트도 1이다.",
      mentions: ["추가 연산", "0번 비트", "1번 비트", "2번 비트"],
    },
    {
      label: "질문",
      title: "이력과 지금 값을 따로 묻는다",
      subtitle: "두 검증이 각각 확인한 내용",
      diagram: trace([["처음 값", "Alice 10"], ["과거 이력", "Any 통과"], ["지금 값", "Alice 8"], ["활성 비트", "1"], ["현재 검증", "기준 루트 일치"]]),
      takeaway: "**지금 값**을 증명할 때 처음 값의 기록만으로는 부족하다",
      narration: "처음 값 10은 과거 이력으로 확인할 수 있다. 지금 값이 8이라는 현재 검증에는 새 연산의 활성 비트와 기준 루트가 필요하다.",
      mentions: ["처음 값", "과거 이력", "지금 값", "현재 검증"],
    },
  ],
};

export const BACK: ShortExplainerSpec = {
  id: "bc146-sback",
  tag: "저장 확인",
  question: "다시 읽은 값을 믿으려면?",
  scenes: [
    {
      label: "포함",
      title: "해당 잎이 트리에 들어 있는지 확인한다",
      subtitle: "잎이 11개인 MMR 예",
      diagram: trace([["대상 잎", "L10"], ["잎의 위치", "18"], ["다른 꼭대기", "14와 17"], ["결합 결과", "루트 대조"]]),
      takeaway: "**결합 결과**를 기대한 루트와 비교해 잎이 들어 있는지 확인한다",
      narration: "대상 잎 L10은 자체가 꼭대기다. 잎의 위치를 확인하고 다른 꼭대기와 규칙대로 합쳐 결합 결과를 검사한다.",
      mentions: ["대상 잎", "잎의 위치", "다른 꼭대기", "결합 결과"],
    },
    {
      label: "최신",
      title: "기준 루트에서 활성 비트를 확인한다",
      subtitle: "처음의 두 값을 적용한 상태",
      diagram: trace([["값의 기록", "Alice 10"], ["활성 표시", "1"], ["루트 일치", "R7"], ["검증 결과", "현재 유효"]]),
      takeaway: "**활성 표시**와 루트 일치를 함께 확인한다",
      narration: "값의 기록에서 출발해 활성 표시를 확인한다. 루트 일치도 확인하면 이 값이 지금 유효하다는 검증 결과를 얻는다.",
      mentions: ["값의 기록", "활성 표시", "루트 일치", "검증 결과"],
    },
    {
      label: "저장",
      title: "재시작한 뒤에도 두 값을 읽는다",
      subtitle: "추가 변경 없이 sync까지 끝낸 예",
      diagram: trace([["두 값 저장", "10과 15"], ["동기화", "메타데이터 포함"], ["다시 시작", "별도 복구 없음"], ["다시 읽은 값", "10과 15"]]),
      takeaway: "**다시 읽은 값**을 확인하려면 최신 값 검증 외에 영구 저장 증거도 필요하다",
      narration: "두 값 저장을 마치고 메타데이터까지 동기화했다. 다시 시작한 뒤 다시 읽은 값은 Alice 10과 Bob 15다.",
      mentions: ["두 값 저장", "동기화", "다시 시작", "다시 읽은 값"],
    },
  ],
};
