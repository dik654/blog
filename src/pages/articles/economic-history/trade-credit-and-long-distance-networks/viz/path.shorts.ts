import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #mechanism — 직물·주석 → 카네시 판매 → (가정) 6미나 빚 → 2미나와 4미나 결제. */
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

export const TC_PATH: ShortExplainerSpec = {
  id: "hi-tc-path",
  tag: "6미나의 경로",
  question: "6미나는 어떻게 돌아올까?",
  scenes: [
    {
      label: "공급",
      title: "가족이 직물과 주석을 댄다",
      subtitle: "출발지",
      diagram: draw([["가족", "직물과 주석"]]),
      takeaway: "출발점은 **가족**이 댄 물건이다",
      narration: "출발지의 가족이 직물과 주석을 내놓는다.",
      mentions: ["가족", "직물과 주석"],
    },
    {
      label: "판매",
      title: "상인이 카네시에서 판다",
      subtitle: "먼 시장",
      diagram: draw([["가족", "직물과 주석"], ["상인", "카네시에서 판매"]]),
      takeaway: "**상인**이 카네시에서 물건을 판다",
      narration: "상인은 받은 물건을 카네시에서 판매한다.",
      mentions: ["상인", "카네시"],
    },
    {
      label: "빚",
      title: "덜 받은 값이 빚으로 남는다",
      subtitle: "(가정) 판매에서 생긴 채무",
      diagram: draw([["가족", "직물과 주석"], ["상인", "카네시에서 판매"], ["6미나 빚", "덜 낸 값(가정)", "warn"]]),
      takeaway: "(가정) 덜 낸 값이 **6미나 빚**이다",
      narration: "(가정) 구매자가 은을 바로 다 내지 못해 6미나 빚이 생겼다고 보고 따라간다.",
      mentions: ["6미나 빚"],
    },
    {
      label: "첫 상환",
      title: "다음 수확에 2미나가 들어온다",
      subtitle: "3분의 1",
      diagram: draw([["가족", "직물과 주석"], ["상인", "카네시에서 판매"], ["6미나 빚", "덜 낸 값(가정)", "warn"], ["다음 수확", "2미나"]]),
      takeaway: "**다음 수확**에 먼저 2미나가 온다",
      narration: "다음 수확이 오면 6미나의 3분의 1인 2미나가 들어온다.",
      mentions: ["다음 수확", "2미나"],
    },
    {
      label: "뒤 상환",
      title: "남은 4미나는 뒤에 결제한다",
      subtitle: "나머지 3분의 2",
      diagram: draw([["가족", "직물과 주석"], ["상인", "카네시에서 판매"], ["6미나 빚", "덜 낸 값(가정)", "warn"], ["다음 수확", "2미나"], ["뒤 결제", "4미나", "store"]]),
      takeaway: "**뒤 결제**에서 4미나가 채워진다",
      narration: "남은 4미나는 뒤 거래나 수확에서 뒤 결제로 끝낸다.",
      mentions: ["뒤 결제", "4미나"],
    },
  ],
};
