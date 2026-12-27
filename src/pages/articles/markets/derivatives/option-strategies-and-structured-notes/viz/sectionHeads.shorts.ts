import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../../components/viz/short-explainer-types.ts";

// 위에서부터 한 줄씩 조건에 따른 결과를 연다. 앞줄은 비교할 수 있도록 남겨 둔다.
type Pair = readonly [before: string, after: string];

function reveal(rows: readonly [Pair, Pair, Pair], active: number): ShortDiagram {
  const labels = ["거래 한 건", "조건", "비교"];
  return {
    nodes: rows.flatMap(([before, after], i) => [
      { id: "from" + i, x: C[0], y: R[i], label: labels[i], role: before, tone: i === active ? "accent" as const : "base" as const },
      { id: "to" + i, x: C[1], y: R[i], label: i === 0 ? "확인할 것" : "결과", role: i > active ? "?" : after, tone: i > active ? "muted" as const : "store" as const },
    ]),
    edges: rows.slice(0, active + 1).map((_, i) => ({ from: "from" + i, to: "to" + i, dashed: i < active })),
    pulses: [{ from: "from" + active, to: "to" + active, kind: "request" }],
    highlight: ["from" + active, "to" + active],
  };
}

const overviRows = [["투자금 100", "1년 만기"], ["채권 92", "만기 100"], ["옵션 8", "지수 연동"]] as const;

export const NOTE_OVERVI: ShortExplainerSpec = {
  id: "fn-note-overvi",
  tag: "배분",
  question: "100을 어디에 쓸까?",
  scenes: [
    {
      label: "투자금 100",
      title: "투자금 100 · 1년 만기",
      subtitle: "4.3 · 지급 상한 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "1년 만기 투자금 100의 쓰임을 나눈다.",
      narration: "약속한 원금과 지수가 오를 때 받을 돈은 각각 어디에서 나올까?",
      mentions: ["투자금 100", "1년 만기"],
    },
    {
      label: "채권 92",
      title: "채권 92 · 만기 100",
      subtitle: "4.3 · 지급 상한 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "채권 92로 만기 100을 마련한다고 가정한다.",
      narration: "1년 만기 투자금 100의 쓰임을 나눈다.",
      mentions: ["투자금 100", "만기 100"],
    },
    {
      label: "옵션 8",
      title: "옵션 8 · 지수 연동",
      subtitle: "4.3 · 지급 상한 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "투자금 100을 **채권 92**와 옵션 8로 나눈다. 발행자가 약속을 지킬 때 만기 원금 100을 받는다.",
      narration: "채권 92로 만기 100을 마련한다고 가정한다.",
      mentions: ["투자금 100", "만기 100"],
    },
  ],
};

const blackRows = [["구조화채권", "매각 시점"], ["발행 비용", "매입가에 반영"], ["신용과 유동성", "매각가에 영향"]] as const;

export const NOTE_BLACK: ShortExplainerSpec = {
  id: "fn-note-black",
  tag: "매각",
  question: "중간에 팔면 얼마일까?",
  scenes: [
    {
      label: "구조화채권",
      title: "구조화채권 · 매각 시점",
      subtitle: "4.3 · 지급 상한",
      diagram: reveal(blackRows, 0),
      takeaway: "구조화채권을 만기 전에 판다고 가정한다.",
      narration: "만기 때 받을 돈을 알아도 오늘 팔아서 얼마를 받을지는 따로 계산해야 한다.",
      mentions: ["구조화채권"],
    },
    {
      label: "발행 비용",
      title: "발행 비용 · 매입가에 반영",
      subtitle: "4.3 · 지급 상한",
      diagram: reveal(blackRows, 1),
      takeaway: "발행 비용과 헤지 비용은 살 때 가격에 반영될 수 있다.",
      narration: "구조화채권을 만기 전에 판다고 가정한다.",
      mentions: ["구조화채권", "발행 비용"],
    },
    {
      label: "신용과 유동성",
      title: "신용과 유동성 · 매각가에 영향",
      subtitle: "4.3 · 지급 상한",
      diagram: reveal(blackRows, 2),
      takeaway: "**신용과 유동성**이 바뀌면 옵션의 만기 지급이 그대로여도 중간에 팔 수 있는 가격이 달라진다.",
      narration: "발행 비용과 헤지 비용은 살 때 가격에 반영될 수 있다.",
      mentions: ["신용과 유동성", "신용과 유동성"],
    },
  ],
};

const picturRows = [["옵션 조합", "지급 조건"], ["콜스프레드", "상승분에 상한"], ["스트래들", "양방향 변동"]] as const;

export const NOTE_PICTUR: ShortExplainerSpec = {
  id: "fn-note-pictur",
  tag: "전략",
  question: "어떤 조건에서 지급할까?",
  scenes: [
    {
      label: "옵션 조합",
      title: "옵션 조합 · 지급 조건",
      subtitle: "4.3 · 지급 상한",
      diagram: reveal(picturRows, 0),
      takeaway: "옵션 조합에 따라 이익을 낼 수 있는 조건이 달라진다.",
      narration: "같은 콜이라도 어떤 옵션과 함께 사고파는지에 따라 손익이 달라진다.",
      mentions: ["옵션 조합"],
    },
    {
      label: "콜스프레드",
      title: "콜스프레드 · 상승분에 상한",
      subtitle: "4.3 · 지급 상한",
      diagram: reveal(picturRows, 1),
      takeaway: "콜스프레드에서는 높은 행사가의 콜을 팔아 상승분에 상한을 둔다.",
      narration: "옵션 조합에 따라 이익을 낼 수 있는 조건이 달라진다.",
      mentions: ["상승분에 상한", "옵션 조합"],
    },
    {
      label: "스트래들",
      title: "스트래들 · 양방향 변동",
      subtitle: "4.3 · 지급 상한",
      diagram: reveal(picturRows, 2),
      takeaway: "**스트래들** 매수자는 위아래 어느 쪽이든 가격이 충분히 움직여 옵션 비용을 넘겨야 이익이 난다.",
      narration: "콜스프레드에서는 높은 행사가의 콜을 팔아 상승분에 상한을 둔다.",
      mentions: ["상승분에 상한", "콜스프레드"],
    },
  ],
};

const needRows = [["장벽 70", "연 쿠폰 8"], ["장벽 아래", "지급식 변경"], ["만기 60", "원금 60 가능"]] as const;

export const NOTE_NEED: ShortExplainerSpec = {
  id: "fn-note-need",
  tag: "쿠폰",
  question: "높은 쿠폰의 대가는?",
  scenes: [
    {
      label: "장벽 70",
      title: "장벽 70 · 연 쿠폰 8",
      subtitle: "4.3 · 지급 상한 (가정)",
      diagram: reveal(needRows, 0),
      takeaway: "장벽 70과 연 쿠폰 8을 둔 별도 사례다.",
      narration: "쿠폰으로 들어온 돈과 전체 재산이 얼마나 달라졌는지를 함께 따져 보자.",
      mentions: ["연 쿠폰 8", "장벽 70"],
    },
    {
      label: "장벽 아래",
      title: "장벽 아래 · 지급식 변경",
      subtitle: "4.3 · 지급 상한 (가정)",
      diagram: reveal(needRows, 1),
      takeaway: "장벽 아래로 내려가면 투자자가 하락 손실을 떠안을 수 있다.",
      narration: "장벽 70과 연 쿠폰 8을 둔 별도 사례다.",
      mentions: ["연 쿠폰 8", "장벽 70"],
    },
    {
      label: "만기 60",
      title: "만기 60 · 원금 60 가능",
      subtitle: "4.3 · 지급 상한 (가정)",
      diagram: reveal(needRows, 2),
      takeaway: "**장벽 70** 아래로 떨어진 뒤 만기 60이면 원금이 60이 될 수 있다. 연 쿠폰 8도 함께 계산한다.",
      narration: "장벽 아래로 내려가면 투자자가 하락 손실을 떠안을 수 있다.",
      mentions: ["연 쿠폰 8", "장벽 70"],
    },
  ],
};

const namesRows = [["같은 종가 85", "중간 경로"], ["70 미접촉", "기존 지급식"], ["70 접촉", "다른 지급 가능"]] as const;

export const NOTE_NAMES: ShortExplainerSpec = {
  id: "fn-note-names",
  tag: "경로",
  question: "종가가 같아도 다를까?",
  scenes: [
    {
      label: "같은 종가 85",
      title: "같은 종가 85 · 중간 경로",
      subtitle: "4.3 · 지급 상한 (가정)",
      diagram: reveal(namesRows, 0),
      takeaway: "중간 경로가 다른 두 지수가 모두 85에서 끝났다고 하자.",
      narration: "직접 사고파는 옵션과 채권 안에 들어간 옵션에서 누가 위험을 맡는지 살펴본다.",
      mentions: ["중간 경로"],
    },
    {
      label: "70 미접촉",
      title: "70 미접촉 · 기존 지급식",
      subtitle: "4.3 · 지급 상한 (가정)",
      diagram: reveal(namesRows, 1),
      takeaway: "70 미접촉 경로에는 장벽을 건드렸을 때의 조건이 적용되지 않는다.",
      narration: "중간 경로가 다른 두 지수가 모두 85에서 끝났다고 하자.",
      mentions: ["70 미접촉", "70 미접촉"],
    },
    {
      label: "70 접촉",
      title: "70 접촉 · 다른 지급 가능",
      subtitle: "4.3 · 지급 상한 (가정)",
      diagram: reveal(namesRows, 2),
      takeaway: "**같은 종가 85**에서 끝나도 계약 기간에 70을 건드렸다면 지급액이 달라질 수 있다.",
      narration: "70 미접촉 경로에는 장벽을 건드렸을 때의 조건이 적용되지 않는다.",
      mentions: ["같은 종가 85", "70 미접촉"],
    },
  ],
};

const sourceRows = [["OIC 안내", "콜스프레드"], ["낮은 행사가", "콜 매수"], ["높은 행사가", "콜 매도"]] as const;

export const NOTE_SOURCE: ShortExplainerSpec = {
  id: "fn-note-source",
  tag: "한도",
  question: "위험과 보상은 어디까지일까?",
  scenes: [
    {
      label: "OIC 안내",
      title: "OIC 안내 · 콜스프레드",
      subtitle: "4.3 · 지급 상한",
      diagram: reveal(sourceRows, 0),
      takeaway: "OIC 안내는 상장 옵션으로 만드는 전략을 다룬다.",
      narration: "어느 콜이 상승분을 주고 어느 콜이 그 상승분에 상한을 두는지 보자.",
      mentions: ["OIC 안내"],
    },
    {
      label: "낮은 행사가",
      title: "낮은 행사가 · 콜 매수",
      subtitle: "4.3 · 지급 상한",
      diagram: reveal(sourceRows, 1),
      takeaway: "낮은 행사가의 콜 매수로 지수 상승에 참여한다.",
      narration: "OIC 안내는 상장 옵션으로 만드는 전략을 다룬다.",
      mentions: ["OIC 안내", "낮은 행사가"],
    },
    {
      label: "높은 행사가",
      title: "높은 행사가 · 콜 매도",
      subtitle: "4.3 · 지급 상한",
      diagram: reveal(sourceRows, 2),
      takeaway: "**콜스프레드**는 이익과 손실의 범위가 제한된다. 실제 채권의 참여율과 세금은 별도로 봐야 한다.",
      narration: "낮은 행사가의 콜 매수로 지수 상승에 참여한다.",
      mentions: ["낮은 행사가", "낮은 행사가"],
    },
  ],
};

const comparRows = [["SEC 자료", "발행자 신용"], ["계약 이행", "원금 지급 가능"], ["발행자 부도", "원금 손실 가능"]] as const;

export const NOTE_COMPAR: ShortExplainerSpec = {
  id: "fn-note-compar",
  tag: "신용",
  question: "원금을 꼭 돌려받을까?",
  scenes: [
    {
      label: "SEC 자료",
      title: "SEC 자료 · 발행자 신용",
      subtitle: "4.3 · 지급 상한",
      diagram: reveal(comparRows, 0),
      takeaway: "SEC 자료는 구조화채권을 채권과 내재 파생상품으로 나눈다.",
      narration: "옵션 지급액을 정확히 구하더라도 채권을 판 곳이 약속을 지키지 못하면 어떻게 될까?",
      mentions: ["SEC 자료"],
    },
    {
      label: "계약 이행",
      title: "계약 이행 · 원금 지급 가능",
      subtitle: "4.3 · 지급 상한",
      diagram: reveal(comparRows, 1),
      takeaway: "발행자의 계약 이행 능력을 먼저 따진다.",
      narration: "SEC 자료는 구조화채권을 채권과 내재 파생상품으로 나눈다.",
      mentions: ["SEC 자료", "계약 이행"],
    },
    {
      label: "발행자 부도",
      title: "발행자 부도 · 원금 손실 가능",
      subtitle: "4.3 · 지급 상한",
      diagram: reveal(comparRows, 2),
      takeaway: "원금보호 조건이 있어도 **발행자 부도** 때는 돈을 다 받지 못할 수 있다.",
      narration: "발행자의 계약 이행 능력을 먼저 따진다.",
      mentions: ["발행자 부도", "발행자 부도"],
    },
  ],
};

const limitsRows = [["여러 기초자산", "급락 경로"], ["잦은 조기상환", "과거의 결과"], ["한 종목 급락", "장벽 접촉 가능"]] as const;

export const NOTE_LIMITS: ShortExplainerSpec = {
  id: "fn-note-limits",
  tag: "경계",
  question: "평소 쿠폰만 보면 될까?",
  scenes: [
    {
      label: "여러 기초자산",
      title: "여러 기초자산 · 급락 경로",
      subtitle: "4.3 · 지급 상한",
      diagram: reveal(limitsRows, 0),
      takeaway: "여러 기초자산이 함께 움직이는 정도를 고려한다.",
      narration: "가격이 급락하는 경로와 발행자가 돈을 갚지 못하는 경우까지 금액으로 비교한다.",
      mentions: ["여러 기초자산"],
    },
    {
      label: "잦은 조기상환",
      title: "잦은 조기상환 · 과거의 결과",
      subtitle: "4.3 · 지급 상한",
      diagram: reveal(limitsRows, 1),
      takeaway: "잦은 조기상환은 과거의 결과일 뿐이다.",
      narration: "여러 기초자산이 함께 움직이는 정도를 고려한다.",
      mentions: ["여러 기초자산", "잦은 조기상환"],
    },
    {
      label: "한 종목 급락",
      title: "한 종목 급락 · 장벽 접촉 가능",
      subtitle: "4.3 · 지급 상한",
      diagram: reveal(limitsRows, 2),
      takeaway: "**한 종목 급락**만으로도 장벽을 건드리는 계약이라면 여러 차례 받은 쿠폰보다 더 많이 잃을 수 있다.",
      narration: "잦은 조기상환은 과거의 결과일 뿐이다.",
      mentions: ["잦은 조기상환", "한 종목 급락"],
    },
  ],
};
