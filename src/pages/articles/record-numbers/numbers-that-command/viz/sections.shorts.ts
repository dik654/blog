import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림. 본문 대응: overview·rungs·reading-prices·handoff 절. 주인공은 "기록 한 줄". */
type Cell = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
] as const;

/** 상자 자리는 처음부터 다 두고 아직 다루지 않은 칸은 흐리게 둔다. 장면마다 다음 칸 하나가 켜진다. */
function path(note: string, cells: readonly Cell[], active: number) {
  const nodes: ShortNode[] = [
    { id: "record", label: "기록 한 줄", role: note, x: C[0], y: R[0], tone: "accent" },
    ...cells.map(([label, role, tone], i): ShortNode => ({
      id: `n${i}`, label, role, ...SLOTS[i], tone: i > active ? "muted" : (tone ?? (i === active ? "accent" : "base")),
    })),
  ];
  const ids = nodes.map((node) => node.id);
  return {
    nodes,
    edges: ids.slice(1).map((to, i) => ({ from: ids[i], to, dashed: i > active })),
    pulses: [{ from: ids[active], to: ids[active + 1], kind: "request" as const }],
    highlight: [ids[active + 1]],
  };
}

function spec(
  note: string,
  cells: readonly Cell[],
  texts: readonly Omit<ShortScene, "diagram">[],
): ShortScene[] {
  return texts.map((text, i) => ({ ...text, diagram: path(note, cells, i) }));
}

export const OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "hi-cmd-open",
  tag: "2.3 정해 둔 값",
  question: "이 수는 어디서 왔나?",
  scenes: spec(
    "수의사 몫",
    [["은 1/6세켈", "주라는 액수"], ["센 절차", "없다", "warn"], ["읽을 것", "나눈 방식"]],
    [
      {
        label: "액수",
        title: "돌기둥의 법에 적힌 몫",
        subtitle: "소나 양을 고친 대가",
        takeaway: "수의사 몫은 **은 1/6세켈**이라고 적혀 있다",
        narration: "기록 한 줄은 소나 양을 고쳐 준 수의사에게 은 1/6세켈을 주라고 말한다.",
        mentions: ["기록 한 줄", "은 1/6세켈"],
      },
      {
        label: "절차",
        title: "세어서 나온 수가 아니다",
        subtitle: "검산할 대상이 없다",
        takeaway: "**센 절차**가 없으니 해상도도 물을 수 없다",
        narration: "누가 세어서 얻은 수가 아니라 그만큼 주라고 정한 것이라, 센 절차를 따라가며 검산할 수가 없다.",
        mentions: ["센 절차"],
      },
      {
        label: "물음",
        title: "그러면 무엇을 읽을까",
        subtitle: "정한 쪽이 나눈 방식",
        takeaway: "**읽을 것**은 누구를 어느 칸에 두었는가다",
        narration: "이런 수에서 읽을 것은 세상의 값이 아니라, 정한 쪽이 누구와 무엇을 어느 칸에 두었는지다.",
        mentions: ["읽을 것"],
      },
    ],
  ),
};

export const RUNGS_SHORT: ShortExplainerSpec = {
  id: "hi-cmd-rung",
  tag: "196~199조",
  question: "세 칸의 답은 같은 종류일까?",
  scenes: spec(
    "눈을 잃게 함",
    [["신사", "같은 해"], ["가난한 사람", "은 1마나"], ["신사의 종", "값의 절반"]],
    [
      {
        label: "신사",
        title: "맨 위 칸은 되갚는다",
        subtitle: "숫자가 없는 답",
        takeaway: "**신사**에게 입힌 해는 같은 해로 돌려준다",
        narration: "기록 한 줄은 신사의 눈을 잃게 한 자의 눈을 잃게 하라고 적는다. 여기에는 금액이 없다.",
        mentions: ["기록 한 줄", "신사"],
      },
      {
        label: "가난",
        title: "가운데 칸은 정해진 금액이다",
        subtitle: "정액",
        takeaway: "**가난한 사람**의 눈에는 은 1마나를 문다",
        narration: "상대가 가난한 사람이면 눈을 잃게 한 자는 은 1마나를 문다.",
        mentions: ["가난한 사람", "은 1마나"],
      },
      {
        label: "종",
        title: "아래 칸은 값에 대한 비율이다",
        subtitle: "비율",
        takeaway: "**신사의 종**에게는 그 값의 절반을 문다",
        narration: "신사의 종이면 금액을 미리 정하지 않고 그 종의 값의 절반을 문다. 세 칸의 답이 서로 다른 종류다.",
        mentions: ["신사의 종", "값의 절반"],
      },
    ],
  ),
};

export const PRICES_SHORT: ShortExplainerSpec = {
  id: "hi-cmd-price",
  tag: "268~273조",
  question: "법의 삯이 곧 시세였을까?",
  scenes: spec(
    "하루 은 6세",
    [["정한 값", "법의 명령"], ["치른 값", "적혀 있지 않다", "warn"], ["다른 자료", "거래를 볼 때"]],
    [
      {
        label: "명령",
        title: "품꾼의 삯을 정해 둔 조항",
        subtitle: "해의 첫 다섯 달",
        takeaway: "**정한 값**은 하루 은 6세다",
        narration: "기록 한 줄은 품꾼에게 해의 첫 다섯 달 동안 하루 은 6세를 주라고 한다. 이것이 정한 값이다.",
        mentions: ["기록 한 줄", "정한 값", "은 6세"],
      },
      {
        label: "실제",
        title: "치러진 값은 따로다",
        subtitle: "관찰이 아닌 규정",
        takeaway: "**치른 값**은 이 조항에 없다",
        narration: "이 값에 실제로 고용했는지, 곧 치른 값이 얼마였는지는 조항만으로 알 수 없다.",
        mentions: ["치른 값"],
      },
      {
        label: "자료",
        title: "시세를 알려면 더 찾아야 한다",
        subtitle: "법 밖의 증거",
        takeaway: "실제 시장 비율에는 **다른 자료**가 필요하다",
        narration: "실제 품삯과 시장에서의 비율을 알려면 거래를 적은 다른 자료가 있어야 한다.",
        mentions: ["다른 자료"],
      },
    ],
  ),
};

export const HANDOFF_SHORT: ShortExplainerSpec = {
  id: "hi-cmd-next",
  tag: "다음 물음",
  question: "남은 것이 전부일까?",
  scenes: spec(
    "손에 든 기록",
    [["두 분류", "읽는 법"], ["남는 과정", "치우칠 수 있다", "warn"], ["두 도시", "폐허를 견줌"]],
    [
      {
        label: "지금까지",
        title: "남아 있는 기록을 읽었다",
        subtitle: "서술과 숫자",
        takeaway: "앞의 **두 분류**는 읽는 법을 다뤘다",
        narration: "손에 든 기록 한 줄을 두고, 앞의 두 분류는 서술이 어떻게 만들어졌고 숫자가 어디서 나왔는지 물었다.",
        mentions: ["두 분류", "기록 한 줄"],
      },
      {
        label: "치우침",
        title: "남는 과정도 물어야 한다",
        subtitle: "전부가 남지 않는다",
        takeaway: "**남는 과정**이 한쪽으로 치우칠 수 있다",
        narration: "손에 들어온 기록이 그 시대의 전부는 아니다. 남는 과정이 치우쳤다면 남은 것만으로 그린 시대는 어긋날 수 있다.",
        mentions: ["남는 과정"],
      },
      {
        label: "다음 글",
        title: "폐허는 무엇을 잘못 말할까",
        subtitle: "돌의 도시와 흩어진 도시",
        takeaway: "다음 글은 **두 도시**의 폐허를 견준다",
        narration: "돌로 지은 도시와 흩어져 사는 두 도시를 견주어, 폐허가 무엇을 잘못 말하는지 본다.",
        mentions: ["두 도시"],
      },
    ],
  ),
};
