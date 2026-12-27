// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need,
// 장면 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/demography-family-economy-and-care. 장 그림(5장 생계와 위험)의 "가족과 돌봄" 칸(222,99)을 확대한다.
 * 주인공은 왼쪽 위의 "기록 한 줄"이다. 40·35·15·18·8·100은 글의 설명용 가정이고, 한국 값은 8절의 UN 추정치다.
 */
type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];

function draw(boxes: readonly Box[], edges: readonly (readonly [string, string])[], highlight: readonly string[]): ShortDiagram {
  const nodes: ShortNode[] = boxes.map(([id, label, role, col, row, tone]) => ({ id, label, role, x: C[col], y: R[row], tone: tone ?? "base" }));
  return { nodes, edges: edges.map(([from, to]) => ({ from, to })), highlight };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-de-art",
  tag: "가족과 돌봄",
  question: "시차는 무엇을 바꿨나?",
  scenes: [
    {
      label: "시차",
      title: "태어난 40명과 사망 35명, 남는 것은 5명",
      subtitle: "1절 · 인구 전환의 시작 (가정)",
      diagram: { ...draw([["record", "기록 한 줄", "40 · 35", 0, 0, "accent"], ["gap", "자연증가", "+5", 1, 1]], [["record", "gap"]], ["record", "gap"]), zoom: { path: ["3권 경제사", "생계와 위험", "가족과 돌봄"], origin: { x: 222, y: 99 } } },
      takeaway: "**자연증가**는 출생에서 사망을 뺀 **+5**다",
      narration: "(가정) 1,000명당 40명이 태어나고 35명이 사망한다는 기록 한 줄을 따라간다. 출생에서 사망을 뺀 자연증가는 +5다.",
      mentions: ["기록 한 줄", "자연증가", "+5"],
    },
    {
      label: "네 칸",
      title: "이주와 집 안의 일은 따로 적는다",
      subtitle: "2절 · 섞인 사람과 시간",
      diagram: draw([["record", "기록 한 줄", "40 · 35", 0, 0, "accent"], ["gap", "자연증가", "+5", 1, 0], ["mig", "순이주", "더해야 함", 1, 1], ["home", "가구", "무급 노동", 0, 1, "store"]], [["record", "gap"], ["gap", "mig"], ["record", "home"]], ["mig", "home"]),
      takeaway: "**순이주**를 더하고 **가구**의 **무급 노동**은 따로 본다",
      narration: "인구 변화는 자연증가에 순이주를 더한 값이다. 임금이 찍히지 않는 가구의 무급 노동은 이 숫자 바깥에 있다.",
      mentions: ["자연증가", "순이주", "가구", "무급 노동"],
    },
    {
      label: "계산",
      title: "증가 폭이 5에서 25로, 다시 10으로",
      subtitle: "3절 · 세 단계 계산 (가정)",
      diagram: draw([["record", "기록 한 줄", "40 · 35", 0, 0, "accent"], ["gap", "자연증가", "+5", 1, 0], ["two", "40 · 15", "+25", 1, 1, "warn"], ["three", "18 · 8", "+10", 1, 2]], [["record", "gap"], ["gap", "two"], ["two", "three"]], ["two", "three"]),
      takeaway: "사망이 먼저 줄면 **+25**, 출생이 따라 줄면 **+10**",
      narration: "(가정) 사망만 15로 줄면 40 · 15로 증가가 +25가 된다. 이어서 출생과 사망이 18 · 8이 되면 +10으로 내려온다.",
      mentions: ["40 · 15", "+25", "18 · 8", "+10"],
    },
    {
      label: "전환",
      title: "사망이 먼저, 출생이 뒤따라 내려간다",
      subtitle: "4절 · 건강 전환과 고령화",
      diagram: draw([["record", "기록 한 줄", "40 → 18", 0, 0, "accent"], ["death", "사망 감소", "보건·영양", 1, 0, "store"], ["birth", "출산 감소", "교육·주거비", 1, 1]], [["record", "death"], ["death", "birth"]], ["death", "birth"]),
      takeaway: "**사망 감소** 다음에 **출산 감소**가 오면 나이 구조가 바뀐다",
      narration: "상하수도와 영양, 백신이 사망 감소를 먼저 이끌고 교육과 주거비 같은 조건이 바뀌면 출산 감소가 뒤따를 수 있다.",
      mentions: ["사망 감소", "출산 감소", "교육"],
    },
    {
      label: "가구 안",
      title: "소득 100이 똑같이 쓰인다는 보장은 없다",
      subtitle: "5절 · 돌봄과 협상력 (가정)",
      diagram: draw([["record", "기록 한 줄", "집 안", 0, 0, "accent"], ["income", "가구 소득", "100", 1, 0, "store"], ["who", "누가 통제", "돈·시간", 1, 1, "warn"]], [["income", "who"]], ["income", "who"]),
      takeaway: "**가구 소득** 100의 배분은 **누가 통제**하느냐에 달렸다",
      narration: "(가정) 가구 소득 100이 있어도 누가 통제하는지에 따라 돈·시간과 영양, 교육의 배분이 달라진다.",
      mentions: ["가구 소득", "누가 통제", "100"],
    },
    {
      label: "이름",
      title: "사람 수, 집 안의 일, 세대 부담",
      subtitle: "6절 · 세 가지 이름",
      diagram: draw([["record", "기록 한 줄", "인구 전환", 0, 0, "accent"], ["make", "가구 생산", "집 안 서비스", 1, 0], ["dep", "부양 구조", "나이 비중", 1, 1]], [["record", "make"], ["record", "dep"]], ["make", "dep"]),
      takeaway: "**인구 전환**, **가구 생산**, **부양 구조**는 다른 도구다",
      narration: "출생·사망이 차례로 낮아지는 인구 전환, 집 안 서비스를 만드는 가구 생산, 나이 비중을 보는 부양 구조를 나눈다.",
      mentions: ["인구 전환", "가구 생산", "부양 구조"],
    },
    {
      label: "경로",
      title: "살아남는 아이가 늘면 선택이 바뀐다",
      subtitle: "7절 · 가구에서 국가 예산까지",
      diagram: draw([["record", "기록 한 줄", "생존 증가", 0, 0, "accent"], ["choice", "교육·저축", "여성의 시간", 1, 0], ["next", "다음 세대", "연금·돌봄", 1, 1, "warn"]], [["record", "choice"], ["choice", "next"]], ["choice", "next"]),
      takeaway: "**교육·저축**의 선택이 **다음 세대**의 부담으로 이어진다",
      narration: "자녀의 생존 가능성이 높아지면 교육·저축과 여성의 시간을 다시 정할 수 있고, 다음 세대 규모가 바뀌면 연금·돌봄이 문제가 된다.",
      mentions: ["교육·저축", "다음 세대", "연금·돌봄"],
    },
    {
      label: "한국",
      title: "UN 추정치의 한국은 틈이 뒤집힌다",
      subtitle: "8절 · 1960·1990·2023년",
      diagram: draw([["record", "기록 한 줄", "UN 추정", 0, 0, "accent"], ["old", "1960·90", "+29.1·+9.8", 1, 0], ["now", "2023년", "−2.1", 1, 1, "warn"]], [["record", "old"], ["old", "now"]], ["old", "now"]),
      takeaway: "**+29.1**, **+9.8**을 지나 **2023년**은 **−2.1**이다",
      narration: "UN 추정에서 한국의 1,000명당 출생과 사망의 차이는 1960년과 1990년에 +29.1·+9.8이었고 2023년에는 −2.1이다.",
      mentions: ["UN 추정", "+29.1·+9.8", "2023년", "−2.1"],
    },
    {
      label: "과정",
      title: "결혼과 노동, 교육도 성장 설명에 넣는다",
      subtitle: "9절 · LSE 가족경제 과정",
      diagram: draw([["record", "기록 한 줄", "LSE 과정", 0, 0, "accent"], ["marry", "결혼·가구", "형성 방식", 1, 0], ["work", "여성·아동", "시장 참여", 1, 1]], [["record", "marry"], ["marry", "work"]], ["marry", "work"]),
      takeaway: "**결혼·가구**와 **여성·아동**의 참여가 설명에 들어온다",
      narration: "LSE 과정은 결혼·가구 형성과 여성·아동의 시장 참여를 산업화 설명에 넣고, 영국을 중심에 두되 다른 지역과 비교한다.",
      mentions: ["LSE 과정", "결혼·가구", "여성·아동"],
    },
    {
      label: "한계",
      title: "모두가 같은 순서를 걷지는 않는다",
      subtitle: "10절 · 범위 긋기",
      diagram: draw([["record", "기록 한 줄", "40 → 18", 0, 0, "accent"], ["shock", "전쟁·이주", "정책·젠더", 1, 0, "warn"], ["local", "국가 평균", "계층·지역차", 1, 1]], [["record", "shock"], ["record", "local"]], ["shock", "local"]),
      takeaway: "**전쟁·이주**와 **계층·지역차**는 단계표 밖의 변수다",
      narration: "속도는 전쟁·이주와 정책에 영향을 받고, 국가 평균 안에서도 계층·지역차가 있다.",
      mentions: ["전쟁·이주", "국가 평균", "계층·지역차"],
    },
  ],
};
