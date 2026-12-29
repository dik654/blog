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

const zoom = { path: ["3권 실행 노드", "2부 블록 처리", "6장 비용 대조"], origin: { x: 66, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc56-main", tag: "정수 계산", question: "1 wei 차이는 어디서 날까?",
  scenes: [
    {
      label: "가격 대조", title: "세 계산의 입력부터 맞춘다", subtitle: "1 wei 차이도 찾을 수 있을까?",
      diagram: { ...draw([["정수 단위", "1 wei"], ["기준 헤더", "같은 부모"], ["세 계산", "시각과 계수"], ["대조한 기본료", "정수 비교"]]), zoom },
      takeaway: "대조한 기본료는 일치해야 한다",
      narration: "기준 헤더와 거래를 똑같이 주고 블록 작성, 헤더 검증, 대기열 관리를 재현한다. 대조한 기본료가 1 wei라도 다르면 새 코드를 적용하지 않는다.",
      mentions: ["1 wei", "기준 헤더", "대조한 기본료"],
    },
    {
      label: "버전", title: "체인 설정이 같아야 한다", subtitle: "같은 시험을 어떻게 다시 할까?",
      diagram: { ...draw([["실행 번호", "한 번의 시험"], ["두 버전", "Reth·Alloy"], ["체인 설정", "포크와 계수"], ["입력 보관", "부모와 거래"]]), zoom },
      takeaway: "입력 보관까지 한 번호로 묶는다",
      narration: "두 버전은 Reth v2.8.1과 Alloy v2.5.0이다. 커밋과 활성화한 기능도 적는다. 입력 보관 대상에는 부모 블록 헤더와 거래 원본이 있다. 실행 파일과 시험 환경도 같은 번호 아래 기록한다.",
      mentions: ["두 버전", "입력 보관"],
    },
    {
      label: "담당", title: "헤더 검사에서 차이를 찾는다", subtitle: "최종 가격은 어디에 남을까?",
      diagram: { ...draw([["적용 규칙", "체인 설정"], ["후보 가격", "Alloy"], ["헤더 검사", "받은 값 대조"], ["최종 기준", "채택한 헤더"]]), zoom },
      takeaway: "최종 기준은 채택한 헤더다",
      narration: "후보 가격은 Reth가 고른 계수와 부모 블록 헤더로 Alloy가 계산한다. 최종 기준은 체인이 채택한 블록의 헤더다. 거래 대기열의 예상 가격은 노드가 따로 관리한다.",
      mentions: ["후보 가격", "Alloy", "최종 기준", "채택한 헤더"],
    },
    {
      label: "기록", title: "경로별 값을 나란히 적는다", subtitle: "20.5만 적으면 무엇이 빠질까?",
      diagram: { ...draw([["부모 해시", "H"], ["가격 근거", "시각과 규칙"], ["경로별 값", "세 경로"], ["첫 차이", "입력과 단계"]]), zoom },
      takeaway: "첫 차이가 어디서 났는지 찾는다",
      narration: "20.5 gwei라는 숫자에 부모 해시 H와 포크, 계산에 쓴 계수를 더해 가격 근거를 남긴다. 같은 실행 기록 안에서 첫 차이를 찾으면 어떤 입력을 어느 단계에서 다시 볼지 알 수 있다.",
      mentions: ["부모 해시", "H", "가격 근거", "첫 차이"],
    },
    {
      label: "경계", title: "상한 10이면 팁은 0이다", subtitle: "상한 8과 10은 무엇이 다를까?",
      diagram: { ...draw([["기본료", "가정값 10"], ["가격 상한 8", "8＜10"], ["상한 10", "팁 0"], ["상한 15", "5가 남음"]]), zoom },
      takeaway: "상한 15이면 팁은 최대 5다",
      narration: "기본 수수료를 10으로 놓은 예다. 가격 상한 8이면 기본 수수료를 낼 수 없다. 상한 15이면 남은 한도는 5다. 팁 상한이 2면 2를 내고 7이면 5를 낸다.",
      mentions: ["가격 상한 8", "상한 15"],
    },
    {
      label: "복구", title: "이전 조합으로 되돌린다", subtitle: "차이가 나면 무엇부터 할까?",
      diagram: { ...draw([["불일치", "1 wei"], ["배포 중지", "기록 보존"], ["이전 조합", "실행 파일·설정"], ["전체 재생", "헤더와 영수증"]]), zoom },
      takeaway: "전체 재생으로 복구를 확인한다",
      narration: "배포 중지 뒤 부모 헤더와 설정, 두 실행의 계산 기록을 보존한다. 전체 재생 결과를 기준과 대조해 헤더와 영수증이 다시 일치하는지 확인한다.",
      mentions: ["배포 중지", "전체 재생", "헤더와 영수증"],
    },
    {
      label: "측정", title: "복구 확인도 거친다", subtitle: "언제 처리 시간을 잴까?",
      diagram: { ...draw([["판정 대조", "헤더 가격"], ["정산 확인", "영수증·잔액"], ["복구 확인", "다시 실행"], ["처리 비용", "시간과 자원"]]), zoom },
      takeaway: "처리 비용은 마지막에 잰다",
      narration: "정산 확인에서는 소각액과 팁을 계산해 보낸 사람과 수령인의 잔액 변화에 맞춰 본다. 처리 비용에는 연산 시간과 CPU 사용량, 메모리 할당과 후보 블록 대기 시간이 있다. 아직 측정값은 없다.",
      mentions: ["정산 확인", "처리 비용"],
    },
    {
      label: "결정", title: "기각 사유는 한 번으로 충분하다", subtitle: "결과가 다르면 더 빨라도 될까?",
      diagram: { ...draw([["검토 단계", "제안"], ["채택 요건", "모든 값 일치"], ["기각 사유", "1 wei 차이"], ["재검토", "버전 변경"]]), zoom },
      takeaway: "버전이 바뀌면 재검토한다",
      narration: "채택 요건은 경계값마다 실행 결과가 기준과 같고 원래대로 복구할 수 있다는 것이다. 버전이나 체인 규칙, 정산 절차와 배포 방식이 달라지면 재검토한다.",
      mentions: ["채택 요건", "재검토"],
    },
    {
      label: "근거", title: "구현 대조로 분기를 확인한다", subtitle: "코드에서 어디까지 확인할까?",
      diagram: { ...draw([["표준 문서", "EIP-1559"], ["계산 규칙", "가격과 소각"], ["구현 대조", "전환과 정수"], ["남은 측정", "복구 시간"]]), zoom },
      takeaway: "남은 측정은 환경별로 한다",
      narration: "계산 규칙은 다음 기본 수수료와 거래 가격, 소각액의 기준을 준다. 남은 측정에는 일부 노드에 적용했을 때의 복구 시간과 실제로 차이가 생기는 빈도가 있다.",
      mentions: ["계산 규칙", "남은 측정", "복구 시간"],
    },
  ],
};
