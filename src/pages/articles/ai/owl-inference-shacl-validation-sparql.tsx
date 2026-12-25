import Opening from "./owl-inference-shacl-validation-sparql/Opening";
import Open from "./owl-inference-shacl-validation-sparql/Open";
import Validate from "./owl-inference-shacl-validation-sparql/Validate";
import Close from "./owl-inference-shacl-validation-sparql/Close";

/**
 * OWL은 추론하고 SHACL은 검사한다: 같은 규칙을 두 표준에 적으면 생기는 일 (4권, 업무 데이터를 개체 모델로 올린다)
 *
 * 쇼츠형 설명은 viz/rule.shorts.ts(spec id owl-shacl-same-rule). 감사: node scripts/audit-short-explainer.mjs
 * 근거(모두 2026-12-25에 W3C 문서를 내려받아 문장 확인): OWL 2 Primer·Profiles, RDF Schema 1.1, SHACL, SHACL 1.2 Core, SPARQL 1.1, SKOS, schema.org 데이터 모델, BFO·FIBO 사이트.
 * 예제: 지어낸 다온부품유통(예제 허브 late-order-ontology-walkthrough와 같은 이름·숫자). 라인 SO-1042_2(약속 01-15, 수량 40), 발주 PO-7731(입고 01-28), 공급사 S-203 청솔정밀·S-311 마루씰.
 *   이 글이 더한 가정: 약속 납기가 없는 라인 SO-1099_1, 영업의 약속 납기 수정 01-22, 대체 사슬 PO-7802·PO-7850, 발주일 2027-02-03, RushLine,
 * 실행 확인(rdflib 7.6.0, pyshacl 0.40.2, owlrl 7.6.2, 파이썬 3.12): 필수 규칙 OWL 대 SHACL, 잘못 단 domain의 추론 전후 판정, 함수형 속성의 sameAs와 질의 오염, 계층·추이의 경로 대 추론,
 *   lessThan·하위 클래스 대상, NOT EXISTS 점검과 CONSTRUCT, 할당 노드 대 재정의의 질의와 합계. 못 돌린 것: RDF-star식 표기(rdflib 파서가 거부), OWL DL 추론기.
 */
export default function OwlInferenceShaclValidationSparqlArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Open />
      <Validate />
      <Close />
    </div>
  );
}
