// 장면 1 overview, 장면 2 order, 장면 3 batch, 장면 4 commit, 장면 5 stage-api, 장면 6 unwind, 장면 7 evidence, 장면 8 review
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

const zoom = { path: ["3권 실행 노드", "2부 블록 처리", "5장 단계 실행"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc47-main", tag: "단계별 처리", question: "동기화를 다시 시작하면 어디서 이어갈까?",
  scenes: [
    {
      label: "출발", title: "한도에 맞춰 범위를 나눈다", subtitle: "몇 번부터 다시 처리할까?",
      diagram: { ...draw([["받은 자료", "99번까지"], ["남은 블록", "100…250"], ["한도", "64개씩"], ["첫 저장", "163번"]]), zoom },
      takeaway: "첫 저장 뒤 164번을 읽는다",
      narration: "99번까지 저장했다. 남은 블록은 100번부터 250번까지 모두 151개다. 첫 저장을 마치면 노드를 다시 켜도 164번부터 이어 간다.",
      mentions: ["99번까지", "남은 블록", "첫 저장"],
    },
    {
      label: "의존", title: "보낸 사람을 찾을 범위가 정해진다", subtitle: "어디까지 진행할 수 있을까?",
      diagram: { ...draw([["앞 단계", "머리글 250"], ["본문 확보", "227번"], ["보낸 사람", "목표 227"], ["다음 실행", "목표 180"]]), zoom },
      takeaway: "다음 실행은 180번까지다",
      narration: "머리글은 250번까지 받았지만 본문 확보는 227번까지 마쳤다. 보낸 사람을 180번까지 찾았다면 다음 실행은 여기까지를 목표로 한다.",
      mentions: ["본문 확보", "227번", "보낸 사람", "다음 실행"],
    },
    {
      label: "범위", title: "둘째 묶음은 227번까지다", subtitle: "64개씩 끊으면 끝은 어디일까?",
      diagram: { ...draw([["진도", "99번까지"], ["첫 묶음", "100…163"], ["둘째 묶음", "164…227"], ["셋째 묶음", "228…250"]]), zoom },
      takeaway: "셋째 묶음은 23개다",
      narration: "99에 64를 더하면 163이다. 첫 묶음의 양 끝을 포함해 64개다. 셋째 묶음의 끝은 마지막 250번을 넘지 않는다. 228번부터 세면 23개다.",
      mentions: ["첫 묶음", "셋째 묶음"],
    },
    {
      label: "저장", title: "같은 시점에 결과와 진도를 남긴다", subtitle: "163을 적다 멈추면 몇 번일까?",
      diagram: { ...draw([["처리 결과", "100…163"], ["확정 전", "여전히 99"], ["같은 시점", "둘 다 저장"], ["확정 후", "다음 164"]]), zoom },
      takeaway: "확정 후에는 164번부터다",
      narration: "결과와 163이라는 수를 같은 트랜잭션에 적었다. 확정 전에 멈추면 둘 다 공개되지 않는다. 확정 후에 호출하는 함수가 실패하더라도 이미 저장한 163번까지의 결과가 취소되지는 않는다.",
      mentions: ["확정 전", "확정 후"],
    },
    {
      label: "책임", title: "실행 결과와 새 지점을 넘긴다", subtitle: "어느 쪽에서 저장할까?",
      diagram: { ...draw([["진행 지점", "99번"], ["준비 확인", "입력 대기"], ["실행 결과", "163 반환"], ["실행기", "함께 확정"]]), zoom },
      takeaway: "실행기가 같은 묶음으로 저장한다",
      narration: "단계는 필요한 외부 입력을 받았는지 준비 확인을 한다. 실행기가 새 지점을 기록하고 트랜잭션을 확정한다. 그 뒤에 후속 함수를 호출한다.",
      mentions: ["준비 확인", "실행기"],
    },
    {
      label: "되감기", title: "거꾸로 한 단계씩 낮춘다", subtitle: "어느 단계부터 되돌릴까?",
      diagram: { ...draw([["공통 조상", "140번"], ["삭제 기록", "범위 확인"], ["거꾸로", "마지막부터"], ["새 갈래", "141번부터"]]), zoom },
      takeaway: "새 갈래로 다시 나아간다",
      narration: "140번 이후를 되돌려야 한다. 오래된 자료의 삭제 기록부터 보고 복구에 필요한 값이 남아 있는지 확인한다. 이전 갈래의 141번부터 250번까지를 되돌리고 새 갈래를 공통 조상 다음부터 실행한다.",
      mentions: ["공통 조상", "140번", "삭제 기록", "새 갈래", "141번부터"],
    },
    {
      label: "근거", title: "범위 계산에서 163이 나온다", subtitle: "이 순서를 어디서 확인할까?",
      diagram: { ...draw([["Reth", "v2.8.1"], ["단계 목록", "기능 설정"], ["범위 계산", "99＋64"], ["저장 코드", "결과와 진도"]]), zoom },
      takeaway: "저장 코드에서 처리 순서를 읽는다",
      narration: "판본을 고정한 뒤 단계 목록을 읽는다. 기능과 오래된 자료를 지우는 설정에 따라 일부 단계가 달라진다. 저장 코드에서 결과와 진도를 함께 확정하는 순서를 읽을 수 있다. 처리량은 따로 재야 한다.",
      mentions: ["단계 목록", "저장 코드", "결과와 진도"],
    },
    {
      label: "복습", title: "다시 시작할 번호가 164가 된다", subtitle: "멈춘 시점에 따라 답이 어떻게 달라질까?",
      diagram: { ...draw([["목표", "250번"], ["중단 직전", "확정 전"], ["다시 시작", "164번"], ["복구 지점", "140번"]]), zoom },
      takeaway: "복구 지점까지 되돌아 간다",
      narration: "첫 범위를 계산했어도 중단 직전까지 저장을 확정하지 않았다면 100번부터 읽는다. 250번까지 끝냈어도 기준 체인이 바뀌면 복구 지점을 확인하고 뒤 단계부터 140번으로 되돌린다.",
      mentions: ["250번", "중단 직전", "복구 지점", "140번"],
    },
  ],
};
