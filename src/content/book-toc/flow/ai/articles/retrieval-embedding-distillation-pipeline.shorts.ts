// 장 그림의 ‘적응 지도’ 칸에서 갈라지는 곁가지(사례). 장면 1 overview, 장면 2 data, 장면 3 query-generation, 장면 4 hard-negatives,
// 장면 5 distillation, 장면 6 ablation, 장면 7 evaluation
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { story } from "../adapt-section-diagrams.ts";

/** 글 머리 큰 그림: ai/retrieval-embedding-distillation-pipeline. 구체물은 query 하나의 후보 목록이고, 15개·NDCG@10은 본문의 값이다. */
const ZOOM = { path: ["4권 만들기", "임베딩 검색", "적응 지도", "증류 사례"], origin: { x: 66, y: 138 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-distill",
  tag: "10장 사례",
  question: "teacher는 무엇을 남기나?",
  scenes: story(ZOOM, [
    ["갈라짐", "검색 임베딩을 증류로 가르치는 한 사례다", "1절 · artifact chain", "**증류**는 artifact를 이어 붙인다", "적응 지도에서 검색 임베딩을 골라, 문서에서 평가까지 artifact를 넘기며 증류하는 사례를 따라간다.", "적응 지도|증류", [["적응 지도", "바꿀 곳 고름"], ["문서 풀", "여러 소스"], ["증류", "teacher 점수"], ["평가", "slice"]]],
    ["데이터", "시험 문서를 먼저 떼어 낸다", "2절 · 누출 방지", "**원천 격리**가 누출을 막는다", "문서 계보를 기록하고 benchmark 원천을 먼저 격리한 뒤 중복을 검사한다.", "원천 격리|계보", [["공개 소스", "다국어·분야"], ["문서 기록", "계보"], ["원천 격리", "benchmark"]]],
    ["질의", "한 문서에 여러 질의를 만든다", "3절 · 1:N과 N:1", "**라벨 그래프**가 관계를 남긴다", "task에 맞춘 recipe로 질의를 합성하고, 1:N·N:1 관계를 라벨 그래프로 보존한다.", "라벨 그래프", [["문서", "근거 위치"], ["합성 recipe", "형태별"], ["라벨 그래프", "1:N·N:1"]]],
    ["음성", "너무 가까운 후보는 버린다", "4절 · margin", "**margin 경계** 아래만 받는다", "positive 점수에서 margin을 뺀 margin 경계 아래의 후보만 negative로 받는다.", "margin 경계|negative", [["positive", "0.86(가정)"], ["margin 경계", "0.81"], ["negative", "15개 저장"]]],
    ["증류", "후보 16개의 점수만 저장한다", "5절 · KL", "**scalar 16개**가 label이다", "teacher가 낸 scalar 16개를 저장하고, student와 같은 후보 위의 분포를 KL로 맞춘다.", "scalar 16개|KL", [["후보 16개", "positive 1개"], ["scalar 16개", "teacher 점수"], ["student", "cosine"], ["KL", "분포 차이"]]],
    ["비교", "손실 비교는 조건이 같아야 한다", "6절 · 가설", "**고정 확인** 뒤에만 순위를 읽는다", "student와 teacher, 후보, step이 같은지 고정 확인을 한 뒤 손실 순위를 읽는다.", "고정 확인", [["KL", "분포"], ["Margin-MSE", "점수 gap"], ["cosine", "student 좌표"], ["고정 확인", "같은 조건"]]],
    ["평가", "평균 뒤를 slice로 가른다", "7절 · NDCG@10", "**slice**가 평균의 구멍을 보인다", "NDCG@10 평균과 함께 언어·길이·위치·positive 수 slice를 남긴다.", "slice|NDCG@10", [["NDCG@10", "전체 평균"], ["언어·도메인", "분야별"], ["길이·위치", "장문·뒤쪽"], ["slice", "positive 수 등"]]],
  ]),
};
