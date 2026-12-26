import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림(overview와 just-in-time은 context.shorts.ts·lookup.shorts.ts가 맡는다).
 * 숫자는 ../../context-engineering.tsx 머리 주석의 공유 숫자표(모두 가정)와 본문의 문서 값뿐이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const A = (id: string, label: string, role: string, tone?: Tone) => N(id, label, role, C[0], R[0], tone);
const B = (id: string, label: string, role: string, tone?: Tone) => N(id, label, role, C[1], R[0], tone);
const D = (id: string, label: string, role: string, tone?: Tone) => N(id, label, role, C[0], R[1], tone);
const E = (id: string, label: string, role: string, tone?: Tone) => N(id, label, role, C[1], R[1], tone);
const to = (from: string, target: string, kind: "request" | "payload" = "payload") => [{ from, to: target, kind }];

/** 본문 대응: black-box(2절). */
export const CONTEXT_WINDOW_PARTS_SHORT: ShortExplainerSpec = {
  id: "ctx-window",
  tag: "2절 · 창",
  question: "창에는 무엇이 실릴까?",
  scenes: [
    {
      label: "실린 것",
      title: "요청에 실린 것이 곧 창이다",
      subtitle: "매 턴 통째로 간다",
      diagram: { nodes: [A("app", "내 코드", "전부 다시 보냄"), E("win", "창", "이번 답의 재료", "accent")], edges: [{ from: "app", to: "win" }], pulses: to("app", "win"), highlight: ["win"] },
      takeaway: "**내 코드**가 매번 기록 전부를 **창**에 싣는다",
      narration: "모델은 호출 사이에 아무것도 기억하지 않는다. 그래서 내 코드가 지금까지의 기록을 매 요청마다 다시 실어 창을 만든다.",
      mentions: ["내 코드", "창"],
    },
    {
      label: "밖",
      title: "디스크의 파일은 실리기 전까지 창이 아니다",
      subtitle: "싣지 않으면 쓰이지 않는다",
      diagram: { nodes: [A("app", "내 코드", "전부 다시 보냄"), E("win", "창", "이번 답의 재료", "accent"), D("disk", "디스크 파일", "아직 창 밖", "muted")], edges: [{ from: "app", to: "win" }, { from: "disk", to: "app", dashed: true }], highlight: ["disk"] },
      takeaway: "**디스크 파일**은 실려야 답에 쓰인다",
      narration: "학습으로 얻은 지식이나 디스크 파일은 창에 실리기 전에는 이번 답에 쓰이지 않는다.",
      mentions: ["디스크 파일", "창"],
    },
    {
      label: "덩어리",
      title: "사례의 창에서 늘어나는 것은 둘이다",
      subtitle: "고정 954, 나머지는 누적",
      diagram: { nodes: [A("app", "내 코드", "전부 다시 보냄"), E("win", "창", "이번 답의 재료", "accent"), D("disk", "디스크 파일", "아직 창 밖", "muted"), N("fix", "지시와 도구", "954 고정", C[1], R[2], "store"), N("grow", "턴마다 쌓임", "300 + 1,200", C[0], R[2], "warn")], edges: [{ from: "app", to: "win" }, { from: "fix", to: "win" }], pulses: to("fix", "win"), highlight: ["fix", "grow"] },
      takeaway: "덜어 낼 쪽은 **턴마다 쌓임**에 있다",
      narration: "창의 지시와 도구 정의는 954토큰으로 고정이다. 턴마다 쌓임분은 모델 출력 300과 도구 결과 1,200이고 덜어 낼 수 있는 것은 이쪽이다.",
      mentions: ["창", "지시와 도구", "턴마다 쌓임"],
    },
  ],
};

/** 본문 대응: small-case(3절). */
export const CONTEXT_LEDGER_SHORT: ShortExplainerSpec = {
  id: "ctx-ledger",
  tag: "3절 · 장부",
  question: "40턴 뒤 누가 가장 클까?",
  scenes: [
    {
      label: "합계",
      title: "다음 입력은 954에 40×1,500을 더한 값이다",
      subtitle: "모두 가정한 값",
      diagram: { nodes: [A("fix", "고정 앞부분", "954", "store"), D("hist", "쌓인 기록", "40 × 1,500"), B("sum", "다음 입력", "60,954", "accent")], edges: [{ from: "fix", to: "sum" }, { from: "hist", to: "sum" }], pulses: to("hist", "sum"), highlight: ["sum"] },
      takeaway: "**다음 입력**은 60,954토큰이다",
      narration: "고정 앞부분 954에 쌓인 기록 40×1,500을 더하면 다음 입력은 60,954토큰이다.",
      mentions: ["고정 앞부분", "쌓인 기록", "다음 입력"],
    },
    {
      label: "몫",
      title: "도구 결과가 창의 78.7%를 차지한다",
      subtitle: "누적 기록을 둘로 나누면",
      diagram: { nodes: [A("fix", "고정 앞부분", "1.6%", "store"), D("out", "모델 출력", "12,000 · 19.7%"), E("res", "도구 결과", "48,000 · 78.7%", "warn"), B("sum", "다음 입력", "60,954", "accent")], edges: [{ from: "fix", to: "sum" }, { from: "res", to: "sum" }, { from: "out", to: "res", dir: "none", dashed: true }], pulses: to("res", "sum"), highlight: ["res"] },
      takeaway: "가장 큰 덩어리는 **도구 결과** 48,000이다",
      narration: "다음 입력 가운데 고정 앞부분은 1.6%, 모델 출력은 19.7%, 도구 결과는 78.7%다.",
      mentions: ["다음 입력", "고정 앞부분", "모델 출력", "도구 결과"],
    },
    {
      label: "반복",
      title: "마흔 번의 입력을 더하면 1,208,160이다",
      subtitle: "캐시가 없다는 가정",
      diagram: { nodes: [E("res", "도구 결과", "48,000 · 78.7%"), B("sum", "다음 입력", "60,954"), N("each", "매 요청", "954 → 59,454", C[0], R[2]), N("total", "40번의 합", "1,208,160", C[1], R[2], "warn")], edges: [{ from: "res", to: "sum" }, { from: "each", to: "total" }], pulses: to("each", "total", "request"), highlight: ["each", "total"] },
      takeaway: "값은 요청마다 치르므로 **40번의 합**이 커진다",
      narration: "매 요청의 입력은 1번째 954토큰에서 40번째 59,454토큰까지 늘고, 40번의 합은 1,208,160토큰이다.",
      mentions: ["매 요청", "40번의 합"],
    },
  ],
};

/** 본문 대응: clearing(4절). */
export const CONTEXT_CLEARING_SHORT: ShortExplainerSpec = {
  id: "ctx-clear",
  tag: "4절 · 지우기",
  question: "결과를 어떻게 지울까?",
  scenes: [
    {
      label: "발동",
      title: "입력이 발동선을 넘으면 지우기가 시작된다",
      subtitle: "문서 기본값 100,000",
      diagram: { nodes: [A("in", "입력", "점점 늘어남"), E("trig", "발동선", "100,000", "warn")], edges: [{ from: "in", to: "trig" }], pulses: to("in", "trig", "request"), highlight: ["trig"] },
      takeaway: "**발동선** 기본값은 입력 100,000토큰이다",
      narration: "입력이 발동선을 넘으면 가장 오래된 도구 결과부터 시간 순서로 지운다. 사례에서는 68번째 요청에서 처음 넘는다.",
      mentions: ["입력", "발동선"],
    },
    {
      label: "남김",
      title: "내용만 지우고 호출 기록은 남긴다",
      subtitle: "최근 3개는 그대로",
      diagram: { nodes: [A("in", "입력", "점점 늘어남"), E("trig", "발동선", "100,000", "warn"), N("old", "오래된 결과", "37개 비움", C[0], R[2], "muted"), N("call", "호출 기록", "이름과 인자", C[1], R[2], "store")], edges: [{ from: "in", to: "trig" }, { from: "trig", to: "old" }, { from: "old", to: "call", dir: "none" }], highlight: ["old", "call"] },
      takeaway: "**오래된 결과**는 비워도 **호출 기록**은 남는다",
      narration: "오래된 결과 37개는 표시 글로 바뀌고 최근 3개는 남는다. 무엇을 불렀는지 알려 주는 호출 기록도 남는다.",
      mentions: ["오래된 결과", "호출 기록"],
    },
    {
      label: "크기",
      title: "60,954가 17,294로 준다",
      subtitle: "발동선을 낮춘 경우, 표시 20토큰 가정",
      diagram: { nodes: [A("in", "입력", "지우기 전 60,954"), N("old", "오래된 결과", "37개 비움", C[0], R[2], "muted"), N("call", "호출 기록", "이름과 인자", C[1], R[2], "store"), N("after", "지운 뒤", "17,294", C[0], R[3], "accent"), N("cache", "캐시 앞부분", "무효가 됨", C[1], R[3], "warn")], edges: [{ from: "old", to: "call", dir: "none" }, { from: "old", to: "after" }, { from: "after", to: "cache", dashed: true }], pulses: to("old", "after"), highlight: ["after", "cache"] },
      takeaway: "**지운 뒤**에는 캐시를 다시 써야 한다",
      narration: "지우기 전 60,954토큰의 입력은 지운 뒤 17,294토큰이 된다. 대신 캐시 앞부분이 무효가 되고, 지운 내용은 도구를 다시 불러야 볼 수 있다.",
      mentions: ["지운 뒤", "캐시 앞부분"],
    },
  ],
};

/** 본문 대응: compaction(5절). */
export const CONTEXT_COMPACT_SHORT: ShortExplainerSpec = {
  id: "ctx-compact",
  tag: "5절 · 요약",
  question: "요약은 창을 얼마로 줄일까?",
  scenes: [
    {
      label: "호출",
      title: "요약을 쓰는 것도 요청 하나다",
      subtitle: "창 전체를 읽는다",
      diagram: { nodes: [A("old", "지금 창", "60,954 입력"), E("call", "요약 호출", "청구되는 요청", "accent")], edges: [{ from: "old", to: "call" }], pulses: to("old", "call"), highlight: ["call"] },
      takeaway: "**요약 호출**은 60,954토큰을 읽고 따로 청구된다",
      narration: "서버의 요약 호출은 지금 창 60,954토큰을 입력으로 읽는다. 문서에 따르면 다른 요청처럼 청구되고 속도 제한을 받는다.",
      mentions: ["지금 창", "요약 호출"],
    },
    {
      label: "새 창",
      title: "요약본과 고정 앞부분이 새 창이 된다",
      subtitle: "요약 3,000은 가정",
      diagram: { nodes: [A("old", "지금 창", "60,954 입력"), E("call", "요약 호출", "청구되는 요청", "accent"), N("sum", "요약본", "3,000", C[1], R[2], "store"), N("next", "새 창", "954+3,000=3,954", C[0], R[2], "accent")], edges: [{ from: "old", to: "call" }, { from: "call", to: "sum" }, { from: "sum", to: "next" }], pulses: to("sum", "next"), highlight: ["sum", "next"] },
      takeaway: "**새 창**은 3,954토큰에서 시작한다",
      narration: "요약 호출이 낸 3,000토큰 요약본에 고정 앞부분 954를 더하면 새 창은 3,954토큰이다.",
      mentions: ["요약 호출", "요약본", "새 창"],
    },
    {
      label: "원문",
      title: "최근 3턴을 원문으로 남기면 8,454다",
      subtitle: "4,500토큰이 더 실린다",
      diagram: { nodes: [A("old", "지금 창", "60,954 입력"), E("call", "요약 호출", "청구되는 요청", "accent"), N("sum", "요약본", "3,000", C[1], R[2], "store"), N("next", "새 창", "8,454", C[0], R[2], "accent"), N("keep", "최근 3턴", "원문 4,500", C[1], R[3], "store")], edges: [{ from: "old", to: "call" }, { from: "call", to: "sum" }, { from: "sum", to: "next" }, { from: "keep", to: "next" }], pulses: to("keep", "next"), highlight: ["keep"] },
      takeaway: "**최근 3턴**을 남겨도 지우기의 17,294보다 작다",
      narration: "최근 3턴 4,500토큰을 원문으로 남기면 요약본을 더한 새 창은 8,454토큰이다.",
      mentions: ["최근 3턴", "요약본", "새 창"],
    },
  ],
};

/** 본문 대응: what-compaction-loses(6절). */
export const CONTEXT_LOSS_SHORT: ShortExplainerSpec = {
  id: "ctx-lost",
  tag: "6절 · 잃는 것",
  question: "압축은 무엇을 놓칠까?",
  scenes: [
    {
      label: "고르기",
      title: "무엇을 남길지는 요약을 쓰는 쪽이 고른다",
      subtitle: "빠진 것은 안 보인다",
      diagram: { nodes: [A("log", "전체 기록", "결정 포함"), B("sum", "요약본", "고른 것만", "accent"), D("dec", "6턴째 결정", "빠질 수 있음", "warn")], edges: [{ from: "log", to: "sum" }, { from: "log", to: "dec", dashed: true }], pulses: to("log", "sum"), highlight: ["dec"] },
      takeaway: "**6턴째 결정** 한 줄이 요약에서 빠질 수 있다",
      narration: "전체 기록에서 요약본을 만들 때 6턴째 결정이 빠지면, 모델은 뒤의 선택이 어긋나는 것을 알지 못한다.",
      mentions: ["전체 기록", "요약본", "6턴째 결정"],
    },
    {
      label: "밖에 둠",
      title: "전체 기록은 창 밖에 남겨 두는 편이 안전하다",
      subtitle: "선택은 되돌릴 수 없다",
      diagram: { nodes: [B("sum", "요약본", "되돌릴 수 없음"), A("log", "전체 기록", "창 밖 보관", "store"), D("memo", "메모 파일", "결정을 적음", "store")], edges: [{ from: "log", to: "sum" }, { from: "log", to: "memo" }], pulses: to("log", "memo"), highlight: ["log", "memo"] },
      takeaway: "**전체 기록**과 **메모 파일**이 빠진 곳을 메운다",
      narration: "요약으로 바뀐 메시지는 따로 저장해 두었을 때만 되살릴 수 있다. 전체 기록을 창 밖에 두고 결정은 메모 파일에 적는다.",
      mentions: ["전체 기록", "메모 파일"],
    },
    {
      label: "재시작",
      title: "압축은 이어 가고 재시작은 창을 비운다",
      subtitle: "필요는 모델에 달렸다",
      diagram: { nodes: [B("sum", "요약본", "같은 에이전트"), A("log", "전체 기록", "창 밖 보관", "store"), E("reset", "재시작", "새 에이전트", "accent"), N("note", "인계 문서", "읽고 시작", C[0], R[2], "store")], edges: [{ from: "log", to: "sum" }, { from: "note", to: "reset" }], pulses: to("note", "reset"), highlight: ["reset", "note"] },
      takeaway: "**재시작**은 **인계 문서**로 새로 시작한다",
      narration: "요약본을 안고 가면 연속성은 지키지만 깨끗한 시작은 아니다. 재시작은 창을 비우고 인계 문서를 새 에이전트에 넘기는데, 어느 쪽이 맞는지는 모델마다 다시 재야 한다.",
      mentions: ["요약본", "재시작", "인계 문서"],
    },
  ],
};

/** 본문 대응: curation(8절). */
export const CONTEXT_CURATION_SHORT: ShortExplainerSpec = {
  id: "ctx-curate",
  tag: "8절 · 고르기",
  question: "세 수단은 어떻게 다를까?",
  scenes: [
    {
      label: "지우기",
      title: "지우면 결과의 내용을 잃는다",
      subtitle: "40턴 창이 17,294",
      diagram: { nodes: [A("win", "40턴 창", "60,954", "accent"), E("clear", "결과 지우기", "17,294", "store")], edges: [{ from: "win", to: "clear" }], pulses: to("win", "clear"), highlight: ["clear"] },
      takeaway: "**결과 지우기**는 호출 기록을 남긴다",
      narration: "40턴 창에서 결과 지우기를 하면 17,294토큰이 된다. 호출 기록과 모델 출력은 남고 지운 결과의 내용을 잃는다.",
      mentions: ["40턴 창", "결과 지우기"],
    },
    {
      label: "요약",
      title: "요약으로 바꾸면 요약이 빠뜨린 것을 잃는다",
      subtitle: "3,954 또는 8,454",
      diagram: { nodes: [A("win", "40턴 창", "60,954", "accent"), E("clear", "결과 지우기", "17,294", "store"), D("sum", "요약본", "3,954", "store")], edges: [{ from: "win", to: "clear" }, { from: "win", to: "sum" }], pulses: to("win", "sum"), highlight: ["sum"] },
      takeaway: "**요약본**은 더 작지만 빠진 것이 생긴다",
      narration: "요약본으로 바꾼 창은 3,954토큰이고 최근 3턴 원문까지 두면 8,454토큰이다. 요약에 담은 사실만 남는다.",
      mentions: ["요약본"],
    },
    {
      label: "맡기기",
      title: "맡기면 주 창에는 요약 1,500만 온다",
      subtitle: "탐색 15,000은 하위 창",
      diagram: { nodes: [A("win", "40턴 창", "주 창", "accent"), E("clear", "결과 지우기", "17,294", "store"), D("sum", "요약본", "3,954", "store"), B("sub", "하위 창", "탐색 15,000", "store")], edges: [{ from: "win", to: "clear" }, { from: "win", to: "sum" }, { from: "win", to: "sub", dir: "both" }], pulses: to("sub", "win"), highlight: ["sub"] },
      takeaway: "**하위 창**의 탐색 과정은 주 창에 안 온다",
      narration: "탐색을 하위 창에 맡기면 15,000토큰의 과정은 거기 남고 주 창은 1,500토큰 요약만 받는다(가정).",
      mentions: ["하위 창", "주 창"],
    },
  ],
};

/** 본문 대응: big-window(9절). */
export const CONTEXT_BIG_WINDOW_SHORT: ShortExplainerSpec = {
  id: "ctx-bigwin",
  tag: "9절 · 큰 창",
  question: "창이 크면 안 덜어도 될까?",
  scenes: [
    {
      label: "넘침",
      title: "이 사례는 667번째 턴에야 넘친다",
      subtitle: "지금은 6%다",
      diagram: { nodes: [A("now", "40턴 창", "60,954"), B("big", "1M 토큰 창", "6%", "accent"), D("over", "넘침", "667번째 턴", "muted")], edges: [{ from: "now", to: "big" }, { from: "now", to: "over", dashed: true }], pulses: to("now", "big"), highlight: ["over"] },
      takeaway: "40턴에 덜 이유는 **넘침**이 아니다",
      narration: "40턴 창 60,954토큰은 1M 토큰 창의 6%라서 넘침은 667번째 턴에야 온다.",
      mentions: ["40턴 창", "1M 토큰 창", "넘침"],
    },
    {
      label: "회상",
      title: "토큰이 늘수록 회상이 떨어진다",
      subtitle: "수치는 문서에 없다",
      diagram: { nodes: [B("big", "1M 토큰 창", "길수록"), A("now", "40턴 창", "60,954"), E("recall", "회상 저하", "context rot", "warn")], edges: [{ from: "now", to: "big" }, { from: "big", to: "recall" }], pulses: to("big", "recall", "request"), highlight: ["recall"] },
      takeaway: "**회상 저하**는 창이 남아도 생긴다",
      narration: "문서는 토큰이 늘수록 정확도와 회상이 떨어지는 회상 저하를 context rot이라 부른다. 몇 토큰부터 얼마나인지는 주지 않는다.",
      mentions: ["회상 저하", "context rot"],
    },
    {
      label: "값",
      title: "값은 매 요청이 창 전체에 다시 낸다",
      subtitle: "한계 행동도 모델마다 다르다",
      diagram: { nodes: [A("now", "40턴 창", "매번 전부"), B("cost", "입력 합", "1,208,160", "warn"), E("model", "쓰는 모델", "다시 재 볼 것", "accent")], edges: [{ from: "now", to: "cost" }, { from: "cost", to: "model", dir: "none", dashed: true }], pulses: to("now", "cost"), highlight: ["cost", "model"] },
      takeaway: "**입력 합**과 **쓰는 모델**의 행동이 남은 이유다",
      narration: "40턴 창까지 캐시 없이 보낸 입력 합은 1,208,160토큰이다. 한계 근처의 행동은 쓰는 모델마다 달라 다시 재어 봐야 한다.",
      mentions: ["40턴 창", "입력 합", "쓰는 모델"],
    },
  ],
};
