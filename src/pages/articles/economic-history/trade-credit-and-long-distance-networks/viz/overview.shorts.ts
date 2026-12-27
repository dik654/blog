import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #overview — 가족·동업자가 자금을 대고 대리인이 팔고 점토판이 빚을 남긴다. */
/** 맨 위의 기록 한 줄에서 출발해 상자를 두 칸으로 지그재그로 놓고 앞 상자에서 다음 상자로 잇는다. */
function draw(items: readonly (readonly [string, string, ShortNode["tone"]?])[]) {
  const boxes = [["기록 한 줄", "은 6미나", "base"] as const, ...items];
  const slots = [[0, 0], [0, 1], [1, 1], [1, 2], [0, 2], [0, 3]] as const;
  const nodes: ShortNode[] = boxes.map(([label, role, tone], i) => ({
    id: `n${i}`, label, role, x: C[slots[i][0]], y: R[slots[i][1]], tone: tone ?? (i === boxes.length - 1 ? "accent" : "base"),
  }));
  const last = boxes.length - 1;
  return {
    nodes,
    edges: boxes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
    pulses: last > 0 ? [{ from: `n${last - 1}`, to: `n${last}`, kind: "payload" as const }] : [],
    highlight: [`n${last}`],
  };
}

export const TC_OVERVIEW: ShortExplainerSpec = {
  id: "hi-tc-overview",
  tag: "출발",
  question: "빚 뒤에는 누가 있었을까?",
  scenes: [
    {
      label: "자금",
      title: "자금은 가족과 동업자가 댄다",
      subtitle: "빚의 앞쪽",
      diagram: draw([["가족·동업자", "자금을 댐"]]),
      takeaway: "교역은 **가족·동업자**의 자금에서 출발한다",
      narration: "먼 시장으로 갈 직물과 주석은 가족·동업자가 자금을 대서 마련한다.",
      mentions: ["가족·동업자"],
    },
    {
      label: "판매",
      title: "현지에서는 대리인이 판다",
      subtitle: "먼 시장에서",
      diagram: draw([["가족·동업자", "자금을 댐"], ["현지 대리인", "대신 판다"]]),
      takeaway: "**현지 대리인**이 멀리서 대신 움직인다",
      narration: "당나귀 대상이 아나톨리아에 닿으면 현지 대리인이 물건을 대신 판다.",
      mentions: ["현지 대리인", "대신 판"],
    },
    {
      label: "기록",
      title: "점토판이 빚과 상환일을 남긴다",
      subtitle: "약속의 기록",
      diagram: draw([["가족·동업자", "자금을 댐"], ["현지 대리인", "대신 판다"], ["점토판", "빚과 상환일", "store"]]),
      takeaway: "**점토판**이 약속을 시간 너머로 옮긴다",
      narration: "값을 바로 다 받지 못해도 점토판에 빚과 상환일이 남으면 거래는 이어진다.",
      mentions: ["점토판", "빚과 상환일"],
    },
  ],
};
