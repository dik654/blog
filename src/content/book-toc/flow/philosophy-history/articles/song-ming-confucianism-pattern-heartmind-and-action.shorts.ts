// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophy-history/song-ming-confucianism-pattern-heartmind-and-action.
 * 장 그림 ph-translation의 "앎과 행동" 칸(C0·R1, 중심 66,99)을 확대한다. 주인공은 "주장 한 줄"(C0·R0)이고
 * 둘째 줄이 지금 따질 주장이다. 창고 100자루·표본 10자루·젖은 2자루는 본문의 설명용 가정이다.
 */
const ZOOM = {
  path: ["3권 철학사", "번역과 실천", "앎과 행동"],
  origin: { x: 66, y: 99 },
  sourceView: { x: 0, y: -37, w: 288, h: 272 },
} as const;

type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];

/** 상자가 놓이는 차례. 주장 한 줄에서 오른쪽, 아래, 왼쪽, 더 아래로 읽는다. */
const SLOTS = [[1, 0], [1, 1], [0, 1], [0, 2]] as const;

/** 주장 한 줄에서 상자를 읽는다. chain은 순서가 있는 흐름, fork는 갈라 보는 비교다. */
function diagram(claim: string, boxes: readonly Box[], link: "fork" | "chain"): ShortDiagram {
  const nodes: ShortNode[] = [
    { id: "claim", label: "주장 한 줄", role: claim, x: C[0], y: R[0], tone: "accent" },
    ...boxes.map(([label, role, tone], i) => ({
      id: `n${i}`, label, role, x: C[SLOTS[i][0]], y: R[SLOTS[i][1]], tone: tone ?? "base",
    })),
  ];
  const ids = nodes.map((node) => node.id);
  const edges = ids.slice(1).map((to, i) => ({ from: link === "chain" ? ids[i] : "claim", to }));
  return { nodes, edges, pulses: [{ from: "claim", to: "n0", kind: "request" }], highlight: ids.slice(1) };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-song-art",
  tag: "앎과 행동",
  question: "알면 저절로 할까?",
  scenes: [
    {
      label: "창고",
      title: "조사와 행동은 다른 일이다",
      subtitle: "1절 · (가정) 창고 100자루",
      diagram: { ...diagram("2자루가 젖었다", [["더 조사", "환기 구조"], ["보내지 않기", "썩은 곡물"]], "fork"), zoom: ZOOM },
      takeaway: "**더 조사**와 **보내지 않기**는 이어지되 다르다",
      narration: "(가정) 주장 한 줄 ‘2자루가 젖었다’에서 더 조사하고 환기 구조를 고치는 일과 썩은 곡물을 보내지 않기가 갈라진다.",
      mentions: ["주장 한 줄", "2자루가 젖었다", "더 조사", "보내지 않기"],
    },
    {
      label: "네 층",
      title: "원리와 실제 상태를 가른다",
      subtitle: "2절 · 이치·기·마음·실천",
      diagram: diagram("원리면 충분할까", [["이치와 기", "질서와 재료"], ["마음과 실천", "알고 드러냄"]], "chain"),
      takeaway: "**이치와 기**, **마음과 실천**의 네 층이다",
      narration: "원리면 충분할까? 이치와 기는 질서와 재료를, 마음과 실천은 알고 드러냄을 맡는다.",
      mentions: ["원리면 충분할까", "이치와 기", "마음과 실천"],
    },
    {
      label: "표본",
      title: "20자루로 확정할 수 없다",
      subtitle: "3절 · (가정) 표본 10자루",
      diagram: diagram("20자루 젖었다?", [["표본 10자루", "2자루 젖음"], ["전체 확정", "못 한다", "warn"]], "chain"),
      takeaway: "**표본 10자루**만으로 **전체 확정**은 못 한다",
      narration: "표본 10자루 중 2자루 젖음에서 20자루 젖었다? 하는 전체 확정으로는 갈 수 없다. 확인된 2자루는 따로 둔다.",
      mentions: ["표본 10자루", "2자루 젖음", "20자루 젖었다?", "전체 확정"],
    },
    {
      label: "긴 변화",
      title: "되풀이가 아니라 새 답이다",
      subtitle: "4절 · 송대에서 명대로",
      diagram: diagram("공자 말 반복?", [["주희", "과거시험 권위"], ["왕양명", "앎·행동 통일"]], "fork"),
      takeaway: "**주희**와 **왕양명**은 다른 답을 냈다",
      narration: "공자 말 반복? 불교·도가와 논쟁한 뒤 주희의 해석은 과거시험 권위를 얻었고 왕양명은 앎·행동 통일을 강조했다.",
      mentions: ["공자 말 반복?", "주희", "왕양명", "과거시험 권위", "앎·행동 통일"],
    },
    {
      label: "격물",
      title: "수집도 직감도 아니다",
      subtitle: "5절 · 격물과 양지",
      diagram: diagram("격물은 수집?", [["주희의 격물", "이치와 교정"], ["왕양명 양지", "사욕 바로잡기"]], "fork"),
      takeaway: "**주희의 격물**도 **왕양명 양지**도 교정을 담는다",
      narration: "격물은 수집? 주희의 격물은 이치와 교정을 함께 담고, 왕양명 양지는 사욕 바로잡기를 요구한다.",
      mentions: ["격물은 수집?", "주희의 격물", "왕양명 양지", "이치와 교정"],
    },
    {
      label: "이름",
      title: "세 이름이 몫을 나눈다",
      subtitle: "6절 · 질서·공부·판정",
      diagram: diagram("2자루는 해롭다", [["이치와 기", "질서와 재료"], ["격물궁리", "공부 방법"], ["지행합일", "알면 격리"]], "fork"),
      takeaway: "**지행합일**로 보면 **알면 격리**까지다",
      narration: "2자루는 해롭다는 주장에 이치와 기는 질서와 재료를, 격물궁리는 공부 방법을, 지행합일은 알면 격리를 묻는다.",
      mentions: ["2자루는 해롭다", "이치와 기", "격물궁리", "지행합일", "알면 격리"],
    },
    {
      label: "한 바퀴",
      title: "발견에서 반성까지 잇는다",
      subtitle: "7절 · 창고에서 만나는 순서",
      diagram: diagram("2자루부터 뺄까", [["발견·조사", "위치와 습도"], ["욕망 검사", "숨기고 싶나"], ["격리와 공개", "2 · 90자루"], ["되돌아봄", "앎을 고침"]], "chain"),
      takeaway: "**격리와 공개** 뒤에 **되돌아봄**이 온다",
      narration: "2자루부터 뺄까? 발견·조사와 욕망 검사를 거쳐 격리와 공개를 하고, 되돌아봄에서 앎을 고침으로 잇는다.",
      mentions: ["2자루부터 뺄까", "발견·조사", "욕망 검사", "격리와 공개", "되돌아봄"],
    },
    {
      label: "개관",
      title: "한 전통 안의 경쟁자다",
      subtitle: "8절 · Stanford 철학백과",
      diagram: diagram("‘신유학’은 새 것?", [["SEP 개관", "주희·왕양명"], ["현대 분류", "저자별 확인", "warn"]], "fork"),
      takeaway: "**주희·왕양명**을 읽되 **현대 분류**는 조심한다",
      narration: "‘신유학’은 새 것? SEP 개관은 주희·왕양명을 한 전통 안의 경쟁자로 보며, 이 이름은 현대 분류라 저자별 확인이 필요하다.",
      mentions: ["‘신유학’은 새 것?", "SEP 개관", "주희·왕양명", "현대 분류", "저자별 확인"],
    },
    {
      label: "진단",
      title: "말만으로는 덜 안 것이다",
      subtitle: "9절 · 왕양명의 주장",
      diagram: diagram("옳다고 말한다", [["반대 행동", "계속된다", "warn"], ["아직 덜 앎", "왕양명 진단"]], "chain"),
      takeaway: "**반대 행동**이 이어지면 **아직 덜 앎**",
      narration: "옳다고 말한다 해도 반대 행동이 계속된다면 아직 덜 앎이라는 것이 왕양명 진단이다.",
      mentions: ["옳다고 말한다", "반대 행동", "아직 덜 앎", "왕양명 진단"],
    },
    {
      label: "한계",
      title: "한 가지 윤리로 묶지 않는다",
      subtitle: "10절 · 쓰임과 빠진 목소리",
      diagram: diagram("복종의 윤리?", [["두 쓰임", "정당화와 비판"], ["빠진 목소리", "여성·서원 등", "warn"]], "fork"),
      takeaway: "**두 쓰임**과 **빠진 목소리**를 함께 본다",
      narration: "복종의 윤리? 정당화와 비판의 두 쓰임이 있었고, 여성·서원 등 빠진 목소리도 따로 봐야 한다.",
      mentions: ["복종의 윤리?", "두 쓰임", "빠진 목소리", "정당화와 비판", "여성·서원 등"],
    },
  ],
};
