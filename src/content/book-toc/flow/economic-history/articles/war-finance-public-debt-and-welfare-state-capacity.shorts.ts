// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortDiagram, ShortExplainerSpec, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/war-finance-public-debt-and-welfare-state-capacity.
 * 장 그림(9장 채무와 배분)의 "전쟁 재정" 칸(222,25)을 확대한다. 주인공은 장 층과 같은 "기록 한 줄"(C0·R0)이다.
 * 100·35·55·10·20 장부는 글의 설명용 가정이고, 연대와 영국 국채 금액은 본문 값 그대로다.
 */
const ZOOM = { path: ["3권 경제사", "채무와 배분", "세금만으로 모자란 65를 어떻게 채웠을까"], origin: { x: 222, y: 25 } } as const;

type Box = readonly [label: string, role: string, tone?: ShortTone];

/** 기록 한 줄 → 왼쪽 상자 → 오른쪽 상자. 기록의 역할 칸만 절마다 바뀐다. */
function line(note: string, a: Box, b: Box, link: "chain" | "fork" = "chain"): ShortDiagram {
  const second = link === "chain" ? "a" : "record";
  return {
    nodes: [
      { id: "record", label: "기록 한 줄", role: note, x: C[0], y: R[0], tone: "accent" },
      { id: "a", label: a[0], role: a[1], x: C[1], y: R[1], tone: a[2] ?? "base" },
      { id: "b", label: b[0], role: b[1], x: C[0], y: R[2], tone: b[2] ?? "store" },
    ],
    edges: [{ from: "record", to: "a" }, { from: second, to: "b" }],
    pulses: [{ from: second, to: "b", kind: "payload" }],
    highlight: ["a", "b"],
    zoom: ZOOM,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-wf-art",
  tag: "전쟁 재정",
  question: "전쟁비는 누가 언제 낼까?",
  scenes: [
    {
      label: "출발",
      title: "전쟁비 100은 오늘 세금만의 몫이 아니다",
      subtitle: "1절 · (가정) 전쟁비 100",
      diagram: line("전쟁비 100", ["지금 세금", "35", "accent"], ["남는 부채", "55", "warn"], "fork"),
      takeaway: "**지금 세금** 35 말고도 **남는 부채** 55가 있다",
      narration: "(가정) 전쟁비 100 가운데 지금 세금은 35이고, 국내·해외에서 빌린 남는 부채 55는 전쟁 뒤에도 갚아야 한다.",
      mentions: ["지금 세금", "남는 부채"],
    },
    {
      label: "세 갈래",
      title: "동원·재원·전후 급여는 서로 다르다",
      subtitle: "2절 · 누가 무엇을 내놓나",
      diagram: line("동원의 몫", ["사람·물자", "군사 용도", "accent"], ["재원", "세금·국채"]),
      takeaway: "**사람·물자**를 옮기는 **재원**도 여러 갈래다",
      narration: "국가는 사람·물자를 군사 용도로 옮기고, 세금·국채·화폐라는 재원이 그 부담을 서로 다르게 나눈다.",
      mentions: ["사람·물자", "재원"],
    },
    {
      label: "두 장부",
      title: "전시 100과 전후 100을 따로 센다",
      subtitle: "3절 · (가정) 두 장부",
      diagram: line("두 장부", ["전시 조달", "합계 100", "accent"], ["전후 예산", "이자 20"]),
      takeaway: "**전후 예산** 100에서 이자 20이 먼저 나간다",
      narration: "(가정) 전시 조달 100과 전후 예산 100은 시점이 다른 장부다. 전후 예산에서는 이자 20을 내면서 급여와 재건을 지켜야 한다.",
      mentions: ["전시 조달", "전후 예산", "이자 20"],
    },
    {
      label: "긴 흐름",
      title: "전쟁세에서 전후 복지까지 이어진다",
      subtitle: "4절 · 16세기부터",
      diagram: line("긴 흐름", ["장기국채", "16~18세기"], ["총력전", "대중 동원", "accent"]),
      takeaway: "**장기국채**와 **총력전**이 세금의 폭을 넓혔다",
      narration: "16~18세기에 장기국채가 자랐고, 총력전을 거치며 소득세와 배급·징병이 넓어졌다.",
      mentions: ["장기국채", "총력전"],
    },
    {
      label: "시점",
      title: "국채는 부담의 시점과 사람을 바꾼다",
      subtitle: "5절 · 내일의 상환",
      diagram: line("내일 상환", ["미래 세금", "또는 차환", "accent"], ["물가 상승", "실질가치↓", "warn"], "fork"),
      takeaway: "**미래 세금**은 남고, **물가 상승**은 구매력도 깎는다",
      narration: "국채는 세금을 없애지 않고 미래 세금이나 차환으로 옮긴다. 물가 상승은 부채의 실질가치를 낮추지만 구매력도 깎는다.",
      mentions: ["미래 세금", "물가 상승"],
    },
    {
      label: "이름",
      title: "세 제도에 이름을 붙인다",
      subtitle: "6절 · 동원·국채·계약",
      diagram: line("세 이름", ["담보 국채", "장기 청구권", "accent"], ["재정계약", "급여 약속"]),
      takeaway: "**담보 국채**와 **재정계약**은 다른 약속이다",
      narration: "세원 담보 국채는 빌려준 사람의 청구권이고, 전후 사회 재정계약은 세금과 급여를 잇는 약속이다. 동원은 그 둘과 또 다른 과정이다.",
      mentions: ["재정계약"],
    },
    {
      label: "이동",
      title: "국채 55의 이자는 누가 받나",
      subtitle: "7절 · 청구권 이동",
      diagram: line("이자 흐름", ["납세자", "세금을 냄", "accent"], ["채권 보유자", "이자 받음"]),
      takeaway: "**납세자**의 돈이 **채권 보유자**에게 건너간다",
      narration: "전쟁 뒤 세금으로 이자를 내면 납세자의 돈이 채권 보유자에게 간다. 보유자가 연기금이면 그 이자가 노후급여로 이어지기도 한다.",
      mentions: ["납세자", "채권 보유자"],
    },
    {
      label: "질문",
      title: "강의계획은 증거가 아니라 질문 지도다",
      subtitle: "8절 · LSE EH450",
      diagram: line("질문 지도", ["LSE EH450", "비교 범위"], ["사건 자료", "다시 대조", "accent"]),
      takeaway: "**LSE EH450**은 질문을 주고 **사건 자료**가 답한다",
      narration: "LSE EH450은 국가 형성·생산·인명 비용을 묻지만, 인과는 사건 자료로 다시 대조해야 한다.",
      mentions: ["LSE EH450", "사건 자료"],
    },
    {
      label: "영국",
      title: "영국은 빚과 복지를 한 연표에 둔다",
      subtitle: "9절 · 1688년부터",
      diagram: line("영국 국채", ["1688년", "약 100만", "base"], ["1800년 무렵", "약 5억", "accent"]),
      takeaway: "**1688년** 약 100만에서 약 5억 파운드로 늘었다",
      narration: "하원 도서관 정리로 영국 국채는 1688년 약 100만 파운드, 1800년 무렵 약 5억 파운드다. 물가를 반영하지 않은 명목 금액이다.",
      mentions: ["1688년", "1800년 무렵"],
    },
    {
      label: "한계",
      title: "모든 나라가 같은 길을 가지는 않았다",
      subtitle: "10절 · 다른 경로",
      diagram: line("옮기는 한계", ["식민지", "조건 달랐음", "warn"], ["누가 냈나", "따로 확인", "accent"], "fork"),
      takeaway: "**식민지**는 병력을 내고도 같은 복지를 받지 못했다",
      narration: "식민지는 병력과 세금을 내고도 같은 시민권·복지를 받지 못했다. 그래서 누가 냈나를 사례마다 확인해야 한다.",
      mentions: ["식민지", "누가 냈나"],
    },
  ],
};
