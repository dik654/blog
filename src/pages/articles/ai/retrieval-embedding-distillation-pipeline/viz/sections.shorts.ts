import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { steps } from "../../../../../content/book-toc/flow/ai/adapt-section-diagrams.ts";

/** 본문 대응: data → query-generation → ablation → evaluation 절 머리 그림. */
export const RD_DATA: ShortExplainerSpec = {
  id: "rd-data",
  tag: "데이터 경계",
  question: "문서 풀은 어디까지?",
  scenes: steps(
    [["공개 소스", "여러 곳"], ["문서 기록", "계보·라이선스"], ["원천 격리", "benchmark"], ["중복 검사", "hash·near-dup"], ["평가 집합", "OOD 분리"]],
    [
      ["수집", "문서 풀은 여러 소스에서 모은다", "언어·도메인·길이", "**공개 소스** 여럿을 모은다", "합성 쿼리는 원문서의 세계를 못 벗어나니 공개 소스 여럿에서 문서를 모은다.", "공개 소스"],
      ["기록", "문서마다 출처를 남긴다", "metadata", "**문서 기록**에 계보를 남긴다", "문서 기록에는 출처와 라이선스, 언어, 도메인, 길이, 중복 계보를 적는다.", "문서 기록|계보"],
      ["격리", "시험 문서는 먼저 떼어 낸다", "수집 단계에서", "**원천 격리**를 수집 때 한다", "benchmark의 원천과 문서 계보를 수집 단계에서 먼저 격리한다.", "원천 격리|benchmark"],
      ["중복", "글자만 지우면 남는 것이 있다", "번역·재배포", "**중복 검사**를 두 가지로 한다", "exact hash와 near-duplicate 중복 검사를 함께 적용한다.", "중복 검사"],
      ["평가", "학습과 다른 자료로 잰다", "배포 분포를 닮게", "**평가 집합**은 둘로 나눈다", "최종 평가 집합은 학습 source와 분리한 benchmark와 OOD set이다.", "평가 집합|OOD"],
    ],
  ),
};

export const RD_QUERY: ShortExplainerSpec = {
  id: "rd-query",
  tag: "쿼리 다양성",
  question: "질의는 어떻게 섞나?",
  scenes: steps(
    [["task 분류", "먼저 정함"], ["합성 recipe", "형태별"], ["근거 위치", "앞·중간·뒤"], ["라벨 그래프", "1:N, N:1"]],
    [
      ["분류", "어떤 일의 질의인지부터 정한다", "task taxonomy", "**task 분류**를 먼저 만든다", "E5-Mistral처럼 task 분류를 먼저 만든 뒤 query-document 예시를 합성한다.", "task 분류"],
      ["형태", "prompt 하나로 고정하지 않는다", "짧은 사실·종합", "**합성 recipe**를 형태에 맞춰 바꾼다", "task와 query 형태에 맞춰 합성 recipe를 바꾼다.", "합성 recipe"],
      ["위치", "근거가 어디 있는지 기록한다", "장문 문서", "**근거 위치**를 조절 변수로 둔다", "장문 문서에서 근거 위치를 앞·중간·뒤로 기록하고 분포를 조절한다.", "근거 위치"],
      ["관계", "한 질의와 여러 문서를 잇는다", "positive 집합", "**라벨 그래프**로 관계를 보존한다", "1:N과 N:1 관계를 라벨 그래프로 남겨 관련 문서가 negative가 되지 않게 한다.", "라벨 그래프"],
    ],
  ),
};

export const RD_ABL: ShortExplainerSpec = {
  id: "rd-ablation",
  tag: "손실 비교 읽기",
  question: "표를 믿어도 될까?",
  scenes: steps(
    [["고정 확인", "student·teacher"], ["여러 데이터", "순위 확인"], ["전달 단위", "KL·MSE·cos"], ["drift", "재기 전 가설"], ["slice", "다음 절"]],
    [
      ["고정", "손실만 달라야 비교가 된다", "후보와 step도", "**고정 확인**이 먼저다", "student, teacher, learning rate, 후보 목록, 학습 step이 같은지 고정 확인부터 한다.", "고정 확인"],
      ["데이터", "순위는 데이터에 따라 뒤집힌다", "한 번은 부족", "**여러 데이터**에서 앞서는지 본다", "한 곳에서만 앞서는지 여러 데이터에서 일관되게 앞서는지를 나눠 읽는다.", "여러 데이터"],
      ["단위", "손실마다 전하는 것이 다르다", "분포·gap·좌표", "**전달 단위**가 서로 다르다", "KL은 분포를, Margin-MSE는 점수 gap을, cosine은 좌표 정렬을 전달 단위로 삼는다.", "전달 단위"],
      ["설명", "그럴듯한 원인은 재 봐야 한다", "embedding 공간", "**drift** 설명은 측정 전엔 가설", "representation drift를 재기 전까지 공간이 흐트러졌다는 말은 가설이다.", "drift"],
      ["분해", "평균 뒤를 더 본다", "특정인지 전반인지", "**slice** 진단으로 넘어간다", "종합 점수가 오른 까닭은 다음 절의 slice 진단으로 확인한다.", "slice"],
    ],
  ),
};

export const RD_SLICE: ShortExplainerSpec = {
  id: "rd-slice",
  tag: "견고성 slice",
  question: "평균 뒤에 무엇이?",
  scenes: steps(
    [["NDCG@10", "전체 평균"], ["언어·도메인", "법률·의료 등"], ["query style", "사실·분석형"], ["길이·위치", "장문·뒤쪽"], ["mapping", "1:N, N:1"]],
    [
      ["평균", "점수 하나는 시작일 뿐이다", "1에 가까울수록", "**NDCG@10** 평균부터 본다", "NDCG@10은 상위 10개의 relevance와 순서를 본 점수다.", "NDCG@10"],
      ["언어", "어느 언어가 올렸는지 가른다", "분야별", "**언어·도메인**으로 쪼갠다", "평균만 보면 특정 언어가 개선을 독점해도 모르니 언어·도메인으로 쪼갠다.", "언어·도메인"],
      ["형태", "질의 모양마다 다르다", "리뷰·코드", "**query style**마다 따로 본다", "factoid와 분석형, 리뷰형, code retrieval을 query style slice로 나눈다.", "query style"],
      ["길이", "긴 문서와 근거 위치를 본다", "앞·중간·뒤", "**길이·위치** slice를 남긴다", "문서 길이 bucket과 answer position을 길이·위치 slice로 함께 저장한다.", "길이·위치"],
      ["관계", "positive 수도 나눠 본다", "1:1도", "**mapping** 관계까지 적는다", "1:1, 1:N, N:1의 mapping과 positive 수 bucket을 함께 남긴다.", "mapping"],
    ],
  ),
};
