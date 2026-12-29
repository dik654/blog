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

const zoom = { path: ["3권 실행 노드", "1부 노드 시작", "3장 저장 완료"], origin: { x: 66, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc43-main", tag: "저장 방식 변경", question: "V2로 옮기다 멈추면 어떻게 할까?",
  scenes: [
    {
      label: "시작", title: "재시작 뒤 남은 단계를 살핀다", subtitle: "설정이 V2면 끝났을까?",
      diagram: { ...draw([["옮기던 자료", "단계 중단"], ["세 저장소", "V1 사본"], ["재시작", "V2 표시"], ["조회 결과", "V1과 비교"]]), zoom },
      takeaway: "조회 결과가 같아야 한다",
      narration: "세 저장소의 원본을 보존한다. 사본을 옮기다가 설정이 V2로 바뀐 직후에 멈춘다. 처리 지점과 조회 결과를 원본에 대조한다. 확인할 수 없는 동안에는 요청을 받지 않는다.",
      mentions: ["세 저장소", "조회 결과"],
    },
    {
      label: "준비", title: "사본 묶음에 자료를 모은다", subtitle: "무엇을 같은 시점에 남길까?",
      diagram: { ...draw([["판본", "v2.8.1"], ["체인", "끝 번호"], ["사본 묶음", "세 곳"], ["실행 기록", "한 번호"]]), zoom },
      takeaway: "실행 기록에 한 번호를 붙인다",
      narration: "체인의 마지막 블록 번호와 해시, 자료를 지우는 설정을 기록한다. 실행 기록에는 프로그램과 설정도 포함한다. 실행 번호가 같아야 어떤 사본을 되돌릴지 알 수 있다.",
      mentions: ["체인", "실행 기록", "한 번호"],
    },
    {
      label: "담당", title: "저장 설정은 나중에 바꾼다", subtitle: "기록을 누가 바꿀까?",
      diagram: { ...draw([["이전 명령", "버전 변경"], ["자료 이동", "제공 계층"], ["저장 설정", "V1→V2"], ["시험 도구", "기록 관찰"]]), zoom },
      takeaway: "시험 도구로 명령을 멈춘다",
      narration: "정적 파일과 RocksDB로 자료 이동을 맡은 코드가 해당 저장소에 쓴다. 시험 도구는 명령을 실행하고 종료한 지점을 남긴다. 표를 직접 고치면 복구 결과를 믿을 수 없다.",
      mentions: ["자료 이동", "시험 도구"],
    },
    {
      label: "대조", title: "사본 조회로 같은 값을 찾는다", subtitle: "두 곳에서 무엇이 같아야 할까?",
      diagram: { ...draw([["같은 블록", "같은 해시"], ["원본 조회", "V1"], ["사본 조회", "V2"], ["대조할 값", "이력과 색인"]]), zoom },
      takeaway: "대조할 값에는 이력도 있다",
      narration: "원본 조회에서 마지막 블록의 해시와 상태 루트, 영수증을 읽어 둔다. 대조할 값에 변경 내역과 과거 상태 조회도 포함한다. 하나라도 다르면 비교를 멈춘다.",
      mentions: ["원본 조회", "대조할 값"],
    },
    {
      label: "중단", title: "다시 실행할 조건을 본다", subtitle: "V2로 바꾸기 전에 멈추면?",
      diagram: { ...draw([["변경 묶음", "파일로 복사"], ["중단 시험", "색인 복사 중"], ["다시 실행", "사전 확인"], ["판정", "복원 검토"]]), zoom },
      takeaway: "판정에는 복원도 포함한다",
      narration: "영수증 다음에 색인을 옮긴다. 복사 중인 시험 프로그램만 종료해 중단 시험을 한다. 안전하게 이어 갈 수 있는지 판정한다. 실패 이유를 명확히 남기고 보관한 사본으로 복원하는 경우도 확인한다.",
      mentions: ["중단 시험", "판정"],
    },
    {
      label: "복구", title: "동시 복구가 필요하다", subtitle: "예전 실행 파일만 돌리면?",
      diagram: { ...draw([["V2 상태", "정리 후"], ["이전 버전", "V1"], ["동시 복구", "세 곳"], ["일치 여부", "전체 확인"]]), zoom },
      takeaway: "일치 여부를 다시 본다",
      narration: "이전 버전은 MDBX에서 변경 내역을 찾는다. 이미 옮겨 정리한 표는 비어 있다. 같은 시점의 자료를 복원한 뒤 일치 여부를 확인한다. 다른 방법으로는 검증한 자료에서 다시 만들 수 있다.",
      mentions: ["이전 버전", "일치 여부"],
    },
    {
      label: "비용", title: "최대 공간을 함께 살핀다", subtitle: "전환이 빠르면 충분할까?",
      diagram: { ...draw([["비교 조건", "정상 복구"], ["이전 시간", "처음부터 끝"], ["최대 공간", "임시 파일"], ["사용자 영향", "p95·p99"]]), zoom },
      takeaway: "사용자 영향도 확인한다",
      narration: "이전 시간은 자료를 옮기기 시작해서 작업을 마칠 때까지 잰다. 사용자 영향은 조회가 느린 경우와 요청을 받지 못한 시간으로 살핀다. 실제로 측정한 값은 아직 없다.",
      mentions: ["이전 시간", "사용자 영향"],
    },
    {
      label: "채택", title: "도입 조건을 확인한다", subtitle: "한 블록이 빠졌다면?",
      diagram: { ...draw([["검토 단계", "제안"], ["누락", "구간 하나"], ["도입 조건", "시간과 용량"], ["재검토", "새 버전"]]), zoom },
      takeaway: "재검토 시점을 남긴다",
      narration: "누락된 구간이 있으면 전환을 기각한다. 복구 방법이 없는 경우도 마찬가지다. 프로그램 버전과 자료 분포, 복구 목표가 바뀌면 재검토한다.",
      mentions: ["누락", "재검토"],
    },
    {
      label: "근거", title: "전환 코드는 따로 읽는다", subtitle: "버전 안내로 무엇을 알까?",
      diagram: { ...draw([["변경 안내", "2.8.1"], ["직전 판본", "2.8.0"], ["전환 코드", "실행 순서"], ["검사 코드", "색인 진행"]]), zoom },
      takeaway: "검사 코드에서 복구 방향을 본다",
      narration: "직전 판본과 비교해 데이터베이스 변경이 없다는 설명을 확인한다. 검사 코드로 앞선 색인과 모자란 색인을 구분하는 방식을 확인한다. 실제 복구 시간은 별도 시험이 필요하다.",
      mentions: ["직전 판본", "검사 코드"],
    },
  ],
};
