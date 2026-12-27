import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #need — 왕복 여러 달 → 신용 → 중개, 그리고 중개의 권력. */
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

export const TC_NEED: ShortExplainerSpec = {
  id: "hi-tc-need",
  tag: "거리와 시간",
  question: "왜 신용과 중개가 필요할까?",
  scenes: [
    {
      label: "긴 왕복",
      title: "왕복에 여러 달이 걸린다",
      subtitle: "기다리는 시간",
      diagram: draw([["긴 왕복", "여러 달"]]),
      takeaway: "**긴 왕복** 동안에도 돈은 나간다",
      narration: "왕복에 여러 달이 걸리는 긴 왕복 동안 투자자는 다른 지출을 해야 하고, 현지 상인도 팔기 전에 운송비와 세금을 낸다.",
      mentions: ["긴 왕복", "여러 달"],
    },
    {
      label: "신용",
      title: "신용이 미래 대금을 당겨 온다",
      subtitle: "시간을 메우기",
      diagram: draw([["긴 왕복", "여러 달"], ["신용", "미래 대금 연결"]]),
      takeaway: "**신용**이 지금의 이동과 생산을 잇는다",
      narration: "신용은 미래 대금 연결로 지금의 이동과 생산이 멈추지 않게 한다.",
      mentions: ["신용", "미래 대금 연결"],
    },
    {
      label: "중개",
      title: "중개인은 현지를 안다",
      subtitle: "거리를 메우기",
      diagram: draw([["긴 왕복", "여러 달"], ["신용", "미래 대금 연결"], ["중개", "언어·품질·통행"]]),
      takeaway: "**중개**는 아는 것을 팔아 거리를 메운다",
      narration: "중개인은 언어와 품질, 통행권, 현지 구매자를 알고 묶음의 크기를 바꾼다. 이 중개가 거리를 메운다.",
      mentions: ["중개", "언어", "품질", "통행"],
    },
    {
      label: "권력",
      title: "아는 것이 많으면 힘도 된다",
      subtitle: "중개의 다른 얼굴",
      diagram: draw([["긴 왕복", "여러 달"], ["신용", "미래 대금 연결"], ["중개", "언어·품질·통행"], ["독점 위험", "조건을 숨김", "warn"]]),
      takeaway: "중개의 정보 우위는 **독점 위험**도 만든다",
      narration: "정보 우위로 조건을 숨기거나 정치 권력과 결합하면 독점 위험이 생길 수 있다.",
      mentions: ["독점 위험", "조건을 숨"],
    },
  ],
};
