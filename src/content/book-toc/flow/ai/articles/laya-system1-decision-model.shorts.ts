import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 sequence, 장면 5 why-markers, 장면 6 names, 장면 7 trace,
// 장면 8 model-source, 장면 9 rlcd, 장면 10 calibration, 장면 11 router, 장면 12 benchmarks, 장면 13 boundary, 장면 14 review
/** 글 머리 큰 그림: ai/laya-system1-decision-model(4권 13장 사례). 장 그림의 칸 "게이트웨이"에서 갈라진다. 구체물은 청구 문의 하나다. */
const ZOOM: ShortZoom = { path: ["4권 만들기", "호출 운영", "게이트웨이", "Laya"], origin: { x: 222, y: 25 } };
const POS = { a: [0, 0], b: [1, 0], c: [0, 1], d: [1, 1], e: [0, 2], f: [1, 2], g: [0, 3], h: [1, 3] } as const;

/** 상자 "자리|이름|역할|색", 선 "from>to" 또는 "from>to:라벨"(점선은 "from~to"). 마지막 선에 점이 흐른다. */
function s(label: string, title: string, subtitle: string, boxes: readonly string[], links: readonly string[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = boxes.map((box) => {
    const [key, name, role, tone] = box.split("|");
    const [col, row] = POS[key as keyof typeof POS];
    return { id: key, label: name, role, x: C[col], y: R[row], tone: (tone ?? "base") as ShortNode["tone"] };
  });
  const edges = links.map((link) => {
    const [pair, text] = link.split(":");
    const [from, to] = pair.split(/[>~]/);
    return { from, to, label: text, dashed: pair.includes("~") };
  });
  const last = edges[edges.length - 1];
  const diagram = { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: last ? [last.to] : [] };
  return { label, title, subtitle, diagram: ZOOM ? { ...diagram, zoom: ZOOM } : diagram, takeaway, narration, mentions };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-laya",
  tag: "13장 사례",
  question: "글 없이 답하려면?",
  scenes: [
    s("전체", "문의 하나가 확률 답이 되어 나온다", "1절 · 전체 경로", ["a|문의 하나|청구·해지|accent", "b|게이트웨이|13.1 호출 칸|muted", "c|Laya|생성 없이 판단|accent", "d|확률 답|보정 필요|accent"], ["b~a:곁", "a>c", "c>d"], "**Laya**는 글 대신 **확률 답**을 낸다", "게이트웨이 곁에서 문의 하나를 Laya에 넣으면 글을 쓰지 않고 확률 답이 나온다.", ["게이트웨이", "문의 하나", "Laya", "확률 답"]),
    s("질문과 답", "상태와 질문을 넣고 확률을 받는다", "2절 · choice·score·noul", ["a|문의 하나|청구·해지", "b|게이트웨이|13.1 호출 칸|muted", "c|질문 묶음|세 유형|accent", "d|확률 답|유형마다|accent"], ["a>c", "c>d"], "**질문 묶음**의 유형이 **확률 답**의 모양이다", "문의 하나에 choice·score·noul 질문 묶음을 붙이면 유형마다 정해진 확률 답이 나온다.", ["문의 하나", "질문 묶음", "확률 답"]),
    s("세 질문", "부서·급함·해지 여부를 묻는다", "3절 · 작은 사례", ["a|문의 하나|청구·해지", "b|게이트웨이|13.1 호출 칸|muted", "c|department|billing .916|accent", "e|urgency|1.84|accent", "f|churn_risk|0.73|accent"], ["a>c", "c~e", "e~f"], "**department**, **urgency**, **churn_risk**", "문의 하나에 department, urgency, churn_risk를 물으면 billing 0.916, 1.84, 0.73으로 답한다고 가정한다.", ["문의 하나", "department", "urgency", "churn_risk"]),
    s("시퀀스", "질문마다 한 줄로 이어 붙인다", "4절 · token 예산", ["a|문의 하나|청구·해지", "b|게이트웨이|13.1 호출 칸|muted", "c|입력 세 줄|질문마다 하나|accent", "d|[MASK]|선택지마다|accent", "f|상태 글|남는 자리"], ["a>c", "c>d", "d>f"], "**입력 세 줄**에 **[MASK]**와 **상태 글**", "문의 하나는 입력 세 줄이 되고, 줄마다 선택지 앞 [MASK] 뒤로 상태 글이 남는 자리만큼 붙는다.", ["문의 하나", "입력 세 줄", "[MASK]", "상태 글"]),
    s("marker", "[MASK] 자리에서 점수를 읽는다", "5절 · 고정 head와 비교", ["a|[MASK]|선택지마다|accent", "b|게이트웨이|13.1 호출 칸|muted", "c|같은 scorer|점수 하나씩|accent", "d|softmax|질문 안에서|accent"], ["a>c", "c>d"], "**같은 scorer** 뒤에 **softmax**한다", "선택지마다 둔 [MASK] 자리를 같은 scorer에 통과시키고 질문 안에서만 softmax한다.", ["[MASK]", "같은 scorer", "softmax"]),
    s("이름", "marker와 decision head라 부른다", "6절 · 이름과 범위", ["a|marker|점수 자리", "b|게이트웨이|13.1 호출 칸|muted", "c|decision head|2층과 scorer|accent", "d|encoder|언어별 둘|accent"], ["d>c", "a>c"], "**decision head**가 **marker**를 채점한다", "encoder 위에 얹은 decision head가 marker의 점수를 낸다.", ["encoder", "decision head", "marker"]),
    s("한 요청", "Router가 고른 뒤 한 번에 계산한다", "7절 · 한 요청의 내부", ["a|문의 하나|청구·해지", "b|게이트웨이|13.1 호출 칸|muted", "c|Router|checkpoint|accent", "d|forward|세 줄 한 번", "f|temperature|칸마다 나눔|accent", "e|답|1.84 등|accent"], ["a>c", "c>d", "d>f", "f>e"], "**Router**, **forward**, **temperature**, 답", "문의 하나를 Router가 checkpoint로 보내고, forward 한 번 뒤 temperature로 나눠 답을 만든다.", ["문의 하나", "Router", "forward", "temperature"]),
    s("구조", "크기는 거의 encoder의 몫이다", "8절 · parameter", ["a|encoder|395M|accent", "b|게이트웨이|13.1 호출 칸|muted", "c|decision head|약 26.5M|accent", "d|전체|약 421M|accent"], ["a>c", "c>d"], "**encoder**에 **decision head**를 더한다", "encoder 395M에 decision head 약 26.5M을 더하면 전체 약 421M이 된다.", ["encoder", "decision head", "전체"]),
    s("학습", "정직한 확률이 가장 큰 점수를 받는다", "9절 · RLCD", ["a|정답|yes", "b|게이트웨이|13.1 호출 칸|muted", "c|proper 보상|log+구면|accent", "d|표본 비교|평균보다|accent", "f|logit 이동|정답 쪽|accent"], ["a>c", "c>d", "d>f"], "**proper 보상**으로 **logit 이동**을 정한다", "proper 보상을 매긴 표본 비교에서 평균보다 나은 쪽으로 logit 이동을 한다.", ["proper 보상", "표본 비교", "logit 이동"]),
    s("보정", "두 로짓의 차이를 온도 T로 나눈다", "10절 · 확률 보정", ["a|문의 하나|청구·해지", "b|게이트웨이|13.1 호출 칸|muted", "c|보정 전|0.881|warn", "d|T≈1.9834|로짓 차이÷T|accent", "f|보정 후|0.733|accent"], ["c>d", "d>f"], "**보정 후** 확률은 0.733이다", "문의 하나에서 예와 아니요의 로짓 차이는 2.0이다. 이를 온도 T≈1.9834로 나눈 뒤 시그모이드를 적용하면 예의 확률이 보정 전 0.881에서 보정 후 0.733으로 내려간다.", ["문의 하나", "보정 전", "T≈1.9834", "보정 후"]),
    s("고르기", "언어를 보고 checkpoint를 고른다", "11절 · Router", ["a|문의 하나|청구·해지", "b|게이트웨이|13.1 호출 칸|muted", "c|Router|forward 전|accent", "d|English|영어 라틴|accent", "f|multilingual|그 밖|accent"], ["a>c", "c>d", "d~f"], "**Router**가 **English**와 **multilingual**을 가른다", "문의 하나가 영어 라틴 문자면 Router가 English로, 그 밖에는 multilingual로 보낸다.", ["문의 하나", "Router", "English", "multilingual"]),
    s("성능", "기본 checkpoint는 기준선에 못 미친다", "12절 · 성능 경계", ["a|기본 모델|0.362|warn", "b|게이트웨이|13.1 호출 칸|muted", "c|다수 class|0.461", "d|미세조정|0.766|accent"], ["a~c", "c~d"], "**기본 모델**은 **다수 class**보다 낮다", "typed-decisions에서 기본 모델 0.362는 다수 class 0.461보다 낮고, 0.766은 미세조정한 값이다.", ["기본 모델", "다수 class", "미세조정"]),
    s("쓰임", "확률과 업무 행동은 따로 정한다", "13절 · 쓰임과 한계", ["a|문의 하나|청구·해지", "b|게이트웨이|13.1 호출 칸|muted", "c|확률 답|모델 출력", "d|업무 정책|오류 비용|accent", "e|자동 처리|문턱 넘음", "f|사람·모델|그 밖|accent"], ["c>d", "d>e", "d>f"], "**업무 정책**이 **확률 답**의 행선지를 정한다", "문의 하나의 확률 답은 업무 정책을 거쳐 자동 처리하거나 사람·모델에게 넘긴다.", ["문의 하나", "확률 답", "업무 정책", "자동 처리", "사람·모델"]),
    s("확인", "선택지·보상·문턱을 되짚는다", "14절 · 확인 질문", ["a|문의 하나|청구·해지", "b|게이트웨이|13.1 호출 칸|muted", "c|선택지 추가|sales|accent", "d|0.8 보고|점수는?|accent", "f|0.9 문턱|15개일 때|warn"], ["a>c", "c~d", "d~f"], "**선택지 추가**, **0.8 보고**, **0.9 문턱**", "문의 하나에 선택지 추가를 해 보고, 0.8 보고의 점수와 0.9 문턱의 위험을 따져 본다.", ["문의 하나", "선택지 추가", "0.8 보고", "0.9 문턱"]),
  ],
};
