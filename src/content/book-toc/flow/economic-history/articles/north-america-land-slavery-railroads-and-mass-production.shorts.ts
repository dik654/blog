// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/north-america-land-slavery-railroads-and-mass-production.
 * 7장 토지와 노동 그림의 "북아메리카" 칸(222,25)을 확대한다. 주인공은 "기록 한 줄".
 * 판매액 100·비용 30·임금 35는 글의 가정이고, 나머지 값과 연대는 본문 그대로다.
 */
const ZOOM = { path: ["3권 경제사", "토지와 노동", "소유주에게 남은 70을 임금으로 볼 수 있을까"], origin: { x: 222, y: 25 } } as const;

type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];

/** 기록 한 줄(왼쪽 위)에서 두 갈래 상자로 읽는다. link는 두 상자 사이에 관계가 있는지를 정한다. */
function diagram(role: string, a: Box, b: Box, link: "fork" | "chain") {
  return {
    zoom: ZOOM,
    nodes: [
      { id: "record", label: "기록 한 줄", role, x: C[0], y: R[0], tone: "accent" },
      { id: "a", label: a[0], role: a[1], x: C[1], y: R[1], tone: a[2] ?? "base" },
      { id: "b", label: b[0], role: b[1], x: C[0], y: R[2], tone: b[2] ?? "accent" },
    ] satisfies ShortNode[],
    edges: link === "chain" ? [{ from: "record", to: "a" }, { from: "a", to: "b" }] : [{ from: "record", to: "a" }, { from: "record", to: "b" }],
    pulses: [{ from: "record", to: "a", kind: "request" as const }],
    highlight: ["a", "b"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-na-art",
  tag: "북아메리카",
  question: "70은 누구의 것일까?",
  scenes: [
    {
      label: "두 장부",
      title: "같은 100, 다른 두 장부",
      subtitle: "1절 · (가정) 면화 판매",
      diagram: diagram("판매액 100", ["임금 없음", "소유주 70", "warn"], ["임금 35", "소유주 35"], "fork"),
      takeaway: "**판매액 100**은 같아도 **임금 35**의 유무로 몫이 갈린다",
      narration: "(가정) 기록 한 줄에 판매액 100이 적힌다. 종자·도구 20과 운송·보험 10을 빼고, 임금 없음이면 소유주 70, 임금 35를 주면 소유주 35가 남는다.",
      mentions: ["기록 한 줄", "판매액 100", "임금 35", "임금 없음", "소유주 70", "소유주 35"],
    },
    {
      label: "권리",
      title: "장부 밖으로 밀려난 권리",
      subtitle: "2절 · 땅과 사람",
      diagram: diagram("땅과 노동", ["원주민의 땅", "처분 재산으로", "warn"], ["사람의 자유", "남이 통제", "warn"], "fork"),
      takeaway: "**원주민의 땅**과 **사람의 자유**는 가격에 안 보인다",
      narration: "기록 한 줄의 땅과 노동을 따로 본다. 원주민의 땅은 처분 재산으로 바뀌었고, 노예제에서는 사람의 자유를 남이 통제했다.",
      mentions: ["기록 한 줄", "원주민의 땅", "사람의 자유", "처분 재산"],
    },
    {
      label: "70",
      title: "남은 70은 임금이 아니다",
      subtitle: "3절 · (가정) 강제노동",
      diagram: diagram("판매액 100", ["비용 30", "20 + 10"], ["남은 70", "소유주가 통제", "warn"], "chain"),
      takeaway: "**남은 70**은 **소유주가 통제**하는 단순 잔여다",
      narration: "(가정) 기록 한 줄의 판매액 100에서 비용 30을 빼면 남은 70은 소유주가 통제한다. 식량·거처를 줬어도 임금과 자유로운 계약을 대신하지 않는다.",
      mentions: ["기록 한 줄", "판매액 100", "비용 30", "남은 70", "소유주가 통제"],
    },
    {
      label: "긴 시간",
      title: "1600년부터 2000년까지",
      subtitle: "4절 · 겹치는 과정",
      diagram: diagram("1600~2000년", ["식민·노예제", "땅과 수출 작물"], ["대륙 시장", "철도와 공장"], "chain"),
      takeaway: "**식민·노예제** 위에 **대륙 시장**이 겹친다",
      narration: "기록 한 줄을 1600~2000년으로 늘인다. 식민·노예제가 땅과 수출 작물을 둘러싼 질서를 만들었고, 19세기에는 철도와 공장이 대륙 시장을 키웠다.",
      mentions: ["기록 한 줄", "식민·노예제", "대륙 시장", "철도와 공장"],
    },
    {
      label: "두 질문",
      title: "효과의 숫자와 땅의 권리",
      subtitle: "5절 · 포겔 1964",
      diagram: diagram("생산성 상승", ["GNP 3% 미만", "철도의 효과"], ["땅의 권리", "따로 묻는다"], "fork"),
      takeaway: "**GNP 3% 미만**이라는 계산에 **땅의 권리**는 없다",
      narration: "기록 한 줄에 생산성 상승이 적힌다. 포겔은 철도의 효과를 GNP 3% 미만으로 계산했다. 누가 땅을 잃었는지, 곧 땅의 권리는 따로 묻는다.",
      mentions: ["기록 한 줄", "GNP 3% 미만", "땅의 권리", "생산성 상승"],
    },
    {
      label: "이름",
      title: "세 과정에 이름을 붙인다",
      subtitle: "6절 · 세 도구",
      diagram: diagram("대륙 시장 통합", ["재산 전환", "땅을 매매"], ["노예 장부", "사람이 담보", "warn"], "fork"),
      takeaway: "**재산 전환**, **노예 장부**, **대륙 시장 통합**은 다른 일이다",
      narration: "기록 한 줄 뒤의 과정에 이름을 붙인다. 재산 전환은 땅을 매매 대상으로, 노예 장부는 사람을 담보로 다뤘고, 대륙 시장 통합은 먼 지역을 이었다.",
      mentions: ["기록 한 줄", "재산 전환", "노예 장부", "대륙 시장 통합"],
    },
    {
      label: "경로",
      title: "필지에서 담보와 철도로",
      subtitle: "7절 · 1862년 두 법률",
      diagram: diagram("측량한 필지", ["담보 신용", "홈스테드 1862"], ["철도·공장", "태평양철도법"], "chain"),
      takeaway: "**측량한 필지**가 **담보 신용**과 **철도·공장**으로 이어진다",
      narration: "기록 한 줄에 측량한 필지가 오른다. 홈스테드 1862 뒤의 담보 신용, 태평양철도법이 지원한 철도·공장의 길을 차례로 따라간다.",
      mentions: ["기록 한 줄", "측량한 필지", "담보 신용", "철도·공장", "태평양철도법"],
    },
    {
      label: "강의",
      title: "강의 목록은 검사표다",
      subtitle: "8절 · LSE EH304",
      diagram: diagram("LSE EH304", ["긴 질문 순서", "1600~2000년"], ["누락 검사표", "증명은 아니다"], "chain"),
      takeaway: "**LSE EH304**의 목록은 **누락 검사표**로 읽는다",
      narration: "기록 한 줄을 LSE EH304의 긴 질문 순서에 놓는다. 이 목록은 누락 검사표이며 인과의 증명은 아니다.",
      mentions: ["기록 한 줄", "LSE EH304", "긴 질문 순서", "누락 검사표"],
    },
    {
      label: "은행",
      title: "공황이 중앙은행 설계로",
      subtitle: "9절 · 1913년",
      diagram: diagram("연준 역사", ["은행 공황", "분산된 은행"], ["연준 설립", "1913년"], "chain"),
      takeaway: "**은행 공황**은 **연준 설립**의 배경이었다",
      narration: "기록 한 줄에 연준 역사의 설명을 적는다. 분산된 은행과 되풀이된 은행 공황이 1913년 연준 설립의 배경이었다.",
      mentions: ["기록 한 줄", "연준 역사", "은행 공황", "연준 설립"],
    },
    {
      label: "한계",
      title: "미국이 북아메리카 전부는 아니다",
      subtitle: "10절 · 남은 질문",
      diagram: diagram("(가정) 100 장부", ["다른 경로", "캐나다·멕시코"], ["못 세는 상실", "가족·원주민", "warn"], "fork"),
      takeaway: "**100 장부** 밖에 **다른 경로**와 **못 세는 상실**이 있다",
      narration: "기록 한 줄의 100 장부로 끝내지 않는다. 캐나다·멕시코 같은 다른 경로가 있고, 노예 가족의 삶과 원주민의 못 세는 상실은 돈으로 온전히 바꿀 수 없다.",
      mentions: ["기록 한 줄", "100 장부", "다른 경로", "못 세는 상실", "캐나다·멕시코"],
    },
  ],
};
