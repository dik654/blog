// 장면 1 problem, 장면 2 taxonomy, 장면 3 protocol, 장면 4 load, 장면 5 reproducibility
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/serving-benchmark-methodology(2권 4부 44.2). 장 층(chapter:operate-serving)의 "부하 측정" 칸을 확대한 그림이다.
 * 무대 틀: 주인공 "요청 하나"(분홍 원)는 C0·R0에 있고, 첫 장면은 칸 이름 "부하 측정"(C0·R1)에서 시작한다.
 * 나머지 상자는 오른쪽 둘째·셋째 줄 → 왼쪽 → 넷째 줄 길을 따라 놓인다. 숫자는 모두 글의 값(설명용 가정)이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "서빙 운영", "부하 측정"], origin: { x: 222, y: 89 } } as const;

type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const Q = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");
const load = (role: string, tone: Tone = "muted") => N("load", "부하 측정", role, C[0], R[1], tone);
const cond = (label: string, role: string) => N("cond", label, role, C[1], R[1]);
const scope = N("scope", "측정 범위", "클라이언트→답", C[1], R[2]);
const warm = N("warm", "준비 표본", "6.8초 따로", C[0], R[2]);
const steady = N("steady", "정상 구간", "평균 0.814초", C[0], R[3]);

const e = {
  reqLoad: { from: "req", to: "load" },
  loadCond: { from: "load", to: "cond" },
  condScope: { from: "cond", to: "scope" },
  scopeWarm: { from: "scope", to: "warm" },
  warmSteady: { from: "warm", to: "steady" },
  steadyRate: { from: "steady", to: "rate" },
  condBase: { from: "cond", to: "base" },
} as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-serving-bench",
  tag: "44.2 부하 측정",
  question: "요청이 얼마나 몰리면 응답 시간이 급격히 늘어날까?",
  scenes: [
    {
      label: "조건",
      title: "같은 서버도 조건이 다르면 숫자가 다르다",
      subtitle: "1절 · 비교할 수 없는 이유",
      diagram: {
        nodes: [Q("답 기다림"), load("어디서 꺾이나", "accent"), cond("실행 조건", "길이·도착률")],
        edges: [e.reqLoad, e.loadCond],
        pulses: [{ ...e.loadCond, kind: "request" }],
        zoom: ZOOM,
        highlight: ["load", "cond"],
      },
      takeaway: "**부하 측정**은 **실행 조건**부터 고정한다",
      narration: "요청 하나를 같은 서버에 보내도 길이와 도착률, 준비 여부, 센 구간이 다르면 처리량과 꼬리 지연이 달라진다. 그래서 부하 측정은 실행 조건부터 정한다.",
      mentions: ["요청 하나", "부하 측정", "실행 조건"],
    },
    {
      label: "범위",
      title: "어디서 어디까지 재고 무엇을 넣나",
      subtitle: "2절 · 경계와 입력 분포",
      diagram: {
        nodes: [Q("HTTP로 보냄"), load("어디서 꺾이나"), cond("입력 분포", "고정 vs 실제"), scope],
        edges: [e.reqLoad, e.loadCond, e.condScope],
        pulses: [{ ...e.condScope, kind: "request" }],
        zoom: ZOOM,
        highlight: ["scope"],
      },
      takeaway: "**측정 범위**와 **입력 분포**를 먼저 정한다",
      narration: "여기서는 클라이언트가 요청 하나를 보낸 순간부터 답을 받을 때까지 잰다. 두 결과를 비교하려면 측정 범위와 입력 분포부터 맞춘다.",
      mentions: ["요청 하나", "측정 범위", "입력 분포"],
    },
    {
      label: "구간",
      title: "첫 요청은 빼고 평평한 구간만 센다",
      subtitle: "3절 · 준비와 정상 상태",
      diagram: {
        nodes: [Q("창 안의 표본"), load("어디서 꺾이나"), cond("입력 분포", "고정 vs 실제"), scope, warm, steady],
        edges: [e.reqLoad, e.loadCond, e.condScope, e.scopeWarm, e.warmSteady],
        pulses: [{ ...e.warmSteady, kind: "request" }],
        zoom: ZOOM,
        highlight: ["warm", "steady"],
      },
      takeaway: "**준비 표본**을 빼고 **정상 구간**을 되풀이해 잰다",
      narration: "요청 하나가 처음이라면 6.8초가 걸리는 식이라 준비 표본으로 따로 적는다. 정상 구간은 5회 재어 평균 0.814초처럼 흔들림과 함께 남긴다.",
      mentions: ["요청 하나", "준비 표본", "정상 구간"],
    },
    {
      label: "도착률",
      title: "도착률이 높아지면 평균 체류 시간이 가파르게 늘어난다",
      subtitle: "4절 · 포화점과 곡선",
      diagram: {
        nodes: [Q("대기와 처리"), load("0.5→2.0초", "accent"), cond("입력 분포", "고정 vs 실제"), scope, warm, steady, N("rate", "도착률", "8→9.5/s", C[1], R[3], "accent")],
        edges: [e.reqLoad, e.loadCond, e.condScope, e.scopeWarm, e.warmSteady, e.steadyRate],
        pulses: [{ ...e.steadyRate, kind: "request" }],
        zoom: ZOOM,
        highlight: ["rate", "load"],
      },
      takeaway: "**도착률**이 초당 8건에서 9.5건으로 오르면 평균 체류 시간은 **0.5→2.0초**로 늘어난다",
      narration: "서버 한 대가 초당 10건을 처리하는 단순한 모형을 보자. 요청 하나가 대기와 처리에 쓰는 시간을 합치면 도착률이 초당 8건일 때 평균 0.5초, 9.5건일 때 평균 2.0초다. 실제 서비스에서는 도착률을 차례로 높여 가며 잰다.",
      mentions: ["도착률", "0.5→2.0초", "요청 하나"],
    },
    {
      label: "기준",
      title: "조건과 결과를 한 묶음으로 남긴다",
      subtitle: "5절 · 다시 나오는 숫자",
      diagram: {
        nodes: [Q("같은 순서"), load("0.5→2.0초"), cond("입력 분포", "고정 vs 실제"), scope, warm, steady, N("rate", "도착률", "8→9.5/s", C[1], R[3]), N("base", "기준 결과", "λ_max·조건", C[1], R[0], "store")],
        edges: [e.reqLoad, e.loadCond, e.condScope, e.scopeWarm, e.warmSteady, e.steadyRate, e.condBase],
        pulses: [{ ...e.condBase, kind: "payload" }],
        zoom: ZOOM,
        highlight: ["base"],
      },
      takeaway: "**기준 결과**의 λ_max가 지연 목표 안의 처리량이다",
      narration: "약속한 지연을 지킨 마지막 도착률 λ_max를 조건과 함께 기준 결과로 저장한다. 다음 글은 이 처리량으로 GPU 수를 계산한다.",
      mentions: ["기준 결과", "λ_max"],
    },
  ],
};
