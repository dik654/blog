import { SHORT_COL as C, SHORT_ROW as R, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 절 머리 그림: overview, where-loss-sits, boundary */

/** 앞 장면 상자를 남기고 이번에 더한 상자만 강조한다. */
function diagram(all: readonly ShortNode[], count: number, links: readonly (readonly [string, string])[]) {
  const nodes = all.slice(0, count).map((node, i): ShortNode => (i === count - 1 ? { ...node, tone: "accent" } : node));
  const shown = new Set(nodes.map((node) => node.id));
  const edges = links.filter(([from, to]) => shown.has(from) && shown.has(to)).map(([from, to]) => ({ from, to }));
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: last ? [{ ...last, kind: "request" as const }] : [],
    highlight: [nodes[count - 1].id],
  };
}

const ovNodes: readonly ShortNode[] = [
  { id: "trade", x: C[0], y: R[0], label: "약속과 매매", role: "옮길 뜻 있음" },
  { id: "accident", x: C[0], y: R[1], label: "사고", role: "옮길 뜻 없음" },
  { id: "who", x: C[1], y: R[1], label: "누가 질까", role: "생긴 손해" },
  { id: "care", x: C[1], y: R[2], label: "사전의 주의", role: "답이 바꾼다" },
];
const ovLinks = [["trade", "accident"], ["accident", "who"], ["who", "care"]] as const;

export const TORT_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "pl-tort-ov",
  tag: "사고의 출발",
  question: "미리 값을 정할 수 있나?",
  scenes: [
    {
      label: "뜻이 있음",
      title: "앞 글의 옮기기에는 뜻이 있었다",
      subtitle: "약속 · 매매 · 값 매기기",
      diagram: diagram(ovNodes, 2, ovLinks),
      takeaway: "**약속과 매매**와 달리 **사고**에는 옮길 뜻이 없다.",
      narration: "약속과 매매에서는 옮기려는 뜻이 있었다. 사고는 아무도 남의 것을 가져갈 뜻이 없었는데 손해가 생긴다.",
      mentions: ["약속과 매매", "사고"],
    },
    {
      label: "남는 질문",
      title: "생긴 손해는 누가 질까?",
      subtitle: "협상 상대도 미리 모른다",
      diagram: diagram(ovNodes, 3, ovLinks),
      takeaway: "남는 질문은 손해를 **누가 질까** 하나다.",
      narration: "길에서 마주칠 사람과 미리 값을 정할 수는 없다. 그래서 이미 생긴 손해를 누가 질까를 묻게 된다.",
      mentions: ["누가 질까", "생긴 손해"],
    },
    {
      label: "주의",
      title: "답이 사전 행동을 바꾼다",
      subtitle: "정산에서 끝나지 않는다",
      diagram: diagram(ovNodes, 4, ovLinks),
      takeaway: "누가 지는지가 **사전의 주의**를 정한다.",
      narration: "이 답은 사후 정산에서 끝나지 않는다. 사람들이 사고 전에 얼마나 조심할지, 곧 사전의 주의가 달라진다.",
      mentions: ["사전의 주의"],
    },
  ],
};

const lossNodes: readonly ShortNode[] = [
  { id: "stay", x: C[0], y: R[0], label: "당한 사람", role: "손해가 남음" },
  { id: "pity", x: C[1], y: R[1], label: "딱하다", role: "이것만으론 부족" },
  { id: "cheap", x: C[0], y: R[2], label: "더 싸게 막음", role: "사고가 준다" },
  { id: "spread", x: C[1], y: R[2], label: "더 잘 나눠 짐", role: "충격이 준다" },
  { id: "follow", x: C[0], y: R[3], label: "이 글의 길", role: "사고 줄이기" },
];
const lossLinks = [["stay", "pity"], ["stay", "cheap"], ["pity", "spread"], ["cheap", "follow"]] as const;

export const TORT_LOSS_SHORT: ShortExplainerSpec = {
  id: "pl-tort-loss",
  tag: "옮길 이유",
  question: "손해를 왜 옮길까?",
  scenes: [
    {
      label: "기본값",
      title: "딱하다는 것만으로는 모자라다",
      subtitle: "법이 아무것도 하지 않을 때",
      diagram: diagram(lossNodes, 2, lossLinks),
      takeaway: "**당한 사람**에게 남은 손해는 **딱하다**만으로 못 옮긴다.",
      narration: "법이 아무것도 하지 않으면 손해는 당한 사람에게 남는다. 딱하다는 것만으로는 누구에게 옮길지 정해지지 않고, 받는 쪽이 사고를 막을 수 없었다면 얻는 것도 없다.",
      mentions: ["당한 사람", "딱하다"],
    },
    {
      label: "막기",
      title: "더 싸게 막을 수 있었던 쪽",
      subtitle: "첫째 이유",
      diagram: diagram(lossNodes, 3, lossLinks),
      takeaway: "**더 싸게 막음**은 사고 자체를 줄인다.",
      narration: "옮겨 받는 쪽이 더 싸게 막을 수 있었다면, 더 싸게 막음이 옮길 이유가 되고 사고가 준다.",
      mentions: ["더 싸게 막음", "사고"],
    },
    {
      label: "나누기",
      title: "위험을 더 잘 나눠 지는 쪽",
      subtitle: "둘째 이유",
      diagram: diagram(lossNodes, 4, lossLinks),
      takeaway: "**더 잘 나눠 짐**은 충격을 줄인다.",
      narration: "그쪽이 위험을 더 잘 나눠 질 수 있다는 것도 이유다. 더 잘 나눠 짐은 사고 수가 아니라 충격을 줄인다.",
      mentions: ["더 잘 나눠 짐", "충격"],
    },
    {
      label: "이 글",
      title: "먼저 사고를 줄이는 쪽",
      subtitle: "첫째 이유를 따라간다",
      diagram: diagram(lossNodes, 5, lossLinks),
      takeaway: "**이 글의 길**은 사고 줄이기다.",
      narration: "누구에게 지우면 사고가 줄어드는지가 먼저라서, 이 글의 길은 첫째 이유를 따라간다.",
      mentions: ["이 글의 길"],
    },
  ],
};

const boundNodes: readonly ShortNode[] = [
  { id: "three", x: C[0], y: R[0], label: "앞의 세 글", role: "약속·경계·사고" },
  { id: "price", x: C[1], y: R[1], label: "값 주고받기", role: "그것으로 끝" },
  { id: "consent", x: C[0], y: R[1], label: "동의 요구", role: "값만으론 무너짐" },
  { id: "empty", x: C[0], y: R[2], label: "물을 곳 없음", role: "재산·상대" },
  { id: "crime", x: C[1], y: R[2], label: "범죄와 형벌", role: "국가가 벌함" },
];
const boundLinks = [["three", "price"], ["price", "consent"], ["consent", "empty"], ["empty", "crime"]] as const;
export const TORT_BOUNDARY_SHORT: ShortExplainerSpec = {
  id: "pl-tort-bound",
  tag: "조정의 끝",
  question: "값으로 끝나지 않는다면?",
  scenes: [
    {
      label: "세 글",
      title: "여기까지는 값을 주고받았다",
      subtitle: "약속 · 경계 · 사고",
      diagram: diagram(boundNodes, 2, boundLinks),
      takeaway: "앞의 세 글은 **값 주고받기**로 끝났다.",
      narration: "약속을 어기면 물리고, 경계를 넘으려면 사거나 값을 치르고, 사고가 나면 누가 질지를 정했다. 모두 값 주고받기였다.",
      mentions: ["값 주고받기"],
    },
    {
      label: "동의",
      title: "값을 치르면 해도 될까?",
      subtitle: "그렇게 두면 안 되는 일",
      diagram: diagram(boundNodes, 3, boundLinks),
      takeaway: "값만 치르면 된다면 **동의 요구**가 무너진다.",
      narration: "값을 치를 의사만으로 남의 것을 가져가도 된다면, 동의 요구라는 보호가 통째로 무너진다.",
      mentions: ["동의 요구"],
    },
    {
      label: "빈자리",
      title: "값을 치를 수 없는 때도 있다",
      subtitle: "재산이 없거나 누군지 모른다",
      diagram: diagram(boundNodes, 4, boundLinks),
      takeaway: "**물을 곳 없음**이면 사인 사이의 조정이 멈춘다.",
      narration: "일으킨 쪽에 재산이 없거나 누가 일으켰는지 모르면 물을 곳 없음이 되어, 사인 사이의 조정이 작동하지 않는다.",
      mentions: ["물을 곳 없음", "재산"],
    },
    {
      label: "다음",
      title: "국가가 직접 나서는 자리",
      subtitle: "다음 카테고리",
      diagram: diagram(boundNodes, 5, boundLinks),
      takeaway: "그 자리는 **범죄와 형벌**이 맡는다.",
      narration: "다음 카테고리의 첫 글 범죄와 형벌은 왜 국가가 벌함에 직접 나서는지를 묻는다.",
      mentions: ["범죄와 형벌", "국가가 벌함"],
    },
  ],
};
