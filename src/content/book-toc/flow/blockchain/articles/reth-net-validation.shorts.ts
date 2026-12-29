// 장면 1 overview, 장면 2 environment, 장면 3 ownership, 장면 4 baseline, 장면 5 experiment, 장면 6 failure, 장면 7 recovery, 장면 8 metrics, 장면 9 decision, 장면 10 evidence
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

const zoom = { path: ["3권 실행 노드", "3부 전파와 조립", "7장 거래 대기"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc65-main", tag: "연결 복구", question: "끊은 연결이 왜 남았을까?",
  scenes: [
    {
      label: "잔여 자원", title: "기준판은 한 자리를 돌려준다", subtitle: "연결 한 곳을 닫았을 때는?",
      diagram: { ...draw([["끊긴 연결", "한 곳"], ["시작 전", "연결 0개"], ["기준판", "1→0"], ["변경판", "1→1"]]), zoom },
      takeaway: "변경판에는 한 자리가 남았다",
      narration: "시작 전에는 두 판 모두 연결이 없다. 같은 노드 하나와 연결한 뒤 닫았다고 하자. 변경판에 한 자리가 그대로 남았다면 정리에 실패한 것이다. 연결 속도가 빨라도 채택할 수 없다.",
      mentions: ["시작 전", "변경판"],
    },
    {
      label: "조건", title: "상대 조건을 맞춘다", subtitle: "무엇을 같게 해야 비교할 수 있을까?",
      diagram: { ...draw([["시험 번호", "한 묶음"], ["두 판본", "실행 파일"], ["상대 조건", "같은 기록"], ["일정표", "시각과 순서"]]), zoom },
      takeaway: "일정표에 맞춰 따로 실행한다",
      narration: "두 판본에서 각각 어떤 커밋과 기능, 설정을 쓰는지 실행 번호에 묶는다. 두 판에 같은 일정표를 적용한다. 노드 탐색 결과와 연결 시점, 장애를 가정할 시점을 같게 둔다.",
      mentions: ["두 판본", "일정표"],
    },
    {
      label: "기록", title: "자료 수집은 읽기로 한정한다", subtitle: "자료 수집기가 결과를 고치면?",
      diagram: { ...draw([["관찰 대상", "한 세션"], ["상태 관리", "연결 담당"], ["자료 수집", "읽기만"], ["대조 자료", "실행별 기록"]]), zoom },
      takeaway: "대조 자료에 출처를 남긴다",
      narration: "상태 관리 주체는 노드 안에 있다. 세션 관리자가 자리를 배정하고 종료 사유를 남긴다. 두 판이 남긴 기록을 각각 모아 대조 자료로 쓴다. 어떤 사건과 로그에서 가져왔는지 실행 번호로 연결한다.",
      mentions: ["상태 관리", "대조 자료"],
    },
    {
      label: "기준", title: "준비 자리가 하나 빈다", subtitle: "연결 한 곳이 열리면 무엇이 변할까?",
      diagram: { ...draw([["지원 목록", "두 목록"], ["규격 선택", "eth/67"], ["준비 자리", "1→0"], ["활성 자리", "0→1"]]), zoom },
      takeaway: "활성 자리는 하나가 된다",
      narration: "규격 선택에서 67과 66이 겹쳤다. 둘 중 더 높은 eth/67을 고른다. 이 예에서는 활성 자리가 하나다. 주고받은 자료와 응답, 검사 결과도 같은 세션에 연결해 기록한다.",
      mentions: ["규격 선택", "eth/67", "활성 자리"],
    },
    {
      label: "원인", title: "첫 차이는 규격 합의에서 난다", subtitle: "지원하는 버전만 달라졌다면?",
      diagram: { ...draw([["비교 기준", "정상 연결"], ["바뀐 입력", "지원 목록"], ["첫 차이", "규격 합의"], ["다음 단계", "진입 안 함"]]), zoom },
      takeaway: "다음 단계에 남는 연결은 없다",
      narration: "바뀐 입력은 상대가 보낸 목록뿐이다. 공통으로 쓸 버전이 없다고 가정한다. 공통 버전이 없으므로 다음 단계인 Status를 진행하지 않는다. 자료 교환을 위한 자리도 쓰지 않는다.",
      mentions: ["바뀐 입력", "다음 단계"],
    },
    {
      label: "정리", title: "예약 상태도 시작 전과 다르다", subtitle: "마지막에 어떤 값이 남았을까?",
      diagram: { ...draw([["세션 종료", "한 곳"], ["자리 수", "1개"], ["예약 상태", "남음"], ["정리 결과", "실패"]]), zoom },
      takeaway: "정리 결과를 실패로 남긴다",
      narration: "실패를 가정한 그림에서는 닫은 뒤에도 자리 수가 1이다. 응답을 기다리는 요청도 한 건 남았다. 정리 결과를 판단할 때는 대기열의 바이트 수만 볼 수 없다. 다섯 값이 모두 처음으로 돌아와야 한다.",
      mentions: ["자리 수", "정리 결과", "실패"],
    },
    {
      label: "복구", title: "시험 반복에서 양쪽 결과를 본다", subtitle: "다시 켜기만 하면 복구됐을까?",
      diagram: { ...draw([["연결 중단", "변경한 판"], ["원래 설정", "파일과 기능"], ["시험 반복", "허용과 거절"], ["재개한 통신", "검사 통과"]]), zoom },
      takeaway: "재개한 통신은 검사를 통과했다",
      narration: "원래 설정으로 되돌릴 때는 실행 파일과 기능, 처음 연결할 노드 목록도 복원한다. 재개한 통신에서 연결과 자원 기록이 원래와 일치해야 한다. 복구 판단에는 이전 판으로 돌린 뒤의 재검사가 필요하다.",
      mentions: ["원래 설정", "파일과 기능", "재개한 통신"],
    },
    {
      label: "측정", title: "자원 한도를 확인하고 복구 시간을 잰다", subtitle: "시간을 재기 전에 무엇을 볼까?",
      diagram: { ...draw([["대조 순서", "같은 장비"], ["자료 처리", "받은 목록"], ["복구 시간", "한도 확인 뒤"], ["비용 비교", "처리량 등"]]), zoom },
      takeaway: "비용 비교는 마지막이다",
      narration: "자료 처리 기록에서 선택한 버전과 Status 결과, 받아들인 메시지의 순서를 본다. 비용 비교에는 연결 지연과 CPU, 메모리, 단위 시간에 받은 유효 자료량을 쓴다. 아직 측정한 값은 없다.",
      mentions: ["자료 처리", "비용 비교"],
    },
    {
      label: "채택", title: "종료 검사에서 한 자리가 남았다", subtitle: "더 빠르면 언제나 나을까?",
      diagram: { ...draw([["결과 예시", "시간 단축"], ["정확성", "일치"], ["종료 검사", "자리 남음"], ["결정", "기각"]]), zoom },
      takeaway: "기각 결정을 기록한다",
      narration: "정확성 검사를 통과해 두 판에서 같은 자료를 받았다고 하자. 변경한 쪽이 더 빨랐다. 한 자리가 남은 것만으로도 기각 결정을 내린다. 빠르다는 이유로 채택하지 않는다.",
      mentions: ["정확성", "결정", "기각"],
    },
    {
      label: "근거", title: "실제 환경이 아직 정해지지 않았다", subtitle: "현재 확정할 수 있는 것은?",
      diagram: { ...draw([["기준 구현", "v2.8.1"], ["통신 규격", "2c19a28b"], ["실제 환경", "미확인"], ["검토 상태", "제안"]]), zoom },
      takeaway: "검토 상태를 제안으로 남긴다",
      narration: "통신 규격은 커밋 2c19a28b에 고정한다. Hello와 Status, 자료 메시지의 의미를 여기서 확인한다. 현장 조건에서 시간과 복구 결과를 확인하지 못했다. 검토 상태를 제안으로 남긴다.",
      mentions: ["통신 규격", "2c19a28b", "검토 상태", "제안"],
    },
  ],
};
