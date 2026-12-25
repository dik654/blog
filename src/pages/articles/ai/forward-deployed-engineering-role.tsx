import Opening from "./forward-deployed-engineering-role/Opening";
import Boundaries from "./forward-deployed-engineering-role/Boundaries";
import Road from "./forward-deployed-engineering-role/Road";
import Limits from "./forward-deployed-engineering-role/Limits";

/**
 * 현장 배치 엔지니어는 무엇을 하는가: 자갈길을 내는 일과 고속도로로 만드는 일 (실무 현장 묶음 F1)
 *
 * 쇼츠형 설명은 viz/road.shorts.ts(spec id fde-gravel-to-highway). 감사: node scripts/audit-short-explainer.mjs
 * 근거(모두 2026-12-25에 열어 확인): Palantir·OpenAI·Anthropic 공고, 쿠레시 회고(보관 사본), 맥그루 대담 대본(제3자),
 *   가네시 강연 요약과 기고, 마브리·케이건·오로스 글, KDnuggets, a16z, Vannevar Labs·PostHog 회사 글, FDE Hub 설문, CIO 기고.
 * 공유 숫자: 지어낸 부품 유통사 다온부품유통의 SO-1042 두 번째 줄. 약속 1월 15일, 발주 7731 입고 1월 28일, 출하 2일 가정 →
 *   도착 1월 30일(15일 지연). 대체 마루씰 리드타임 7일 → 1월 12일 입고, 1월 14일 도착, 추가 비용 40 × (18,500 − 15,000) = 140,000원.
 *   (회사·인물·수치 모두 설명용 가정. 예제 회사 이름은 .ops-logs/l_example_names.md를 따른다.)
 * 실제 사례에 근거한 숫자: 47쪽·지표 14개·네 시간(강연 요약), 시제품 14개·접음 2·제품팀 3(회사 글), 설문 24명·17명·4·9·7·12(작은 표본),
 *   Palantir 게시판 315건 중 Dev 97·Delta 57·Echo 26(직접 집계), 증가율 5,230%·729%(KDnuggets 경유).
 * 채용·지원 관점은 쓰지 않았다(직무를 수행하는 방법으로만 서술).
 */
export default function ForwardDeployedEngineeringRoleArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Boundaries />
      <Road />
      <Limits />
    </div>
  );
}
