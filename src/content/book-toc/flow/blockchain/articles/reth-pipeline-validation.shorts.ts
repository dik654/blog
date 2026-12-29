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

const zoom = { path: ["3권 실행 노드", "2부 블록 처리", "5장 단계 실행"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc48-main", tag: "중단 뒤 재개", question: "진행 지점과 결과가 다르면 어떻게 할까?",
  scenes: [
    {
      label: "오류", title: "실제 결과는 130번에서 끝난다", subtitle: "몇 번부터 빠졌을까?",
      diagram: { ...draw([["남은 진도", "163번까지"], ["기록한 진도", "163번"], ["실제 결과", "130번까지"], ["동기화 중단", "자료 보존"]]), zoom },
      takeaway: "동기화 중단 뒤 기록을 남긴다",
      narration: "저장한 지점은 163번이라고 하자. 기록한 진도대로라면 다음 블록은 164번이다. 두 범위가 다르면 동기화를 중단한다. 어느 단계부터 어긋났는지 대조할 자료를 보존한다.",
      mentions: ["기록한 진도", "163번", "동기화 중단"],
    },
    {
      label: "조건", title: "같은 입력으로 출발한다", subtitle: "같은 환경에서 비교하려면?",
      diagram: { ...draw([["실험 번호", "한 건"], ["기준 판본", "v2.8.1"], ["같은 입력", "100…250"], ["저장 사본", "같은 시점"]]), zoom },
      takeaway: "저장 사본을 같은 시점에 맞춘다",
      narration: "기준 판본과 새 프로그램의 소스와 빌드 설정을 실험 번호에 연결한다. 데이터베이스와 정적 파일의 저장 사본을 맞춘다. 단계를 나누는 기준과 삭제 설정, 장비도 기록한다.",
      mentions: ["실험 번호", "기준 판본", "저장 사본", "같은 시점"],
    },
    {
      label: "역할", title: "실행기가 163을 함께 저장한다", subtitle: "누가 163을 기록할까?",
      diagram: { ...draw([["한 묶음", "100…163"], ["단계 코드", "결과 작성"], ["실행기", "163 기록"], ["수집기", "읽기만"]]), zoom },
      takeaway: "수집기는 기록을 대조한다",
      narration: "단계 코드가 맡은 범위의 결과를 쓰고 163까지 끝냈다고 돌려준다. 수집기는 재시작 뒤 보이는 값을 읽기만 한다. 직접 진도를 바꾸면 누가 쓴 값인지 가릴 수 없다.",
      mentions: ["단계 코드", "수집기", "읽기만"],
    },
    {
      label: "기준", title: "출력 자료를 단계별로 비교한다", subtitle: "어디서 처음 달라졌을까?",
      diagram: { ...draw([["정상 실행", "오류 없음"], ["블록 범위", "100…163"], ["출력 자료", "표와 파일"], ["검사 기록", "루트·영수증"]]), zoom },
      takeaway: "검사 기록에서 차이를 찾는다",
      narration: "블록 범위와 해시, 적용한 규칙이 같은지 확인한다. 상태 루트와 영수증, 사건 순서를 검사 기록에 담는다. 같은 블록까지 갔어도 결과가 다르면 처음 어긋난 곳을 찾는다.",
      mentions: ["블록 범위", "검사 기록"],
    },
    {
      label: "중단", title: "확정 직전에도 100번부터다", subtitle: "다시 켜면 100일까, 164일까?",
      diagram: { ...draw([["시작 지점", "99번"], ["실행 전", "100번부터"], ["확정 직전", "100번부터"], ["확정 직후", "164번부터"]]), zoom },
      takeaway: "확정 직후에는 164번부터다",
      narration: "실행 전에 종료하면 남은 번호는 99번이다. 100번부터 이어야 한다. 확정 직후에는 결과와 진도 모두 163번까지 남아야 한다. 다음에는 164번부터 이어 간다.",
      mentions: ["99번", "실행 전", "100번부터", "확정 직후", "164번부터"],
    },
    {
      label: "복구", title: "뒤 단계도 163번에서 멈춘다", subtitle: "본문이 없는데 다음으로 가면?",
      diagram: { ...draw([["다음 범위", "164…227"], ["본문 누락", "200번"], ["뒤 단계", "163번까지"], ["복구 검사", "잔여 0건"]]), zoom },
      takeaway: "복구 검사에서 남은 값이 없어야 한다",
      narration: "이번 묶음에 200번 블록의 본문 누락이 있다고 하자. 오류가 나면 저장한 지점은 163번에 남아야 한다. 250번에서 140번까지 되돌리는 별도 복구 검사에서도 이전 갈래의 141번 이후 결과가 하나도 남지 않아야 한다.",
      mentions: ["본문 누락", "200번", "복구 검사"],
    },
    {
      label: "비용", title: "복원 시간을 확인한다", subtitle: "어떤 실행의 속도를 잴까?",
      diagram: { ...draw([["비교 대상", "두 판본"], ["일치 확인", "결과·진도"], ["복원 시간", "목표와 비교"], ["처리량", "블록 수/초"]]), zoom },
      takeaway: "처리량과 자원 사용량을 잰다",
      narration: "결과와 진도, 상태 루트의 일치 확인을 통과한 실행을 고른다. 단계별 처리량과 동기화 지연, CPU와 메모리, 읽고 쓴 바이트를 잰다. 아직 측정값은 없다.",
      mentions: ["일치 확인", "처리량"],
    },
    {
      label: "판정", title: "복귀 시험을 통과해야 한다", subtitle: "기각하는 데 몇 건이면 될까?",
      diagram: { ...draw([["실험 전", "제안 상태"], ["범위 차이", "1건"], ["복귀 시험", "이전 판본"], ["운영 목표", "달성 여부"]]), zoom },
      takeaway: "운영 목표를 확인해야 채택한다",
      narration: "범위 차이가 한 번이라도 나오면 더 빨라졌어도 변경을 기각한다. 운영 목표까지 만족해야 채택한다. 판본이나 저장 설정, 작업량이 달라지면 다시 확인한다.",
      mentions: ["범위 차이", "운영 목표"],
    },
    {
      label: "근거", title: "공식 시험의 조건을 확인한다", subtitle: "코드만 보고 알 수 있는 것은?",
      diagram: { ...draw([["공식 자료", "v2.8.1"], ["실행 순서", "결과와 진도"], ["공식 시험", "전진과 복구"], ["대상 장비", "측정 전"]]), zoom },
      takeaway: "대상 장비에서는 따로 확인한다",
      narration: "실행 순서와 저장 시점, 복구할 수 있는 범위는 코드를 읽어 확인한다. 대상 장비에서 프로그램을 멈춘 결과와 이전 판본으로 돌아가는 시간은 직접 확인해야 한다.",
      mentions: ["실행 순서", "대상 장비"],
    },
  ],
};
