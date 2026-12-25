import Opening from "./source-tables-to-objects-entity-resolution/Opening";
import Matching from "./source-tables-to-objects-entity-resolution/Matching";
import Gate from "./source-tables-to-objects-entity-resolution/Gate";

/**
 * 표 세 장을 객체로 올린다: 키 맞추기, 개체 해소, 품질 관문 (4권, 업무 데이터를 개체 모델로 올린다)
 *
 * 쇼츠형 설명은 viz/pipeline.shorts.ts(spec id source-to-object-pipeline). 감사: node scripts/audit-short-explainer.mjs
 * 근거(모두 2026-12-25에 열어 확인, 요약 도구): Splink 펠레지-선터 이론·차단 규칙 문서, Palantir Foundry 안티패턴·모범 사례·편집 적용·스키마 이주 문서,
 *   dbt 데이터 테스트, OpenLineage, OpenSanctions Pairs(arXiv 2603.11051 초록), Fowler의 bitemporal 글은 이 글이 아니라 식별자·시간·이력 글에서 씀.
 * 예제: 지어낸 다온부품유통(공급사 이름·코드는 허브 글 data.ts를 따른다: 청솔정밀 V-203, 마루씰 V-311, 해오름부품 V-402·V-405)(공유 예제 허브 late-order-ontology-walkthrough와 같은 숫자). 오늘 2027-01-05, 약속 2027-01-15, 발주 7731 입고 01-28 + 출하 2일 = 15일 지연,
 *   마루씰 7일·18,500원, 청솔정밀 15,000원, 40 × 3,500 = 140,000원.
 * 이 글이 더한 가정(허브 글에 없음): V-402에만 P-00417 발주 이력이 있다는 것, 해오름부품 세 줄의 결정 날짜와 사업자 번호 대조(마스터 V-402·V-405와 S-402는 허브 글의 값), 발주 7745(주문 참조 "1042 2번 라인"),
 *   m·u·λ(λ 0.1, 이름 정확 일치 m 0.80 u 0.001 등), 비용 비율 100, 1,000건 차단 칸, 120쌍 중 114쌍, 100쌍 중 90쌍, 지연 구간 24시간·40분·10분.
 * 실행 확인(Python 3.12 표준 라이브러리, SQLite): 품번 정규화, 이름 정규화, 쌍 수와 차단 비교량, 무게와 확률(청솔정밀 11.38 → 0.9996, 해오름부품 V-402 11.38 → 0.9996과 V-405 5.18 → 0.9732,
 *   마루씰 대 청솔정밀 −8.77 → 0.0023), Splink 문서 예의 합 9.47, 유니온-파인드 3+4 → 7, 품질 관문 질의, 정정 표 조인.
 * 선행: 식별자·시간·이력(정본 키와 대응표). 이 글이 소유하지 않는 것: 문장에서 뽑은 mention의 해소(knowledge-graph-construction).
 */
export default function SourceTablesToObjectsEntityResolutionArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Matching />
      <Gate />
    </div>
  );
}
