// 장면 1 overview, 장면 2 tokenizer-compilation, 장면 3 token-mask, 장면 4 matcher-boundary
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const zoom = { path: ["1권 이론", "출력 형식을 강제한다", "토큰 마스크"], origin: { x: 222, y: 99 } };
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;
type Cell = readonly [label: string, role: string, tone?: ShortNode["tone"]];

function follow(...cells: Cell[]): ShortDiagram {
  return draw(cells);
}

function draw(cells: readonly Cell[], merge = false): ShortDiagram {
  const nodes = cells.map(([label, role, tone], i) => {
    // 모델 점수와 문법 마스크는 같은 접두사에서 따로 얻어 합친다.
    const [col, row] = positions[merge ? [0, 1, 3, 2, 5, 4][i] : i];
    return { id: "n" + i, label, role, tone, x: C[col], y: R[row] };
  });
  const edges = merge
    ? [{ from: "n0", to: "n1" }, { from: "n0", to: "n2" },
       { from: "n1", to: "n3" }, { from: "n2", to: "n3" },
       { from: "n3", to: "n4" }, { from: "n4", to: "n5" }]
    : nodes.slice(1).map(({ id }, i) => ({ from: nodes[i].id, to: id }));
  return {
    zoom, nodes, edges,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request", delay: i * 0.28 })),
    highlight: [nodes[nodes.length - 1].id],
  };
}

const prefix: Cell = ["쓴 글자", '{"age":', "accent"];
const candidate: Cell = ["0번 토큰", "␣42}"];
const mask: Cell = ["토큰 마스크", "[1, 0, 1, 0]", "store"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-grammar-tokenizer",
  tag: "14.2 토큰 마스크",
  question: "공백 다음에 무엇이 오느냐에 따라 왜 토큰 전체가 탈락할까?",
  scenes: [
    {
      label: "정수 자리",
      title: "나이를 적을 자리에 공백으로 시작하는 토큰이 왔다",
      subtitle: "1절 · ␣는 공백 한 칸을 뜻한다",
      diagram: follow(prefix, candidate, ["첫 바이트", "␣ 허용"], ["남은 문자", "4 → 2 → }", "store"]),
      takeaway: "**첫 바이트**가 공백이면 뒤에 붙은 문자도 확인해야 한다",
      narration: '앞 글에서 본 배열 대신 나이를 담은 객체를 써 보자. 지금까지 쓴 글자는 {"age": 이다. 여기서는 나이를 정수로 적기로 했다. 0번 토큰 ␣42}의 첫 바이트는 공백이다. 공백 다음에 4가 있는 후보는 정수를 시작할 수 있지만 따옴표가 있는 후보는 탈락한다. 남은 문자까지 읽어 보자.',
      mentions: ["쓴 글자", "0번 토큰", "␣42}", "첫 바이트", "남은 문자"],
    },
    {
      label: "네 바이트",
      title: "4로 시작한 수에 2를 붙이고 중괄호를 닫는다",
      subtitle: "2절 · 같은 공백으로 시작해도 따옴표가 오면 멈춘다",
      diagram: follow(prefix, candidate, ["공백 ␣", "정수 대기"], ["숫자 4", "정수 시작"], ["숫자 2", "42로 연장"], ["닫는 중괄호", "객체 완성", "store"]),
      takeaway: "**0번 토큰**은 마지막 중괄호까지 모두 허용된다",
      narration: "나이 하나만 담는 객체라면 공백 뒤에 숫자 4가 와도 좋다. 숫자 2를 더 읽으면 42다. 닫는 중괄호까지 읽고 나면 객체가 완성된다. 0번 토큰을 후보로 남긴다.",
      mentions: ["0번 토큰", "공백", "숫자 4", "숫자 2", "42"],
    },
    {
      label: "확률",
      title: "점수가 가장 높았던 3번도 확률이 0이 된다",
      subtitle: "3절 · 네 후보의 점수로 계산한 예",
      diagram: draw([prefix, ["원래 점수", "[2, 1, 0, 3]"], mask, ["바꾼 점수", "[2, −∞, 0, −∞]", "warn"], ["0번과 2번", "지수값 합 8.389"], ["두 확률", "0.881 · 0.119", "store"]], true),
      takeaway: "**토큰 마스크**에서 1로 표시한 0번과 2번만 남는다",
      narration: "원래 점수가 가장 높은 3번은 true다. 정수가 아니므로 탈락한다. 토큰 마스크에 따라 1번과 3번의 점수를 −∞로 바꾼다. 0번과 2번의 두 확률은 각각 약 0.881과 0.119다.",
      mentions: ["원래 점수", "토큰 마스크", "0번과 2번", "두 확률", "0.881", "0.119"],
    },
    {
      label: "선택과 갱신",
      title: "0번을 뽑으면 객체가 닫히고 생성을 끝낼 수 있다",
      subtitle: "4절 · 요청마다 선택한 토큰을 반영한다",
      diagram: follow(prefix, mask, ["뽑은 토큰", "0번 ␣42}", "accent"], ["새 접두사", '{"age": 42}'], ["문법 상태", "객체 완성"], ["다음 마스크", "종료 허용", "store"]),
      takeaway: "**뽑은 토큰**을 붙인 뒤에야 다음 마스크를 정할 수 있다",
      narration: '뽑은 토큰이 0번 ␣42}라면 새 접두사는 {"age": 42}다. 문법 상태가 달라져 다음 마스크에서 종료를 허용한다. 2번 ␣4를 고른 요청은 아직 중괄호가 열려 있다.',
      mentions: ["뽑은 토큰", "0번 ␣42}", "새 접두사", "문법 상태", "다음 마스크"],
    },
  ],
};
