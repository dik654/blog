import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #source — 추정 출토지, 점토판의 조항, 봉투의 인장, 말하지 않는 것. */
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

export const TC_SOURCE: ShortExplainerSpec = {
  id: "hi-tc-source",
  tag: "점토판 읽기",
  question: "유물은 어디까지 말할까?",
  scenes: [
    {
      label: "출토",
      title: "출토지는 추정이다",
      subtitle: "1966년 기증품",
      diagram: draw([["카네시 추정", "발굴 기록 없음"]]),
      takeaway: "출토지는 **카네시 추정**에 머문다",
      narration: "‘발굴 기록 없음’인 채 1966년에 기증된 유물이라 출토지는 카네시 추정이다.",
      mentions: ["카네시 추정", "발굴 기록 없음"],
    },
    {
      label: "본문",
      title: "점토판에 양과 시점이 적혔다",
      subtitle: "조항",
      diagram: draw([["카네시 추정", "발굴 기록 없음"], ["점토판", "양·시점·이자"]]),
      takeaway: "**점토판**에 조항이 적혀 있다",
      narration: "점토판은 은의 양과 두 상환 시점, 월 단위 연체 이자, 증인 이름을 적었다.",
      mentions: ["점토판", "이자"],
    },
    {
      label: "봉투",
      title: "인장은 봉투에 있다",
      subtitle: "66.245.17b",
      diagram: draw([["카네시 추정", "발굴 기록 없음"], ["점토판", "양·시점·이자"], ["점토 봉투", "증인 인장"]]),
      takeaway: "**점토 봉투**가 증인을 보탠다",
      narration: "점토판을 감쌌던 점토 봉투에는 증인 인장이 찍혀 있다.",
      mentions: ["점토 봉투", "증인 인장"],
    },
    {
      label: "한계",
      title: "이자율은 말해 주지 않는다",
      subtitle: "한 점의 범위",
      diagram: draw([["카네시 추정", "발굴 기록 없음"], ["점토판", "양·시점·이자"], ["점토 봉투", "증인 인장"], ["남는 물음", "평균 이자율", "warn"]]),
      takeaway: "**남는 물음**은 다른 자료가 필요하다",
      narration: "조항이 있어도 당시의 평균 이자율은 남는 물음이다.",
      mentions: ["남는 물음", "평균 이자율"],
    },
  ],
};
