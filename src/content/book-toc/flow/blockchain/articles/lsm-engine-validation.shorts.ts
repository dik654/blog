// 장면 1 overview, 장면 2 environment, 장면 3 baseline, 장면 4 experiment, 장면 5 metrics, 장면 6 recovery, 장면 7 decision, 장면 8 evidence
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

const zoom = { path: ["3권 실행 노드", "1부 노드 시작", "2장 저장 구조"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc37-main", tag: "합친 뒤 비용", question: "두 설정의 비용을 언제 비교할까?",
  scenes: [
    {
      label: "복구", title: "재시작한 뒤 값을 읽는다", subtitle: "무엇부터 대조해야 할까?",
      diagram: { ...draw([["복구한 기록", "시험용 기록"], ["입력 순서", "시드 17"], ["재시작", "다시 열기"], ["기대 결과", "전부 일치"]]), zoom },
      takeaway: "기대 결과와 모두 같아야 한다",
      narration: "입력 순서를 정하는 시드 17을 고정한다. 두 설정에 똑같은 변경을 준다. 키와 삭제 내역, 같은 시점을 재현해 읽은 값이 기대 결과와 모두 같을 때만 비용을 잰다.",
      mentions: ["입력 순서", "시드 17", "기대 결과"],
    },
    {
      label: "한도", title: "파일 20개에서 쓰기를 늦춘다", subtitle: "파일 수가 늘면 언제 느려질까?",
      diagram: { ...draw([["첫 층", "L0 파일"], ["기본 설정", "2dc6bc5"], ["파일 20개", "쓰기 지연"], ["파일 36개", "쓰기 중단"]]), zoom },
      takeaway: "파일 36개에서 쓰기를 멈춘다",
      narration: "록스디비의 2dc6bc5 판본에 있는 기본 설정을 살펴본다. 이 판본에서는 L0 파일 36개가 중단 기준이다. 서비스에 적합한지는 별도 시험이 필요하다.",
      mentions: ["L0 파일", "기본 설정", "2dc6bc5", "파일 36개"],
    },
    {
      label: "비교", title: "후보 B는 버퍼만 바꾼다", subtitle: "한 번에 무엇을 바꿀까?",
      diagram: { ...draw([["비교 대상", "세 설정"], ["기준 A", "기본값"], ["후보 B", "버퍼 변경"], ["후보 C", "병합 변경"]]), zoom },
      takeaway: "후보 C는 병합 방식만 바꾼다",
      narration: "기준 A의 버퍼와 병합 설정을 모두 기록한다. 이 상태에서 복구 결과를 먼저 확인한다. 후보 C를 시험할 때는 버퍼를 원래대로 돌린다. 병합 방식이 비용에 미친 영향을 따로 살핀다.",
      mentions: ["기준 A", "후보 C"],
    },
    {
      label: "시험", title: "중단 지점 k-04를 맞춘다", subtitle: "k-04 뒤에 무엇을 확인할까?",
      diagram: { ...draw([["시험 대상", "같은 변경"], ["작업 기록", "ops-v3"], ["중단 지점", "k-04"], ["대조표", "oracle-v2"]]), zoom },
      takeaway: "대조표와 한 건씩 맞춘다",
      narration: "작업 기록 ops-v3을 같은 순서로 두 설정에 적용한다. 다시 연 뒤 대조표 oracle-v2와 한 건씩 맞춰 본다. 차이가 하나라도 있으면 시험을 중단한다.",
      mentions: ["작업 기록", "ops-v3", "대조표", "oracle-v2"],
    },
    {
      label: "비용", title: "구간 차이를 계산한다", subtitle: "누적 수치는 어떻게 읽을까?",
      diagram: { ...draw([["시간", "측정 구간"], ["시작값", "누적량"], ["구간 차이", "끝값−시작값"], ["지연 원인", "기록과 대조"]]), zoom },
      takeaway: "지연 원인은 같은 시각에 찾는다",
      narration: "쓰기를 시작할 때 측정 항목별 시작값과 시각을 기록한다. p50과 p99가 어떻게 변했는지 살핀다. 같은 시각의 로그에서 지연 원인과 당시 읽고 쓴 양을 찾는다.",
      mentions: ["시작값", "지연 원인"],
    },
    {
      label: "복귀", title: "형식 비교로 호환성을 본다", subtitle: "옛 버전으로 파일이 열릴까?",
      diagram: { ...draw([["실패", "문제 확인"], ["시험 중지", "후보 격리"], ["형식 비교", "읽기 호환"], ["복구 경로", "사본 재구성"]]), zoom },
      takeaway: "복구 경로를 확인한 뒤 돌아간다",
      narration: "오류가 나면 시험 중지 사실을 기록하고 후보가 새로 쓰지 못하게 한다. 호환되지 않으면 사본에서 다시 만들거나 이전 백업으로 복구하는 경로가 필요하다. 복구 경로가 검증될 때까지 변경을 보류한다.",
      mentions: ["시험 중지", "복구 경로"],
    },
    {
      label: "판정", title: "비용 판정은 그다음이다", subtitle: "평균이 빨라도 기각할까?",
      diagram: { ...draw([["결정 기록", "변경 제안"], ["정확성", "결과 대조"], ["비용 판정", "지연과 용량"], ["현재 상태", "제안 단계"]]), zoom },
      takeaway: "현재 상태는 제안 단계다",
      narration: "성공을 알린 쓰기를 잃었다면 정확성 조건에서 탈락한다. 평균이 좋아도 기각한다. 아직 시험을 하지 않아 현재 상태는 제안 단계다. 승인하려면 여러 번 시험해 지연과 처리량, 장치의 여유를 확인한다.",
      mentions: ["정확성", "현재 상태", "제안 단계"],
    },
    {
      label: "근거", title: "중단 한도는 네 배다", subtitle: "64와 256은 실측값일까?",
      diagram: { ...draw([["병합", "기본 한도"], ["밀린 양", "64GiB"], ["중단 한도", "256GiB"], ["측정 결과", "아직 없음"]]), zoom },
      takeaway: "측정 결과는 아직 없다",
      narration: "병합을 기다리는 밀린 양이 64GiB이면 기본 지연 기준에 닿는다. 두 수는 소스에서 확인한 기준이다. 시험하려는 서비스에서 얻은 측정 결과는 아직 없다.",
      mentions: ["병합", "밀린 양", "64GiB", "측정 결과"],
    },
  ],
};
