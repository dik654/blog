import Opening from "./ontology-schema-evolution-and-failures/Opening";
import Changes from "./ontology-schema-evolution-and-failures/Changes";
import Practice from "./ontology-schema-evolution-and-failures/Practice";
import Failures from "./ontology-schema-evolution-and-failures/Failures";

/**
 * 속성 하나를 더했을 뿐인데: 스키마 변경이 깨뜨리는 것과 흔한 실패 열두 가지 (4권, 업무 데이터를 개체 모델로 올린다)
 *
 * 쇼츠형 설명은 viz/meaning.shorts.ts(spec id schema-meaning-change)와 viz/backfill.shorts.ts(spec id schema-backfill-order). 감사: node scripts/audit-short-explainer.mjs
 * 근거(2026-12-25에 문서를 내려받아 문장 확인): Palantir Foundry의 스키마 변경 관리·설계 안티패턴·모범 사례·상태 문서, dbt 모델 계약·버전 문서, Donald Farmer 비판 글(2024-09-24).
 * 예제: 지어낸 다온부품유통(예제 허브와 같은 이름·숫자). 오늘 2027-01-05(화), 마루씰 S-311 리드타임 7일·18,500원, 청솔정밀 15,000원, 출하 2일, 약속 01-15, 추가 비용 140,000원.
 *   이 글이 더한 가정: 7일이 영업일 기준이라는 정정(도착 01-16), 수량 구간 단가 17,500원, 대체 가능 부품 P-00418·P-00419, 편집 기록 edit_1(01-22)·edit_2(01-27), 새 라인 키 L-2027-000812.
 * 실행 확인(rdflib 7.6.0, pyshacl 0.40.2, owlrl 7.6.2, kuzu 0.11.3, sqlite3): 영업일 도착일, 이름 바꾸기 세 저장소의 반응, 구간 단가의 두 행, 닫힌 모양의 위반, 대칭·추이의 후보 변화,
 *   점검 질의 둘, 회귀 시험 세 번의 출력, 필수 검사의 Violation·Warning·allow_warnings, 키 변경 뒤 고아 편집. 못 돌린 것: Neo4j, 다른 SPARQL 엔진, dbt, 운영 온톨로지 제품.
 */
export default function OntologySchemaEvolutionAndFailuresArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Changes />
      <Practice />
      <Failures />
    </div>
  );
}
