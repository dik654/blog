// 장면 1 overview, 장면 2 batch-path, 장면 3 proof-layout, 장면 4 database-paths, 장면 5 failure, 장면 6 evidence, 장면 7 self-check, 장면 8 return-map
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
    zoom: { path: ["1권 합의", "3부 구현 대조", "7장 확정 저장"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc146",
  tag: "저장소",
  question: "다시 읽은 값이 최신일까?",
  scenes: [
    {
      label: "입력",
      title: "앱이 보낸 두 값을 한 묶음에 담는다",
      subtitle: "블록을 확정한 뒤의 예",
      diagram: trace([["확정한 블록", "앱에 전달"], ["앱의 결정", "두 값 변경"], ["첫째 값", "Alice 10"], ["둘째 값", "Bob 15"], ["변경 묶음", "batch-7"]]),
      takeaway: "**변경 묶음**에는 앱이 계산한 두 값을 넣는다",
      narration: "확정한 블록을 받은 앱의 결정이 Alice의 값 10과 Bob의 값 15라고 하자. 저장소는 둘을 변경 묶음 하나에 담는다.",
      mentions: ["확정한 블록", "앱의 결정", "변경 묶음"],
    },
    {
      label: "적용",
      title: "후보를 구해도 디스크는 그대로다",
      subtitle: "기존 루트를 R6이라고 하자",
      diagram: trace([["변경 묶음", "두 값 쓰기"], ["루트 후보", "R7 계산"], ["이력 확인", "R6에서 이어짐"], ["조회 루트", "R7 적용"], ["디스크", "R6 유지"]]),
      takeaway: "**조회 루트**가 R7이어도 디스크에는 아직 R6이 남아 있다",
      narration: "변경 묶음을 적용했을 때의 루트 후보는 R7이다. 이력 확인 뒤 적용하면 조회 루트는 R7로 바뀐다. 디스크에 남기려면 저장을 마쳐야 한다.",
      mentions: ["변경 묶음", "루트 후보", "이력 확인", "조회 루트", "디스크"],
    },
    {
      label: "번호",
      title: "잎을 하나 더 붙여도 앞의 번호는 같다",
      subtitle: "별도 예로 잎이 11개인 MMR을 읽는다",
      diagram: trace([["잎 10개", "꼭대기 14·17"], ["새 잎", "L10 추가"], ["노드 번호", "18번 배정"], ["꼭대기", "14·17·18"], ["전체 노드", "19개"]]),
      takeaway: "**새 잎**을 붙여도 앞의 노드 번호가 밀리지 않는다",
      narration: "잎 10개인 구조에 새 잎을 하나 붙인다. 그 잎의 노드 번호가 18이면서 새 꼭대기가 된다. 전체 노드는 19개다.",
      mentions: ["잎 10개", "새 잎", "노드 번호", "전체 노드"],
    },
    {
      label: "현재",
      title: "Alice의 값을 8로 한 번 더 바꿨다",
      subtitle: "앞서 저장한 두 값 이후의 기록",
      diagram: trace([["처음 연산", "Alice 10"], ["추가 연산", "Alice 8"], ["첫 활성 비트", "0으로 바뀜"], ["새 활성 비트", "1"], ["기준 루트", "다시 대조"], ["현재 값", "Alice 8"]]),
      takeaway: "처음 연산은 남았지만 **현재 값**을 찾으면 8이 나온다",
      narration: "처음 연산과 추가 연산이 모두 기록에 남았다. 첫 활성 비트가 0이고 새 활성 비트가 1이면 같은 기준 루트에서 현재 값으로 8을 확인한다.",
      mentions: ["처음 연산", "추가 연산", "첫 활성 비트", "현재 값"],
    },
    {
      label: "갈래",
      title: "같이 시작한 두 묶음 중 하나만 적용한다",
      subtitle: "같은 R6에서 갈라진 별도 예",
      diagram: trace([["부모 루트", "R6"], ["두 묶음", "A와 B"], ["A 적용", "R7-A로 이동"], ["B 검사", "현재 이력과 다름"], ["결과", "StaleBatch"]]),
      takeaway: "**A 적용** 뒤에는 B를 재사용할 수 없다",
      narration: "부모 루트 하나에서 두 묶음이 갈라졌다. A 적용 뒤 B 검사를 하면 지금 이력을 잇지 못해 오류가 난다.",
      mentions: ["부모 루트", "두 묶음", "A 적용", "B 검사"],
    },
    {
      label: "근거",
      title: "코드에서 저장이 끝나는 지점을 찾는다",
      subtitle: "Commonware v2026.9.0",
      diagram: trace([["변경 내용", "조회에 반영"], ["저널 저장", "commit"], ["다음 시작", "복구 가능성"], ["별도 선택", "sync까지 완료"], ["재시작", "복구 불필요"]]),
      takeaway: "**저널 저장**을 마치면 적용한 상태가 남는다",
      narration: "변경 내용을 반영하고 저널 저장을 마친다. 다음 시작 때는 복구가 필요할 수 있다. sync까지 끝나면 재시작할 때 복구할 필요가 없다.",
      mentions: ["변경 내용", "저널 저장", "다음 시작", "재시작"],
    },
    {
      label: "확인",
      title: "다시 실행하면 어떤 루트를 읽을까?",
      subtitle: "처음의 두 값만 담은 batch-7로 돌아간다",
      diagram: trace([["루트 후보", "R7"], ["적용 뒤 조회", "R7"], ["저장 완료", "sync"], ["디스크", "R7"], ["다시 읽은 값", "10과 15"]]),
      takeaway: "**저장 완료** 뒤에는 디스크에도 R7이 남아 있다",
      narration: "루트 후보가 R7일 때와 적용 뒤 조회한 루트가 R7일 때를 나눠 본다. sync로 저장 완료를 확인하면 디스크에도 R7이 남는다.",
      mentions: ["루트 후보", "적용 뒤 조회", "저장 완료", "디스크"],
    },
    {
      label: "검증",
      title: "처음의 Alice=10은 언제 현재 값인가?",
      subtitle: "이후 변경을 적용하기 전의 예",
      diagram: trace([["연산 기록", "Alice 10"], ["활성 비트", "1"], ["다시 계산", "R7"], ["기준 루트", "R7 일치"], ["현재 값", "Alice 10"]]),
      takeaway: "**기준 루트**가 맞고 활성 비트가 1이어야 현재 값으로 확인된다",
      narration: "저장한 연산 기록과 활성 비트를 확인하고 루트를 다시 계산한다. 기준 루트와 일치하고 비트도 1이면 현재 값은 10이다.",
      mentions: ["연산 기록", "활성 비트", "다시 계산", "기준 루트"],
    },
  ],
};
