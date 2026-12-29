// 장면 1 overview, 장면 2 environment, 장면 3 baseline, 장면 4 experiment, 장면 5 recovery, 장면 6 metrics, 장면 7 decision, 장면 8 evidence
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

const zoom = { path: ["3권 실행 노드", "1부 노드 시작", "2장 저장 구조"], origin: { x: 66, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc39-main", tag: "다시 연 쪽", question: "25를 넣고 다시 열면 어떻게 될까?",
  scenes: [
    {
      label: "시작", title: "두 쪽으로 나누고 부모를 고친다", subtitle: "25가 보이지 않으면?",
      diagram: { ...draw([["저장한 쪽", "잎에 25"], ["네 칸", "10·20·30·40"], ["두 쪽", "나눠 저장"], ["다시 열기", "조회 확인"]]), zoom },
      takeaway: "다시 열기 뒤의 답이 중요하다",
      narration: "네 칸을 채운 뒤 그 사이에 25를 넣는다. 파일에 키를 썼다고 해서 조회까지 성공한다고 장담할 수는 없다. 다시 열기 뒤 25를 찾아본다. 저장을 확정했는데 키를 찾을 수 없다면 비용 비교를 멈춘다.",
      mentions: ["네 칸", "다시 열기"],
    },
    {
      label: "기록", title: "입력 순서를 맞춘다", subtitle: "시험을 어떻게 다시 해 볼까?",
      diagram: { ...draw([["실행 정보", "한 묶음"], ["판본", "소스와 형식"], ["입력 순서", "ops-017"], ["시드", "23"]]), zoom },
      takeaway: "시드 23으로 순서를 재현한다",
      narration: "프로그램 판본과 페이지 형식, 키를 비교하는 규칙을 실행 기록표에 적는다. 그림에 나온 시드 23도 남긴다. 장비와 동기화 조건까지 같았는지 확인한다.",
      mentions: ["판본", "시드", "23"],
    },
    {
      label: "비교", title: "정렬 맵은 답을 따로 구한다", subtitle: "답을 두 번 구하는 이유는?",
      diagram: { ...draw([["키 추가", "25"], ["시험 색인", "페이지 기록"], ["정렬 맵", "기대 순서"], ["확인할 답", "단건과 범위"]]), zoom },
      takeaway: "확인할 답은 두 종류다",
      narration: "시험 색인에 25를 추가한다. 색인은 페이지를 나누고 새 연결을 기록한다. 확인할 답은 25 한 건과 그 주변의 키를 순서대로 읽은 결과다. 둘 중 하나라도 다르면 이유부터 찾는다.",
      mentions: ["25", "시험 색인", "확인할 답"],
    },
    {
      label: "경계", title: "다섯 항목이면 넘친다", subtitle: "몇 번째에 뿌리가 나뉠까?",
      diagram: { ...draw([["용량", "4개"], ["세 항목", "한 칸 남음"], ["다섯 항목", "용량 초과"], ["새 뿌리", "잎 두 장"]]), zoom },
      takeaway: "새 뿌리는 두 잎을 가리킨다",
      narration: "비어 있는 페이지에 세 항목을 넣으면 한 칸이 남는다. 네 개까지는 한 장에 들어간다. 다섯 번째로 25를 넣으면 새 뿌리가 생긴다. [10,20]과 [25,30,40]을 담은 잎에 모두 갈 수 있는지 확인한다.",
      mentions: ["세 항목", "새 뿌리"],
    },
    {
      label: "복구", title: "대체 경로를 확보한다", subtitle: "한 번이라도 다른 답이 나오면?",
      diagram: { ...draw([["비교 결과", "불일치"], ["격리", "쓰기 중지"], ["대체 경로", "기존 색인"], ["재구성", "다시 대조"]]), zoom },
      takeaway: "재구성 뒤 다시 대조한다",
      narration: "차이가 있으면 시험 대상을 격리한다. 쓰기를 멈추고 문제가 생긴 파일과 작업 순서를 복사해 둔다. 이전 버전이 새 형식을 읽지 못하면 원본 표로 색인을 재구성한다. 단건과 범위 조회가 모두 맞은 뒤에만 전환한다.",
      mentions: ["격리", "재구성", "다시 대조"],
    },
    {
      label: "비용", title: "캐시 조건을 맞춘다", subtitle: "한 장이 두 장이 되면 느려질까?",
      diagram: { ...draw([["측정 전", "정확성 확인"], ["경로 길이", "1장→2장"], ["캐시", "조건 고정"], ["응답 시간", "p50·p99"]]), zoom },
      takeaway: "응답 시간도 따로 잰다",
      narration: "이 예에서 경로 길이는 뿌리를 포함해 두 장으로 바뀐다. 디스크를 몇 번 읽는지는 따로 재야 한다. 응답 시간의 p50과 p95, p99를 비교한다. 아직 측정 전이므로 우열을 정할 수 없다.",
      mentions: ["측정 전", "경로 길이", "응답 시간"],
    },
    {
      label: "판정", title: "기각 사유를 먼저 살핀다", subtitle: "평균 시간만 줄면 채택할까?",
      diagram: { ...draw([["채택 검토", "변경안"], ["복구 가능", "모두 도달"], ["기각 사유", "형식 불일치"], ["결정 상태", "제안 단계"]]), zoom },
      takeaway: "결정 상태는 아직 제안이다",
      narration: "복구 가능 여부를 보려면 모든 잎에 도달하는지와 조회 결과가 맞는지 확인한다. 실제 조건에서 반복한 시험 결과가 없으므로 결정 상태는 제안이다. 성능과 공간 조건도 확인해야 한다.",
      mentions: ["복구 가능", "결정 상태"],
    },
    {
      label: "도구", title: "부모 검사로 연결도 살핀다", subtitle: "검사를 통과하면 다 끝날까?",
      diagram: { ...draw([["제품", "18.6"], ["기본 검사", "순서 확인"], ["부모 검사", "연결 확인"], ["확인 한계", "추가 대조"]]), zoom },
      takeaway: "확인 한계를 기록한다",
      narration: "PostgreSQL의 기본 검사로 키 순서 같은 조건을 확인한다. 확인 한계를 남긴다. 검사에서 문제가 드러나지 않아도 모든 결과와 재시작 동작을 별도로 대조해야 한다.",
      mentions: ["기본 검사", "확인 한계"],
    },
  ],
};
