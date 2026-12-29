// 장면 1 overview, 장면 2 case, 장면 3 missing-head, 장면 4 short-gap, 장면 5 backfill-sync, 장면 6 full-sync, 장면 7 unwind, 장면 8 live-sync, 장면 9 evidence, 장면 10 self-check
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

const zoom = { path: ["3권 실행 노드", "3부 전파와 조립", "10장 조회 결과"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc66-main", tag: "동기화", question: "어디까지 따라잡았을까?",
  scenes: [
    {
      label: "간격", title: "빠진 부모를 먼저 채운다", subtitle: "목표가 보이면 실행할 수 있을까?",
      diagram: { ...draw([["모르는 블록", "1,008"], ["현재 위치", "1,000"], ["빠진 부모", "1,001"], ["따라잡은 지점", "검증한 끝"]]), zoom },
      takeaway: "따라잡은 지점은 검증한 높이다",
      narration: "현재 위치는 1,000이다. 합의 클라이언트는 1,008의 해시를 보냈다. 이 노드가 아직 모르는 블록이다. 따라잡은 지점은 파일을 받은 높이와 다를 수 있다. 필요한 작업을 모두 연속해서 마친 곳을 확인한다.",
      mentions: ["모르는 블록", "1,008", "현재 위치", "1,000", "따라잡은 지점"],
    },
    {
      label: "사례", title: "직전 블록이 없다", subtitle: "1,008만 받으면 무엇이 빠질까?",
      diagram: { ...draw([["송금", "10 ETH"], ["송금 후보", "1,008"], ["직전 블록", "1,007"], ["빠진 수", "7개"]]), zoom },
      takeaway: "빠진 수는 일곱 개다",
      narration: "송금 후보에는 A가 B에게 10 ETH를 보내는 거래가 들어 있다. 실행하려면 바로 앞 블록의 상태가 필요하다. 빠진 수는 1,007에서 1,000을 뺀 일곱 개다. 어느 방식으로 채울지는 노드에 설정한 기준과 목표에 달렸다.",
      mentions: ["송금", "10 ETH", "송금 후보", "1,007", "빠진 수"],
    },
    {
      label: "응답", title: "응답 상태는 SYNCING이다", subtitle: "자료가 모자라면 무효일까?",
      diagram: { ...draw([["선택 정보", "해시 세 개"], ["검색", "찾지 못함"], ["응답 상태", "SYNCING"], ["자료 요청", "블록 한 개"]]), zoom },
      takeaway: "블록 한 개를 요청한다",
      narration: "검색 결과를 살핀다. 이 노드의 기준 체인과 메모리에 둔 유효한 갈래에서 목표 블록을 찾지 못했다. 이웃에게 블록 한 개를 요청한다. 상황에 따라 안전한 블록이나 끝 블록, 보관한 조상 중 가장 이른 블록을 먼저 찾는다.",
      mentions: ["검색", "블록 한 개"],
    },
    {
      label: "짧은 구간", title: "실행 순서는 부모부터다", subtitle: "짧은 구간은 어떻게 이어질까?",
      diagram: { ...draw([["받은 후보", "1,008"], ["연속 범위", "일곱 개"], ["실행 순서", "1,001부터"], ["기준 반영", "선택 확인"]]), zoom },
      takeaway: "기준 반영에는 선택도 필요하다",
      narration: "연속 범위를 정할 수 있고 간격이 기준보다 짧다고 하자. 이웃에게 1,001부터 1,007까지 요청한다. 부모부터 이어진 갈래가 유효하고 합의 측이 고른 경로와 일치해야 기준 반영을 마칠 수 있다. 최종 확정 전에는 바뀔 수 있다.",
      mentions: ["연속 범위", "1,001부터", "기준 반영"],
    },
    {
      label: "긴 구간", title: "과거 처리에 기록을 맡긴다", subtitle: "누가 기준 체인을 기록할까?",
      diagram: { ...draw([["기준 초과", "목표 없음"], ["기존 작업", "종료 대기"], ["과거 처리", "단독 기록"], ["새 블록", "임시 보관"]]), zoom },
      takeaway: "새 블록은 실행하지 않고 둔다",
      narration: "기존 작업이 저장소를 사용한다면 먼저 끝나기를 기다린다. 기다리는 사이 목표가 달라졌는지 다시 본다. 새 블록은 임시 보관하고 체인 선택 요청에는 SYNCING으로 응답한다. 두 경로가 같은 상태를 동시에 쓰지 않는다.",
      mentions: ["기존 작업", "새 블록", "임시 보관"],
    },
    {
      label: "진척", title: "실행과 마감은 1,005까지다", subtitle: "네 단계 중 어디를 따라갈까?",
      diagram: { ...draw([["필수 단계", "4개"], ["헤더와 본문", "1,008"], ["실행과 마감", "1,005"], ["공통 높이", "1,005"]]), zoom },
      takeaway: "공통 높이는 네 값 중 가장 작다",
      narration: "헤더와 본문을 모두 1,008까지 받았다. 이 높이만 보고 동기화를 마쳤다고 할 수 없다. 공통 높이는 같은 목표를 따라가는 네 단계가 모두 끝낸 1,005다. 다음 세 블록은 아직 검증을 마치지 못했다.",
      mentions: ["헤더와 본문", "1,008", "1,005", "공통 높이"],
    },
    {
      label: "되돌림", title: "역순 정리는 색인부터 시작한다", subtitle: "실행 상태를 먼저 지우면?",
      diagram: { ...draw([["검증 오류", "루트 불일치"], ["진행 중단", "더 안 늘림"], ["역순 정리", "색인부터"], ["새 목표", "선택 재확인"]]), zoom },
      takeaway: "새 목표를 확인하고 다시 잇는다",
      narration: "진행 중단 뒤에 올바른 높이로 돌아간다. 실행 상태를 먼저 지우면 그 상태를 가리키는 색인이 남을 수 있다. 무효로 판정한 헤더를 기록한다. 합의 측이 보내는 체인 선택으로 새 목표를 잡는다.",
      mentions: ["진행 중단", "새 목표"],
    },
    {
      label: "복귀", title: "남은 거리를 다시 잰다", subtitle: "기다리는 동안 목표가 바뀌면?",
      diagram: { ...draw([["완료 신호", "과거 처리 끝"], ["저장 확인", "해시 대조"], ["남은 거리", "짧은 경우"], ["실시간 복귀", "엔진 트리"]]), zoom },
      takeaway: "실시간 복귀 후에도 한 곳만 쓴다",
      narration: "저장 확인을 위해 계산을 마친 높이의 해시를 읽는다. 메모리와 저장소가 가리키는 위치를 맞춘다. 실시간 복귀 뒤에는 엔진 트리가 기준 체인을 기록한다. 외부 색인기는 변경 알림을 받아 자기 처리 위치를 따로 저장한다.",
      mentions: ["저장 확인", "실시간 복귀", "엔진 트리"],
    },
    {
      label: "근거", title: "버전과 설정이 경로에 영향을 준다", subtitle: "여덟 칸이면 항상 경로가 같을까?",
      diagram: { ...draw([["예시 차이", "8"], ["외부 규격", "응답 의미"], ["버전과 설정", "v2.8.1"], ["미측정", "처리 시간"]]), zoom },
      takeaway: "장비별 처리 시간은 미측정이다",
      narration: "외부 규격은 체인 선택과 SYNCING의 의미를 정한다. 여덟 칸에서 경로를 바꾸라는 뜻은 없다. 처리 시간과 단계별 처리량, 저장 장치 사용량과 복구 시간은 미측정이다. 예시 번호로 속도를 추론할 수 없다.",
      mentions: ["외부 규격", "미측정", "처리 시간"],
    },
    {
      label: "복습", title: "실행 결과는 아직 없다", subtitle: "1,006은 어디까지 왔을까?",
      diagram: { ...draw([["확인 대상", "1,006"], ["수신", "완료"], ["실행 결과", "아직 없음"], ["외부 알림", "별도 위치"]]), zoom },
      takeaway: "외부 알림만으로 완료를 모른다",
      narration: "1,008까지 받았으니 1,006의 본문과 헤더도 수신했다. 앞 구간이 끊기지 않았다는 가정이다. 외부 알림은 기준 체인의 변경을 전한다. 실행과 동기화를 어디까지 마쳤는지와 외부에서 어디까지 반영했는지는 따로 확인한다.",
      mentions: ["1,006", "수신", "완료", "외부 알림"],
    },
  ],
};
