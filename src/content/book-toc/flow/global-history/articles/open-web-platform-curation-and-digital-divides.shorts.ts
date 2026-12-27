// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: global-history/open-web-platform-curation-and-digital-divides.
 * 장 그림(4장 동원과 참여)의 "웹의 추천" 칸(C0·R1)을 확대한다. 주인공은 "기록 한 줄"(C0·R0)이다.
 * 100·20·5·40은 글의 설명용 가정이고, 1993년·2023년·22억은 본문이 소개한 값 그대로다.
 */
const ZOOM = { path: ["2권 세계사", "동원과 참여", "올릴 자유와 보일 기회"], origin: { x: 66, y: 99 } };
type Tone = ShortNode["tone"];
const N = (id: string, label: string, col: 0 | 1, row: 0 | 1 | 2 | 3) => (role: string, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REC = N("record", "기록 한 줄", 0, 0);
const WEB = N("web", "연결의 층", 1, 0);
const OPEN = N("web", "열린 웹 구조", 1, 0);
const RANK = N("rank", "검색·추천", 1, 1);
const ALGO = N("rank", "알고리즘 선별", 1, 1);
const CAND = N("cand", "추천 후보", 0, 1);
const SHOWN = N("shown", "실제 노출", 0, 2);
const CLICK = N("click", "반응", 1, 2);
const ACCESS = N("access", "접속 조건", 0, 3);
const GAP = N("access", "디지털 격차", 0, 3);
const RIGHT = N("right", "권리와 책임", 1, 3);

const PUT: ShortEdge = { from: "record", to: "web" };
const SORT: ShortEdge = { from: "web", to: "rank" };
const PICK: ShortEdge = { from: "rank", to: "cand" };
const SHOW: ShortEdge = { from: "cand", to: "shown" };
const NEED: ShortEdge = { from: "access", to: "shown", dashed: true };
const HIT: ShortEdge = { from: "shown", to: "click" };
const BACK: ShortEdge = { from: "click", to: "rank" };
const LOOP = [PUT, SORT, PICK, SHOW, NEED, HIT, BACK];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-ow-art",
  tag: "웹의 추천",
  question: "올린 글은 왜 안 보일까?",
  scenes: [
    {
      label: "발행", title: "올릴 수 있다고 보이는 것은 아니다", subtitle: "1절 · 발행과 발견",
      diagram: { zoom: ZOOM, nodes: [REC("게시물 100개", "accent"), SHOWN("5개 (가정)", "accent")], highlight: ["record", "shown"] },
      takeaway: "**게시물 100개** 중 한 이용자에게 뜨는 것은 **5개**다",
      narration: "(가정) 게시물 100개를 적은 기록 한 줄을 따라간다. 한 이용자에게 실제로 보이는 것은 5개다.",
      mentions: ["게시물 100개", "기록 한 줄", "5개"],
    },
    {
      label: "층", title: "연결하는 층과 순서를 정하는 층", subtitle: "2절 · 층 나누기",
      diagram: { zoom: ZOOM, nodes: [REC("게시물 100개"), WEB("망·웹·호스팅", "accent"), RANK("순서를 정함", "accent"), SHOWN("5개 (가정)")], edges: [PUT, SORT], pulses: [{ from: "record", to: "web", kind: "payload" }], highlight: ["web", "rank"] },
      takeaway: "**연결의 층**을 지나도 **검색·추천**에서 빠질 수 있다",
      narration: "글은 연결의 층을 지나 보관된다. 그 위에서 검색·추천이 순서를 정하므로, 여기서 빠지면 거의 보이지 않는다.",
      mentions: ["연결의 층", "검색·추천"],
    },
    {
      label: "선별", title: "100개에서 20개, 다시 5개", subtitle: "3절 · 작은 사례(가정)",
      diagram: { zoom: ZOOM, nodes: [REC("게시물 100개"), WEB("망·웹·호스팅"), RANK("순서를 정함"), CAND("20개", "accent"), SHOWN("5개", "accent")], edges: [PUT, SORT, PICK, SHOW], pulses: [{ from: "cand", to: "shown", kind: "payload" }], highlight: ["cand", "shown"] },
      takeaway: "**추천 후보** 20개 중 **실제 노출**은 5개다",
      narration: "(가정) 언어·관심·차단 설정으로 추천 후보가 20개가 되고, 화면 공간과 순위 때문에 실제 노출은 5개가 된다.",
      mentions: ["추천 후보", "20개", "실제 노출", "5개"],
    },
    {
      label: "접속", title: "접속했어도 조건은 같지 않다", subtitle: "4절 · 연결과 접근",
      diagram: { zoom: ZOOM, nodes: [REC("게시물 100개"), WEB("망·웹·호스팅"), RANK("순서를 정함"), CAND("20개"), SHOWN("5개"), ACCESS("기기·요금·언어", "warn")], edges: [PUT, SORT, PICK, SHOW, NEED], highlight: ["access"] },
      takeaway: "**접속 조건**이 모자라면 공개 표준도 쓸 수 없다",
      narration: "보이는 순서와 별개로 접속 조건이 있다. 기기·요금·언어 같은 것이 없으면 공개 표준이 있어도 쓸 수 없다.",
      mentions: ["접속 조건", "기기·요금·언어"],
    },
    {
      label: "희소", title: "넘치는 글에는 순서와 견제가 필요하다", subtitle: "5절 · 순서를 정하는 힘",
      diagram: { zoom: ZOOM, nodes: [REC("게시물 100개"), WEB("망·웹·호스팅"), RANK("주의가 희소", "accent"), CAND("20개"), SHOWN("5개"), ACCESS("기기·요금·언어"), RIGHT("기준·이의 제기", "accent")], edges: [PUT, SORT, PICK, SHOW, NEED], highlight: ["rank", "right"] },
      takeaway: "순서를 정하는 힘에는 **기준·이의 제기**가 필요하다",
      narration: "다 읽을 수 없으니 검색·추천이 순서를 정한다. 이 힘에는 공개된 기준·이의 제기 같은 권리와 책임이 따라야 한다.",
      mentions: ["검색·추천", "기준·이의 제기", "권리와 책임"],
    },
    {
      label: "이름", title: "구조, 선별, 격차에 이름을 붙인다", subtitle: "6절 · 세 이름",
      diagram: { zoom: ZOOM, nodes: [REC("게시물 100개"), OPEN("표준과 링크", "accent"), ALGO("순서를 정함", "accent"), CAND("20개"), SHOWN("5개"), GAP("접근·활용 차이", "accent"), RIGHT("기준·이의 제기")], edges: [PUT, SORT, PICK, SHOW, NEED], highlight: ["web", "rank", "access"] },
      takeaway: "**열린 웹 구조**, **알고리즘 선별**, **디지털 격차**는 다르다",
      narration: "표준과 링크로 잇는 설계는 열린 웹 구조, 순서를 정하는 과정은 알고리즘 선별, 접근·활용 차이는 디지털 격차다.",
      mentions: ["열린 웹 구조", "알고리즘 선별", "디지털 격차"],
    },
    {
      label: "되먹임", title: "클릭 40이 다음 순서의 입력이 된다", subtitle: "7절 · 되먹임(가정)",
      diagram: { zoom: ZOOM, nodes: [REC("게시물 100개"), OPEN("표준과 링크"), ALGO("다음 순서", "accent"), CAND("20개"), SHOWN("5개"), CLICK("클릭 40", "accent"), GAP("접근·활용 차이"), RIGHT("기준·이의 제기")], edges: LOOP, pulses: [{ from: "click", to: "rank", kind: "request" }], highlight: ["click", "rank"] },
      takeaway: "한 글의 **클릭 40**이 **다음 순서**를 바꾸기도 한다",
      narration: "(가정) 한 글이 클릭 40을 받으면 추천 모형이 더 자주 보여 주기도 한다. 반응이 다음 순서의 입력이 된다.",
      mentions: ["클릭 40", "다음 순서", "반응"],
    },
    {
      label: "공개", title: "1993년, 웹 소프트웨어가 공개됐다", subtitle: "8절 · CERN의 기록",
      diagram: { zoom: ZOOM, nodes: [REC("CERN의 기록"), OPEN("1993 공개", "accent"), ALGO("뒤의 선별"), CAND("20개"), SHOWN("5개"), CLICK("클릭 40"), GAP("접근·활용 차이"), RIGHT("기준·이의 제기")], edges: LOOP, highlight: ["web", "record"] },
      takeaway: "**1993 공개**는 오늘의 선별 구조를 정한 결정이 아니다",
      narration: "CERN의 기록은 웹 소프트웨어의 1993 공개를 적는다. 뒤의 선별 구조와 사업 구조는 따로 형성됐다.",
      mentions: ["CERN의 기록", "1993 공개", "뒤의 선별"],
    },
    {
      label: "원칙", title: "추천 순서도 거버넌스의 문제다", subtitle: "9절 · UNESCO 지침",
      diagram: { zoom: ZOOM, nodes: [REC("2023년 지침"), OPEN("1993 공개"), ALGO("조정과 선별", "accent"), CAND("20개"), SHOWN("5개"), CLICK("클릭 40"), GAP("접근·활용 차이"), RIGHT("투명성·책임", "accent")], edges: LOOP, highlight: ["right", "rank"] },
      takeaway: "**2023년 지침**은 원칙이지 법률이나 집행 결과가 아니다",
      narration: "UNESCO의 2023년 지침은 조정과 선별에 투명성·책임을 묻는다. 법률 자체는 아니다.",
      mentions: ["2023년 지침", "조정과 선별", "투명성·책임"],
    },
    {
      label: "한계", title: "연결돼 있어도 같은 세계는 아니다", subtitle: "10절 · 남는 차이",
      diagram: { zoom: ZOOM, nodes: [REC("나라마다 다름", "accent"), OPEN("1993 공개"), ALGO("완전 통제 아님", "accent"), CAND("20개"), SHOWN("5개"), CLICK("공유·거부"), GAP("22억 오프라인", "warn"), RIGHT("투명성·책임")], edges: LOOP, highlight: ["access", "record", "rank"] },
      takeaway: "**22억 오프라인**이라는 추계와 온라인 속 차이가 함께 남는다",
      narration: "ITU의 2025년 추계로 22억 오프라인이 남는다. 접속한 뒤의 조건도 나라마다 다름이 있다. 이용자의 공유·거부까지 보면 완전 통제 아님을 알 수 있다.",
      mentions: ["22억 오프라인", "나라마다 다름", "공유·거부", "완전 통제 아님"],
    },
  ],
};
