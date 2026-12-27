import {
  SHORT_COL as C,
  SHORT_ROW as R,
  type ShortExplainerSpec,
  type ShortNode,
  type ShortScene,
} from "../../../../../components/viz/short-explainer-types.ts";

/**
 * elections/voting-paradoxes의 절 머리 흐름 그림. 절 전체를 보이는 기존 그림이 없는 절에만 둔다.
 * 구체물은 글 머리 그림과 같은 세 사람의 선호표다. 사례는 본문의 가정이다.
 */
type Cell = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];

/** cells는 이 장면의 상자 전부이고 edges는 from>to 표기다. fresh는 새로 더한 상자다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  cells: readonly Cell[],
  edges: readonly string[],
  fresh: readonly string[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
): ShortScene {
  const list = edges.map((edge) => {
    const [from, to] = edge.split(">");
    return { from, to };
  });
  const last = list[list.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes: cells.map(([id, name, role, col, row, tone]) => ({ id, label: name, role, x: C[col], y: R[row], tone: tone ?? "base" })),
      edges: list,
      pulses: last ? [{ ...last, kind: "request" }] : [],
      highlight: fresh,
    },
    takeaway,
    narration,
    mentions,
  };
}

/* 1절 cycle */
const BALLOT: Cell = ["ballot", "선호표", "세 사람", 0, 0, "accent"];
const ONE: Cell = ["one", "한 사람 안", "가>나>다", 1, 0];
const CHAIN: Cell = ["chain", "이어진 순서", "가가 다보다 앞", 1, 1];
const AB: Cell = ["ab", "가 대 나", "1·3번이 가", 0, 1];
const BC: Cell = ["bc", "나 대 다", "1·2번이 나", 0, 2];
const CA: Cell = ["ca", "다 대 가", "2·3번이 다", 1, 2];
const LOOP: Cell = ["loop", "승패 고리", "가→나→다→가", 0, 3, "warn"];

export const PL_VP_CYCLE: ShortExplainerSpec = {
  id: "pl-vp-cycle",
  tag: "1절 순환",
  question: "순서가 왜 끊길까?",
  scenes: [
    scene("개인", "한 사람의 순서는 이어진다", "1번의 선호", [BALLOT, ONE, CHAIN], ["ballot>one", "one>chain"], ["one", "chain"],
      "**한 사람 안**에서는 가가 다보다 앞선다",
      "선호표의 1번은 가를 나보다, 나를 다보다 원한다. 그래서 한 사람 안에서는 가를 다보다도 원한다.",
      ["선호표", "한 사람 안"]),
    scene("두 비교", "비교마다 편이 바뀐다", "다수를 이루는 두 사람", [BALLOT, ONE, CHAIN, AB, BC], ["ballot>one", "ab>bc"], ["ab", "bc"],
      "**가 대 나**와 **나 대 다**의 다수는 다른 사람들이다",
      "가 대 나에서는 1·3번이 가를 고르고, 나 대 다에서는 1·2번이 나를 고른다. 다수를 이루는 사람이 바뀌었다.",
      ["가 대 나", "나 대 다"]),
    scene("셋째", "마지막 비교가 거꾸로 돈다", "2·3번이 한편", [BALLOT, ONE, CHAIN, AB, BC, CA], ["ballot>one", "ab>bc", "bc>ca"], ["ca"],
      "**다 대 가**에서는 다가 가를 이긴다",
      "다 대 가에서는 2·3번이 다를 고른다. 개인에게서 보던 순서와 반대인 결과가 나왔다.",
      ["다 대 가"]),
    scene("고리", "세 결과를 이으면 원이 된다", "콩도르세 승자가 없다", [BALLOT, ONE, CHAIN, AB, BC, CA, LOOP], ["ab>bc", "bc>ca", "bc>loop"], ["loop"],
      "**승패 고리**가 생겨 모두를 이기는 안이 없다",
      "세 결과를 이으면 가, 나, 다, 다시 가로 도는 승패 고리다. 다른 모든 안을 이기는 콩도르세 승자가 없다.",
      ["승패 고리"]),
  ],
};

/* 2절 agenda */
const AGENDA_BALLOT: Cell = ["ballot", "선호표", "그대로", 0, 0, "accent"];
const ORDER: Cell = ["order", "표결 순서", "첫 쌍을 고름", 1, 0];
const FIRST: Cell = ["first", "가·나 먼저", "다 우승", 0, 1];
const SECOND: Cell = ["second", "나·다 먼저", "가 우승", 1, 1];
const THIRD: Cell = ["third", "가·다 먼저", "나 우승", 0, 2];
const POWER: Cell = ["power", "의사일정 통제", "순서를 정함", 0, 3, "warn"];

export const PL_VP_AGENDA: ShortExplainerSpec = {
  id: "pl-vp-agenda",
  tag: "2절 표결 순서",
  question: "누가 승자를 고를까?",
  scenes: [
    scene("첫 순서", "가와 나를 먼저 붙인다", "이긴 가를 다와 붙인다", [AGENDA_BALLOT, ORDER, FIRST], ["ballot>order", "order>first"], ["first"],
      "**가·나 먼저** 붙이면 마지막에 다가 이긴다",
      "선호표는 그대로 두고 표결 순서를 정한다. 가·나 먼저 붙이면 가가 남고, 이어 다가 가를 이긴다.",
      ["선호표", "표결 순서", "가·나 먼저"]),
    scene("다른 순서", "첫 쌍만 바꿔 본다", "표는 한 장도 그대로", [AGENDA_BALLOT, ORDER, FIRST, SECOND, THIRD], ["ballot>order", "order>first"], ["second", "third"],
      "**나·다 먼저**면 가, **가·다 먼저**면 나가 이긴다",
      "나·다 먼저 붙이면 마지막 승자는 가다. 가·다 먼저 붙이면 마지막 승자는 나다.",
      ["나·다 먼저", "가·다 먼저"]),
    scene("권한", "순서를 정하는 힘이 생긴다", "순환이 있을 때", [AGENDA_BALLOT, ORDER, FIRST, SECOND, THIRD, POWER], ["ballot>order"], ["power"],
      "**의사일정 통제**는 표를 더 얻지 않고 결과를 바꾼다",
      "먼저 무엇을 표결할지 정하는 권한이 의사일정 통제다. 모든 상대를 이기는 안이 있다면 이 힘은 통하지 않는다.",
      ["의사일정 통제"]),
  ],
};

/* 3절 other-rules */
const SWAP: Cell = ["swap", "선호표", "새 사례(가정)", 0, 0, "accent"];
const POINT: Cell = ["point", "점수제 5명", "나 7, 가 6", 0, 1];
const MOVE: Cell = ["move", "다만 내림", "가 8, 나 7", 1, 1, "warn"];
const RUNOFF: Cell = ["runoff", "결선 100명", "가 69%", 0, 2];
const MORE: Cell = ["more", "가 지지 +4", "가 44%, 패배", 1, 2, "warn"];

export const PL_VP_RULES: ShortExplainerSpec = {
  id: "pl-vp-rules",
  tag: "3절 규칙 교체",
  question: "바꾸면 풀릴까?",
  scenes: [
    scene("점수", "순위를 점수로 합친다", "1위 2점, 2위 1점", [SWAP, POINT], ["swap>point"], ["point"],
      "**점수제 5명** 사례에서는 나가 이긴다",
      "선호표를 다섯 명으로 바꾼 별도 사례다. 점수제 5명의 합은 나 7점, 가 6점이다.",
      ["선호표", "점수제 5명"]),
    scene("셋째 안", "다의 자리만 내린다", "가와 나의 비교는 그대로", [SWAP, POINT, MOVE], ["swap>point", "point>move"], ["move"],
      "**다만 내림**으로 가와 나의 순서가 뒤집힌다",
      "두 명이 다만 내림으로 순서를 고친다. 아무도 가와 나의 상대 순서를 바꾸지 않았는데 가 8점, 나 7점이 된다.",
      ["다만 내림"]),
    scene("결선", "1차 탈락 뒤 둘이 겨룬다", "또 다른 100명 사례", [SWAP, POINT, MOVE, RUNOFF], ["swap>point", "point>move"], ["runoff"],
      "**결선 100명** 사례에서 처음에는 가가 이긴다",
      "결선 100명 사례는 40·31·29로 갈린다. 다가 탈락한 뒤 가가 69대 31로 이긴다.",
      ["결선 100명"]),
    scene("지지 증가", "지지가 늘고도 진다", "탈락자가 바뀐다", [SWAP, POINT, MOVE, RUNOFF, MORE], ["swap>point", "point>move", "runoff>more"], ["more"],
      "**가 지지 +4** 뒤에 가는 44대 56으로 진다",
      "가 지지 +4로 1차에서 나가 탈락한다. 나를 지지하던 27명이 다로 옮겨 가는 44대 56으로 진다.",
      ["가 지지 +4"]),
  ],
};

/* 7절 boundary */
const CHECK: Cell = ["ballot", "선호표", "실제 표", 0, 0, "accent"];
const TABLE: Cell = ["table", "승패표", "고리가 있나", 1, 0];
const BROKEN: Cell = ["broken", "조건이 깨지면", "보장만 사라짐", 0, 1];
const SETTER: Cell = ["setter", "순서 권한", "누가 정하나", 1, 1];
const COND: Cell = ["cond", "규칙의 조건", "무엇을 포기", 1, 2];
const SHAPE: Cell = ["shape", "선호 모양", "한 축 한 봉우리", 0, 2];

export const PL_VP_CHECK: ShortExplainerSpec = {
  id: "pl-vp-check",
  tag: "7절 실제 판단",
  question: "무엇부터 볼까?",
  scenes: [
    scene("고리", "승패표를 다시 계산한다", "조건이 깨졌다고 단정하지 않기", [CHECK, TABLE, BROKEN], ["ballot>table"], ["table", "broken"],
      "**승패표**에서 고리가 있는지 먼저 확인한다",
      "한 사람의 선호가 단일정점이 아니어도 고리가 꼭 생기지는 않는다. 선호표로 승패표를 계산해 본다.",
      ["선호표", "승패표"]),
    scene("순서", "누가 순서를 정하는지 본다", "고리가 있으면 중요하다", [CHECK, TABLE, BROKEN, SETTER], ["ballot>table", "table>setter"], ["setter"],
      "**순서 권한**을 누가 쥐었는지 살핀다",
      "승패표에 고리가 있다면 순서 권한이 결과에 닿는다. 누가 먼저 붙일 쌍을 정하는지 확인한다.",
      ["순서 권한", "승패표"]),
    scene("조건과 모양", "규칙과 선호를 함께 본다", "이름만으로는 부족하다", [CHECK, TABLE, BROKEN, SETTER, COND, SHAPE], ["ballot>table", "table>setter", "setter>cond", "cond>shape"], ["cond", "shape"],
      "**규칙의 조건**과 **선호 모양**을 함께 확인한다",
      "규칙의 조건 가운데 무엇을 포기했는지 본다. 선호 모양이 한 축의 한 봉우리라고 볼 근거도 확인한다.",
      ["규칙의 조건", "선호 모양"]),
  ],
};
