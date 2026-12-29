// 장면 1 overview, 장면 2 duty-assignment, 장면 3 key-management, 장면 4 slashing-protection
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode, type ShortTone } from "../../../../../components/viz/short-explainer-types.ts";

type Id = "duty" | "clock" | "wait" | "data" | "key" | "db" | "record" | "send";
const PLACE: Record<Id, readonly [col: 0 | 1, row: 0 | 1 | 2 | 3, label: string, tone?: ShortTone]> = {
  duty: [0, 0, "배정받은 일", "accent"],
  clock: [1, 0, "slot 시계"],
  wait: [1, 1, "투표 시점"],
  data: [0, 1, "서명 대상"],
  key: [0, 2, "keymanager"],
  db: [1, 2, "local DB"],
  record: [1, 3, "처리한 기록", "store"],
  send: [0, 3, "노드 제출"],
};
const LINKS: readonly (readonly [Id, Id])[] = [
  ["duty", "clock"], ["clock", "wait"], ["wait", "data"], ["data", "key"], ["key", "db"], ["db", "record"], ["record", "send"],
];

/** 상자 자리는 장면마다 같고 역할 글만 바뀐다. */
function state(roles: Partial<Record<Id, string>>, changed: readonly Id[]): ShortDiagram {
  const ids = Object.keys(roles) as Id[];
  const nodes: ShortNode[] = ids.map((id) => {
    const [col, row, label, tone] = PLACE[id];
    return { id, label, role: roles[id], x: C[col], y: R[row], tone: tone ?? "base" };
  });
  const edges = LINKS.filter(([from, to]) => from in roles && to in roles).map(([from, to]) => ({ from, to }));
  return {
    zoom: { path: ["4권 합의 노드", "2부 제안과 표", "3장 검증자 업무"], origin: { x: 222, y: 25 } },
    nodes,
    edges,
    highlight: changed,
    pulses: edges.filter((edge) => changed.includes(edge.to)).map((edge) => ({ ...edge, kind: "payload" as const })),
  };
}

const START = { duty: "slot 100 표", key: "서명 σA", db: "그다음 검사", record: "아직 없음" };
const TIMED = { ...START, duty: "V37 attester", clock: "마감 12초", wait: "block·시각" };
const SIGNED = { ...TIMED, data: "root RA", key: "σA 생성", db: "아직 검사 전" };
const DONE = { ...SIGNED, db: "충돌 검사", record: "σA 저장", send: "성공 뒤에만" };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc133",
  tag: "검증자 업무",
  question: "배정받은 표는 언제 나갈까?",
  scenes: [
    {
      label: "전체",
      title: "서명이 먼저, 기록 검사는 그다음",
      subtitle: "V37의 slot 100 표를 따라간다",
      diagram: state(START, ["duty", "record"]),
      takeaway: "**배정받은 일**은 서명되고 검사를 거쳐야 기록이 된다.",
      narration: "배정받은 일에서 출발한다. keymanager가 σA를 먼저 만들고, local DB가 그다음에 검사해 처리한 기록을 남긴다.",
      mentions: ["배정받은 일", "keymanager", "local DB", "처리한 기록"],
    },
    {
      label: "일정",
      title: "slot 시계가 일에 마감을 건다",
      subtitle: "유효한 block이나 정한 시각까지",
      diagram: state(TIMED, ["clock", "wait"]),
      takeaway: "**투표 시점**은 block 관찰과 due time 가운데 먼저 온 때다.",
      narration: "slot 시계는 다음 slot 시작인 12초를 마감으로 둔다. 투표 시점은 유효한 block을 보거나 due time이 되면 온다.",
      mentions: ["slot 시계", "투표 시점"],
    },
    {
      label: "서명",
      title: "받은 root에 서명한다",
      subtitle: "keymanager는 내용을 고르지 않는다",
      diagram: state(SIGNED, ["data", "key"]),
      takeaway: "**keymanager**는 root RA에 서명해 σA를 돌려준다.",
      narration: "data와 domain을 묶은 서명 대상 RA가 keymanager로 간다. 여기서 나온 σA는 아직 local DB를 거치지 않았다.",
      mentions: ["서명 대상", "keymanager", "local DB"],
    },
    {
      label: "보호",
      title: "검사와 저장을 통과해야 제출한다",
      subtitle: "process 하나 안에서의 순서다",
      diagram: state(DONE, ["db", "send"]),
      takeaway: "**local DB**가 저장에 성공한 서명만 **노드 제출**로 간다.",
      narration: "local DB가 충돌을 검사해 처리한 기록을 저장한 뒤에야 노드 제출을 한다. 다른 process의 서명까지 막아 주지는 않는다.",
      mentions: ["local DB", "처리한 기록", "노드 제출"],
    },
  ],
};
