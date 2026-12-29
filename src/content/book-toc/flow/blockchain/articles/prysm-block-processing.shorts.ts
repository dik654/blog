// 장면 1 overview, 장면 2 case, 장면 3 parallel-validation, 장면 4 consensus-transition, 장면 5 operations, 장면 6 proof, 장면 7 engine-status, 장면 8 admission, 장면 9 evidence, 장면 10 self-check
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode, type ShortTone } from "../../../../../components/viz/short-explainer-types.ts";

type Id = "pre" | "block" | "cl" | "el" | "post" | "node" | "proof" | "quiz";
const PLACE: Record<Id, readonly [col: 0 | 1, row: 0 | 1 | 2 | 3, label: string, tone?: ShortTone]> = {
  pre: [0, 0, "처리 전 상태", "accent"],
  block: [1, 0, "블록 352"],
  cl: [0, 1, "합의 전이"],
  el: [1, 1, "실행 판정"],
  post: [0, 2, "처리 후 상태", "store"],
  node: [1, 2, "후보 등록"],
  proof: [0, 3, "근거 대조"],
  quiz: [1, 3, "답 확인"],
};
const LINKS: readonly (readonly [Id, Id])[] = [["pre", "cl"], ["block", "el"], ["cl", "post"], ["el", "node"], ["post", "node"]];

/** 상자 자리는 장면마다 같고 역할 글만 바뀐다. */
function state(roles: Partial<Record<Id, string>>, changed: readonly Id[]): ShortDiagram {
  const ids = Object.keys(roles) as Id[];
  const nodes: ShortNode[] = ids.map((id) => {
    const [col, row, label, tone] = PLACE[id];
    return { id, label, role: roles[id], x: C[col], y: R[row], tone: tone ?? "base" };
  });
  const edges = LINKS.filter(([from, to]) => from in roles && to in roles).map(([from, to]) => ({ from, to }));
  return {
    zoom: { path: ["4권 합의 노드", "1부 시간과 상태", "2장 시간 처리"], origin: { x: 66, y: 99 } },
    nodes,
    edges,
    highlight: changed,
    pulses: edges.filter((edge) => changed.includes(edge.to)).map((edge) => ({ ...edge, kind: "payload" as const })),
  };
}

const TWO = { pre: "slot 352", block: "proposer 17", post: "만들 결과" };
const PATHS = { ...TWO, cl: "상태 전이", el: "EL에 전달" };
const AFTER = { ...PATHS, cl: "operations", post: "root 비교" };
const ADMITTED = { ...AFTER, el: "SYNCING", node: "optimistic" };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc129",
  tag: "블록 반영",
  question: "블록은 어떻게 후보가 될까?",
  scenes: [
    {
      label: "전체",
      title: "상태에 블록 하나를 반영한다",
      subtitle: "slot 352의 Fulu 블록을 따라간다",
      diagram: state({ pre: "slot 352", block: "서명됨", post: "만들 결과" }, ["pre", "block", "post"]),
      takeaway: "**처리 전 상태**와 **블록 352**에서 출발한다.",
      narration: "처리 전 상태에 블록 352를 적용해 처리 후 상태를 만들고, fork-choice 후보로 넘기기까지를 본다.",
      mentions: ["처리 전 상태", "블록 352", "처리 후 상태"],
    },
    {
      label: "입력",
      title: "넣는 값을 먼저 정한다",
      subtitle: "번호는 설명용 가정이다",
      diagram: state(TWO, ["block"]),
      takeaway: "**블록 352**의 제안자는 17번이라고 가정한다.",
      narration: "블록 352와 처리 전 상태의 slot은 같고, 시간은 이미 352까지 옮겨 두었다.",
      mentions: ["블록 352", "처리 전 상태"],
    },
    {
      label: "병렬",
      title: "판정을 두 길로 나눈다",
      subtitle: "둘 다 끝나야 다음으로 간다",
      diagram: state(PATHS, ["cl", "el"]),
      takeaway: "**합의 전이**와 **실행 판정**을 동시에 시작한다.",
      narration: "합의 전이는 상태를 계산하고 실행 판정은 같은 블록의 payload를 EL에 묻는다.",
      mentions: ["합의 전이", "실행 판정"],
    },
    {
      label: "순서",
      title: "합의 상태를 차례대로 바꾼다",
      subtitle: "앞에서 바꾼 값을 뒤에서 읽는다",
      diagram: state({ ...PATHS, cl: "header부터" }, ["cl"]),
      takeaway: "**합의 전이**는 header부터 정해진 순서를 따른다.",
      narration: "합의 전이는 header, payload 문맥, RANDAO, Eth1 data, operations, sync aggregate 순서로 간다.",
      mentions: ["합의 전이", "header"],
    },
    {
      label: "요청",
      title: "블록에 담긴 operation을 적용한다",
      subtitle: "종류마다 권한과 조건이 다르다",
      diagram: state({ ...PATHS, cl: "operations" }, ["cl"]),
      takeaway: "**operations**도 규격이 정한 순서대로 반영한다.",
      narration: "합의 전이 안에서 slashing, attestation, exit, execution requests 같은 operations를 적용한다.",
      mentions: ["합의 전이", "operations"],
    },
    {
      label: "대조",
      title: "계산한 상태를 블록과 맞춰 본다",
      subtitle: "서명과 자료 확인은 따로 남는다",
      diagram: state(AFTER, ["post"]),
      takeaway: "**처리 후 상태**의 root가 블록의 값과 같아야 한다.",
      narration: "처리 후 상태를 만들면 root 비교를 하고, 서명 batch와 data availability를 확인한다.",
      mentions: ["처리 후 상태", "root 비교"],
    },
    {
      label: "응답",
      title: "실행 엔진의 답을 읽는다",
      subtitle: "예시에서는 아직 확정 전이다",
      diagram: state({ ...AFTER, el: "SYNCING" }, ["el"]),
      takeaway: "**실행 판정**의 SYNCING은 INVALID가 아니다.",
      narration: "실행 판정이 SYNCING이면 isValidPayload=false를 남기고 블록을 바로 버리지 않는다.",
      mentions: ["실행 판정", "SYNCING"],
    },
    {
      label: "등록",
      title: "fork-choice에 후보로 넣는다",
      subtitle: "head 확정은 아니다",
      diagram: state(ADMITTED, ["node"]),
      takeaway: "**후보 등록**에는 optimistic 표시가 붙는다.",
      narration: "처리 후 상태를 저장하고 후보 등록을 한다. 뒤에 INVALID가 오면 블록과 후손을 제거한다.",
      mentions: ["처리 후 상태", "후보 등록"],
    },
    {
      label: "근거",
      title: "어느 판본에서 확인했는지 적는다",
      subtitle: "합의 규격, Prysm 코드, 실행 API",
      diagram: state({ ...ADMITTED, proof: "세 원문" }, ["proof"]),
      takeaway: "**근거 대조**는 표시한 판본 안에서만 유효하다.",
      narration: "근거 대조에 쓴 세 원문은 다루는 범위가 서로 다르다.",
      mentions: ["근거 대조", "세 원문"],
    },
    {
      label: "확인",
      title: "남은 질문 네 개에 답해 본다",
      subtitle: "순서, EL, 남은 검사, head",
      diagram: state({ ...ADMITTED, proof: "세 원문", quiz: "네 질문" }, ["quiz"]),
      takeaway: "**답 확인**으로 후보와 head의 차이를 되짚는다.",
      narration: "답 확인에서는 네 질문을 풀며 처리 전 상태에서 후보까지의 길을 다시 말해 본다.",
      mentions: ["답 확인", "네 질문", "처리 전 상태"],
    },
  ],
};
