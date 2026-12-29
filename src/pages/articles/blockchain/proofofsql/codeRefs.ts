import type { CodeRef } from "@/components/code/types";

import aggregateFixtureRs from "./codebase/current/aggregate_fixture.rs?raw";
import aggregateRelationRs from "./codebase/current/aggregate_relation.rs?raw";
import commitmentTraitRs from "./codebase/current/commitment_trait.rs?raw";
import proofShapeRs from "./codebase/current/proof_shape.rs?raw";
import proverSumcheckOpeningRs from "./codebase/current/prover_sumcheck_opening.rs?raw";
import proverTranscriptRs from "./codebase/current/prover_transcript.rs?raw";
import verifiableQueryResultRs from "./codebase/current/verifiable_query_result.rs?raw";
import verifierChecksRs from "./codebase/current/verifier_checks.rs?raw";
import verifierTranscriptRs from "./codebase/current/verifier_transcript.rs?raw";

const commit = "f28544df71c1afd04e4675ee4e798fa2a5f82551";

export const codeRefs: Record<string, CodeRef> = {
  "posql-aggregate-fixture": {
    path: "sxt-proof-of-sql/crates/proof-of-sql/src/sql/proof_plans/aggregate_exec_test.rs · lines 19–52",
    code: aggregateFixtureRs,
    lang: "rust",
    highlight: [4, 8],
    desc: `공식 ${commit.slice(0, 8)} 집계 시험에 쓰인 다섯 행과 기댓값이다. b=99인 네 행의 c 합은 410이고 COUNT(*)는 4다.`,
    annotations: [
      { lines: [4, 8], color: "sky", note: "a, b, c 세 열로 구성한 5행 시험 표" },
      { lines: [12, 26], color: "amber", note: "b=99인 행에서 SUM(c)와 COUNT(*)를 구하는 계획" },
      { lines: [27, 34], color: "emerald", note: "증명을 만들고 검증한 뒤 410과 4를 확인" },
    ],
  },
  "posql-result-api": {
    path: "sxt-proof-of-sql/crates/proof-of-sql/src/sql/proof/verifiable_query_result.rs · lines 65–121",
    code: verifiableQueryResultRs,
    lang: "rust",
    highlight: [5, 11],
    desc: "외부 API는 반환한 결과와 QueryProof를 한 객체에 담는다. 검증할 때는 같은 계획과 커밋먼트를 읽는 인터페이스, 설정과 매개변수를 다시 요구한다.",
    annotations: [
      { lines: [5, 11], color: "sky", note: "결과 표와 증명을 서로 다른 필드에 보관" },
      { lines: [18, 31], color: "emerald", note: "new에서 쿼리 실행과 증명 생성" },
      { lines: [40, 57], color: "amber", note: "verify는 외부의 expr과 커밋먼트, 설정을 다시 받음" },
    ],
  },
  "posql-proof-shape": {
    path: "sxt-proof-of-sql/crates/proof-of-sql/src/sql/proof/query_proof.rs · lines 70–112",
    code: proofShapeRs,
    lang: "rust",
    highlight: [23, 31],
    desc: "QueryProof에는 두 단계의 메시지, 합 검사 증명, 세 종류의 MLE 평가값, 선택한 커밋먼트 방식의 평가 증명이 들어간다.",
    annotations: [
      { lines: [1, 15], color: "sky", note: "마지막 단계의 부가 정보와 초기 자료, 열, 최종 자료의 평가값" },
      { lines: [23, 31], color: "emerald", note: "QueryProof에서 직렬화할 필드" },
      { lines: [31, 31], color: "amber", note: "evaluation_proof의 구현은 Dory 등 CP에 따른 선택" },
    ],
  },
  "posql-prover-transcript": {
    path: "sxt-proof-of-sql/crates/proof-of-sql/src/sql/proof/query_proof.rs · lines 145–230",
    code: proverTranscriptRs,
    lang: "rust",
    highlight: [7, 37],
    desc: "증명자는 설정 해시, 직렬화한 계획, 반환 결과, 표 길이와 참조 열의 커밋먼트, 시작 행과 단계별 메시지를 순서대로 기록한다.",
    annotations: [
      { lines: [7, 15], color: "sky", note: "설정과 계획, 결과를 먼저 기록" },
      { lines: [17, 37], color: "emerald", note: "표 길이와 참조 열의 커밋먼트, 시작 행 기록" },
      { lines: [39, 56], color: "amber", note: "첫 메시지 뒤 결과에 관한 질문값 생성" },
      { lines: [68, 86], color: "violet", note: "마지막 메시지를 고정한 뒤 합 검사에 쓸 임의의 스칼라 생성" },
    ],
  },
  "posql-prover-sumcheck": {
    path: "sxt-proof-of-sql/crates/proof-of-sql/src/sql/proof/query_proof.rs · lines 231–323",
    code: proverSumcheckOpeningRs,
    lang: "rust",
    highlight: [2, 12],
    desc: "합 검사에서 정한 한 점에서 필요한 MLE를 평가한다. 여러 평가값을 임의로 선형 결합해 하나의 평가 증명을 만든다.",
    annotations: [
      { lines: [2, 12], color: "sky", note: "합 검사에서 임의의 평가 지점 결정" },
      { lines: [14, 40], color: "emerald", note: "초기 자료와 참조 열, 최종 자료의 MLE를 같은 점에서 평가" },
      { lines: [42, 57], color: "amber", note: "평가값을 기록한 뒤 결합할 계수 추출" },
      { lines: [68, 84], color: "violet", note: "모든 MLE를 하나로 묶어 CP::new 호출" },
    ],
  },
  "posql-verifier-transcript": {
    path: "sxt-proof-of-sql/crates/proof-of-sql/src/sql/proof/query_proof.rs · lines 329–424",
    code: verifierTranscriptRs,
    lang: "rust",
    highlight: [27, 56],
    desc: "검증자는 받은 계획과 결과, 커밋먼트를 같은 순서로 기록해 합 검사에 쓰인 점을 다시 구한다.",
    annotations: [
      { lines: [10, 23], color: "amber", note: "질문값 생성 전 비트 분포 검증" },
      { lines: [27, 56], color: "sky", note: "증명자와 같은 순서로 설정, 계획, 결과, 길이와 커밋먼트를 기록" },
      { lines: [58, 82], color: "emerald", note: "라운드 메시지에서 같은 임의의 스칼라를 다시 얻음" },
      { lines: [84, 96], color: "violet", note: "합 검사를 평가 직전까지 확인" },
    ],
  },
  "posql-verifier-checks": {
    path: "sxt-proof-of-sql/crates/proof-of-sql/src/sql/proof/query_proof.rs · lines 437–550",
    code: verifierChecksRs,
    lang: "rust",
    highlight: [62, 101],
    desc: "한 점에서 증명 계획을 다시 평가해 결과와 합 검사가 각각 맞는지 본 뒤 커밋먼트 평가 증명을 확인한다.",
    annotations: [
      { lines: [1, 43], color: "sky", note: "표 길이 표시와 검증 자료 재구성" },
      { lines: [62, 73], color: "emerald", note: "계획과 반환한 결과의 평가값 대조" },
      { lines: [75, 80], color: "amber", note: "다시 구성한 합 검사 평가값과 대조" },
      { lines: [91, 108], color: "violet", note: "여러 커밋먼트의 평가값을 한 증명으로 확인" },
    ],
  },
  "posql-aggregate-relation": {
    path: "sxt-proof-of-sql/crates/proof-of-sql/src/sql/proof_plans/aggregate_exec.rs · lines 473–509",
    code: aggregateRelationRs,
    lang: "rust",
    highlight: [19, 37],
    desc: "앞의 Σsᵢcᵢ는 집계의 뜻을 설명한다. 구현은 입력과 출력의 집계 열을 beta로 묶어 하나의 ZeroSum 관계를 등록한다.",
    annotations: [
      { lines: [1, 15], color: "sky", note: "SUM과 COUNT의 결과로 반환할 표 구성" },
      { lines: [17, 19], color: "amber", note: "출력의 집계 열을 beta로 묶음" },
      { lines: [21, 37], color: "emerald", note: "입력과 출력의 차이를 모두 더하면 0이 되도록 등록" },
    ],
  },
  "posql-commitment-trait": {
    path: "sxt-proof-of-sql/crates/proof-of-sql/src/base/commitment/commitment_evaluation_proof.rs · lines 1–73",
    code: commitmentTraitRs,
    lang: "rust",
    highlight: [5, 20],
    desc: "QueryProof는 Dory 외에 다른 구현도 받을 수 있다. 커밋먼트와 증명자·검증자 설정, 평가 증명을 연관 타입으로 지정한다.",
    annotations: [
      { lines: [5, 20], color: "sky", note: "구현에서 스칼라, 커밋먼트, 설정 선택" },
      { lines: [27, 34], color: "emerald", note: "한 점에서 평가한 값의 증명 생성 규칙" },
      { lines: [42, 58], color: "amber", note: "한 건을 열 때도 일괄 검증에 위임" },
      { lines: [61, 73], color: "violet", note: "여러 커밋먼트와 평가값을 한 번에 확인" },
    ],
  },
};
