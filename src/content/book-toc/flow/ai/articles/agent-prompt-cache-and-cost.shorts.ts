// 장면 1 overview, 2 black-box, 3 small-case, 4 breakeven, 5 lifetime,
// 장면 6 what-breaks, 7 layout, 8 provider-differences, 9 model-tiers
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/agent-prompt-cache-and-cost(3권 6장). 장 층(chapter:cache-and-cost)의 "앞부분 캐시" 칸(C1·R0)을 확대한 그림이다.
 * 주인공은 모델 입력(속이 빈 분홍 원, C0·R0)이고 같은 앞부분을 40번 다시 보낸다.
 * 숫자는 모두 글의 설명용 가정이거나 글에 적힌 문서 값이다. 5장에서 덜어 낸 17,294 창은 대입하지 않는다.
 */
const ZOOM = { path: ["3권 에이전트", "창 관리", "앞부분 캐시"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "모델 입력", role, C[0], R[0], "accent");
const ask = (from: string, to: string) => [{ from, to, kind: "request" as const }];
const move = (from: string, to: string) => [{ from, to, kind: "payload" as const }];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-cache-cost",
  tag: "6.1 앞부분 캐시",
  question: "다시 읽는 값을 줄이려면?",
  scenes: [
    {
      label: "청구서",
      title: "40턴의 입력은 출력의 약 106배다",
      subtitle: "1절 · 첫 턴 뒤부터 40번을 센다",
      diagram: {
        nodes: [REQ("2,454부터 40번"), N("in", "입력 : 출력", "약 106 : 1", C[1], R[1], "warn")],
        edges: [{ from: "req", to: "in" }],
        pulses: ask("req", "in"),
        zoom: ZOOM,
        highlight: ["in"],
      },
      takeaway: "**입력 : 출력**이 약 106 대 1이다",
      narration: "5장의 두 번째 요청부터 41번째까지 모델 입력을 합친다. 첫 2,454토큰부터 마지막 60,954토큰까지 더하면 입력 : 출력은 1,268,160토큰 대 12,000토큰이다(가정).",
      mentions: ["모델 입력", "입력 : 출력"],
    },
    {
      label: "일치",
      title: "앞부분이 한 글자도 다르지 않아야 다시 쓴다",
      subtitle: "2절 · 재사용 조건",
      diagram: {
        nodes: [REQ("새 요청"), N("cache", "캐시", "저장한 앞부분", C[1], R[0], "store"), N("pre", "앞부분", "도구·지시·기록", C[0], R[1])],
        edges: [{ from: "req", to: "cache" }, { from: "pre", to: "req" }],
        pulses: ask("req", "cache"),
        zoom: ZOOM,
        highlight: ["cache", "pre"],
      },
      takeaway: "**캐시**는 앞부분이 100% 같아야 적중한다",
      narration: "모델 입력의 앞부분은 도구, 지시, 기록 순으로 이어진다. 표시한 곳까지 100퍼센트 같아야 캐시가 적중하고, 달라진 곳부터는 새로 계산한다.",
      mentions: ["모델 입력", "앞부분", "캐시"],
    },
    {
      label: "환산",
      title: "처음 저장하고 39번 재사용하면 196,913.1로 환산된다",
      subtitle: "3절 · 40턴 장부(가정)",
      diagram: {
        nodes: [
          REQ("5분 수명 캐시"),
          N("cache", "캐시", "저장한 앞부분", C[1], R[0], "store"),
          N("rw", "쓰기·읽기", "1.25배·0.1배", C[1], R[1], "accent"),
          N("in", "환산 합계", "196,913.1", C[1], R[2], "store"),
        ],
        edges: [{ from: "req", to: "cache" }, { from: "cache", to: "rw" }, { from: "rw", to: "in" }],
        pulses: move("cache", "rw"),
        zoom: ZOOM,
        highlight: ["rw", "in"],
      },
      takeaway: "**환산 합계**는 캐시 없는 값의 약 15.5%다",
      narration: "첫 모델 입력 2,454토큰은 전부 저장한다. 이후 39번은 새 1,500토큰에 쓰기 1.25배, 앞부분에 읽기 0.1배를 적용한다. 비용의 환산 합계는 기본 단가로 196,913.1토큰을 보낼 때와 같다.",
      mentions: ["모델 입력", "쓰기", "읽기", "환산 합계"],
    },
    {
      label: "손익",
      title: "5분은 한 번, 1시간은 두 번 읽혀야 이득이다",
      subtitle: "4절 · 손익분기",
      diagram: {
        nodes: [REQ("같은 앞부분"), N("five", "5분 수명", "읽기 1번", C[1], R[0], "accent"), N("hour", "1시간 수명", "읽기 2번", C[1], R[1], "store")],
        edges: [{ from: "req", to: "five" }, { from: "req", to: "hour" }],
        pulses: ask("req", "five"),
        zoom: ZOOM,
        highlight: ["five", "hour"],
      },
      takeaway: "저장할 때 더 낸 값은 **읽기 1번**이나 2번이면 갚는다",
      narration: "모델 입력의 앞부분을 저장할 때 더 낸 값은 5분 수명이면 읽기 1번, 1시간 수명이면 읽기 2번으로 갚는다.",
      mentions: ["모델 입력", "5분 수명", "1시간 수명", "읽기 1번"],
    },
    {
      label: "수명",
      title: "6분을 기다리면 다음 입력 비용이 약 8배로 뛴다",
      subtitle: "5절 · 만료",
      diagram: {
        nodes: [REQ("21번째"), N("five", "5분 수명", "6분 뒤엔 만료 상태", C[1], R[0], "muted"), N("cost", "다시 쓰기", "40,567.5", C[1], R[1], "warn"), N("hit", "적중했다면", "4,970.4", C[0], R[1], "store")],
        edges: [{ from: "req", to: "five", dashed: true }, { from: "five", to: "cost" }, { from: "req", to: "hit", dashed: true }],
        pulses: ask("five", "cost"),
        zoom: ZOOM,
        highlight: ["cost", "hit"],
      },
      takeaway: "만료되면 **다시 쓰기**로 40,567.5를 낸다",
      narration: "20번째와 21번째 요청의 시작 시각이 6분 차이면 5분 수명을 넘는다. 21번째 모델 입력의 다시 쓰기 비용을 기본 단가로 환산하면 40,567.5토큰이다. 적중했다면 4,970.4토큰이다.",
      mentions: ["모델 입력", "5분 수명", "다시 쓰기"],
    },
    {
      label: "깨짐",
      title: "바꾼 자리 뒤쪽은 모두 새로 계산된다",
      subtitle: "6절 · 무효화",
      diagram: {
        nodes: [REQ("도구를 뺌"), N("tools", "도구 정의", "맨 앞이 바뀜", C[1], R[0], "warn"), N("rest", "지시·메시지", "새로 계산", C[1], R[1], "warn")],
        edges: [{ from: "req", to: "tools" }, { from: "tools", to: "rest" }],
        pulses: ask("tools", "rest"),
        zoom: ZOOM,
        highlight: ["tools"],
      },
      takeaway: "**도구 정의**를 바꾸면 뒤가 전부 무효다",
      narration: "모델 입력에서 도구 정의가 바뀌면 지시와 메시지까지 캐시를 쓸 수 없다. 메시지 중간만 바꾸면 그 뒤만 다시 계산한다.",
      mentions: ["모델 입력", "도구 정의", "메시지"],
    },
    {
      label: "배치",
      title: "안 바뀌는 것은 앞, 바뀌는 것은 뒤에 둔다",
      subtitle: "7절 · 창 배치",
      diagram: {
        nodes: [REQ("앞에서 뒤로"), N("tools", "도구 정의", "순서 고정", C[1], R[0], "store"), N("sys", "시스템 지시", "시각 없음", C[1], R[1], "store"), N("turn", "이번 턴 입력", "시각·새 결과", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "tools" }, { from: "tools", to: "sys" }, { from: "sys", to: "turn" }],
        pulses: move("sys", "turn"),
        zoom: ZOOM,
        highlight: ["turn"],
      },
      takeaway: "시각 같은 값은 **이번 턴 입력**에 둔다",
      narration: "모델 입력은 도구 정의, 시스템 지시, 오래 가는 기록, 이번 턴 입력 순으로 놓는다. 매번 달라지는 값이 맨 뒤에 있어야 앞이 적중한다.",
      mentions: ["모델 입력", "도구 정의", "시스템 지시", "이번 턴 입력"],
    },
    {
      label: "제공사",
      title: "제공사마다 켜는 법과 수명이 다르다",
      subtitle: "8절 · 두 제공사",
      diagram: {
        nodes: [REQ("보내는 곳"), N("ant", "Anthropic", "표시해서 켬", C[1], R[0], "store"), N("oai", "OpenAI", "기본으로 켜짐", C[1], R[1], "store")],
        edges: [{ from: "req", to: "ant" }, { from: "req", to: "oai" }],
        pulses: ask("req", "oai"),
        zoom: ZOOM,
        highlight: ["ant", "oai"],
      },
      takeaway: "**OpenAI**는 기본으로 켜지고 수명 값이 다르다",
      narration: "모델 입력을 Anthropic에 보낼 때는 표시나 자동 표시로 켜고, OpenAI는 지원 모델에서 기본으로 켜진다. 수명과 배수는 따로 확인한다.",
      mentions: ["모델 입력", "Anthropic", "OpenAI"],
    },
    {
      label: "손잡이",
      title: "모델 계층과 effort도 값을 정한다",
      subtitle: "9절 · 캐시 밖의 선택",
      diagram: {
        nodes: [REQ("같은 작업"), N("tier", "작은 모델", "하위 작업", C[1], R[0], "store"), N("effort", "effort", "캐시에 주의", C[1], R[1], "warn")],
        edges: [{ from: "req", to: "tier" }, { from: "req", to: "effort" }],
        pulses: ask("req", "tier"),
        zoom: ZOOM,
        highlight: ["tier", "effort"],
      },
      takeaway: "대화 중 **effort**를 바꾸면 캐시를 잃을 수 있다",
      narration: "모델 입력을 처리하는 비용은 하위 작업을 작은 모델에 맡기거나 effort를 낮춰도 달라진다. 다만 대화 중에 effort를 바꾸면 캐시가 무효가 될 수 있다.",
      mentions: ["모델 입력", "작은 모델", "effort", "캐시"],
    },
  ],
};
