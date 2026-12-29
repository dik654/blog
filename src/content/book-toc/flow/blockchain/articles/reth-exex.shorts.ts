// 장면 1 overview, 장면 2 case, 장면 3 notification, 장면 4 manager-delivery, 장면 5 durable-apply, 장면 6 finished-height, 장면 7 retention, 장면 8 backpressure, 장면 9 restart, 장면 10 failure-boundary, 장면 11 evidence, 장면 12 self-check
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

const zoom = { path: ["3권 실행 노드", "3부 전파와 조립", "10장 조회 결과"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc68-main", tag: "파생 기록", question: "105와 105′는 같을까?",
  scenes: [
    {
      label: "변경", title: "공통 조상은 102다", subtitle: "같은 높이의 기록을 왜 바꿀까?",
      diagram: { ...draw([["변경 알림", "갈래 교체"], ["이전 위치", "105"], ["공통 조상", "102"], ["따라 쓴 상태", "105′"]]), zoom },
      takeaway: "따라 쓴 상태에는 105′가 남는다",
      narration: "검색 색인을 관리하는 확장 기능 A의 이전 위치는 105다. 기준 체인이 바뀌어 그 높이에 다른 블록 105′가 들어왔다. 따라 쓴 상태를 확인하려면 새로 쓴 행과 마지막 블록의 번호와 해시가 함께 남았는지 봐야 한다.",
      mentions: ["이전 위치", "105", "따라 쓴 상태", "105′"],
    },
    {
      label: "두 갈래", title: "B의 분석은 102에서 멈췄다", subtitle: "A와 B는 어디부터 다를까?",
      diagram: { ...draw([["갈림점", "102"], ["A의 색인", "105까지"], ["B의 분석", "102까지"], ["새 시작", "103′"]]), zoom },
      takeaway: "새 시작은 양쪽 모두 103′부터다",
      narration: "A의 색인에는 103부터 105까지 예전 자료가 있다. 105부터 거꾸로 지워 102로 돌아온다. 두 확장 기능의 새 시작은 103′부터다. 번호는 103이어도 해시는 이전 블록과 다르다.",
      mentions: ["102", "A의 색인", "105까지", "새 시작", "103′"],
    },
    {
      label: "알림", title: "추가할 쪽은 103′부터다", subtitle: "어떤 순서로 고칠까?",
      diagram: { ...draw([["갈래 알림", "두 구간"], ["되돌릴 쪽", "103"], ["추가할 쪽", "103′"], ["처리 담당", "확장 기능"]]), zoom },
      takeaway: "처리 담당은 확장 기능이다",
      narration: "되돌릴 쪽을 알림에서 꺼낸다. 105에서 104를 거쳐 103의 행까지 거꾸로 지운다. 처리 담당인 확장 기능이 실제 행을 바꾼다. Reth는 어떤 블록을 빼고 더할지 알린다.",
      mentions: ["되돌릴 쪽", "103", "처리 담당", "확장 기능"],
    },
    {
      label: "전달", title: "전용 통로는 한 칸씩이다", subtitle: "보관할 자리가 각각 몇 개일까?",
      diagram: { ...draw([["알림 한 건", "두 곳으로"], ["공용 버퍼", "1,024개"], ["전용 통로", "한 칸씩"], ["전달 완료", "저장 전 가능"]]), zoom },
      takeaway: "전달 완료여도 저장 전일 수 있다",
      narration: "공용 버퍼는 기본으로 최대 1,024개를 담는다. 두 곳에 모두 전달할 때까지 필요한 알림은 남겨 둔다. 전달 완료는 통로에 넣었다는 뜻이다. 검색 결과를 바꾸는 일은 아직 시작하지 않았을 수 있다.",
      mentions: ["공용 버퍼", "1,024개", "전달 완료"],
    },
    {
      label: "저장", title: "위치만 저장하면 누락될 수 있다", subtitle: "행과 위치가 따로 남으면?",
      diagram: { ...draw([["바뀐 갈래", "103′"], ["행만 저장", "위치 102"], ["위치만 저장", "행 누락"], ["동시 저장", "행과 105′"]]), zoom },
      takeaway: "동시 저장으로 둘을 맞춘다",
      narration: "행만 저장해 위치가 102로 남으면 다음에 103′부터 같은 행을 또 쓸 수 있다. 동시 저장으로 행과 위치가 함께 확정된다. 105′가 그대로 기준 체인에 있으면 그다음부터 이어 간다.",
      mentions: ["103′", "행만 저장", "동시 저장"],
    },
    {
      label: "완료", title: "이전 자료가 더 필요 없는지 본다", subtitle: "A가 끝났다고 알릴 때는?",
      diagram: { ...draw([["A의 작업", "105′"], ["저장 확인", "행과 해시"], ["이전 자료", "더 안 씀"], ["완료 신호", "105와 해시"]]), zoom },
      takeaway: "완료 신호에 두 값을 담는다",
      narration: "저장 확인으로 행과 위치를 모두 남겼는지 본다. 위치에는 블록 번호와 해시를 쓴다. 완료 신호는 높이 105와 새 갈래의 해시를 함께 보낸다. 나중에 갈래가 바뀌면 더 낮은 위치도 보낼 수 있다.",
      mentions: ["저장 확인", "완료 신호"],
    },
    {
      label: "로그 정리", title: "해시 대조를 먼저 한다", subtitle: "A가 끝나면 어디까지 지울까?",
      diagram: { ...draw([["두 보고", "105′·102"], ["가장 느린 곳", "102"], ["해시 대조", "둘 다 일치"], ["정리 기준", "102"]]), zoom },
      takeaway: "정리 기준에는 확정 높이도 들어간다",
      narration: "가장 느린 곳은 102에서 멈춘 B다. 두 확장 기능이 모두 처리했다고 알린 높이는 102다. 정리 기준은 105와 102, 확정 높이 104 중 가장 낮은 102다. A의 보고만 보고 105까지 지울 수 없다.",
      mentions: ["가장 느린 곳", "102", "정리 기준"],
    },
    {
      label: "정체", title: "남은 용량이 0이 된다", subtitle: "B가 계속 읽지 않으면?",
      diagram: { ...draw([["B의 통로", "한 칸"], ["전송 대기", "빈칸 없음"], ["남은 용량", "0"], ["보내는 쪽", "대기"]]), zoom },
      takeaway: "보내는 쪽도 기다린다",
      narration: "B 쪽에 전송 대기가 생긴다. 다음 알림은 A에 이미 보냈어도 B에 아직 전하지 못했다. 보내는 쪽도 공간이 생길 때까지 기다린다. 통로가 닫히면 관리자가 오류를 돌려준다.",
      mentions: ["전송 대기", "보내는 쪽", "대기"],
    },
    {
      label: "재시작", title: "누락 구간을 먼저 채운다", subtitle: "B는 무엇부터 받을까?",
      diagram: { ...draw([["B의 위치", "102"], ["해시 확인", "기준에 있음"], ["누락 구간", "103′∼105′"], ["대기 알림", "먼저 전달"]]), zoom },
      takeaway: "대기 알림부터 처리한다",
      narration: "해시 확인 결과 102가 현재 기준 체인에도 있다. B가 따로 되돌릴 구간은 없다. 대기 알림을 다 전달하면 이후 알림을 평소대로 받는다. 과거를 따라잡는 사이에도 통로를 계속 비운다.",
      mentions: ["102", "해시 확인", "대기 알림"],
    },
    {
      label: "오류", title: "로그 조회에서도 찾지 못한다", subtitle: "저장한 해시가 갈래에서 빠지면?",
      diagram: { ...draw([["저장 위치", "예전 105"], ["기준 비교", "일치 안 함"], ["로그 조회", "알림 없음"], ["복구 결과", "오류"]]), zoom },
      takeaway: "복구 결과는 오류다",
      narration: "기준 비교 결과 105는 새 갈래에 없다. 저장한 번호는 현재 노드의 높이보다 앞서지 않는다. 복구 결과로 오류를 돌려준다. 현재의 105′를 처리했다고 임의로 기록하지 않는다.",
      mentions: ["기준 비교", "복구 결과", "오류"],
    },
    {
      label: "근거", title: "개별 저장소는 따로 확인한다", subtitle: "누가 어디까지 보장할까?",
      diagram: { ...draw([["대상 판본", "v2.8.1"], ["구현 확인", "알림 관리"], ["개별 저장소", "행과 위치"], ["실측 전", "지연과 용량"]]), zoom },
      takeaway: "지연과 용량은 실측 전이다",
      narration: "구현 확인으로는 알림을 전달하고 다시 보내는 순서와 완료 위치의 의미를 알 수 있다. 처리 시간과 로그 증가량, 메모리 점유량은 실측 전이다. 기본 설정만 보고 현장 처리량을 알 수 없다.",
      mentions: ["구현 확인", "실측 전", "지연과 용량"],
    },
    {
      label: "복습", title: "반영 위치를 행과 함께 남긴다", subtitle: "105′까지 알림이 오면 끝일까?",
      diagram: { ...draw([["상황", "전송 성공"], ["남은 일", "행 교체"], ["반영 위치", "105′"], ["두 곳의 끝", "102"]]), zoom },
      takeaway: "두 곳의 끝을 함께 본다",
      narration: "남은 일은 105부터 103까지 거꾸로 지우고 새 행을 쓰는 것이다. 전송 성공만으로는 처리 여부를 모른다. 두 곳의 끝을 함께 보면 B가 102까지 마쳤을 때 공통으로 처리한 높이는 102다. A의 처리 위치는 그보다 앞선 105′다.",
      mentions: ["전송 성공", "남은 일", "105′", "두 곳의 끝", "102"],
    },
  ],
};
