// 장면 1 overview, 장면 2 receive-routine, 장면 3 round-state, 장면 4 vote-handling, 장면 5 timeout, 장면 6 byzantine
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["5권 앱과 합의", "1부 블록 전달", "2장 제안 과정"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-comet-consensus",
  tag: "합의 차례",
  question: "B41은 언제 결정될까?",
  scenes: [
    {
      label: "두 round",
      title: "늦은 제안 뒤에 B41이 온다",
      subtitle: "A 40 · B 35 · C 25 예시",
      diagram: trace([["받은 제안", "A의 것 지연"], ["round 0", "nil 75"], ["round 1", "B가 제안"], ["받은 제안", "B41"], ["precommit", "B41 75/100"]]),
      takeaway: "**precommit** 75/100이 모여야 B41을 결정한다",
      narration: "높이 41에서 A의 제안이 늦어 A와 B가 nil에 투표한다. round 1에서는 B가 보낸 B41에 표가 모인다. 결정은 precommit까지 모여야 난다.",
      mentions: ["nil", "round 1", "B41", "precommit"],
    },
    {
      label: "한 loop",
      title: "세 입구의 입력이 한 줄로 선다",
      subtitle: "하나씩 골라 상태를 바꾼다",
      diagram: trace([["받은 제안", "peer 입력"], ["내부·timer", "다른 두 입구"], ["한 loop", "하나씩 처리"], ["WAL", "디스크 기록"], ["handler", "좌표 확인"], ["RoundState", "합의 상태"]]),
      takeaway: "합의 상태는 **한 loop**를 거쳐 바뀐다",
      narration: "peer의 제안과 내부 입력, timer가 한 loop에 모인다. WAL에 남기고 handler가 확인한 뒤 RoundState를 고친다.",
      mentions: ["WAL", "handler", "RoundState"],
    },
    {
      label: "투표 대상",
      title: "B41을 검증한 뒤 표를 낸다",
      subtitle: "round 1에는 lock이 없다",
      diagram: trace([["받은 제안", "B41"], ["블록 검증", "합의 규칙"], ["앱 검증", "수락"], ["prevote", "B41"], ["2/3 초과", "lock 저장"], ["precommit", "B41"]]),
      takeaway: "두 검증을 통과해야 **prevote**를 낸다",
      narration: "B41은 블록 검증과 앱 검증을 모두 통과한 뒤 prevote를 받는다. 2/3 초과가 모이면 lock을 걸고 precommit한다.",
      mentions: ["블록 검증", "앱 검증", "lock", "precommit"],
    },
    {
      label: "문턱",
      title: "power를 더해 2/3 선을 넘는다",
      subtitle: "같은 BlockID끼리만 센다",
      diagram: trace([["받은 제안", "B41"], ["A의 표", "40"], ["B의 표", "+35"], ["precommit", "75/100"], ["블록 조각", "모두 보유"], ["모인 표", "Commit"]]),
      takeaway: "**Commit**에는 증거와 블록이 다 필요하다",
      narration: "A 40과 B 35가 모여 75가 된다. precommit 증거가 생겨도 블록 조각이 있어야 다음 높이로 넘어간다.",
      mentions: ["precommit", "블록 조각", "Commit"],
    },
    {
      label: "시간 초과",
      title: "timer는 다음 단계를 열 뿐이다",
      subtitle: "늦게 온 timer는 버린다",
      diagram: trace([["받은 제안", "늦음"], ["timeout", "round 0"], ["좌표 확인", "H/R/S"], ["다음 단계", "prevote"], ["낡은 timer", "버림"], ["모인 표", "결정의 근거"]]),
      takeaway: "**timeout**은 블록을 고르지 않는다",
      narration: "timeout이 오면 좌표 확인을 거쳐 다음 단계로 간다. 낡은 timer는 버리고, 결정의 근거는 모인 표다.",
      mentions: ["좌표 확인", "다음 단계", "낡은 timer", "모인 표"],
    },
    {
      label: "상충 표",
      title: "A의 서명이 두 BlockID에 있다",
      subtitle: "같은 좌표의 precommit",
      diagram: trace([["받은 제안", "B41"], ["A의 서명", "B41과 다른 ID"], ["좌표", "같음"], ["증거 모음", "두 서명"], ["앱", "처벌 결정"], ["모인 표", "B41 그대로"]]),
      takeaway: "상충 서명은 **증거 모음**으로 따로 간다",
      narration: "좌표가 같은데 A의 서명이 두 BlockID를 가리키면 두 서명을 증거 모음에 보낸다. 처벌은 앱이 정하고 B41은 그대로다.",
      mentions: ["좌표", "증거 모음", "B41"],
    },
  ],
};
