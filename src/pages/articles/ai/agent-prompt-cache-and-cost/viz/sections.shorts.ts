import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림(overview는 cache.shorts.ts, layout은 layout.shorts.ts가 맡는다).
 * 숫자는 ../../agent-prompt-cache-and-cost.tsx 머리 주석의 공유 숫자(가정)와 본문에 적힌 문서 값뿐이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const A = (id: string, label: string, role: string, tone?: Tone) => N(id, label, role, C[0], R[0], tone);
const B = (id: string, label: string, role: string, tone?: Tone) => N(id, label, role, C[1], R[0], tone);
const D = (id: string, label: string, role: string, tone?: Tone) => N(id, label, role, C[0], R[1], tone);
const E = (id: string, label: string, role: string, tone?: Tone) => N(id, label, role, C[1], R[1], tone);
const to = (from: string, target: string, kind: "request" | "payload" = "payload") => [{ from, to: target, kind }];

/** 본문 대응: black-box(2절). */
export const CACHE_MATCH_SHORT: ShortExplainerSpec = {
  id: "pc-match",
  tag: "2절 · 일치",
  question: "언제 다시 쓸 수 있을까?",
  scenes: [
    {
      label: "덮는 곳",
      title: "캐시는 표시한 블록까지의 앞부분을 덮는다",
      subtitle: "도구, 지시, 메시지 순",
      diagram: { nodes: [A("req", "요청", "표시까지 한 덩이"), E("cache", "캐시", "앞부분 저장", "accent")], edges: [{ from: "req", to: "cache" }], pulses: to("req", "cache"), highlight: ["cache"] },
      takeaway: "**캐시**는 표시까지의 앞부분 전체를 덮는다",
      narration: "요청의 앞부분은 도구 정의, 시스템 지시, 메시지 순이고 표시한 블록까지가 캐시의 한 덩어리다.",
      mentions: ["요청", "캐시"],
    },
    {
      label: "어긋남",
      title: "한 글자가 달라지면 그 뒤는 새로 계산된다",
      subtitle: "100% 같아야 적중",
      diagram: { nodes: [A("req", "요청", "한 글자 다름", "warn"), E("cache", "캐시", "앞부분 저장", "accent"), D("hit", "같은 앞쪽", "재사용", "store"), N("miss", "바뀐 곳 뒤", "새로 계산", C[1], R[2], "warn")], edges: [{ from: "req", to: "cache", dashed: true }, { from: "hit", to: "miss" }], highlight: ["hit", "miss"] },
      takeaway: "**바뀐 곳 뒤**는 모두 새로 계산한다",
      narration: "요청에서 한 글자만 달라져도 같은 앞쪽만 재사용되고, 바뀐 곳 뒤는 캐시에 맞지 않는다.",
      mentions: ["요청", "같은 앞쪽", "바뀐 곳 뒤", "캐시"],
    },
    {
      label: "확인",
      title: "적중했는지는 사용량 필드 셋으로 안다",
      subtitle: "셋을 더하면 전체 입력",
      diagram: { nodes: [E("cache", "캐시", "앞부분 저장", "accent"), D("hit", "같은 앞쪽", "재사용", "store"), N("miss", "바뀐 곳 뒤", "새로 계산", C[1], R[2], "warn"), N("read", "읽은 양", "cache_read", C[0], R[2], "store"), N("all", "전체 입력", "셋의 합", C[0], R[3], "accent")], edges: [{ from: "hit", to: "miss" }, { from: "hit", to: "read" }, { from: "read", to: "all" }], pulses: to("read", "all"), highlight: ["read", "all"] },
      takeaway: "**읽은 양**이 0이면 적중하지 않은 것이다",
      narration: "응답에는 이번에 쓴 양, 읽은 양, 표시 뒤에 남은 양이 따로 나오고 셋의 합이 전체 입력이다.",
      mentions: ["읽은 양", "전체 입력"],
      textOnly: ["캐시"],
    },
  ],
};

/** 본문 대응: small-case(3절). */
export const CACHE_LEDGER_SHORT: ShortExplainerSpec = {
  id: "pc-ledger",
  tag: "3절 · 장부",
  question: "40턴 입력은 얼마가 될까?",
  scenes: [
    {
      label: "캐시 없음",
      title: "캐시 없이 40번 보내면 1,268,160이다",
      subtitle: "954 + 1,500 × n",
      diagram: { nodes: [A("fix", "고정 앞부분", "40번 38,160", "store"), D("hist", "쌓인 기록", "1,230,000"), B("sum", "입력 합계", "1,268,160", "warn")], edges: [{ from: "fix", to: "sum" }, { from: "hist", to: "sum" }], pulses: to("hist", "sum"), highlight: ["sum"] },
      takeaway: "**입력 합계**는 출력 12,000의 약 106배다",
      narration: "한 턴의 기록이 이미 쌓인 2,454토큰부터 센다. 고정 앞부분의 40번 합 38,160과 쌓인 기록의 합 1,230,000을 더하면 입력 합계는 1,268,160토큰이다.",
      mentions: ["고정 앞부분", "쌓인 기록", "입력 합계"],
    },
    {
      label: "켬",
      title: "앞의 기록은 읽고 새로 붙은 1,500토큰만 쓴다",
      subtitle: "읽기 0.1배, 쓰기 1.25배",
      diagram: { nodes: [A("fix", "고정 앞부분", "40번 38,160", "store"), D("hist", "쌓인 기록", "1,230,000"), B("sum", "입력 합계", "1,268,160", "warn"), E("read", "읽기 값", "120,720.6", "store"), N("write", "새 쓰기 값", "73,125", C[1], R[2], "warn")], edges: [{ from: "fix", to: "sum" }, { from: "hist", to: "sum" }, { from: "hist", to: "read" }, { from: "read", to: "write", dir: "none" }], pulses: to("hist", "read"), highlight: ["read", "write"] },
      takeaway: "**읽기 값**은 읽은 1,207,206의 0.1배다",
      narration: "2~40번째 요청은 앞의 1,207,206을 읽어 읽기 값 120,720.6을 낸다. 새 1,500을 39번 저장하는 새 쓰기 값은 73,125다.",
      mentions: ["읽기 값", "새 쓰기 값"],
    },
    {
      label: "합계",
      title: "합계는 196,913.1로 약 15.5%다",
      subtitle: "모든 턴이 적중할 때",
      diagram: { nodes: [A("fix", "고정 앞부분", "40번 38,160", "store"), D("hist", "쌓인 기록", "1,230,000"), B("sum", "입력 합계", "1,268,160", "warn"), E("read", "읽기 값", "120,720.6", "store"), N("write", "새 쓰기 값", "73,125", C[1], R[2], "warn"), N("first", "첫 요청", "3,067.5", C[0], R[2], "warn"), N("total", "환산 합계", "196,913.1", C[0], R[3], "accent")], edges: [{ from: "fix", to: "sum" }, { from: "hist", to: "sum" }, { from: "hist", to: "read" }, { from: "read", to: "write", dir: "none" }, { from: "first", to: "total" }, { from: "write", to: "total" }], pulses: to("write", "total"), highlight: ["first", "total"] },
      takeaway: "**환산 합계**는 약 84.5% 줄어든다",
      narration: "첫 요청 3,067.5, 읽기 값 120,720.6, 새 쓰기 값 73,125를 더한 환산 합계는 196,913.1이다.",
      mentions: ["첫 요청", "읽기 값", "새 쓰기 값", "환산 합계"],
    },
  ],
};

/** 본문 대응: breakeven(4절). */
export const CACHE_BREAKEVEN_SHORT: ShortExplainerSpec = {
  id: "pc-even",
  tag: "4절 · 손익",
  question: "몇 번 읽혀야 이득일까?",
  scenes: [
    {
      label: "맞바꿈",
      title: "쓸 때 더 내고 읽을 때 덜 낸다",
      subtitle: "앞부분 P 기준",
      diagram: { nodes: [A("write", "쓰기", "1.25P 또는 2P", "warn"), B("read", "읽기", "매번 0.1P", "store"), D("none", "캐시 없음", "매번 P")], edges: [{ from: "write", to: "read" }], pulses: to("write", "read"), highlight: ["write", "read"] },
      takeaway: "**쓰기** 추가분을 **읽기** 절감으로 갚는다",
      narration: "저장하는 값은 5분짜리가 1.25P, 1시간짜리가 2P다. 읽기는 0.1P라서 캐시 없음의 P보다 0.9P를 아낀다.",
      mentions: ["쓰기", "읽기", "캐시 없음"],
    },
    {
      label: "한 번",
      title: "한 번 읽으면 5분만 이득이다",
      subtitle: "r = 1",
      diagram: { nodes: [A("five", "5분 수명", "1.35 < 2", "store"), B("hour", "1시간 수명", "2.1 > 2", "warn"), D("none", "캐시 없음", "2")], edges: [{ from: "none", to: "five" }], highlight: ["five", "hour"] },
      takeaway: "**1시간 수명**은 한 번 읽어서는 손해다",
      narration: "한 번 읽을 때 캐시 없음은 2, 5분 수명은 1.35, 1시간 수명은 2.1이다.",
      mentions: ["캐시 없음", "5분 수명", "1시간 수명"],
    },
    {
      label: "두 번",
      title: "두 번 읽으면 둘 다 이득이다",
      subtitle: "r = 2",
      diagram: { nodes: [A("five", "5분 수명", "1.45 < 3", "store"), B("hour", "1시간 수명", "2.2 < 3", "store"), D("none", "캐시 없음", "3")], edges: [{ from: "none", to: "five" }], highlight: ["hour"] },
      takeaway: "두 번 읽히면 **1시간 수명**도 이득이다",
      narration: "두 번 읽을 때 캐시 없음은 3, 5분 수명은 1.45, 1시간 수명은 2.2다.",
      mentions: ["캐시 없음", "5분 수명", "1시간 수명"],
    },
  ],
};

/** 본문 대응: lifetime(5절). */
export const CACHE_LIFETIME_SHORT: ShortExplainerSpec = {
  id: "pc-ttl",
  tag: "5절 · 수명",
  question: "턴 간격이 길어지면?",
  scenes: [
    {
      label: "갱신",
      title: "쓰거나 읽을 때마다 5분이 새로 잡힌다",
      subtitle: "요청 시작 시각 기준",
      diagram: { nodes: [A("prev", "이전 요청", "시작"), E("next", "다음 요청", "5분 안", "accent")], edges: [{ from: "prev", to: "next" }], pulses: to("prev", "next", "request"), highlight: ["next"] },
      takeaway: "**다음 요청**이 5분 안이면 수명이 이어진다",
      narration: "수명은 이전 요청이 시작된 시각부터 잰다. 모델 생성, 도구 실행, 승인 대기가 지나 다음 요청이 5분 안에 시작하면 갱신된다.",
      mentions: ["이전 요청", "다음 요청"],
    },
    {
      label: "6분",
      title: "테스트가 6분 걸리면 전부 다시 쓴다",
      subtitle: "21번째 요청",
      diagram: { nodes: [A("prev", "이전 요청", "20번째"), E("next", "다음 요청", "21번째", "warn"), N("hit", "적중이면", "4,970.4", C[0], R[2], "store"), N("miss", "만료이면", "40,567.5", C[1], R[2], "warn")], edges: [{ from: "prev", to: "next", dashed: true }, { from: "next", to: "miss" }], pulses: to("next", "miss"), highlight: ["hit", "miss"] },
      takeaway: "**만료이면** 그 요청 값이 약 8.2배다",
      narration: "이전 요청과 다음 요청 사이가 6분으로 벌어지면, 적중이면 4,970.4였을 값이 만료이면 40,567.5가 된다.",
      mentions: ["이전 요청", "다음 요청", "적중이면", "만료이면"],
    },
    {
      label: "고르기",
      title: "늘 6분 간격이면 1시간 수명이 맞다",
      subtitle: "40턴 합계로 비교",
      diagram: { nodes: [A("prev", "이전 요청", "20번째"), E("next", "다음 요청", "21번째", "warn"), N("five", "5분 수명", "1,585,200", C[0], R[2], "warn"), N("hour", "1시간 수명", "242,628.6", C[1], R[2], "accent")], edges: [{ from: "prev", to: "next", dashed: true }, { from: "next", to: "five" }], pulses: to("next", "five", "request"), highlight: ["five", "hour"] },
      takeaway: "간격이 늘 길면 **5분 수명**은 더 비싸다",
      narration: "40턴 모두 6분 간격이면 5분 수명은 1,585,200으로 캐시를 안 쓴 1,268,160보다 비싸다. 1시간 수명은 242,628.6이다.",
      mentions: ["5분 수명", "1시간 수명"],
    },
  ],
};

/** 본문 대응: what-breaks(6절). */
export const CACHE_BREAK_SHORT: ShortExplainerSpec = {
  id: "pc-break",
  tag: "6절 · 깨짐",
  question: "바꾼 자리마다 얼마나 잃나?",
  scenes: [
    {
      label: "도구",
      title: "도구 정의를 바꾸면 전부 잃는다",
      subtitle: "맨 앞이 바뀐다",
      diagram: { nodes: [A("change", "도구 정의", "바꿈", "warn"), E("lost", "잃는 범위", "전부", "warn")], edges: [{ from: "change", to: "lost" }], pulses: to("change", "lost", "request"), highlight: ["change"] },
      takeaway: "**도구 정의** 변경은 전부를 무효로 만든다",
      narration: "도구 정의의 이름, 설명, 매개변수를 바꾸면 잃는 범위가 도구, 지시, 메시지 전부다.",
      mentions: ["도구 정의", "잃는 범위"],
    },
    {
      label: "뒤쪽",
      title: "뒤를 바꿀수록 덜 잃는다",
      subtitle: "tool_choice는 메시지만",
      diagram: { nodes: [A("change", "도구 정의", "바꿈", "warn"), E("lost", "잃는 범위", "전부", "warn"), D("sys", "시스템 지시", "지시·메시지", "warn"), N("choice", "tool_choice", "메시지만", C[1], R[2], "warn")], edges: [{ from: "change", to: "lost" }, { from: "sys", to: "choice", dir: "none", dashed: true }], highlight: ["sys", "choice"] },
      takeaway: "**tool_choice**는 메시지 캐시만 깨뜨린다",
      narration: "Anthropic 문서에서 시스템 지시를 바꾸면 지시와 메시지를, tool_choice를 바꾸면 메시지를 잃는다.",
      mentions: ["시스템 지시", "tool_choice"],
    },
    {
      label: "압축",
      title: "압축은 한 번 더 내고 이후를 아낀다",
      subtitle: "31번째(가정), 요약 호출 값 제외",
      diagram: { nodes: [A("change", "도구 정의", "바꿈", "warn"), E("lost", "잃는 범위", "전부", "warn"), D("sys", "시스템 지시", "지시·메시지", "warn"), N("choice", "tool_choice", "메시지만", C[1], R[2], "warn"), N("comp", "압축", "요약 5,000", C[0], R[2], "accent"), N("trade", "손익", "+1,750 뒤 -4,000", C[0], R[3], "store")], edges: [{ from: "change", to: "lost" }, { from: "comp", to: "trade" }], pulses: to("comp", "trade"), highlight: ["comp", "trade"] },
      takeaway: "추가분은 **다음 요청 하나**로 갚는다",
      narration: "45,000 토큰 기록을 압축할 때의 손익은 이번에 1,750을 더 내고 이후 요청마다 4,000을 아끼는 셈이라, 다음 요청 하나로 본전이다.",
      mentions: ["압축", "손익"],
      textOnly: ["다음 요청 하나"],
    },
  ],
};

/** 본문 대응: provider-differences(8절). */
export const CACHE_PROVIDER_SHORT: ShortExplainerSpec = {
  id: "pc-vendor",
  tag: "8절 · 제공사",
  question: "OpenAI는 무엇이 다를까?",
  scenes: [
    {
      label: "켜기",
      title: "한쪽은 표시해서, 한쪽은 기본으로 켠다",
      subtitle: "둘 다 앞부분 일치",
      diagram: { nodes: [A("ant", "Anthropic", "표시로 켬", "store"), E("oai", "OpenAI", "기본 켜짐", "accent")], highlight: ["oai"] },
      takeaway: "**OpenAI**는 지원 모델에서 기본으로 켜진다",
      narration: "Anthropic은 요청의 표시나 자동 표시로 켜고, OpenAI는 지원 모델에서 기본으로 켜진다.",
      mentions: ["Anthropic", "OpenAI"],
    },
    {
      label: "수명",
      title: "수명의 단위가 서로 다르다",
      subtitle: "세대에 따라 갈린다",
      diagram: { nodes: [A("ant", "Anthropic", "5분 또는 1시간", "store"), E("oai", "OpenAI 최신", "최소 30분", "accent"), N("old", "OpenAI 이전", "5분~24시간", C[0], R[2], "muted")], highlight: ["oai", "old"] },
      takeaway: "**OpenAI 최신** 세대의 수명은 최소 30분이다",
      narration: "Anthropic은 5분이나 1시간이다. OpenAI 최신 세대는 기본이 최소 30분이고, OpenAI 이전 세대는 보관 방식에 따라 5분에서 24시간이다.",
      mentions: ["Anthropic", "OpenAI 최신", "OpenAI 이전"],
    },
    {
      label: "확인",
      title: "읽은 양을 적는 필드 이름이 다르다",
      subtitle: "읽기는 대부분 0.1배",
      diagram: { nodes: [A("ant", "Anthropic", "cache_read", "store"), E("oai", "OpenAI", "cached_tokens", "accent"), N("off", "도구 끄기", "none으로 둠", C[1], R[2], "store")], edges: [{ from: "off", to: "oai", dashed: true, dir: "none" }], highlight: ["off"] },
      takeaway: "OpenAI의 **도구 끄기**는 tool_choice none이다",
      narration: "적중한 양은 Anthropic은 cache_read_input_tokens, OpenAI는 cached_tokens에서 읽는다. OpenAI 문서는 도구 끄기에 tool_choice none을 권하지만, Anthropic에서는 tool_choice를 바꾸면 메시지 캐시가 깨진다.",
      mentions: ["Anthropic", "OpenAI", "도구 끄기"],
    },
  ],
};

/** 본문 대응: model-tiers(9절). */
export const CACHE_KNOBS_SHORT: ShortExplainerSpec = {
  id: "pc-knobs",
  tag: "9절 · 손잡이",
  question: "캐시 밖에서 무엇을 줄일까?",
  scenes: [
    {
      label: "계층",
      title: "상위 모델이 지휘하고 작은 모델이 일한다",
      subtitle: "토큰은 더 많이 쓴다",
      diagram: { nodes: [A("lead", "상위 모델", "계획과 지휘", "accent"), E("small", "작은 모델", "하위 작업", "store")], edges: [{ from: "lead", to: "small" }], pulses: to("lead", "small", "request"), highlight: ["small"] },
      takeaway: "**작은 모델**에 맡겨도 토큰 수는 늘 수 있다",
      narration: "상위 모델이 지휘하고 작은 모델이 하위 작업을 맡는 구성이 있다. Anthropic 글에서 다중 에이전트는 채팅의 약 15배 토큰을 쓴다.",
      mentions: ["상위 모델", "작은 모델"],
    },
    {
      label: "자문",
      title: "막힐 때만 강한 모델에게 묻는 길도 있다",
      subtitle: "advisor 도구(베타)",
      diagram: { nodes: [A("lead", "상위 모델", "계획과 지휘", "accent"), E("small", "작은 모델", "하위 작업", "store"), D("adv", "자문 모델", "단가 따로", "store"), B("bill", "사용량", "자문은 따로", "warn")], edges: [{ from: "lead", to: "small" }, { from: "small", to: "adv", dir: "both" }, { from: "small", to: "bill" }], pulses: to("small", "adv", "request"), highlight: ["adv", "bill"] },
      takeaway: "자문 비용은 **사용량** 최상위 합계에 없다",
      narration: "빠르고 싼 실행 모델(여기서는 작은 모델)이 막히면 자문 모델에게 묻는다. 그 토큰은 사용량의 iterations에 따로 나온다.",
      mentions: ["작은 모델", "자문 모델", "사용량"],
    },
    {
      label: "effort",
      title: "effort는 출력 토큰을 조절한다",
      subtitle: "바꾸면 캐시와 부딪힌다",
      diagram: { nodes: [A("lead", "상위 모델", "계획과 지휘", "accent"), E("small", "작은 모델", "하위 작업", "store"), D("adv", "자문 모델", "단가 따로", "store"), B("bill", "사용량", "자문은 따로", "warn"), N("effort", "effort", "출력 토큰 조절", C[0], R[2], "accent"), N("cache", "캐시", "중간 변경 주의", C[1], R[2], "warn")], edges: [{ from: "lead", to: "small" }, { from: "effort", to: "cache", dashed: true }], pulses: to("effort", "cache", "request"), highlight: ["effort", "cache"] },
      takeaway: "**effort**는 처음에 정해 고정하는 편이 낫다",
      narration: "effort가 낮으면 출력 토큰과 도구 호출이 준다. 요청 최상위에서 중간에 바꾸면 캐시가 전부 또는 일부 무효가 될 수 있다. 지원 모델에서는 메시지별 effort로 바꿀 수 있다.",
      mentions: ["effort", "캐시"],
    },
  ],
};
