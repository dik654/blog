// 장면 1 overview, 장면 2 rungs, 장면 3 same-ladder, 장면 4 four-kinds, 장면 5 reading-prices, 장면 6 handoff
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: record-numbers/numbers-that-command(역사 1권 2장 2.3). 장 그림의 "정해 둔 값" 칸(66, 99)을 확대한다.
 * 주인공은 장 그림과 같은 "기록 한 줄"(강조 상자)이고, 분홍 원이 그 줄을 따라가며 묻는다.
 * 숫자와 조항은 글에 있는 값만 쓴다(함무라비 법전 196~225·273조).
 */
const ZOOM = {
  path: ["1권 사료 읽기", "숫자의 출처", "돌기둥에 새긴 액수는 무엇일까"],
  origin: { x: 66, y: 99 },
} as const;

type Cell = readonly [label: string, role: string, tone?: ShortNode["tone"]];

function draw(note: string, first: Cell, second: Cell) {
  const nodes: ShortNode[] = [
    { id: "record", label: "기록 한 줄", role: note, x: C[0], y: R[0], tone: "accent" },
    { id: "a", label: first[0], role: first[1], x: C[1], y: R[0], tone: first[2] ?? "base" },
    { id: "b", label: second[0], role: second[1], x: C[1], y: R[1], tone: second[2] ?? "store" },
  ];
  return {
    nodes,
    edges: [
      { from: "record", to: "a" },
      { from: "a", to: "b", dir: "none" as const },
    ],
    pulses: [{ from: "record", to: "a", kind: "request" as const }],
    highlight: ["a", "b"],
    zoom: ZOOM,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-cmd",
  tag: "2.3 정해 둔 값",
  question: "시키는 숫자로 무엇을 읽나?",
  scenes: [
    {
      label: "출발",
      title: "수의사 몫은 세어 나온 수가 아니다",
      subtitle: "센 절차가 없는 액수",
      diagram: draw("수의사 몫", ["은 1/6세켈", "주라는 액수"], ["센 절차", "없다", "warn"]),
      takeaway: "**은 1/6세켈**은 그만큼 주라고 정한 액수다",
      narration: "기록 한 줄에는 소나 양을 고쳐 준 수의사의 몫이 은 1/6세켈이라고 적혀 있다. 누가 세어서 얻은 수가 아니라서 센 절차가 따로 없고 검산할 수도 없다.",
      mentions: ["기록 한 줄", "은 1/6세켈", "센 절차"],
    },
    {
      label: "사다리",
      title: "신분에 따라 답의 종류가 바뀐다",
      subtitle: "196~199조 눈과 뼈",
      diagram: draw("눈과 뼈 상해", ["신사", "같은 해 갚기"], ["가난·종", "정액·값 절반"]),
      takeaway: "**신사**의 칸은 되갚고 아래 두 칸은 돈으로 문다",
      narration: "눈을 잃게 한 상대가 신사면 가해자의 눈을 잃게 한다. 가난한 사람이면 은 1마나라는 정액을, 종이면 그 값의 절반을 문다. 표에서는 아래 두 칸을 가난·종으로 묶었다.",
      mentions: ["신사", "가난·종"],
    },
    {
      label: "같은 수",
      title: "배상과 사례금이 10·5·2를 같이 쓴다",
      subtitle: "209~217조",
      diagram: draw("10·5·2세켈", ["배상", "해 끼친 쪽"], ["사례금", "고친 이 몫"]),
      takeaway: "**배상**과 **사례금**의 공통 기준은 신분 칸이다",
      narration: "아이를 잃게 한 배상도 큰 상처를 고친 사례금도 10·5·2세켈이다. 두 일은 반대지만 금액을 나누는 기준은 상대의 신분 칸이다. 숫자가 같다고 두 일의 값이 같다고 읽을 수는 없다.",
      mentions: ["배상", "사례금", "10·5·2"],
    },
    {
      label: "네 종류",
      title: "답의 꼴은 네 가지로 갈린다",
      subtitle: "종류마다 다른 기준",
      diagram: draw("답의 꼴", ["해·정액", "상해·은 무게"], ["비율·횟수", "값·채찍 60대"]),
      takeaway: "**비율·횟수**까지 네 꼴이 서로 다른 것을 잰다",
      narration: "같은 해를 돌려주는 조항과 정액 조항은 상해의 종류와 은의 무게를 본다. 비율 조항은 대상에게 매긴 값을, 횟수 조항은 채찍 60대 같은 행동의 수를 본다.",
      mentions: ["비율·횟수", "채찍 60대"],
    },
    {
      label: "값 읽기",
      title: "정해진 값은 치러진 값이 아니다",
      subtitle: "273조 품꾼의 삯",
      diagram: draw("하루 은 6세", ["정한 값", "법의 명령"], ["치른 값", "알 수 없다", "warn"]),
      takeaway: "**정한 값**만으로는 **치른 값**을 알 수 없다",
      narration: "품꾼에게 해의 첫 다섯 달 동안 하루 은 6세를 주라는 조항은 정한 값이다. 실제로 치른 값이 얼마였는지는 거래 기록 같은 다른 자료가 있어야 안다.",
      mentions: ["정한 값", "치른 값", "은 6세"],
    },
    {
      label: "다음",
      title: "남은 기록이 시대의 전부는 아니다",
      subtitle: "다음 분류로 가는 물음",
      diagram: draw("남은 법", ["남는 과정", "치우칠 수 있다", "warn"], ["두 도시", "폐허를 견줌"]),
      takeaway: "**남는 과정**이 치우치면 그림도 어긋날 수 있다",
      narration: "손에 들어온 기록은 그 시대가 남긴 전부가 아니다. 남는 과정이 한쪽으로 치우쳤다면 어떻게 어긋나는지, 다음 글은 두 도시의 폐허를 견주어 본다.",
      mentions: ["남는 과정", "두 도시"],
    },
  ],
};
