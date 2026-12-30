// 장면 1 overview, 장면 2 gates, 장면 3 cell-state
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const zoom = { path: ["1권 이론", "순환 신경망", "LSTM"], origin: { x: 222, y: 173 } };
type Cell = readonly [string, string, ShortNode["tone"]?];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

function follow(...cells: Cell[]): ShortDiagram {
  return draw(cells);
}

// 남겨 둔 값과 새로 쓰는 값은 따로 구해 셀에 더한다.
function draw(cells: Cell[], combine = false): ShortDiagram {
  const nodes = cells.map(([label, role, tone], i) => {
    const [col, row] = positions[combine ? [0, 1, 3, 2, 5, 4][i] : i];
    return { id: "n" + i, x: C[col], y: R[row], label, role, tone };
  });
  const edges = combine
    ? [
        { from: "n0", to: "n1" }, { from: "n1", to: "n3" },
        { from: "n2", to: "n3" }, { from: "n3", to: "n4" }, { from: "n4", to: "n5" },
      ]
    : nodes.slice(1).map(({ id }, i) => ({ from: nodes[i].id, to: id }));
  return {
    zoom, nodes, edges,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request", delay: i * 0.32 })),
    highlight: [nodes[nodes.length - 1].id],
  };
}

const previous: Cell = ["이전 셀", "값 2", "accent"];
const next: Cell = ["새 셀", "C = 1.375", "store"];
const hidden: Cell = ["은닉 상태", "h ≈ 0.44", "store"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-lstm",
  tag: "20.3 LSTM",
  question: "LSTM은 셀에 남길 값과 밖으로 내보낼 값을 어떻게 정할까?",
  scenes: [
    {
      label: "두 상태",
      title: "이전 값의 절반에 0.375를 더한다",
      subtitle: "1절 · 한 자리에 남는 값과 내보내는 값",
      diagram: draw([previous, ["절반 보존", "2 × 0.5 = 1"], ["새로 기록", "0.375"], next, ["셀 읽기", "tanh ≈ 0.88"], hidden], true),
      takeaway: "**새 셀**의 값은 1.375이고 **은닉 상태**는 약 0.44다",
      narration: "이전 셀 값 2에서 1을 남기고 0.375를 더하면 새 셀 값이 1.375다. 이 값을 tanh로 읽으면 약 0.88이다. 그 절반을 은닉 상태로 내보낸다.",
      mentions: ["이전 셀", "값 2", "새 셀", "1.375", "은닉 상태", "0.44"],
    },
    {
      label: "세 게이트",
      title: "남길 몫과 새로 쓸 몫을 따로 구해 셀에 더한다",
      subtitle: "2절 · 각 자리에서 남기고 더하고 내보낼 몫",
      diagram: draw([previous, ["망각 게이트", "0.5 × 2 = 1"], ["입력 게이트", "0.75 × 0.5"], next, ["출력 게이트", "0.5 × 0.88"], hidden], true),
      takeaway: "**출력 게이트**는 새 셀을 읽은 뒤에 곱한다",
      narration: "망각 게이트를 거쳐 이전 셀의 절반인 1을 남긴다. 입력 게이트는 새 후보 0.5에 0.75를 곱해 0.375를 더한다. 새 셀 값 1.375에 tanh를 적용하면 약 0.88이다. 출력 게이트가 그 절반인 약 0.44를 은닉 상태로 내보낸다.",
      mentions: ["망각 게이트", "입력 게이트", "새 셀", "출력 게이트", "은닉 상태"],
    },
    {
      label: "100번 뒤",
      title: "이번에는 망각 게이트를 매번 0.99로 둔다",
      subtitle: "3절 · 셀을 직접 잇는 경로에 남은 변화",
      diagram: follow(["이전 셀", "작은 변화", "accent"], ["망각 게이트", "f = 0.99"], ["한 번 뒤", "99% 남음"], ["100번 뒤", "0.99¹⁰⁰"], ["직접 경로", "약 0.366", "store"]),
      takeaway: "**직접 경로**에 남는 변화는 100번 뒤 처음의 약 36.6%다",
      narration: "이전 셀의 작은 변화가 얼마나 남는지 보자. 망각 게이트가 매번 0.99라면 한 번 뒤에는 99%가 남지만 100번 뒤에는 약 0.366만 남는다. 다른 연결을 거치는 영향은 따로 계산한다.",
      mentions: ["이전 셀", "망각 게이트", "100번 뒤", "0.366", "직접 경로"],
    },
  ],
};
