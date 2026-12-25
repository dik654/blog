import Keys from "./ontology-identifiers-time-history/Keys";
import Time from "./ontology-identifiers-time-history/Time";
import Change from "./ontology-identifiers-time-history/Change";

/**
 * 키가 흔들리면 전부 흔들린다: 식별자, 시간 두 축, 이력을 두는 자리 (4권, 업무 데이터를 개체 모델로 올린다)
 *
 * 쇼츠형 설명은 viz/key.shorts.ts(spec id key-hangs-edits-links-logs)와 viz/time.shorts.ts(spec id valid-time-and-record-time). 감사: node scripts/audit-short-explainer.mjs
 * 근거(모두 2026-12-25에 열어 확인, 요약 도구): Martin Fowler "Bitemporal History", Kimball Group SCD 1·2형, Palantir Foundry 안티패턴·스키마 이주·편집 적용·모범 사례 문서.
 * 예제: 지어낸 다온부품유통(예제 허브 late-order-ontology-walkthrough와 같은 숫자). 오늘 2027-01-05, 약속 01-15, 발주 7731 입고 01-28(+출하 2일 = 15일 지연),
 *   마루씰 7일·18,500원, 청솔정밀 15,000원.
 * 이 글이 더한 가정: 1월 6일 영업이 SO-1042/2 약속일을 1월 30일로 수정, 파일에 SO-1041/1이 새로 들어옴, 해오름부품 승인 1/12 결정·1/14 기록,
 *   발주 7731 예정일 2026-12-20에 01-10 → 2027-01-03에 01-28, 발주 1,000건 × 변경 3회, ERP 교체 2027-03-02와 새 키 2027-A-000781.
 * 실행 확인(Python 3.12 표준 라이브러리, SQLite): 행 번호 키로 편집이 다른 행에 붙음, 해시 키(S-7242241384 대 S-49cd428c86), 구분자 충돌, int("00417"),
 *   이중 시간 질의 네 값, 예정일별 지연 −3일과 +15일, 대체 가능 마지막 날 01-06과 서울 대 UTC 판정, 대응표로 새 키 조회.
 * 노트와 달라진 곳: 원천 키들의 정렬 해시를 대리 키로 쓰라는 초안은 새 원천이 합류하면 키가 바뀌어, 기준 키 하나의 해시를 대응표에 저장하는 규칙으로 바꿨다.
 */
export default function OntologyIdentifiersTimeHistoryArticle() {
  return (
    <div className="space-y-16">
      <Keys />
      <Time />
      <Change />
    </div>
  );
}
