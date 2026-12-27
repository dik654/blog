// 장면 1 overview, 장면 2 why-paper-binds, 장면 3 separation, 장면 4 checks, 장면 5 entrenchment, 장면 6 boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: constitution/constitutionalism-and-separation(정치 1권 1부 2장 2.1 "권력 견제").
 * 장 그림의 "권력 견제" 칸(222,25)을 확대한다. 같은 구체물 "명령 E"(가정)가 왼쪽 위에 남고,
 * 분홍 원이 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래로 옮겨 간다. 아래 줄 두 칸은 장면마다의 비교다.
 */
const ZOOM = {
  path: ["1권 공동 결정", "힘과 견제", "헌정과 정부 형태", "권력 견제"],
  origin: { x: 222, y: 25 },
  sourceView: { x: 0, y: -37, w: 288, h: 272 },
} as const;

const SLOT = {
  e: { x: C[0], y: R[0] },
  law: { x: C[1], y: R[0] },
  signal: { x: C[1], y: R[1] },
  court: { x: C[0], y: R[1] },
  left: { x: C[0], y: R[2] },
  right: { x: C[1], y: R[2] },
} as const;

type Box = readonly [slot: keyof typeof SLOT, label: string, role: string, tone?: ShortNode["tone"]];
const PATH = ["e", "law", "signal", "court"] as const;

function scene(
  label: string,
  title: string,
  subtitle: string,
  boxes: readonly Box[],
  axis: string,
  pulse: readonly [from: keyof typeof SLOT, to: keyof typeof SLOT],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = boxes.map(([slot, text, role, tone]) => ({
    id: slot,
    label: text,
    role,
    ...SLOT[slot],
    tone: tone ?? "base",
  }));
  const drawn = PATH.filter((id) => nodes.some((node) => node.id === id));
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges: drawn.slice(1).map((to, i) => ({ from: drawn[i], to })),
      marks: axis ? [{ x: 144, y: R[2] - 14, text: axis }] : [],
      pulses: [{ from: pulse[0], to: pulse[1], kind: "request" as const }],
      highlight: [pulse[1]],
      zoom: ZOOM,
    },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pl-const-sep",
  tag: "권력 견제",
  question: "종이가 어떻게 힘을 묶나?",
  scenes: [
    scene(
      "명령 E",
      "영장 없이 언론사를 90일 닫으라는 명령",
      "출발 · (가정)",
      [["e", "명령 E", "영장 없이 90일", "accent"], ["law", "헌법 조항", "사전 영장 필요"]],
      "영장이 빠졌다",
      ["e", "law"],
      "**헌법 조항**만으로는 경찰이 멈추지 않는다",
      "가상의 나라에서 행정부가 언론사를 90일 닫는 명령 E를 냈다. 헌법 조항은 사전 영장을 요구한다. 그런데 글자가 스스로 경찰을 멈출 수는 없으니, 누가 무엇을 보고 움직이는지 따라가야 한다.",
      ["명령 E", "헌법 조항"],
    ),
    scene(
      "같은 신호",
      "공개된 선이 흩어진 판단을 모은다",
      "부품 1 · 조정",
      [["e", "명령 E", "영장 없이 90일"], ["law", "헌법 조항", "공개된 선"], ["signal", "공통 신호", "같은 위반 후보", "accent"], ["left", "각자 판단", "먼저 나서기 겁", "muted"]],
      "신호가 없으면",
      ["law", "signal"],
      "**공통 신호**가 생겨야 함께 움직일 수 있다",
      "각자 판단에만 맡기면 먼저 나서기가 겁난다. 공개된 선을 넘은 명령 E는 모두가 같은 위반 후보로 보는 공통 신호가 될 수 있다. 다만 대응이 가능해질 뿐 저항이 보장되지는 않는다.",
      ["각자 판단", "공통 신호"],
    ),
    scene(
      "나누기",
      "E를 낸 쪽이 최종 판정까지 하면 막기 어렵다",
      "부품 2 · 책임 경로",
      [["e", "명령 E", "영장 없이 90일"], ["law", "헌법 조항", "공개된 선"], ["signal", "공통 신호", "같은 위반 후보"], ["court", "법원", "E를 판정", "accent"], ["left", "행정부 독점", "제동 어려움", "warn"], ["right", "법원 판정", "다른 책임 경로", "store"]],
      "누가 판정하나",
      ["signal", "court"],
      "판정을 **다른 책임 경로**에 둔다",
      "행정부 독점이면 영장이 없었다는 신호가 제동으로 이어지기 어렵다. 법원 판정으로 넘기면 E를 낸 쪽과 다른 책임 경로에서 따진다. 사람의 겸직을 모두 금지한다는 뜻은 아니다.",
      ["행정부 독점", "법원 판정", "다른 책임 경로"],
    ),
    scene(
      "견제",
      "승인이 늘면 바꿀 수 있는 범위도 좁아진다",
      "부품 3 · 거부권 (가정)",
      [["e", "명령 E", "영장 없이 90일"], ["law", "헌법 조항", "공개된 선"], ["signal", "공통 신호", "같은 위반 후보"], ["court", "법원", "영장 심사", "accent"], ["left", "이상점 5", "4<x<6", "store"], ["right", "이상점 7", "6<x<8", "store"]],
      "현상유지 6: 안 겹침",
      ["signal", "court"],
      "남용을 막는 장치는 **정상 변경**도 막을 수 있다",
      "법원의 영장 심사처럼 서로 끼어들 수단을 준다. 그런데 현상유지가 6이고 거부권자의 이상점이 5와 7이면 이상점 5는 4<x<6을, 이상점 7은 6<x<8을 원해 겹치지 않는다(가정). 정상 변경도 막힐 수 있다.",
      ["영장 심사", "이상점 5", "이상점 7"],
    ),
    scene(
      "개정 문턱",
      "헌법을 고치기 어렵게 만드는 두 손잡이",
      "부품 4 · 100석 (가정)",
      [["e", "명령 E", "영장 없이 90일"], ["law", "헌법 조항", "개정 문턱", "accent"], ["signal", "공통 신호", "같은 위반 후보"], ["court", "법원", "영장 심사"], ["left", "정족수 상향", "51석→67석", "store"], ["right", "별도 동의", "문이 늘 수 있음", "store"]],
      "서로 다른 장치",
      ["e", "law"],
      "지키기 쉬워지는 만큼 **고치기**도 어려워진다",
      "영장 조항을 먼저 없애는 우회로는 개정 문턱으로 막는다. 100석 의회의 정족수 상향은 51석을 67석으로 올리고, 별도 동의는 거부 지점을 늘릴 수 있다. 너무 높으면 해석 변경이나 조문 무시로 샐 수 있다.",
      ["개정 문턱", "정족수 상향", "별도 동의"],
    ),
    scene(
      "경계",
      "같은 조문도 닿지 않는 곳에서는 다르게 돈다",
      "조문이 같아도",
      [["e", "명령 E", "영장 없이 90일"], ["law", "헌법 조항", "공개된 선"], ["signal", "공통 신호", "닿아야 켜진다", "accent"], ["court", "법원", "영장 심사"], ["left", "닿는 지역", "대응할 수 있음", "store"], ["right", "안 닿는 곳", "조문과 달라짐", "warn"]],
      "같은 조문",
      ["law", "signal"],
      "**정보와 집행**이 닿아야 종이가 제약이 된다",
      "정보와 집행이 닿는 지역에서는 위반을 알고 대응할 수 있다. 안 닿는 곳에서는 조문이 같아도 실제 운용이 달라진다. 입법과 행정을 어떻게 조합하는지는 다음 글이 이어서 다룬다.",
      ["닿는 지역", "안 닿는 곳"],
    ),
  ],
};
