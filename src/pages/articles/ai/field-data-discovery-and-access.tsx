import Opening from "./field-data-discovery-and-access/Opening";
import Profile from "./field-data-discovery-and-access/Profile";
import Access from "./field-data-discovery-and-access/Access";

/**
 * 데이터 파악과 접근: 낯선 회사의 표를 일주일 안에 읽는 순서, 믿을 열, 접근과 보안 (4권 현장 엔지니어 묶음 F3)
 *
 * 쇼츠형 설명은 viz/profiling.shorts.ts(spec id field-profiling-order). 감사: node scripts/audit-short-explainer.mjs --strict
 * 구성: 지어낸 다온부품유통의 가상 추출 파일 둘(주문 라인 1,998행·발주 1,500행, 난수 씨앗 7)을 파이썬 3.12와 SQLite로 프로파일링하고,
 *   실제 사례(가네시의 기원 시각 사고, 콘스탄틴의 같은 값 두 열, 쿠레시의 접근 협상)는 출처 성격을 밝혀 짧게만 가져온다.
 *   12주 일정과 접근 12영업일은 field-project-twelve-weeks, 1970 사고 상세는 forward-deployed-field-cases, 정규화·개체 해소는 source-tables-to-objects-entity-resolution이 소유한다.
 * 근거(모두 2026-12-25에 원문을 열어 확인): 쿠레시 회고(서브스택 판), 콘스탄틴 글, 가네시 Latent Space 기고, SQLite URI 문서, PostgreSQL GRANT 문서.
 * 공유 숫자(모두 설명용 가정, 직접 센 값): 주문 라인 1,998행·키 1,990·주문 1,006, 발주 1,500행·번호 1,476(24개가 두 번), 파싱 1,407/1,500=93.8%,
 *   라인 쪽 977/1,990=49.1%, 공급사 코드 1,304/1,500=86.9%(V-502 196행), 품번 글자 일치 340/1,500=22.7%→규칙 적용 뒤 100%,
 *   eta 9999-12-31 83행(5.5%, 라인 78개), created_at 1970-01-01 3행, 약속일=요청일 1,986/1,986, 갱신 흔적 53/1,500=3.5%(상태 변경 24, 예정일 최대 29),
 *   담당자 다섯 건 4/5 일치(SO-1061/3 어긋남), SO-1042/2 15일 지연(허브 숫자).
 * 코드: 프로파일링·일치율·다섯 건·마스킹·읽기 전용 연결은 실제 실행했다. PostgreSQL GRANT 의사 표기는 실행하지 않았다.
 */
export default function FieldDataDiscoveryAndAccessArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Profile />
      <Access />
    </div>
  );
}
