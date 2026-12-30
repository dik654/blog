// 장면 1 overview, 장면 2 environment, 장면 3 ownership, 장면 4 baseline, 장면 5 experiment, 장면 6 recovery, 장면 7 metrics, 장면 8 decision, 장면 9 evidence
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
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const zoom = { path: ["3권 실행 노드", "3부 전파와 조립", "7장 거래 대기"], origin: { x: 66, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc54-main", tag: "대기열 복원", question: "블록이 바뀌면 T7은 어디로 갈까?",
  scenes: [
    {
      label: "복원", title: "옛 블록에 실린 T7은 어디로 갈까?", subtitle: "바뀐 블록에서 T7이 빠졌다면?",
      diagram: { ...draw([["바뀐 블록", "T7이 없음"], ["이전 기록", "T7 포함"], ["새 상태", "T7 재검사"], ["복원한 거래", "T7 다음 T8"]]), zoom },
      takeaway: "기준 블록이 바뀌면 거래를 다시 검사한다",
      narration: "이전 기록에는 T7이 들어 있었다. 새 상태에서 T7이 다시 들어갈 수 있는지 확인한다. 복원한 거래가 T7이라면 같은 계정의 T8보다 먼저 보이는지 대조한다.",
      mentions: ["이전 기록", "새 상태", "복원한 거래"],
    },
    {
      label: "조건", title: "두 프로그램에 같은 블록 변화를 보여 준다", subtitle: "무엇을 맞춰야 비교할 수 있을까?",
      diagram: { ...draw([["기준판", "Reth v2.8.1"], ["실행 조건", "체인과 정책"], ["시험 자료", "T8 먼저 도착"], ["블록 일정", "포함 뒤 교체"]]), zoom },
      takeaway: "거래 순서와 블록 일정을 함께 맞춘다",
      narration: "실행 조건에는 체인 규칙과 거래 보관 설정을 적는다. 시험 자료에서 T8이 먼저 왔다면 두 프로그램에 같은 순서로 보낸다. 블록 일정에는 T7이 포함된 때와 그 블록이 바뀐 때를 적는다.",
      mentions: ["실행 조건", "시험 자료", "블록 일정"],
    },
    {
      label: "역할", title: "T8의 자리를 누가 바꿀까?", subtitle: "기록을 모으는 쪽도 거래를 옮길까?",
      diagram: { ...draw([["입력", "T8 도착"], ["검사기", "판정과 사유"], ["대기열", "순번 대조"], ["관측자", "변경 없이 기록"]]), zoom },
      takeaway: "검사와 상태 변경, 관측을 구분한다",
      narration: "검사기는 거래를 검사하고 결과를 돌려준다. 대기열은 먼저 올 거래가 빠졌는지 확인하고 T8의 자리를 정한다. 관측자가 직접 T8을 옮기면 어느 프로그램이 판정했는지 알 수 없다.",
      mentions: ["검사기", "대기열", "관측자"],
    },
    {
      label: "대조", title: "두 대기열에 거래가 똑같이 두 건이라면?", subtitle: "크기가 같으면 결과도 같을까?",
      diagram: { ...draw([["거래 기록", "T7과 T8"], ["검사 결과", "거래별 사유"], ["대기 칸", "T7의 위치"], ["조회 순서", "T7 다음 T8"]]), zoom },
      takeaway: "거래별로 처음 달라진 기록을 찾는다",
      narration: "검사 결과가 어느 블록에서 나왔는지 거래마다 적는다. T7의 대기 칸이 서로 다르면 총개수가 같아도 결과가 다르다. 다른 예로 조회 순서가 바뀌어 T8이 먼저 보이는지도 확인한다.",
      mentions: ["검사 결과", "대기 칸", "조회 순서"],
    },
    {
      label: "순번", title: "먼저 도착한 T8이 기다리는 이유", subtitle: "T7이 들어왔다가 블록에서 빠지면?",
      diagram: { ...draw([["도착 순서", "T8 먼저"], ["앞 순번", "T7 도착"], ["블록 포함", "T7 빠짐"], ["블록 교체", "T7 재검사"]]), zoom },
      takeaway: "T8의 차례는 앞선 거래의 상태에 달려 있다",
      narration: "앞 순번 T7이 도착하면 다른 조건도 충족한 T8도 실행 후보가 된다. 블록 포함으로 T7이 목록에서 빠지면 계정의 다음 순번은 8이 된다. 블록 교체로 옛 기록에만 남은 T7은 새 기준으로 다시 검사한다.",
      mentions: ["앞 순번", "블록 포함", "블록 교체"],
    },
    {
      label: "복구", title: "두 실행에서 순서가 다르면 어디서 다시 시작할까?", subtitle: "어떤 기록을 보존할까?",
      diagram: { ...draw([["차이 발견", "T8이 먼저 보임"], ["입력 제한", "기록 보존"], ["이전 버전", "설정도 복구"], ["재검사", "기준 블록부터"]]), zoom },
      takeaway: "복구의 기준은 확인한 블록이다",
      narration: "입력 제한 뒤 원본 거래와 사건 기록, 블록이 바뀐 시각을 보존한다. 이전 버전의 실행 파일과 설정을 함께 복구한다. 확인한 기준 블록에서 거래를 재검사해 목록을 다시 만든다.",
      mentions: ["입력 제한", "이전 버전", "재검사"],
    },
    {
      label: "측정", title: "어떤 결과부터 맞아야 처리량을 비교할까?", subtitle: "빨라져도 기각하는 경우는?",
      diagram: { ...draw([["두 실행", "같은 자료"], ["정확성", "결과와 순서"], ["한도", "개수와 바이트"], ["처리량", "측정 전"]]), zoom },
      takeaway: "순서와 한도를 확인한 뒤 속도를 잰다",
      narration: "정확성은 거래별 판정과 칸, 빌더가 읽은 순서를 보고 가린다. 한도 안에서 거래를 보관하는지, 재시작 뒤 복구되는지 확인한다. 앞선 검사를 마친 뒤에 처리량을 비교한다. 대상 장비의 실측값은 아직 없다.",
      mentions: ["정확성", "한도", "처리량"],
    },
    {
      label: "판정", title: "오분류가 한 건이라도 나오면?", subtitle: "지금 변경을 채택할 수 있을까?",
      diagram: { ...draw([["변경안", "proposed"], ["채택 조건", "모든 기준 충족"], ["기각 사유", "오분류 한 건"], ["현재 상태", "검증 전"]]), zoom },
      takeaway: "아직 배포를 승인할 근거가 없다",
      narration: "채택 조건에는 같은 결과와 순서, 자원 사용량과 복구 기준이 들어간다. 같은 거래를 다른 칸에 잘못 넣었다면 기각 사유가 된다. 실험 전인 현재 상태는 제안 단계다.",
      mentions: ["채택 조건", "기각 사유", "현재 상태"],
    },
    {
      label: "근거", title: "코드로 아는 것과 시험에서 확인할 것을 나눈다", subtitle: "복원한 거래는 어디서 확인할까?",
      diagram: { ...draw([["구현 기준", "Reth v2.8.1"], ["소스 코드", "재검사 경로"], ["실행 기록", "T7과 T8"], ["미측정", "지연과 분포"]]), zoom },
      takeaway: "코드만으로 실제 장비의 성능을 알 수 없다",
      narration: "소스 코드에서 옛 블록에만 있던 거래를 다시 검사하는 경로를 찾는다. 실행 기록에는 T7의 판정과 T8의 순서를 남겨야 한다. 대상 장비의 지연과 거부 사유별 분포는 미측정 항목으로 남는다.",
      mentions: ["소스 코드", "실행 기록", "미측정"],
    },
  ],
};
