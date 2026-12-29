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

const zoom = { path: ["3권 실행 노드", "2부 블록 처리", "6장 비용 대조"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc52-main", tag: "경로 대조", question: "가스가 하나 더 있으면 무엇이 달라질까?",
  scenes: [
    {
      label: "가스 0", title: "한도 72에서는 32바이트가 나온다", subtitle: "남은 양이 같으면 결과도 같을까?",
      diagram: { ...draw([["같은 입력", "abc"], ["한도 71", "중단"], ["한도 72", "정상 반환"], ["남은 양", "둘 다 0"]]), zoom },
      takeaway: "남은 양만 보면 차이가 없다",
      narration: "abc를 처리하는 데 가스 72가 든다. 한도 71에서는 모자라서 중단되고 출력도 비어 있다. 남은 양은 둘 다 0이다. 두 프로그램의 결과를 비교할 때는 상태와 출력도 함께 본다.",
      mentions: ["abc", "한도 71", "중단", "남은 양", "둘 다 0"],
    },
    {
      label: "조건", title: "공통 자료는 읽기만 한다", subtitle: "어느 쪽을 바꿨는지 알려면?",
      diagram: { ...draw([["대조 대상", "두 판본"], ["기준 소스", "v2.8.1"], ["공통 자료", "주소와 입력"], ["분리 실행", "별도 저장"]]), zoom },
      takeaway: "분리 실행으로 결과를 따로 남긴다",
      narration: "기준 소스와 변경한 소스의 커밋과 설정을 따로 기록한다. 분리 실행을 위해 서로 다른 프로세스를 쓴다. 결과를 기록할 저장소도 나눈다.",
      mentions: ["기준 소스", "분리 실행"],
    },
    {
      label: "역할", title: "함수 조회 뒤 비용을 구한다", subtitle: "가스와 결과는 어디서 정할까?",
      diagram: { ...draw([["체인 설정", "블록 헤더"], ["규칙 선택", "Reth"], ["함수 조회", "0x02"], ["결과 변환", "남은 가스"]]), zoom },
      takeaway: "결과 변환은 처리기가 맡는다",
      narration: "Reth는 규칙 선택에 블록 헤더와 체인 설정을 쓴다. 결과 변환을 맡은 revm 코드가 반환 상태와 남은 가스, 출력을 실행기에 넘긴다.",
      mentions: ["체인 설정", "블록 헤더", "규칙 선택", "Reth", "결과 변환", "남은 가스"],
    },
    {
      label: "기록", title: "가스 소비량은 72다", subtitle: "한 호출마다 무엇을 적을까?",
      diagram: { ...draw([["호출 예", "CALL-02"], ["주소 목록", "0x02"], ["소비량", "72"], ["출력 기록", "32바이트"]]), zoom },
      takeaway: "출력 기록에 길이와 값을 남긴다",
      narration: "어느 규칙의 주소 목록에서 무엇을 찾았는지 남긴다. 예에서는 0x02에 SHA-256이 있다. 출력 기록에 32바이트 결과의 길이와 요약값을 남긴다. 정상 반환했는지도 함께 적는다.",
      mentions: ["주소 목록", "0x02", "출력 기록", "32바이트"],
    },
    {
      label: "경계", title: "정확한 양이면 모두 쓴다", subtitle: "72보다 1을 더 주면?",
      diagram: { ...draw([["필요량", "72"], ["하나 부족", "71→0"], ["정확한 양", "72→0"], ["하나 더", "73→1"]]), zoom },
      takeaway: "하나 더 주면 1이 남는다",
      narration: "가스가 하나 부족한 71이면 연산을 시작하지 못하고 호출이 중단된다. 73으로 하나 더 줘도 사용하는 가스는 72다. 남은 가스만 1로 달라지고 반환값은 같다.",
      mentions: ["72", "하나 부족", "하나 더"],
    },
    {
      label: "판정", title: "값 대조에서 차이를 찾는다", subtitle: "언제 즉시 기각할까?",
      diagram: { ...draw([["기대 결과", "32바이트"], ["길이 비교", "32와 32"], ["값 대조", "한 바이트"], ["기각 조건", "불일치 1건"]]), zoom },
      takeaway: "기각 조건은 한 건으로도 충분하다",
      narration: "길이 비교 결과가 같아도 실제 값은 다를 수 있다. 출력의 차이는 기각 조건이다. 주소 누락이나 가스 사용량과 반환 상태의 차이도 마찬가지다.",
      mentions: ["길이 비교", "기각 조건"],
    },
    {
      label: "복구", title: "복원 범위에 라이브러리도 포함한다", subtitle: "실행 파일만 되돌리면 될까?",
      diagram: { ...draw([["첫 차이", "기록 보존"], ["격리", "요청 0건"], ["복원 범위", "설정과 코드"], ["재시작 뒤", "전부 일치"]]), zoom },
      takeaway: "재시작 뒤 모든 입력을 다시 본다",
      narration: "새 구현을 격리하고 사용한 프로그램과 입력, 두 실행 기록을 남긴다. 재시작 뒤 함수 목록과 가스, 각 입력의 결과가 다시 일치해야 서비스를 재개한다.",
      mentions: ["격리", "재시작 뒤"],
    },
    {
      label: "비용", title: "복구 확인이 먼저다", subtitle: "처리량은 언제 비교할까?",
      diagram: { ...draw([["같은 조건", "두 프로그램"], ["정확성", "상태와 값"], ["복구 확인", "원래 판본"], ["시간 측정", "p50·p99"]]), zoom },
      takeaway: "시간 측정은 그 뒤에 한다",
      narration: "정확성은 함수와 반환 상태, 가스, 출력 바이트로 확인한다. 시간 측정에서 p50과 p95, p99를 함께 본다. 초당 호출 수와 자원 사용량도 기록한다.",
      mentions: ["정확성", "시간 측정"],
    },
    {
      label: "채택", title: "성능 목표도 충족해야 한다", subtitle: "한 번의 차이도 중요할까?",
      diagram: { ...draw([["제안 상태", "미측정"], ["결과 일치", "모든 입력"], ["성능 목표", "사전 설정"], ["재검토", "설정 변경"]]), zoom },
      takeaway: "설정 변경은 재검토할 이유다",
      narration: "모든 입력에 대한 결과 일치와 중단 뒤 복구를 확인한다. 일부만 끝난 결과를 성공으로 보이면 기각한다. 규칙이나 라이브러리, CPU 구조와 작업량이 바뀌면 재검토한다.",
      mentions: ["결과 일치", "모든 입력", "재검토", "설정 변경"],
    },
    {
      label: "근거", title: "규칙 코드에서 반환 조건을 찾는다", subtitle: "무엇을 더 확인해야 할까?",
      diagram: { ...draw([["판본 근거", "잠금 파일"], ["패키지", "43.0.3"], ["규칙 코드", "주소와 비용"], ["대상 장비", "측정 전"]]), zoom },
      takeaway: "대상 장비에서는 따로 확인한다",
      narration: "두 revm 패키지가 43.0.3으로 고정됐는지 확인한다. 대상 장비의 성능과 복구 시간은 동일한 조건에서 두 구현을 시험해야 알 수 있다.",
      mentions: ["패키지", "43.0.3", "대상 장비"],
    },
  ],
};
