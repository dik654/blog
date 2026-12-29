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

const zoom = { path: ["3권 실행 노드", "1부 노드 시작", "3장 저장 완료"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc41-main", tag: "중단과 복구", question: "다시 연 MDBX에서 무엇을 확인할까?",
  scenes: [
    {
      label: "시작", title: "재시작 뒤 101번을 골랐다", subtitle: "101번이 보이면 충분할까?",
      diagram: { ...draw([["중단한 시점", "쓰기 도중"], ["변경", "A=new"], ["재시작", "뿌리 2"], ["전체 행", "세대 확인"]]), zoom },
      takeaway: "전체 행도 101번과 맞아야 한다",
      narration: "A를 new로 변경하는 101번 쓰기를 시험한다. 중간에 시험 프로그램을 종료한다. 뿌리 2에서 읽은 전체 행을 비교한다. A에 100번의 값이 남았다면 서로 다른 세대가 섞인 셈이다.",
      mentions: ["변경", "뿌리 2", "전체 행"],
    },
    {
      label: "조건", title: "장치 설정을 기록한다", subtitle: "똑같이 시험하려면?",
      diagram: { ...draw([["판본", "v0.14.3"], ["소스", "f7a3a93"], ["장치", "캐시 상태"], ["실행 기록", "입력과 시드"]]), zoom },
      takeaway: "실행 기록을 한데 묶는다",
      narration: "같은 소스와 빌드 옵션을 썼는지 확인한다. 실행 기록에 입력 순서와 난수 시드, 기대 결과의 요약값을 함께 남긴다. 조건이 달라진 실행은 따로 비교한다.",
      mentions: ["소스", "실행 기록"],
    },
    {
      label: "담당", title: "독립 대조표가 답을 구한다", subtitle: "A의 답은 누가 계산할까?",
      diagram: { ...draw([["같은 입력", "A=new"], ["시험 대상", "MDBX"], ["독립 대조표", "값의 순서"], ["확인 도구", "읽기 전용"]]), zoom },
      takeaway: "확인 도구는 읽기만 한다",
      narration: "시험 대상인 MDBX가 데이터와 잠금 파일을 관리한다. 확인 도구가 두 결과를 읽어서 비교한다. 시험 파일을 고치면 누가 결과를 만들었는지 알 수 없다.",
      mentions: ["시험 대상", "MDBX", "확인 도구"],
    },
    {
      label: "기준", title: "확정 내역을 남긴다", subtitle: "무엇을 한 번에 바꿀까?",
      diagram: { ...draw([["쓰기", "한 작업"], ["기본 설정", "동기화"], ["확정 내역", "101번"], ["비교 항목", "한 가지"]]), zoom },
      takeaway: "비교 항목 하나만 바꾼다",
      narration: "기본 설정에서 기록을 확정하거나 취소한 뒤 다시 연다. 비교 항목을 동기화 방식으로 잡으면 장비와 나머지 조건은 그대로 둔다. 이래야 기록이 늦어진 원인을 좁힐 수 있다.",
      mentions: ["기본 설정", "동기화", "비교 항목"],
    },
    {
      label: "중단", title: "다시 열기 뒤 세대를 찾는다", subtitle: "중단 뒤에 무엇이 남을까?",
      diagram: { ...draw([["새 경로", "52·18·2"], ["중단 지점", "공개 전후"], ["다시 열기", "100과 101"], ["정전 시험", "별도 환경"]]), zoom },
      takeaway: "정전 시험을 구분한다",
      narration: "뿌리 2를 공개하기 전후로 중단 지점을 나눈다. 동기화 전과 후도 구분한다. 프로그램이 멈춰도 운영체제와 캐시는 남을 수 있다. 정전 시험에서는 가상 장비에서 캐시가 기록을 내보내는 조건도 확인한다.",
      mentions: ["중단 지점", "정전 시험"],
    },
    {
      label: "복구", title: "이전 버전과 비교한다", subtitle: "다른 행이 하나라도 있으면?",
      diagram: { ...draw([["확인 결과", "불일치"], ["격리", "사본 보존"], ["이전 버전", "호환 확인"], ["재확인", "중복 값 순서"]]), zoom },
      takeaway: "재확인 후에만 전환한다",
      narration: "격리한 프로그램에서 갱신을 멈추고 사본을 남긴다. 저장한 행과 중복 값의 순서까지 재확인한다. 새 결과를 기록하고 승인받은 뒤에만 다시 요청을 받는다.",
      mentions: ["격리", "재확인"],
    },
    {
      label: "비용", title: "공간 사용을 따로 잰다", subtitle: "오래 읽으면 어떤 비용이 들까?",
      diagram: { ...draw([["읽는 중", "이전 세대"], ["회수 지연", "페이지 보존"], ["공간 사용", "범위와 RSS"], ["응답 시간", "p99"]]), zoom },
      takeaway: "응답 시간도 비교한다",
      narration: "가장 오래된 읽기 작업이 끝나지 않으면 페이지 회수 지연이 생길 수 있다. 오래 읽는 작업이 있는 경우와 없는 경우를 나눠 응답 시간을 비교한다. 요청의 99%가 끝나는 시간도 본다.",
      mentions: ["회수 지연", "응답 시간"],
    },
    {
      label: "판정", title: "복구 시간을 확인한다", subtitle: "평균이 줄면 바꿔도 될까?",
      diagram: { ...draw([["판정 단계", "제안"], ["손실 한도", "어긴 기록"], ["복구 시간", "목표와 비교"], ["채택 여부", "자료 부족"]]), zoom },
      takeaway: "채택 여부는 아직 미정이다",
      narration: "성공으로 응답한 기록을 손실 한도보다 많이 잃었다면 기각한다. 대상 환경에서 측정한 결과가 없어 채택 여부는 아직 정할 수 없다. 버전이나 장비가 달라지면 다시 시험한다.",
      mentions: ["손실 한도", "채택 여부"],
    },
    {
      label: "근거", title: "설계 설명에서 제약을 찾는다", subtitle: "공식 문서는 어디까지 설명할까?",
      diagram: { ...draw([["근거 자료", "v0.14.3"], ["공개 헤더", "설정별 차이"], ["설계 설명", "긴 읽기"], ["실측값", "미측정"]]), zoom },
      takeaway: "실측값은 따로 필요하다",
      narration: "공개 헤더에서 동기화 설정마다 손실과 무결성에 관한 약속이 어떻게 다른지 읽는다. 동기화 조건을 실제 환경에서 지키는지는 실측값으로 확인한다. 지금은 시험 계획만 세웠다.",
      mentions: ["공개 헤더", "실측값"],
    },
  ],
};
