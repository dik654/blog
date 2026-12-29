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

const zoom = { path: ["3권 실행 노드", "2부 블록 처리", "5장 단계 실행"], origin: { x: 66, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc50-main", tag: "실행 재검사", question: "누적 가스는 몇 번째부터 달라졌을까?",
  scenes: [
    {
      label: "첫 차이", title: "셋째까지 세면 5가 다르다", subtitle: "합계가 90과 95인 까닭은?",
      diagram: { ...draw([["같은 시작점", "거래 다섯 건"], ["두 건까지", "20과 20"], ["셋째까지", "60과 65"], ["다섯째까지", "90과 95"]]), zoom },
      takeaway: "다섯째까지 차이 5가 남는다",
      narration: "설명을 위해 가스 수치를 줄였다. 두 건까지 양쪽 모두 10씩 써서 누적 값이 20이다. 다섯째까지 나머지 두 거래는 양쪽 모두 20과 10씩 쓴다. 누적 값의 차이 5는 셋째 거래에서 생겼다.",
      mentions: ["두 건까지", "다섯째까지"],
    },
    {
      label: "조건", title: "부모 자료부터 맞춘다", subtitle: "두 실행기에 무엇을 맞출까?",
      diagram: { ...draw([["실험 조건", "한 건"], ["판본 기록", "v2.8.1"], ["부모 자료", "같은 루트"], ["본문 입력", "같은 순서"]]), zoom },
      takeaway: "본문 입력을 그대로 준다",
      narration: "기준 구현과 바꾼 구현의 판본 기록에 소스 해시와 라이브러리 설정을 넣는다. 동일한 본문 입력을 두 프로그램에 준다. 프로세스와 저장 공간은 분리한다.",
      mentions: ["판본 기록", "본문 입력"],
    },
    {
      label: "담당", title: "검증 담당이 헤더와 맞춘다", subtitle: "결과를 만든 쪽이 승인할까?",
      diagram: { ...draw([["출발 상태", "고정한 값"], ["실행기", "임시 결과"], ["검증 담당", "기댓값 대조"], ["체인 갱신", "검증 통과"]]), zoom },
      takeaway: "체인 갱신은 검사 뒤에 한다",
      narration: "실행기는 고정한 상태를 읽어 영수증과 임시 변경분을 만든다. 체인 갱신 경로가 승인한 블록을 반영한다. 기록을 모으는 도구가 판정을 바꾸면 안 된다.",
      mentions: ["실행기", "체인 갱신"],
    },
    {
      label: "영수증", title: "첫 불일치는 3번이다", subtitle: "어느 기록부터 꺼낼까?",
      diagram: { ...draw([["두 합계", "90과 95"], ["거래 순서", "1번부터"], ["첫 불일치", "3번"], ["블록 기록", "변경 전후"]]), zoom },
      takeaway: "블록 기록도 꺼내 대조한다",
      narration: "거래 순서대로 같은 번호의 영수증을 나란히 놓고 성공 여부와 누적 가스를 읽는다. 같은 실험 번호의 블록 기록에서 계정의 변경 전후 값과 요청, 검증 항목을 함께 찾는다.",
      mentions: ["거래 순서", "블록 기록", "변경 전후"],
    },
    {
      label: "중단", title: "실행 직후에는 영수증이 있다", subtitle: "언제 멈췄는지 왜 적을까?",
      diagram: { ...draw([["대상 블록", "한 개"], ["실행 전", "결과 없음"], ["실행 직후", "판정 대기"], ["공개 직전", "미반영"]]), zoom },
      takeaway: "공개 직전에도 기준 상태는 같다",
      narration: "실행 전에는 이 블록의 임시 결과가 없다. 첫 중단 지점이다. 공개 직전에는 검증을 통과했어도 기준 체인에 반영되지 않았다. 세 경우 모두 재시작해 결과를 맞춘다.",
      mentions: ["실행 전", "공개 직전"],
    },
    {
      label: "판정", title: "입력 오류는 별개다", subtitle: "실패를 어떻게 나눌까?",
      diagram: { ...draw([["호출 결과", "REVERT"], ["내부 취소", "영수증 유지"], ["입력 오류", "거래 거절"], ["루트 차이", "블록 거절"]]), zoom },
      takeaway: "루트 차이도 거절 사유다",
      narration: "내부 취소로 호출 중의 변경이 사라져도 실패 영수증과 사용한 가스 정보는 남는다. 실행을 마쳐도 헤더와 루트 차이가 있으면 그 결과를 기준 체인에 반영하지 않는다.",
      mentions: ["내부 취소", "루트 차이"],
    },
    {
      label: "복구", title: "원래 설정과 자료를 되돌린다", subtitle: "변경한 쪽을 어떻게 격리할까?",
      diagram: { ...draw([["불일치", "한 항목"], ["요청 차단", "새 판본 0건"], ["원래 설정", "저장 자료"], ["재개 조건", "모두 일치"]]), zoom },
      takeaway: "재개 조건을 다시 확인한다",
      narration: "변경한 쪽의 요청 차단부터 시작한다. 기존 프로그램은 계속 동작한다. 재시작 뒤 부모 상태와 기준 체인 끝, 모든 입력의 결과가 일치해야 재개 조건을 만족한다.",
      mentions: ["요청 차단", "재개 조건"],
    },
    {
      label: "측정", title: "복구 시간을 잰다", subtitle: "어떤 값을 먼저 잴까?",
      diagram: { ...draw([["기준 자료", "한 실험"], ["결과 확인", "영수증 등"], ["복구 시간", "재시작 등"], ["실행 시간", "p95·p99"]]), zoom },
      takeaway: "실행 시간과 자원 사용량을 잰다",
      narration: "결과 확인에서는 영수증과 가스, 로그와 요청, 상태 루트를 대조한다. 실행 시간의 중앙값과 p95, p99를 함께 본다. 아직 실제 장비의 수치는 없다.",
      mentions: ["결과 확인", "실행 시간"],
    },
    {
      label: "결정", title: "채택 조건은 복구까지 포함한다", subtitle: "더 빨라도 기각할 때는?",
      diagram: { ...draw([["변경안", "제안 상태"], ["즉시 기각", "오승인 1건"], ["채택 조건", "모든 시험"], ["재검토", "판본 변경"]]), zoom },
      takeaway: "재검토할 시점도 정한다",
      narration: "잘못된 거래를 한 번이라도 승인하면 즉시 기각한다. 일부 상태만 노출해도 마찬가지다. 라이브러리와 저장 방식, 작업량이나 서비스 목표가 달라지면 재검토한다.",
      mentions: ["즉시 기각", "재검토"],
    },
    {
      label: "근거", title: "검사 항목은 다른 코드에 있다", subtitle: "코드와 실험의 차이는?",
      diagram: { ...draw([["고정 소스", "v2.8.1"], ["반환 순서", "거래 전후"], ["검사 항목", "가스·로그"], ["실제 성능", "측정 전"]]), zoom },
      takeaway: "실제 성능은 장비에서 잰다",
      narration: "거래 전후의 처리와 결과 반환 순서는 고정한 코드에서 확인한다. 실제 성능과 복구에 걸린 시간은 같은 조건에서 두 프로그램을 실행해 따로 재야 한다.",
      mentions: ["반환 순서", "거래 전후", "실제 성능"],
    },
  ],
};
