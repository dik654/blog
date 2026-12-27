/** ai/embedding-model-fine-tuning의 절 머리 흐름 그림. 값은 해당 절 본문의 것이다. */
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

export const EMFT_OBJECTIVE: ShortExplainerSpec = {
  id: "emft-objective",
  tag: "2절 점수 행렬",
  question: "negative는 어디서?",
  scenes: [
    scene("배치", "정답 쌍 B개를 한 배치에 넣는다", "2절 · 세 쌍", [["학습 입력", "pair"], ["세 쌍", "B = 3"]], "**세 쌍**이 곧 학습 입력이다", "질문과 정답 문서 세 쌍을 한 배치로 고정한다.", ["세 쌍"], 1),
    scene("행렬", "모든 질문과 문서를 교차 비교한다", "2절 · 3×3", [["학습 입력", "pair"], ["세 쌍", "B = 3"], ["점수 행렬", "positive 3칸"]], "**점수 행렬**의 대각선 밖 6칸은 negative다", "세 쌍을 교차 비교한 점수 행렬에는 positive 3칸과 negative 6칸이 생긴다.", ["점수 행렬", "positive 3칸"], 2),
    scene("확률", "Q1 행에 softmax를 건다", "2절 · logit 2·1·0", [["학습 입력", "pair"], ["세 쌍", "B = 3"], ["점수 행렬", "positive 3칸"], ["Q1 확률", "0.6652"]], "**Q1 확률**이 낮을수록 loss가 크다", "설명용 logit 2·1·0에서 Q1 확률은 0.6652이고 loss는 0.4076이다.", ["Q1 확률", "0.6652"], 3),
    scene("기울기", "정답은 올리고 오답은 내린다", "2절 · p − y", [["학습 입력", "pair"], ["세 쌍", "B = 3"], ["점수 행렬", "positive 3칸"], ["Q1 확률", "0.6652"], ["기울기", "D1 −0.3348"]], "**기울기**가 encoder 가중치를 민다", "기울기는 D1 −0.3348, D2에서 +0.2447, D3에서 +0.0900이다.", ["기울기", "D1 −0.3348"], 4),
    scene("주의", "다른 쌍의 문서가 정답일 수도 있다", "2절 · false negative", [["학습 입력", "pair"], ["세 쌍", "B = 3"], ["점수 행렬", "positive 3칸"], ["Q1 확률", "0.6652"], ["기울기", "D1 −0.3348"], ["중복 확인", "다중 정답"]], "**중복 확인**은 배치 크기보다 먼저다", "같은 배치의 문서가 Q1에도 정답이면 false negative가 되므로 중복 확인이 먼저다.", ["중복 확인"], 5),
  ],
};

export const EMFT_ARCH: ShortExplainerSpec = {
  id: "emft-arch",
  tag: "3절 구조",
  question: "가중치를 나눌까?",
  scenes: [
    scene("문제", "짧은 질문으로 긴 문서를 찾는다", "3절 · 입력 역할", [["검색 문제", "Q와 D"], ["입력 역할", "질문 ≠ 문서"]], "**입력 역할**의 차이가 asymmetric이다", "짧은 질문으로 긴 문서를 찾는 문제는 입력 역할이 다른 asymmetric 검색이다.", ["입력 역할"], 1),
    scene("분리", "DPR은 encoder를 둘로 둔다", "3절 · DPR", [["검색 문제", "Q와 D"], ["입력 역할", "질문 ≠ 문서"], ["가중치 분리", "DPR"]], "**가중치 분리**는 모델 두 벌을 관리한다", "DPR은 질문 encoder와 passage encoder를 따로 두는 가중치 분리를 택했다.", ["가중치 분리", "DPR"], 2),
    scene("공유", "E5는 접두어로 역할을 가른다", "3절 · E5", [["검색 문제", "Q와 D"], ["입력 역할", "질문 ≠ 문서"], ["가중치 분리", "DPR"], ["가중치 공유", "E5 접두어"]], "**가중치 공유**도 역할을 구분할 수 있다", "E5는 가중치 공유를 하되 query:와 passage: 접두어로 역할을 구분한다.", ["가중치 공유", "E5"], 3),
    scene("계약", "접두어는 학습 입력의 일부다", "3절 · 배포", [["검색 문제", "Q와 D"], ["입력 역할", "질문 ≠ 문서"], ["가중치 분리", "DPR"], ["가중치 공유", "E5 접두어"], ["함께 고정", "tokenizer 등"]], "**함께 고정**할 것은 가중치 파일만이 아니다", "checkpoint, tokenizer, 입력 형식, pooling, normalization, 최대 길이를 함께 고정해야 한다.", ["함께 고정", "tokenizer"], 4),
  ],
};

export const EMFT_DOMAIN: ShortExplainerSpec = {
  id: "emft-domain",
  tag: "5절 도메인",
  question: "줄어든 loss면 될까?",
  scenes: [
    scene("pair", "pair 정의가 틀리면 잘못 배운다", "5절 · 도메인 pair", [["학습 자료", "Q와 D"], ["도메인 pair", "relevance 기준"]], "**도메인 pair**가 사용자 의도와 같아야 한다", "도메인 pair가 사용자 의도와 다르면 loss가 줄어도 검색은 좋아지지 않는다.", ["도메인 pair"], 1),
    scene("오답", "헷갈리는 오답은 검수하고 고른다", "5절 · hard negative", [["학습 자료", "Q와 D"], ["도메인 pair", "relevance 기준"], ["오답 채굴", "0.76 이하 남김"]], "**오답 채굴**의 점수 필터는 오답을 보증하지 않는다", "정답 점수 0.80에 여유 비율 0.05면 오답 채굴은 0.76 이하만 남긴다(가정).", ["오답 채굴", "0.76"], 2),
    scene("분할", "같은 원문을 묶어 평가를 나눈다", "5절 · group split", [["학습 자료", "Q와 D"], ["도메인 pair", "relevance 기준"], ["오답 채굴", "0.76 이하 남김"], ["묶음 분할", "원문·제품 계열"]], "**묶음 분할**은 누출을 막는다", "원문, 제품 계열, 중복 질문을 묶은 뒤 묶음 분할을 한다.", ["묶음 분할", "원문"], 3),
    scene("두 평가", "도메인과 일반을 따로 잰다", "5절 · over-specialization", [["학습 자료", "Q와 D"], ["도메인 pair", "relevance 기준"], ["오답 채굴", "0.76 이하 남김"], ["묶음 분할", "원문·제품 계열"], ["두 평가", "도메인·일반"]], "**두 평가**로 얻은 것과 잃은 것을 본다", "도메인 이득과 일반 검색 하락을 서로 다른 두 평가 묶음으로 확인한다.", ["두 평가", "도메인"], 4),
    scene("비교", "한 번에 하나만 바꿔 비교한다", "5절 · 조건 맞추기", [["학습 자료", "Q와 D"], ["도메인 pair", "relevance 기준"], ["오답 채굴", "0.76 이하 남김"], ["묶음 분할", "원문·제품 계열"], ["두 평가", "도메인·일반"], ["조건 맞춤", "갱신 횟수"]], "**조건 맞춤** 없이는 원인이 섞인다", "데이터 양이나 오답 선정의 효과는 갱신 횟수 같은 조건 맞춤을 한 뒤에 비교한다.", ["조건 맞춤", "갱신 횟수"], 5),
  ],
};

export const EMFT_EVIDENCE: ShortExplainerSpec = {
  id: "emft-evidence",
  tag: "6절 근거",
  question: "어디까지 확인했나?",
  scenes: [
    scene("구조", "DPR과 E5로 역할과 가중치를 가른다", "6절 · 두 사례", [["확인 대상", "논문·코드"], ["DPR · E5", "역할과 가중치"]], "**DPR · E5**는 역할과 가중치가 다른 축임을 보인다", "DPR · E5 두 사례는 입력 역할의 비대칭과 가중치 공유가 같은 말이 아님을 보인다.", ["DPR · E5"], 1),
    scene("구현", "MRL과 loss 구현은 공식 문서에서 본다", "6절 · 인터페이스", [["확인 대상", "논문·코드"], ["DPR · E5", "역할과 가중치"], ["공식 문서", "loss 구현"]], "**공식 문서**로 현재 인터페이스를 확인한다", "MRL의 목적함수는 논문에서, loss 구현 인터페이스는 공식 문서에서 확인했다.", ["공식 문서", "loss"], 2),
    scene("구분", "논문 성능과 예시 계산을 섞지 않는다", "6절 · 수치의 성격", [["확인 대상", "논문·코드"], ["DPR · E5", "역할과 가중치"], ["공식 문서", "loss 구현"], ["수치 성격", "저자 값과 예시"]], "**수치 성격**을 구분해 읽는다", "논문 성능은 저자 환경의 결과이고 세 쌍 계산은 메커니즘을 확인하는 예시다. 수치 성격이 다르다.", ["수치 성격", "예시"], 3),
  ],
};
