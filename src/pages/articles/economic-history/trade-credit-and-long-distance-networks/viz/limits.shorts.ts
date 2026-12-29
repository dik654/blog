import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #limits — 전파와 해악, 이익과 위험의 몫, 여러 결제 수단. */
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

export const TC_LIMITS: ShortExplainerSpec = {
  id: "hi-tc-limits",
  tag: "범위 긋기",
  question: "교역이 늘면 모두 좋아질까?",
  scenes: [
    {
      label: "전파",
      title: "교역은 상품과 지식을 퍼뜨린다",
      subtitle: "이어진 길",
      diagram: draw([["교역망", "상품·지식"]]),
      takeaway: "**교역망**은 상품과 지식을 나른다",
      narration: "교역망을 타고 새 상품·지식이 퍼진다.",
      mentions: ["교역망", "상품"],
    },
    {
      label: "해악",
      title: "같은 길이 해악도 잇는다",
      subtitle: "같은 연결",
      diagram: draw([["교역망", "상품·지식"], ["해악도", "전염병·약탈", "warn"]]),
      takeaway: "같은 길은 **해악도** 함께 나른다",
      narration: "전염병과 전쟁 자금, 약탈과 노예 거래 같은 해악도 연결될 수 있다.",
      mentions: ["해악도", "전염병", "약탈"],
    },
    {
      label: "몫",
      title: "이익과 위험의 몫이 다르다",
      subtitle: "누가 지는가",
      diagram: draw([["교역망", "상품·지식"], ["해악도", "전염병·약탈", "warn"], ["몫의 차이", "위험이 쏠림"]]),
      takeaway: "**몫의 차이**를 따로 물어야 한다",
      narration: "통행료를 걷는 국가와 큰 상인은 이익을 얻고, 운송 노동자와 생산자는 ‘위험이 쏠림’을 겪을 수 있다. 몫이 이렇게 갈린다.",
      mentions: ["몫의 차이", "위험이 쏠림"],
    },
    {
      label: "수단",
      title: "동전이 나와도 옛 수단은 남는다",
      subtitle: "결제 수단",
      diagram: draw([["교역망", "상품·지식"], ["해악도", "전염병·약탈", "warn"], ["몫의 차이", "위험이 쏠림"], ["여러 수단", "은괴·외상·동전"]]),
      takeaway: "동전 뒤에도 **여러 수단**이 함께 쓰였다",
      narration: "계정 단위와 은괴·외상·동전이 함께 쓰였고 지역마다 조합이 달라 여러 수단을 나눠 봐야 한다.",
      mentions: ["여러 수단", "은괴", "외상", "동전"],
    },
  ],
};
