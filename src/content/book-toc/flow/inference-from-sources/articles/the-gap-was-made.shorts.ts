import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 장면 1 overview, 장면 2 how-it-vanished, 장면 3 the-numbering, 장면 4 what-was-lost, 장면 5 copies, 장면 6 handoff
// 주인공 "기록 한 줄"은 장 흐름 그림(3장 추론의 한계)과 같은 이름·자리(왼쪽 위)·강조색이다.
// 분홍 원은 기록에 던지는 질문, 하늘색 네모는 대조하는 값이다. 첫 장면은 장 그림의 "지워진 자리" 칸(222, 99)에서 확대한다.

type Cell = [id: string, label: string, role: string, tone?: ShortNode["tone"]];
/** 왼쪽 칸은 돌의 순서(위에서 아래), 오른쪽 칸은 그 순서를 두고 말하는 것 */
const at = (col: 0 | 1, row: 0 | 1 | 2 | 3, [id, label, role, tone = "base"]: Cell): ShortNode => ({ id, x: C[col], y: R[row], label, role, tone });
const record = (role: string) => at(0, 0, ["record", "기록 한 줄", role, "accent"]);
const down = (dashed = false) => [
  { from: "record", to: "hole", dashed },
  { from: "hole", to: "next", dashed },
];

const overview: ShortDiagram = {
  nodes: [record("65조"), at(0, 1, ["hole", "빈 번호", "66~99", "warn"]), at(0, 2, ["next", "100조", "판본의 다음 번호", "store"])],
  edges: down(true),
  pulses: [{ from: "record", to: "hole", kind: "request" }],
  highlight: ["hole"],
  zoom: { path: ["1권 사료 읽기", "추론의 한계", "65조에서 100조로 건너뛴 까닭"], origin: { x: 222, y: 99 } },
};

const vanished: ShortDiagram = {
  nodes: [
    record("65조"),
    at(0, 1, ["hole", "다섯 단", "긁고 다듬음", "warn"]),
    at(0, 2, ["next", "100조", "판본의 다음 번호", "store"]),
    at(1, 1, ["unwritten", "새 글", "새기지 않음", "muted"]),
  ],
  edges: [...down(true), { from: "hole", to: "unwritten", dir: "none" }],
  pulses: [{ from: "hole", to: "unwritten", kind: "request" }],
  highlight: ["hole", "unwritten"],
};

const numbering: ShortDiagram = {
  nodes: [
    record("65조"),
    at(0, 1, ["hole", "번호 34개", "66~99", "warn"]),
    at(0, 2, ["next", "100조", "복원한 번호", "accent"]),
    at(1, 2, ["estimate", "35개 조항", "셰일의 추정"]),
  ],
  edges: [...down(true), { from: "estimate", to: "next" }],
  pulses: [{ from: "estimate", to: "next", kind: "payload" }],
  highlight: ["estimate", "next"],
};

const lost: ShortDiagram = {
  nodes: [
    record("65조"),
    at(0, 1, ["hole", "다섯 단", "지워진 자리", "warn"]),
    at(0, 2, ["next", "100조", "추정한 번호", "store"]),
    at(1, 0, ["topic", "주제 셋", "주에 적힘"]),
    at(1, 1, ["content", "조항 내용", "알 수 없음", "muted"]),
  ],
  edges: [...down(true), { from: "topic", to: "content", dashed: true, dir: "none" }],
  pulses: [{ from: "topic", to: "content", kind: "request" }],
  highlight: ["topic", "content"],
};

const copies: ShortDiagram = {
  nodes: [
    record("65조"),
    at(0, 1, ["hole", "다섯 단", "대조 불가", "warn"]),
    at(0, 2, ["next", "100조", "추정한 번호", "store"]),
    at(1, 0, ["copy", "사본", "기원전 7세기"]),
    at(1, 1, ["three", "세 조항", "끝에 따로"]),
  ],
  edges: [...down(true), { from: "copy", to: "three" }, { from: "three", to: "hole", dashed: true }],
  pulses: [{ from: "copy", to: "three", kind: "payload" }],
  highlight: ["copy", "three"],
};

const handoff: ShortDiagram = {
  nodes: [
    record("돌의 글"),
    at(1, 0, ["ours", "법전", "우리가 부름"]),
    at(1, 1, ["own", "스스로의 이름", "따로 적힘", "store"]),
  ],
  edges: [
    { from: "ours", to: "record" },
    { from: "record", to: "own", dir: "none" },
  ],
  pulses: [{ from: "record", to: "own", kind: "request" }],
  highlight: ["ours", "own"],
};

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-gap-made",
  tag: "3.2 지워진 자리",
  question: "지워진 자리에서 읽을 것은?",
  scenes: [
    {
      label: "건너뜀",
      title: "65조에서 100조로 건너뛴 까닭",
      subtitle: "빈 번호",
      diagram: overview,
      takeaway: "이 판본에서는 **65조** 다음이 **100조**다",
      narration: "이 판본에 실린 기록 한 줄을 따라가 보자. 편집자는 65조 다음에 곧바로 100조를 붙였다. 66~99라는 빈 번호는 어디에서 생겼을까?",
      mentions: ["기록 한 줄", "65조", "100조", "빈 번호", "66~99"],
    },
    {
      label: "지움",
      title: "깨진 것이 아니라 긁어낸 자리다",
      subtitle: "1절 · 사라진 방식",
      diagram: vanished,
      takeaway: "**다섯 단**을 긁고 다듬었지만 새 글은 없다",
      narration: "앞면의 다섯 단은 긁어낸 뒤 매끄럽게 다듬어졌다. 그 자리에 새 글은 새기지 않았으므로 지웠다는 흔적만 남았다.",
      mentions: ["다섯 단", "새 글"],
    },
    {
      label: "번호",
      title: "100이라는 번호에는 추정이 들어 있다",
      subtitle: "2절 · 조항 번호",
      diagram: numbering,
      takeaway: "**100조**는 셰일의 추정을 따라 붙인 번호다",
      narration: "편집자는 사라진 부분을 35개 조항으로 본 셰일의 추정을 따라 100조부터 다시 시작했다. 빠진 번호 34개는 직접 센 조항 수가 아니다.",
      mentions: ["35개 조항", "셰일의 추정", "100조", "번호 34개"],
    },
    {
      label: "주제",
      title: "주제는 알아도 내용은 모른다",
      subtitle: "3절 · 말할 수 있는 선",
      diagram: lost,
      takeaway: "**주제 셋**은 적을 수 있고 **조항 내용**은 모른다",
      narration: "편집자 주에는 사라진 부분의 주제 셋이 적혀 있다. 그러나 그 조항 내용이 누구에게 유리했는지는 이 자리에서 알 수 없다.",
      mentions: ["주제 셋", "조항 내용"],
    },
    {
      label: "사본",
      title: "돌아온 세 조항은 따로 실렸다",
      subtitle: "4절 · 전해진 경로",
      diagram: copies,
      takeaway: "**사본**에서 온 **세 조항**은 경로가 다르다",
      narration: "기원전 7세기에 만든 사본에서 알려진 세 조항은 본문 끝에 따로 실렸다. 원본 자리가 지워져서 돌의 글자와 대어 볼 수는 없다.",
      mentions: ["사본", "세 조항", "기원전 7세기"],
    },
    {
      label: "이름",
      title: "다음은 우리가 붙인 이름이다",
      subtitle: "읽는 쪽의 몫",
      diagram: handoff,
      takeaway: "**법전**은 우리가 부르는 이름이다",
      narration: "이 돌의 글을 우리는 법전이라고 부른다. 글이 스스로를 무엇이라고 부르는지는 따로 적혀 있는데, 그 차이가 다음 글의 질문이다.",
      mentions: ["법전", "스스로"],
    },
  ],
};
