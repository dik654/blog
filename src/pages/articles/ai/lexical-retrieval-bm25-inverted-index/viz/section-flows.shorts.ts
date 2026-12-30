/** ai/lexical-retrieval-bm25-inverted-index의 절 머리 흐름 그림. 값은 해당 절 본문의 것이다. */
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";


type Box = readonly [label: string, role: string];
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
  { x: C[1], y: R[3] },
  { x: C[0], y: R[3] },
] as const;

/** 상자를 차례로 잇는다. active번째 상자가 이번 장면의 주인공이다. 상자가 둘뿐인 장면은 키를 키워 무대를 채운다. */
function scene(label: string, title: string, subtitle: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[], active = boxes.length - 1, zoom?: ShortZoom) {
  const nodes: ShortNode[] = boxes.map(([name, role], i) => ({ id: `n${i}`, label: name, role, x: SLOTS[i].x, y: SLOTS[i].y, h: boxes.length <= 2 ? 90 : undefined, tone: i === active ? "accent" : "base" }));
  const edges = boxes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` }));
  const pulses = active > 0 ? [{ ...edges[active - 1], kind: "request" as const }] : [];
  return { label, title, subtitle, diagram: { nodes, edges, pulses, zoom, highlight: [`n${active}`] }, takeaway, narration, mentions };
}

export const BM25_ANALYZER: ShortExplainerSpec = {
  id: "bm25-analyzer",
  tag: "2절 token",
  question: "무엇을 세나?",
  scenes: [
    scene("규칙", "색인과 질의에 같은 analyzer를 쓴다", "2절 · token 규칙", [["원문", "충전 오류"], ["analyzer", "같은 규칙"]], "**analyzer** 규칙이 다르면 만나지 못한다", "원문은 색인할 때와 질의할 때 같은 analyzer를 지나야 한다.", ["analyzer", "원문"], 1),
    scene("TF", "한 문서 안의 횟수가 TF다", "2절 · term frequency", [["원문", "충전 오류"], ["analyzer", "같은 규칙"], ["TF", "D1 충전 2"]], "**TF**는 문서 하나 안의 반복이다", "D1에서 충전은 두 번 나오므로 TF는 2다.", ["TF", "D1"], 2),
    scene("DF", "token을 가진 문서 수가 DF다", "2절 · document frequency", [["원문", "충전 오류"], ["analyzer", "같은 규칙"], ["TF", "D1 충전 2"], ["DF", "충전 2문서"]], "**DF**는 여러 번 나와도 한 문서로 센다", "충전 2문서, 곧 D1과 D3에 있어 DF는 2다.", ["DF", "충전 2문서"], 3),
  ],
};

export const BM25_TFIDF: ShortExplainerSpec = {
  id: "bm25-tfidf",
  tag: "3절 TF-IDF",
  question: "무엇을 곱하나?",
  scenes: [
    scene("희귀도", "두 문서에 나온 token의 IDF를 구한다", "3절 · ln(N/df)", [["세 문서", "df = 2"], ["IDF", "0.4055"]], "**IDF**는 흔할수록 작다", "세 문서 중 두 문서에 나온 token의 IDF는 ln(3/2)로 약 0.4055다.", ["IDF", "0.4055"], 1),
    scene("D1", "매칭 횟수 3을 곱한다", "3절 · D1", [["세 문서", "df = 2"], ["IDF", "0.4055"], ["D1", "3회 → 1.2164"]], "**D1**의 점수는 1.2164다", "D1에는 충전이 2회, 오류가 1회 나온다. ln(3/2)에 3을 곱한 뒤 반올림하면 1.2164다.", ["D1", "1.2164"], 2),
    scene("D3", "같은 방식으로 2를 곱한다", "3절 · D3", [["세 문서", "df = 2"], ["IDF", "0.4055"], ["D1", "3회 → 1.2164"], ["D3", "2회 → 0.8109"]], "**D3**의 점수는 0.8109다", "D3에는 두 토큰이 한 번씩 나온다. ln(3/2)에 2를 곱한 뒤 반올림하면 0.8109다.", ["D3", "0.8109"], 3),
    scene("한계", "반복이 늘면 점수가 계속 커진다", "3절 · 남은 문제", [["세 문서", "df = 2"], ["IDF", "0.4055"], ["D1", "3회 → 1.2164"], ["D3", "2회 → 0.8109"], ["길이", "반영 안 함"]], "**길이**와 반복 포화가 빠져 있다", "반복 열 번이면 기여도 열 배이고 문서 길이는 보지 않아 다음 계산이 필요하다.", ["길이"], 4),
  ],
};

export const BM25_POSTING: ShortExplainerSpec = {
  id: "bm25-posting",
  tag: "4절 색인",
  question: "다 읽지 않고 찾나?",
  scenes: [
    scene("뒤집기", "token마다 문서 목록을 미리 둔다", "4절 · posting list", [["문서 3개", "D1 D2 D3"], ["색인", "token → 문서"]], "**색인**은 방향을 뒤집어 저장한다", "문서에서 token으로 가던 방향을 token에서 문서로 뒤집어 색인을 만든다.", ["색인"], 1),
    scene("열기", "q-18의 목록 두 개를 연다", "4절 · 항목 네 개", [["문서 3개", "D1 D2 D3"], ["색인", "token → 문서"], ["posting 2개", "항목 4개"]], "**posting 2개**에서 항목 네 개를 읽는다", "q-18은 충전과 오류의 posting 2개를 열어 항목 네 개를 읽는다.", ["posting 2개"], 2),
    scene("합집합", "겹친 ID를 합쳐 D1·D3만 남긴다", "4절 · candidate", [["문서 3개", "D1 D2 D3"], ["색인", "token → 문서"], ["posting 2개", "항목 4개"], ["후보", "D1 · D3"]], "**후보**에서 D2는 채점 전에 빠진다", "문서 ID를 합치면 후보는 D1과 D3이고 D2는 점수 계산 전에 빠진다.", ["후보", "D2"], 3),
    scene("비용", "흔한 token이면 목록이 길어진다", "4절 · 남는 비용", [["문서 3개", "D1 D2 D3"], ["색인", "token → 문서"], ["posting 2개", "항목 4개"], ["후보", "D1 · D3"], ["남는 비용", "사전·순회"]], "**남는 비용**은 문서 수와 무관하지 않다", "용어 사전 찾기, posting 순회, 상위 결과 유지의 남는 비용이 있다.", ["남는 비용", "posting"], 4),
  ],
};

export const BM25_LUCENE: ShortExplainerSpec = {
  id: "bm25-lucene",
  tag: "6절 소스",
  question: "코드는 뭘 읽나?",
  scenes: [
    scene("IDF", "DF와 문서 수로 IDF를 만든다", "6절 · idf()", [["q-18", "충전 오류"], ["idf()", "DF · 문서 수"]], "**idf()**는 log로 희귀도를 만든다", "idf() 함수는 DF와 문서 수로 query term의 IDF를 계산한다.", ["idf()", "DF"], 1),
    scene("평균 길이", "전체 token 수를 문서 수로 나눈다", "6절 · avgFieldLength()", [["q-18", "충전 오류"], ["idf()", "DF · 문서 수"], ["avgdl", "token ÷ 문서"]], "**avgdl**은 길이 비교의 기준이다", "전체 token 수를 문서 수로 나눠 avgdl을 만든다.", ["avgdl"], 2),
    scene("미리 계산", "길이별 분모의 역수를 준비한다", "6절 · scorer()", [["q-18", "충전 오류"], ["idf()", "DF · 문서 수"], ["avgdl", "token ÷ 문서"], ["cache", "길이별 역수"]], "**cache**는 길이별 값을 미리 둔다", "scorer()는 k1, b, 문서 길이로 분모의 역수를 cache에 미리 계산한다.", ["cache"], 3),
    scene("결합", "TF와 길이 보정을 한 줄로 합친다", "6절 · doScore()", [["q-18", "충전 오류"], ["idf()", "DF · 문서 수"], ["avgdl", "token ÷ 문서"], ["cache", "길이별 역수"], ["doScore", "TF와 결합"]], "**doScore**가 term 하나의 점수를 낸다", "doScore는 TF와 cache 값을 결합해 D1의 충전에 0.3160을 만든다.", ["doScore", "cache"], 4),
  ],
};

export const BM25_LIMIT: ShortExplainerSpec = {
  id: "bm25-limit",
  tag: "7절 실패 경계",
  question: "언제 놓치나?",
  scenes: [
    scene("규칙", "색인과 질의가 다른 token을 만든다", "7절 · analyzer 경계", [["검색어", "뜻 비슷"], ["다른 규칙", "목록이 안 만남"]], "**다른 규칙**이면 posting list가 만나지 않는다", "색인과 질의가 다른 규칙을 쓰면 posting list가 서로 만나지 않는다.", ["다른 규칙"], 1),
    scene("흔한 token", "아주 흔한 token은 목록이 길다", "7절 · 빈도 경계", [["검색어", "뜻 비슷"], ["다른 규칙", "목록이 안 만남"], ["흔한 token", "긴 목록·작은 IDF"]], "**흔한 token**은 비용을 줄이지 못한다", "흔한 token은 posting list가 길고 IDF도 작다.", ["흔한 token", "IDF"], 2),
    scene("어휘", "자동차와 차량은 공통 token이 없다", "7절 · vocabulary mismatch", [["검색어", "뜻 비슷"], ["다른 규칙", "목록이 안 만남"], ["흔한 token", "긴 목록·작은 IDF"], ["어휘 차이", "자동차 ≠ 차량"]], "**어휘 차이**는 후보 생성에서 새어 나간다", "query가 자동차, 문서가 차량만 쓰면 어휘 차이 때문에 후보가 되지 않는다.", ["어휘 차이", "자동차", "차량"], 3),
    scene("보완", "dense retrieval을 함께 쓸지는 따로 정한다", "7절 · 실무 선택", [["검색어", "뜻 비슷"], ["다른 규칙", "목록이 안 만남"], ["흔한 token", "긴 목록·작은 IDF"], ["어휘 차이", "자동차 ≠ 차량"], ["dense", "보완 후보"]], "**dense**도 학습 안 된 관계는 보증하지 않는다", "dense retrieval은 표현이 다른 문서를 후보로 낼 수 있지만 어느 쪽이 항상 낫다고 보지는 않는다.", ["dense"], 4),
  ],
};

export const BM25_EVIDENCE: ShortExplainerSpec = {
  id: "bm25-evidence",
  tag: "8절 확인 범위",
  question: "무엇을 확인했나?",
  scenes: [
    scene("논문", "BM25의 이론은 survey 논문에서 본다", "8절 · 이론", [["q-18", "확인할 값"], ["논문", "포화·길이 보정"]], "**논문**이 구현 코드까지 정하는 것은 아니다", "Robertson과 Zaragoza의 논문은 빈도 포화와 길이 보정의 이론을 설명한다.", ["논문"], 1),
    scene("코드", "기본값과 구현은 Lucene 10.5.2에서 본다", "8절 · 구현", [["q-18", "확인할 값"], ["논문", "포화·길이 보정"], ["Lucene", "10.5.2 소스"]], "**Lucene** 소스에서 기본값을 확인했다", "기본 파라미터와 점수 계산은 Lucene 10.5.2 소스에서 확인했다.", ["Lucene", "10.5.2"], 2),
    scene("가정", "세 문서와 점수는 설명용 가정이다", "8절 · 재지 않은 것", [["q-18", "확인할 값"], ["논문", "포화·길이 보정"], ["Lucene", "10.5.2 소스"], ["세 문서", "가정한 값"]], "**세 문서**의 결과는 측정값이 아니다", "실제 corpus의 analyzer 출력, 지연 시간, 검색 품질은 재지 않았고 세 문서는 가정이다.", ["세 문서"], 3),
  ],
};

export const BM25_PREDICT: ShortExplainerSpec = {
  id: "bm25-predict",
  tag: "9절 예측",
  question: "답을 맞혀 보자",
  scenes: [
    scene("D2", "짧은 D2는 후보가 될까", "9절 · 질문 1", [["q-18", "예측 문제"], ["D2", "공통 token 0"]], "**D2**의 길이부터 따지지는 않는다", "첫 질문은 아주 짧은 D2가 충전과 오류 없이도 후보가 되는가이다.", ["D2"], 1),
    scene("D3", "충전을 더하면 점수가 두 배일까", "9절 · 질문 2", [["q-18", "예측 문제"], ["D2", "공통 token 0"], ["D3", "충전 한 번 더"]], "**D3**의 점수는 반복 포화를 떠올려 본다", "둘째 질문은 D3에 충전 한 번 더 넣었을 때 점수가 정확히 두 배가 되는가이다.", ["D3", "충전 한 번 더"], 2),
    scene("기본값", "k1과 b는 어디서나 최적일까", "9절 · 질문 3", [["q-18", "예측 문제"], ["D2", "공통 token 0"], ["D3", "충전 한 번 더"], ["k1·b", "1.2 · 0.75"]], "**k1·b**의 기본값과 최적값은 다른 말이다", "셋째 질문은 Lucene 기본값 k1·b 1.2와 0.75를 모든 corpus의 최적값이라 불러도 되는가이다.", ["k1·b", "1.2"], 3),
  ],
};
