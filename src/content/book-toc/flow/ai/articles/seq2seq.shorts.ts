// 장면 1 overview, 장면 2 encoder, 장면 3 decoder, 장면 4 training, 장면 5 limitations
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const zoom = { path: ["1권 이론", "순환 신경망", "번역"], origin: { x: 222, y: 247 } };
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;
type Cell = [string, string, ShortNode["tone"]?];

function follow(...cells: Cell[]): ShortDiagram {
  return draw(cells);
}

function draw(cells: Cell[], links?: readonly (readonly [number, number])[]): ShortDiagram {
  const nodes = cells.map(([label, role, tone], i) => {
    const [col, row] = positions[i];
    return { id: "n" + i, label, role, tone, x: C[col], y: R[row] };
  });
  const edges = links
    ? links.map(([from, to]) => ({ from: nodes[from].id, to: nodes[to].id }))
    : nodes.slice(1).map(({ id }, i) => ({ from: nodes[i].id, to: id }));
  return {
    zoom, nodes, edges,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request", delay: i * 0.3 })),
    highlight: [nodes[nodes.length - 1].id],
  };
}

// 디코더 초깃값과 시작 기호를 함께 써서 첫 토큰을 고른다.
const start = [[0, 1], [1, 2], [2, 3], [3, 5], [4, 5]] as const;
const original: Cell = ["원문", "Thank you", "accent"];
const read: Cell = ["인코더", "원문 읽기"];
const last: Cell = ["마지막 상태", "hₛ, Cₛ", "store"];
const initial: Cell = ["디코더", "초깃값 s₀, m₀"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-seq2seq",
  tag: "20.4 번역",
  question: "모델은 원문을 읽고 번역을 어디서 끝낼지 어떻게 정할까?",
  scenes: [
    {
      label: "번역 확률",
      title: "‘고마워’ 다음에 끝낼 확률도 번역 확률에 들어간다",
      subtitle: "1절 · 짧게 ‘고마워’로 번역하는 경우",
      diagram: follow(original, ["첫 토큰", "고마워"], ["종료", "EOS"], ["번역 확률", "두 확률의 곱", "store"]),
      takeaway: "**번역 확률**은 ‘고마워’를 쓸 확률과 그 뒤에 끝낼 확률의 곱이다.",
      narration: "원문 Thank you를 보고 첫 토큰으로 ‘고마워’를 고른다. 그 뒤에 종료 토큰 EOS를 골라야 이 짧은 번역이 완성된다.",
      mentions: ["원문", "Thank you", "첫 토큰", "고마워", "종료", "EOS", "번역 확률"],
    },
    {
      label: "상태 전달",
      title: "읽기를 마친 상태에서 쓰기를 시작한다",
      subtitle: "2절 · Thank와 you로 나눈 예",
      diagram: draw([original, read, last, initial, ["시작 기호", "SOS"], ["첫 토큰", "고마워", "accent"]], start),
      takeaway: "원문을 읽은 **마지막 상태**로 첫 토큰의 확률을 구한다.",
      narration: "인코더는 원문 Thank you를 읽은 뒤 마지막 상태를 넘긴다. 디코더는 그 값으로 초깃값을 정하고 시작 기호 SOS를 받아 첫 토큰을 고른다.",
      mentions: ["원문", "Thank you", "인코더", "마지막 상태", "디코더", "시작 기호", "SOS", "첫 토큰"],
    },
    {
      label: "이어 쓰기",
      title: "‘고마워’를 입력으로 받아 이번에는 ‘요’를 붙인다",
      subtitle: "3절 · 같은 원문에서 한 토큰 더 쓰는 경우",
      diagram: draw([original, read, last, initial, ["시작 기호", "SOS"], ["첫 토큰", "고마워"], ["다음 토큰", "요"], ["종료", "고마워요 · EOS", "store"]], [...start, [5, 6], [6, 7]]),
      takeaway: "‘고마워’를 고르면 그 선택이 **다음 토큰**을 고를 조건이 된다.",
      narration: "디코더가 시작 기호 SOS를 받아 첫 토큰 ‘고마워’를 골랐다. 다음 토큰 ‘요’를 고른 뒤 ‘요’를 다시 넣는다. 이제 종료 토큰 EOS를 고르면 ‘고마워요’로 끝난다.",
      mentions: ["디코더", "시작 기호", "SOS", "첫 토큰", "고마워", "다음 토큰", "종료", "EOS"],
    },
    {
      label: "정답 입력",
      title: "학습할 때는 정답을 한 칸씩 밀어 넣는다",
      subtitle: "4절 · ‘고마워’에서 끝나는 짧은 예로 돌아간다",
      diagram: follow(original, ["정답 입력", "SOS, 고마워"], ["정답 확률", "0.8, 0.5"], ["패딩 제외", "마스크 1, 1, 0"], ["유효 토큰", "2개"], ["평균 손실", "약 0.458", "store"]),
      takeaway: "**평균 손실**을 구할 때 패딩은 합에서도 토큰 수에서도 뺀다.",
      narration: "이번에는 원문 Thank you의 정답을 다시 ‘고마워’와 EOS로 둔다. 두 자리에 준 정답 확률이 0.8과 0.5라고 하자. 빈칸 하나를 빼고 유효 토큰 2개만 세면 평균 손실은 약 0.458이다.",
      mentions: ["원문", "Thank you", "정답 확률", "유효 토큰", "2개", "평균 손실", "0.458"],
    },
    {
      label: "다시 읽기",
      title: "긴 문장은 번역할 때마다 원문의 어느 부분을 다시 볼까?",
      subtitle: "5절 · 원문 40개와 번역문 10개 토큰의 예",
      diagram: draw([["긴 원문", "40개 토큰", "accent"], read, ["상태 보관", "40개", "store"], ["디코더", "10번 출력"], ["어텐션", "매번 40개 점수"], ["전체 점수", "10 × 40 = 400"], ["가중합", "매번 다른 비율"], ["다음 토큰", "원문 다시 참조", "accent"]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [4, 6], [6, 7]]),
      takeaway: "**어텐션**은 토큰을 고를 때마다 원문을 읽는 비율을 바꾼다.",
      narration: "새 예에서 긴 원문은 40개 토큰이다. 디코더가 다음 토큰을 고를 때마다 어텐션은 인코더가 남긴 40개 상태에 점수를 매기고 그때의 가중합을 쓴다. 이렇게 10번 출력하면 점수를 모두 400개 구한다.",
      mentions: ["긴 원문", "인코더", "40개", "디코더", "10번 출력", "어텐션", "400", "가중합", "다음 토큰"],
    },
  ],
};
