import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #names — 상업 중개·상업 신용·결제·표준화. */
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

export const TC_NAMES: ShortExplainerSpec = {
  id: "hi-tc-names",
  tag: "네 장치",
  question: "어떤 장치가 거래를 잇나?",
  scenes: [
    {
      label: "중개",
      title: "서로 못 만나는 사람을 잇는다",
      subtitle: "상업 중개",
      diagram: draw([["중개", "사람을 잇기"]]),
      takeaway: "**중개**는 떨어진 사람을 잇는다",
      narration: "생산자와 운송인, 구매자가 직접 만나기 어려울 때 중개가 사람을 잇는다.",
      mentions: ["중개", "잇"],
    },
    {
      label: "신용",
      title: "먼저 넘기고 나중에 받는다",
      subtitle: "상업 신용",
      diagram: draw([["중개", "사람을 잇기"], ["신용", "나중에 받기"]]),
      takeaway: "**신용**은 받을 때를 뒤로 미룬다",
      narration: "신용은 상품이나 자금을 먼저 넘기고 정한 때에 나중에 받기로 하는 약속이다.",
      mentions: ["신용", "나중에 받"],
    },
    {
      label: "결제",
      title: "자산이 건너가야 끝난다",
      subtitle: "결제",
      diagram: draw([["중개", "사람을 잇기"], ["신용", "나중에 받기"], ["결제", "은을 건네 끝"]]),
      takeaway: "**결제**가 지급 의무를 끝낸다",
      narration: "결제는 실제 자산을 옮겨 의무를 닫는 일이라서, 6미나는 은을 건네야 끝난다.",
      mentions: ["결제", "은을 건네"],
    },
    {
      label: "표준화",
      title: "같은 단위로 비교한다",
      subtitle: "표준화",
      diagram: draw([["중개", "사람을 잇기"], ["신용", "나중에 받기"], ["결제", "은을 건네 끝"], ["표준화", "미나 단위"]]),
      takeaway: "**표준화**는 낯선 사이의 자를 맞춘다",
      narration: "표준화는 양과 무게, 순도를 비교하는 기준이며 여기서는 미나 단위가 그 자다.",
      mentions: ["표준화", "미나 단위"],
    },
  ],
};
