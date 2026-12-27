import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/laya-system1-decision-model의 절 머리 흐름 그림. 값과 조건은 각 절 본문의 것이다(가정 표시 포함). */
const ZOOM = undefined;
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

export const LAYA_BLACKBOX: ShortExplainerSpec = {
  id: "laya-black-box",
  tag: "2절 질문과 답",
  question: "무엇이 들어가고 나오나?",
  scenes: [
    s("입력", "판단할 상태와 질문 묶음이 들어간다", "상태는 글·이메일·JSON", ["a|상태|글·JSON|accent", "b|질문 묶음|유형이 있음|accent", "c|choice|선택지 하나", "f|답|질문마다"], ["b>f", "a~b"], "입력은 **상태**와 **질문 묶음** 둘이다", "판단할 대상인 상태와 유형이 붙은 질문 묶음, 이 둘이 들어간다.", ["상태", "질문 묶음"]),
    s("세 유형", "choice·score·noul이 답을 정한다", "선택지·순서·예아니오", ["a|상태|글·JSON", "b|질문 묶음|유형이 있음", "c|choice|선택지 하나|accent", "f|답|질문마다", "d|score|순서 단계|accent", "e|noul|예·아니오|accent"], ["b>d", "c~d", "a~c", "c>e"], "**choice**, **score**, **noul** 세 가지다", "choice는 선택지 하나를, score는 순서 단계 중 어디쯤인지를, noul은 예·아니오를 묻는다.", ["choice", "score", "noul"]),
    s("출력", "질문마다 확률이 한 번에 나온다", "파싱할 문자열이 없다", ["a|상태|글·JSON", "b|질문 묶음|유형이 있음", "c|모델|forward 1번|accent", "e|확률|질문마다|accent"], ["a>c", "b~c", "c>e"], "**모델**은 글 대신 **확률**을 돌려준다", "모델이 forward 한 번으로 모든 질문에 확률을 돌려주고, 글을 만들지 않는다.", ["모델", "확률"]),
  ],
};

export const LAYA_CASE: ShortExplainerSpec = {
  id: "laya-small-case",
  tag: "3절 작은 사례",
  question: "셋을 어떻게 묻나?",
  scenes: [
    s("부서", "department는 세 곳 중 하나를 고른다", "값은 설명용 가정", ["a|문의 하나|청구·해지", "c|department|choice 3|accent", "d|billing|0.916|accent"], ["a>c", "c>d"], "**department**의 답은 **billing** 0.916", "문의 하나를 어느 부서로 보낼지 department가 세 선택지 중에서 묻고, billing을 0.916으로 둔다.", ["문의 하나", "department", "billing"]),
    s("급함", "urgency는 단계의 기대값으로 답한다", "0.04·0.08·0.88", ["a|문의 하나|청구·해지", "c|urgency|score 3|accent", "d|기대값|1.84|accent"], ["a>c", "c>d"], "**urgency**는 **기대값** 1.84를 낸다", "urgency는 세 단계 확률 0.04·0.08·0.88의 단계 번호 기대값 0.08 + 2 × 0.88 = 1.84를 답한다.", ["urgency", "기대값"]),
    s("해지", "churn_risk는 예일 확률이다", "noul 질문", ["a|문의 하나|청구·해지", "c|churn_risk|noul|accent", "d|예일 확률|0.73|accent"], ["a>c", "c>d"], "**churn_risk**의 **예일 확률**은 0.73", "churn_risk는 해지하겠다고 말했는지를 묻고 예일 확률 0.73을 낸다고 둔다.", ["churn_risk", "예일 확률"]),
  ],
};

export const LAYA_MARKERS: ShortExplainerSpec = {
  id: "laya-why-markers",
  tag: "5절 Marker 방식",
  question: "선택지를 늘리려면?",
  scenes: [
    s("고정 head", "BERT 분류 head는 출력 칸이 고정이다", "sales를 더하면 다시 학습", ["a|class 3칸|고정 head|warn", "c|sales 추가|head 교체|warn", "d|다시 학습|필요함|warn"], ["a>c", "c>d"], "**고정 head**는 **다시 학습**이 필요하다", "세 칸으로 학습한 고정 head에 sales 추가를 하려면 head를 바꾸고 다시 학습해야 한다.", ["고정 head", "sales 추가", "다시 학습"]),
    s("marker", "Laya는 선택지를 입력으로 넣는다", "선택지마다 [MASK] 하나", ["a|선택지 글|입력에 포함", "c|[MASK]|선택지마다|accent", "d|같은 scorer|점수 하나씩|accent"], ["a>c", "c>d"], "**[MASK]**마다 **같은 scorer**가 점수를 낸다", "선택지 글을 입력에 넣고 [MASK] 자리의 hidden을 같은 scorer에 통과시킨다.", ["선택지 글", "[MASK]", "같은 scorer"]),
    s("늘리기", "선택지 글 하나를 더하면 된다", "softmax는 그 질문 안에서", ["a|선택지 글|+ sales|accent", "c|[MASK]|하나 늘어남|accent", "d|softmax|그 질문끼리|accent"], ["a>c", "c>d"], "**선택지 글** 하나로 출력 칸이 는다", "선택지 글 하나를 더하면 [MASK]가 하나 늘고 softmax는 그 질문끼리 한다.", ["선택지 글", "[MASK]", "softmax"]),
  ],
};

export const LAYA_NAMES: ShortExplainerSpec = {
  id: "laya-names",
  tag: "6절 이름과 범위",
  question: "부르는 이름은?",
  scenes: [
    s("marker", "점수를 읽는 [MASK]의 이름", "option marker", ["a|[MASK]|점수 자리", "c|marker|option marker|accent"], ["a>c"], "**[MASK]**를 **marker**라 부른다", "선택지마다 점수를 읽는 [MASK] 자리를 카드는 marker, 곧 option marker라 부른다.", ["[MASK]", "marker"]),
    s("head", "encoder 위에 2층과 scorer를 얹는다", "decision head", ["a|encoder|언어별|accent", "c|2층 + scorer|transformer|accent", "d|decision head|점수를 냄|accent"], ["a>c", "c>d"], "**decision head**는 **encoder** 위에 있다", "encoder 위의 transformer 2층 + scorer를 decision head라 부르고, English는 ModernBERT-large, multilingual은 mmBERT-base다.", ["encoder", "decision head", "2층 + scorer"]),
    s("typed", "세 유형을 typed question이라 한다", "System 1은 비유일 뿐", ["a|choice 등|세 유형", "c|typed question|질문 단위|accent", "d|System 1|비유|muted"], ["a>c", "c~d"], "**typed question**이 질문의 단위다", "choice 등 세 유형을 typed question이라 부르고, System 1이라는 비유는 메커니즘의 근거로 삼지 않는다.", ["choice 등", "typed question", "System 1"]),
  ],
};

export const LAYA_TRACE: ShortExplainerSpec = {
  id: "laya-trace",
  tag: "7절 한 요청",
  question: "안에서 무엇이 도나?",
  scenes: [
    s("고르기", "Router가 checkpoint부터 정한다", "영어면 English", ["a|요청|문의+질문 셋", "c|Router|checkpoint|accent", "d|세 줄|입력 구성|accent"], ["a>c", "c>d"], "**Router** 다음에 **세 줄**을 만든다", "요청이 오면 Router가 checkpoint를 정하고 질문 셋을 세 줄로 만든다.", ["요청", "Router", "세 줄"]),
    s("점수", "marker끼리 softmax해 점수를 낸다", "T는 칸마다 다르다", ["a|marker hidden|위치별", "c|scorer|점수|accent", "d|temperature|1.760·1.983|accent", "e|softmax|질문 안|accent"], ["a>c", "c>d", "d>e"], "**temperature**로 나눠 **softmax**한다", "marker hidden을 scorer가 채점하고, temperature로 나눈 뒤 질문 안에서 softmax한다. department는 1.760, churn_risk는 1.983이다.", ["marker hidden", "scorer", "temperature", "softmax"]),
    s("답", "유형별 답과 확신 두 가지가 붙는다", "둘을 섞어 쓰지 않는다", ["a|유형별 답|urgency 1.84|accent", "c|answer_conf|최대 확률|accent", "d|confidence|엔트로피 값"], ["a>c", "c~d"], "**유형별 답**에 확신 두 가지가 붙는다", "유형별 답에는 최대 확률인 answer_conf와 엔트로피로 잰 confidence가 붙고, 보정은 앞쪽만 맞춘다.", ["유형별 답", "answer_conf", "confidence"]),
    s("후보", "업무 후보와 토큰 후보는 다르다", "두 후보만 재정규화하면 0.667", ["a|업무 후보|0.6·0.3·0.1|accent", "c|상위 둘|0.6÷0.9|accent", "d|top_k|토큰 후보|muted"], ["a>c", "c~d"], "**업무 후보**는 **top_k**와 다른 대상이다", "업무 후보 0.6·0.3·0.1에서 상위 둘만 다시 나누면 0.6÷0.9가 되고, top_k는 토큰 후보를 제한할 뿐이다.", ["업무 후보", "상위 둘", "top_k"]),
  ],
};

export const LAYA_MODEL: ShortExplainerSpec = {
  id: "laya-model",
  tag: "8절 모델 구조",
  question: "421M은 어디서 오나?",
  scenes: [
    s("encoder", "크기의 대부분은 encoder다", "hidden 1024", ["a|encoder|395M|accent", "c|2층 head|marker 채점|accent"], ["a>c"], "**encoder** 위에 **2층 head**를 얹는다", "ModernBERT-large encoder 395M 위에 2층 head를 얹는다.", ["encoder", "2층 head"]),
    s("한 층", "attention과 feed-forward를 센다", "4.2M + 8.4M + 그 밖", ["a|attention|약 4.2M|accent", "b|feed-forward|약 8.4M|accent", "c|한 층|약 12.6M|accent"], ["a>c", "b~a"], "**한 층**은 약 12.6M이다", "attention 약 4.2M과 feed-forward 약 8.4M에 bias·norm을 더하면 한 층 약 12.6M이다.", ["attention", "feed-forward", "한 층"]),
    s("합", "두 층과 scorer를 더하면 맞는다", "395M + 26.5M", ["a|encoder|395M", "b|head 합|약 26.5M|accent", "c|전체|약 421M|accent"], ["a>c", "b>a"], "**head 합**을 더해 **전체** 421M", "두 층과 scorer의 head 합 약 26.5M을 encoder에 더하면 전체 약 421M이다.", ["encoder", "head 합", "전체"]),
  ],
};

export const LAYA_RLCD: ShortExplainerSpec = {
  id: "laya-rlcd",
  tag: "9절 학습 보상",
  question: "정직하게 말할까?",
  scenes: [
    s("문제", "맞히면 1점이면 확률이 무의미하다", "0.6이든 0.99든 같은 점수", ["a|정답 1점|improper|warn", "c|0.6 = 0.99|같은 점수|warn"], ["a>c"], "**정답 1점**은 확률을 가리지 않는다", "정답 1점 보상은 0.6 = 0.99처럼 같은 점수를 줘서 정직하게 낼 이유가 없다.", ["정답 1점", "0.6 = 0.99"]),
    s("보상", "log와 구면 점수를 더한다", "순서형은 RPS를 뺀다", ["a|보고 분포|q", "c|log + 구면|proper|accent", "d|RPS 차감|score 유형|accent"], ["a>c", "c>d"], "**log + 구면**은 참 확률에서 최대다", "보고 분포에 log + 구면 보상을 매기고 score 유형은 RPS 차감을 한다.", ["보고 분포", "log + 구면", "RPS 차감"]),
    s("표본", "noise를 더해 평균보다 나은 쪽을 본다", "코드 기본 표본 4개", ["a|logit|noise 더함", "c|표본 4개|보상 매김|accent", "d|advantage|평균과 비교|accent", "e|logit 이동|좋은 쪽|accent"], ["a>c", "c>d", "d>e"], "**advantage**가 **logit 이동**을 정한다", "logit에 noise를 더한 표본 4개의 보상을 평균과 견준 advantage로 logit 이동을 한다.", ["logit", "advantage", "logit 이동"]),
    s("한계", "soft CE만 쓸 때보다 낫지 않았다", "typed-decisions (#741)", ["a|정책 경사|추가 항", "c|soft CE|proper 목표|accent", "d|이득 없음|#741|warn"], ["a~c", "c>d"], "**soft CE** 대비 **이득 없음**이라 적는다", "train.py 머리말은 정책 경사를 더해도 soft CE만 쓸 때보다 이득 없음이라 적는다.", ["정책 경사", "soft CE", "이득 없음"]),
  ],
};

export const LAYA_BENCH: ShortExplainerSpec = {
  id: "laya-benchmarks",
  tag: "12절 성능 경계",
  question: "정확도는 어느 정도?",
  scenes: [
    s("기본", "기본 checkpoint는 다수 class 아래다", "2,000개 결정", ["a|English|0.362|warn", "b|multilingual|0.3515|warn", "c|다수 class|0.461"], ["a>c", "b~a"], "**English**와 **multilingual** 모두 낮다", "typed-decisions에서 English 0.362, multilingual 0.3515로 다수 class 0.461에 못 미친다.", ["English", "multilingual", "다수 class"]),
    s("제3자", "선택지 77개에서는 뒤집힌다", "제작사가 직접 잰 값이 아니다", ["a|AG News|.950 vs .910|accent", "c|Banking77|.425 vs .870|warn", "d|선택지 77개|이름 3 token"], ["a~c", "d>c"], "**Banking77**에서는 크게 뒤진다", "제3자 표에서 AG News는 앞서지만 선택지 77개인 Banking77은 크게 뒤진다.", ["AG News", "Banking77", "선택지 77개"]),
    s("외부", "선택지 순서를 뒤집으면 답이 바뀐다", "11개 decision point", ["a|순서 뒤집기|답 30% 변화|warn", "c|유사 후보 많음|크게 약해짐|warn", "d|zero-shot|routing 우연|warn"], ["a~c", "c~d"], "**순서 뒤집기**에 답의 30%가 바뀐다", "외부 paired evaluation에서 순서 뒤집기는 답의 30%를 바꿨고, 유사 후보 많음에서 약해졌으며, zero-shot routing은 우연 수준을 넘지 못했다.", ["순서 뒤집기", "유사 후보 많음", "zero-shot"]),
    s("재순위", "학습 목적이 다르면 따로 견준다", "조건이 다른 연구들", ["a|판단용 학습|같은 Qwen", "c|재순위화 학습|0.6B~9B 우위|accent", "d|실제 선택|질의·후보 고정|accent"], ["a~c", "c>d"], "**재순위화 학습**은 따로 확인한다", "같은 Qwen에서 판단용 학습보다 재순위화 학습이 0.6B~9B에서 앞섰다. 실제 선택은 질의와 후보를 고정해 잰다.", ["판단용 학습", "재순위화 학습", "실제 선택"]),
  ],
};

export const LAYA_BOUNDARY: ShortExplainerSpec = {
  id: "laya-boundary",
  tag: "13절 쓰임과 한계",
  question: "어디까지 맡기나?",
  scenes: [
    s("맞는 자리", "답의 모양이 정해진 반복 판단이다", "부서 나누기·거르기", ["a|반복 판단|부서·위험 문구|accent", "c|Laya|확률 분포|accent"], ["a>c"], "**반복 판단**에 **Laya**가 맞는다", "문의를 부서로 나누는 반복 판단처럼 확률 분포가 먼저 필요한 곳에 Laya가 맞는다.", ["반복 판단", "Laya"]),
    s("행동", "확률과 업무 행동은 같지 않다", "오류 비용과 검증 자료", ["a|확률|모델 출력", "c|업무 정책|문턱·위임|accent", "d|자동 처리|확실한 구간", "e|사람·모델|나머지|accent"], ["a>c", "c>d", "d~e"], "**업무 정책**이 문턱과 위임을 정한다", "확률을 받은 뒤 업무 정책이 자동 처리와 사람·모델 위임을 오류 비용과 검증 자료로 정한다.", ["확률", "업무 정책", "자동 처리", "사람·모델"]),
    s("밖", "긴 설명과 긴 문서는 조심한다", "창 밖은 잘린다", ["a|긴 설명|근거·추론|warn", "b|긴 문서|창 밖 잘림|warn", "c|predict_long|보정 안 됨|warn"], ["b~a", "a~c"], "**긴 설명**은 이 모델의 일이 아니다", "긴 설명과 근거 인용은 맡기지 않는다. 긴 문서를 훑는 predict_long의 값은 문서 전체에 다시 보정한 값이 아니다.", ["긴 설명", "긴 문서", "predict_long"]),
  ],
};

export const LAYA_REVIEW: ShortExplainerSpec = {
  id: "laya-review",
  tag: "14절 확인 질문",
  question: "답할 수 있을까?",
  scenes: [
    s("선택지", "sales를 더하면 무엇을 바꾸나", "5절을 되짚는다", ["a|선택지 추가|sales", "c|답은|5절|accent"], ["a>c"], "**선택지 추가**의 답은 5절에 있다", "선택지 추가를 BERT 분류 head와 견줘 답해 보자.", ["선택지 추가"]),
    s("보고", "0.8을 보고하면 점수가 어떻게 되나", "9절을 되짚는다", ["a|0.8 보고|참 확률 0.7", "c|답은|9절|accent"], ["a>c"], "**0.8 보고**의 점수는 9절에서 본다", "참 확률 0.7에서 0.8 보고는 0.7 보고보다 점수가 높을지 낮을지 따져 보자.", ["0.8 보고"]),
    s("문턱", "선택지 15개의 0.9 문턱은 안전한가", "10절을 되짚는다", ["a|0.9 문턱|선택지 15개|warn", "c|답은|10절|accent"], ["a>c"], "**0.9 문턱**의 위험은 10절에 있다", "선택지 15개짜리 확률에 0.9 문턱을 그대로 걸 때의 위험을 생각해 보자.", ["0.9 문턱"]),
  ],
};
