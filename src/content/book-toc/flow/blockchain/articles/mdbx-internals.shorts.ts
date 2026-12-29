// 장면 1 overview, 장면 2 page-map, 장면 3 transaction, 장면 4 reclaim, 장면 5 dupsort, 장면 6 failure, 장면 7 evidence, 장면 8 review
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

const zoom = { path: ["3권 실행 노드", "1부 노드 시작", "3장 저장 완료"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc40-main", tag: "읽기 시점", question: "같은 키의 값이 둘로 보이는 이유는?",
  scenes: [
    {
      label: "시작", title: "새 값을 다른 곳에 쓴다", subtitle: "A를 동시에 읽고 바꾸면?",
      diagram: { ...draw([["기존 세대", "100번"], ["기존 값", "A=old"], ["새 값", "A=new"], ["공개", "101번"]]), zoom },
      takeaway: "공개 뒤에도 R1은 그대로 읽는다",
      narration: "먼저 읽기 시작한 R1은 100번 시점의 기존 값을 본다. 101번을 공개한 뒤 읽기를 시작한 R2는 새 값을 본다. R1은 여전히 100번의 기존 값을 읽는다.",
      mentions: ["100번", "기존 값", "새 값", "공개", "101번"],
    },
    {
      label: "주소", title: "세 페이지를 찾는다", subtitle: "100GB 파일이 모두 올라올까?",
      diagram: { ...draw([["파일 크기", "100GB"], ["주소 연결", "mmap"], ["세 페이지", "1→8→42"], ["첫 접근", "읽기 가능성"]]), zoom },
      takeaway: "첫 접근에 시간이 걸릴 수 있다",
      narration: "주소 연결을 마치면 프로그램은 파일의 위치를 가상 주소로 찾을 수 있다. 첫 접근 때 42가 메모리에 없다면 운영체제가 저장 장치에서 가져올 수 있다. 100GB가 한꺼번에 올라갈 필요는 없다.",
      mentions: ["100GB", "주소 연결", "첫 접근"],
    },
    {
      label: "쓰기", title: "가지 18에서 52를 가리킨다", subtitle: "새 경로는 어디부터 만들까?",
      diagram: { ...draw([["쓰기 작업", "101번"], ["잎", "42→52"], ["가지", "8→18"], ["시작점", "2→18→52"]]), zoom },
      takeaway: "시작점은 마지막에 알린다",
      narration: "새 잎 52에 바뀐 값을 쓴다. R1이 보는 42는 그대로 둔다. 새 경로를 준비한 뒤 시작점을 바꾼다. 101번을 고른 읽기 작업은 뿌리 2에서 출발한다.",
      mentions: ["101번", "잎", "시작점"],
    },
    {
      label: "회수", title: "쓰기 완료 뒤에도 100번이 남는다", subtitle: "먼저 읽던 쪽이 끝나면?",
      diagram: { ...draw([["두 읽기", "100·103"], ["첫 작업", "100번"], ["쓰기 완료", "105번"], ["회수 기준", "100→103"]]), zoom },
      takeaway: "회수 기준이 103으로 바뀐다",
      narration: "첫 작업은 100번을 읽고 다음 작업은 103번을 읽는다. R1이 끝나고 103번만 남으면 회수 기준이 바뀐다. 101번부터 103번까지 빠진 페이지가 재사용 후보가 된다.",
      mentions: ["첫 작업", "100번", "회수 기준"],
    },
    {
      label: "순서", title: "사전순으로는 256이 앞선다", subtitle: "256이 2보다 앞서는 이유는?",
      diagram: { ...draw([["두 수", "256과 2"], ["바이트", "00 01"], ["사전순", "00＜02"], ["숫자 순서", "2＜256"]]), zoom },
      takeaway: "숫자 순서와 달라진다",
      narration: "낮은 자리부터 쓴 256의 첫 바이트는 00이다. 2는 02로 시작한다. 숫자 순서는 2가 먼저다. 같은 키의 여러 값을 어떤 규칙으로 비교할지 저장할 때 정해야 한다.",
      mentions: ["바이트", "숫자 순서"],
    },
    {
      label: "오류", title: "잘못된 갱신이 답을 바꾼다", subtitle: "같은 주소를 너무 일찍 쓰면?",
      diagram: { ...draw([["읽는 중", "R1"], ["기존 잎", "42"], ["잘못된 갱신", "같은 42"], ["보존", "R1 종료까지"]]), zoom },
      takeaway: "보존 기간을 확인한다",
      narration: "R1은 기존 잎 42의 A를 다시 읽을 수 있어야 한다. 먼저 시작한 쪽이 읽을 수 있는 페이지는 보존한다. 정전 뒤에도 기록이 남는지는 따로 확인한다.",
      mentions: ["R1", "기존 잎", "42", "보존"],
    },
    {
      label: "근거", title: "공개 헤더에서 조건을 찾는다", subtitle: "논문만 보고 정전 뒤를 알까?",
      diagram: { ...draw([["근거", "두 종류"], ["설계 논문", "MDB"], ["공개 헤더", "0.14.3"], ["장비 시험", "별도 확인"]]), zoom },
      takeaway: "장비 시험은 따로 한다",
      narration: "설계 논문은 한 번에 한 쪽만 쓰고 여러 쪽이 읽는 원리를 설명한다. 어느 시점의 기록이 정전 뒤에도 남는지 알려면 설정과 파일 시스템을 맞춰 장비 시험을 해야 한다.",
      mentions: ["설계 논문", "장비 시험"],
    },
    {
      label: "복습", title: "새 뿌리로 다음 조회를 받는다", subtitle: "누가 42를 계속 읽을까?",
      diagram: { ...draw([["첫 조회", "R1"], ["첫 뿌리", "1→8→42"], ["새 뿌리", "2→18→52"], ["이전 경로", "42 유지"]]), zoom },
      takeaway: "이전 경로를 남긴다",
      narration: "R1이 고른 첫 뿌리는 100번의 1이다. 42가 메모리에 있는지는 따로 확인한다. R1이 42를 다시 찾을 수 있어야 한다. 이전 경로를 쓸 작업이 사라지면 페이지를 회수할 조건을 살핀다.",
      mentions: ["R1", "첫 뿌리", "이전 경로"],
    },
  ],
};
