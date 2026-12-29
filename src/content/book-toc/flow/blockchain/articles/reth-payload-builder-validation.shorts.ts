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

const zoom = { path: ["3권 실행 노드", "3부 전파와 조립", "9장 후보 조립"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc63-main", tag: "조립 중단", question: "해시가 같으면 성공일까?",
  scenes: [
    {
      label: "중단", title: "변경판은 이번 조립에 실패했다", subtitle: "직전 후보가 남았다면?",
      diagram: { ...draw([["작업 기한", "마감 직전"], ["기준판", "조립 성공"], ["변경판", "시도 오류"], ["남은 후보", "0xa1…"]]), zoom },
      takeaway: "남은 후보가 실패를 가릴 수 있다",
      narration: "기준판은 이번에 후보를 조립했다. 변경한 프로그램은 시도 중 오류가 났지만 전과 같은 후보를 내놓았다고 가정한다. 남은 후보의 해시가 양쪽 모두 0xa1…이다. 어느 시도에서 나왔는지 함께 봐야 첫 차이를 알 수 있다.",
      mentions: ["기준판", "남은 후보", "0xa1…"],
    },
    {
      label: "입력", title: "시작 상태를 맞춘다", subtitle: "같은 입력을 어떻게 되살릴까?",
      diagram: { ...draw([["실행 번호", "두 판 묶음"], ["비교 대상", "파일과 체인"], ["시작 상태", "부모와 속성"], ["재생 일정", "거래와 시각"]]), zoom },
      takeaway: "재생 일정도 같게 한다",
      narration: "비교 대상인 두 실행 파일과 체인의 설정을 기록한다. 어떤 부분을 바꿨는지도 적는다. 재생 일정에는 거래 원본과 첨부 자료가 도착할 때, 후보를 조회할 때와 재시작할 때를 적는다.",
      mentions: ["비교 대상", "파일과 체인", "재생 일정"],
    },
    {
      label: "격리", title: "둘째 노드는 자기 상태만 바꾼다", subtitle: "두 노드는 무엇만 공유할까?",
      diagram: { ...draw([["시험 자료", "같은 거래"], ["첫 노드", "전용 저장소"], ["둘째 노드", "전용 저장소"], ["기록 담당", "읽기 전용"]]), zoom },
      takeaway: "기록 담당은 상태를 바꾸지 않는다",
      narration: "첫 노드에서 거래 대기열과 작업 번호를 자기 저장소에만 기록한다. 기록 담당은 양쪽의 결과를 읽어 차이를 남긴다. 상태를 덮어쓰거나 이전 버전을 복구하는 일에는 관여하지 않는다.",
      mentions: ["첫 노드", "기록 담당"],
    },
    {
      label: "기록", title: "시도 결과는 서로 다르다", subtitle: "0xa1…만 봐도 충분할까?",
      diagram: { ...draw([["같은 해시", "0xa1…"], ["결과 비교", "일치"], ["시도 결과", "성공과 실패"], ["반환 출처", "이번과 이전"]]), zoom },
      takeaway: "반환 출처를 확인한다",
      narration: "결과 비교의 첫 줄은 양쪽 모두 0xa1…이다. 그 아래에 조립 결과와 오류를 남긴다. 반환 출처를 보면 왼쪽은 이번에 만든 후보를, 오른쪽은 전에 만든 후보를 내줬다. 해시만 저장하면 놓치는 차이다.",
      mentions: ["0xa1…", "결과 비교", "반환 출처"],
    },
    {
      label: "시각", title: "진행 중인 시도를 살핀다", subtitle: "조회하는 시점만 바꾸면?",
      diagram: { ...draw([["조립 요청", "같은 속성"], ["조립 전", "후보 없음"], ["진행 중", "대기 시간"], ["완료 후", "재조회"]]), zoom },
      takeaway: "완료 후 같은 번호로 다시 묻는다",
      narration: "조립 전 조회에서 후보가 없을 때 어떤 대체 결과를 고르는지 본다. 완료 후 같은 번호로 다시 조회한다. 작업을 목록에서 뺐는지, 임시 보관 결과를 돌려줬는지도 확인한다.",
      mentions: ["조립 전", "완료 후"],
    },
    {
      label: "실패", title: "오류 종류를 확인한다", subtitle: "모르는 번호로 요청하면?",
      diagram: { ...draw([["이전 번호", "재시작 전"], ["작업 목록", "없음"], ["오류 종류", "번호 불명"], ["새 요청", "합의 측"]]), zoom },
      takeaway: "합의 측이 새 요청을 보낸다",
      narration: "재시작 후 작업 목록에도 저장된 응답에도 예전 번호가 없다고 하자. 합의 클라이언트가 조립 조건을 담아 새 요청을 보낸다. 거래 한 건을 건너뛸 때와 복구 순서가 다르다.",
      mentions: ["작업 목록", "새 요청", "합의 측"],
    },
    {
      label: "복구", title: "원래 경로에서 요청을 받는다", subtitle: "영수증이 다르면 어디로 돌릴까?",
      diagram: { ...draw([["차이 발견", "영수증"], ["요청 차단", "변경판 0건"], ["원래 경로", "기존 주소"], ["전체 재생", "같은 입력"]]), zoom },
      takeaway: "전체 재생으로 복구를 확인한다",
      narration: "요청 차단 뒤 변경한 판에 도착한 요청이 0건인지 확인한다. 처음 달라진 기록을 남긴다. 전체 재생에서 모든 결과가 원래와 일치해야 다시 요청을 받는다. 복구 후 예전 번호의 처리도 대조한다.",
      mentions: ["요청 차단", "전체 재생"],
    },
    {
      label: "비용", title: "복구 확인도 통과해야 한다", subtitle: "비교할 순서를 어떻게 정할까?",
      diagram: { ...draw([["두 기록", "실행 결과"], ["내용 확인", "루트와 영수증"], ["복구 확인", "재시작 뒤"], ["비용 측정", "시간과 자원"]]), zoom },
      takeaway: "마지막에 비용 측정을 한다",
      narration: "내용 확인에는 블록의 바이트와 루트, 거래 영수증이 모두 필요하다. 비용 측정에서 작업당 CPU와 메모리, 조회 시간의 95백분위수와 복구 시간을 살핀다. 실제 측정값은 아직 없다.",
      mentions: ["내용 확인", "비용 측정"],
    },
    {
      label: "판단", title: "관찰 예시에서는 후보가 나왔다", subtitle: "한 번의 불일치도 중요할까?",
      diagram: { ...draw([["제안", "변경 검토"], ["기대 응답", "번호 불명"], ["관찰 예시", "다른 후보"], ["채택 여부", "기각"]]), zoom },
      takeaway: "채택 여부는 한 번으로 갈린다",
      narration: "재시작으로 예전 번호를 잃었다. 기대 응답은 번호를 모른다는 오류다. 이 경우 채택 여부를 판단할 때 속도를 따질 필요가 없다. 다른 후보를 한 번만 내줘도 기각한다.",
      mentions: ["기대 응답", "다른 후보", "채택 여부", "기각"],
    },
    {
      label: "근거", title: "공개 규격에서 버전을 확인한다", subtitle: "코드로 조립 시간을 알 수 있을까?",
      diagram: { ...draw([["기준 버전", "v2.8.1"], ["공식 구현", "후보 교체"], ["공개 규격", "요청과 응답"], ["현장 시험", "아직 안 함"]]), zoom },
      takeaway: "현장 시험은 아직 남았다",
      narration: "공식 구현에는 후보를 교체하는 시점과 작업이 사라진 뒤의 조회 처리가 나온다. 현장 시험을 하지 않았으므로 조립 시간과 수익, 복구 성공 여부를 아직 알 수 없다.",
      mentions: ["공식 구현", "현장 시험"],
    },
  ],
};
