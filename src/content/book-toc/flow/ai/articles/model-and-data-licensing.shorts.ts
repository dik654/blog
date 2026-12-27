// 장면 1 overview, 2 three, 3 model-output, 4 plan, 5 data, 6 api-terms, 7 privacy, 8 card, 9 sources, 10 prediction-questions
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/model-and-data-licensing. 14장 곁가지(더 읽기). 구체물은 소형 모델을 학습하려는 계획 한 장이 거치는 이용 조건이다. */
const ZOOM = { path: ["4권 만들기", "도메인 맞춤", "이용 조건"], origin: { x: 222, y: 99 } } as const;

const AT = {
  plan: [C[0], R[0]], model: [C[1], R[0]], out: [C[1], R[1]], data: [C[0], R[1]],
  pii: [C[0], R[2]], api: [C[1], R[2]], card: [C[0], R[3]], gap: [C[1], R[3]],
} as const;
type Id = keyof typeof AT;
type Box = readonly [id: Id, label: string, role: string];
const EDGES: readonly (readonly [Id, Id])[] = [["plan", "model"], ["plan", "data"], ["model", "out"], ["out", "api"], ["data", "pii"], ["pii", "card"], ["card", "gap"]];

function scene(label: string, title: string, subtitle: string, focus: Id, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = boxes.map(([id, l, role]) => ({ id, label: l, role, x: AT[id][0], y: AT[id][1], tone: id === focus ? "accent" : "base" }));
  const has = new Set(boxes.map((b) => b[0]));
  const edges = EDGES.filter(([a, b]) => has.has(a) && has.has(b)).map(([from, to]) => ({ from, to }));
  return { label, title, subtitle, diagram: { nodes, edges, zoom: ZOOM, highlight: [focus] }, takeaway, narration, mentions };
}

const PLAN: Box = ["plan", "학습 계획", "소형 모델"];
const MODEL: Box = ["model", "모델", "LICENSE 파일"];
const DATA: Box = ["data", "자료", "비상업 꼬리표"];
const OUT: Box = ["out", "출력", "큰 모델의 답"];
const PII: Box = ["pii", "개인정보", "세 요건"];
const API: Box = ["api", "서비스 약관", "세 곳 대조"];
const CARD: Box = ["card", "데이터 카드", "terms 칸"];
const TAGS: Box = ["data", "자료", "꼬리표 여섯"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-lic-art",
  tag: "14장 더 읽기",
  question: "조건은 어디에 붙나?",
  scenes: [
    scene("걸림", "허용형 모델인데 자료에서 걸렸다", "1절 · 가상 사례", "data", [PLAN, DATA], "**자료**의 비상업 꼬리표가 계획을 막는다", "Apache-2.0 모델로 세운 학습 계획이 자료의 비상업 꼬리표에서 걸린다.", ["학습 계획", "자료"]),
    scene("세 곳", "열 문서는 곳마다 다르다", "2절 · 확인할 자리", "out", [PLAN, DATA, MODEL, OUT], "**모델**, **출력**, 자료를 따로 연다", "학습 계획은 모델의 LICENSE, 큰 모델의 답인 출력, 자료를 각각 열어 확인한다.", ["모델", "출력"]),
    scene("다섯 원문", "같은 질문 셋으로 다섯 원문을 읽는다", "3절 · 경쟁·파생·이름", "model", [PLAN, DATA, ["model", "모델", "다섯 원문"], OUT], "**다섯 원문**의 답은 서로 다르다", "모델 다섯 원문을 열어 출력 학습에 경쟁 금지, 파생 정의, 이름 의무가 있는지 읽는다.", ["다섯 원문"]),
    scene("두 계획", "안에서 쓰기와 배포하기는 다르다", "4절 · 조항이 갈린다", "plan", [["plan", "학습 계획", "안 / 배포"], DATA, ["model", "모델", "다섯 원문"], OUT], "**안 / 배포**에 따라 걸리는 조항이 바뀐다", "학습 계획을 안 / 배포 두 갈래로 나누면 Llama 4의 이름 조건은 배포할 때만 걸린다.", ["안 / 배포"]),
    scene("꼬리표", "꼬리표는 올린 사람이 적은 값", "5절 · 여섯 개 조회", "data", [["plan", "학습 계획", "안 / 배포"], TAGS, ["model", "모델", "다섯 원문"], OUT], "**꼬리표 여섯** 개를 조회해 읽는다", "자료의 꼬리표 여섯 개를 조회해 보면 BY, SA, ND, NC가 섞여 있고 원 출처는 따로 봐야 한다.", ["꼬리표 여섯"]),
    scene("약관", "서비스형 API는 약관이 기준", "6절 · 원문 HTML 대조", "api", [["plan", "학습 계획", "안 / 배포"], TAGS, ["model", "모델", "다섯 원문"], OUT, API], "**서비스 약관**은 세 곳이 겨냥하는 대상이 다르다", "출력이 서비스형 API에서 오면 서비스 약관이 기준이고 OpenAI, Anthropic, Google 세 곳 대조를 했다.", ["서비스 약관", "세 곳 대조"]),
    scene("개인정보", "사람의 정보에는 근거가 필요하다", "7절 · 2024 브리핑", "pii", [["plan", "학습 계획", "안 / 배포"], TAGS, ["model", "모델", "다섯 원문"], OUT, API, PII], "**개인정보**는 정당한 이익의 세 요건을 따진다", "자료에 개인정보가 있으면 목적, 필요, 형량의 세 요건을 따지고 안전조치를 고른다.", ["개인정보", "세 요건"]),
    scene("카드", "읽은 것을 카드 한 장에", "8절 · 가상 서식", "card", [["plan", "학습 계획", "안 / 배포"], TAGS, ["model", "모델", "다섯 원문"], OUT, API, PII, CARD], "**데이터 카드**의 terms 칸에 남긴다", "읽은 조항과 판과 날짜를 데이터 카드의 terms 칸에 한 장으로 모은다.", ["데이터 카드", "terms 칸"]),
  ],
};
