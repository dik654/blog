import Cases1 from "./forward-deployed-field-cases/Cases1";
import Cases2 from "./forward-deployed-field-cases/Cases2";
import Cases3 from "./forward-deployed-field-cases/Cases3";
import Cases4 from "./forward-deployed-field-cases/Cases4";

/**
 * 현장 사례집: 실제 현장 배치 엔지니어가 마주친 문제와 한 일 (실무 현장 묶음 F1 바로 뒤, F2 앞)
 *
 * 쇼츠형 설명 셋: viz/hour.shorts.ts(spec id fde-first-real-data-hour, 1절), viz/nine.shorts.ts(fde-nine-seconds, 8절), viz/exit.shorts.ts(fde-exit-layers, 11절).
 * 감사: node scripts/audit-short-explainer.mjs
 * 근거(모두 2026-12-25에 원문을 직접 열어 확인, 장면마다 출처 성격을 본문에 밝힘): FDE Hub 게스트 글과 한 주 글과 설문,
 *   쿠레시 회고(보관 사본), 콘스탄틴 글, 가네시 기고와 강연 요약, Bazyl Horsey 블로그, DEV 개인 글, LinkedIn 엔지니어링 글,
 *   후세인 글, The Register·CBC·BuzzFeed 보도, 에베를뢰프 글, PostHog·Vannevar 회사 글.
 * 공유 숫자: 지어낸 다온부품유통의 시연 20건 → 정답 사례 60건 중 22건 오답(세트 품번 9·부분 입고 8·금지 메모 5),
 *   정답률 63.3% → 78.3%, 유형 기준 진척 1/3. 이 숫자는 모두 가정이고 실제 사례(보험사 80%, LinkedIn 80/95%)의 모양만 빌렸다.
 *   앞 글과 같은 다온 숫자(15일 지연, 140,000원)는 이 글에서 다시 계산하지 않고 링크만 건다.
 * 실제 사례의 숫자는 출처가 말한 그대로이며 본인 서술·2차 보도·회사 글임을 장면마다 밝혔다. 채용·지원 관점은 쓰지 않았다.
 */
export default function ForwardDeployedFieldCasesArticle() {
  return (
    <div className="space-y-16">
      <Cases1 />
      <Cases2 />
      <Cases3 />
      <Cases4 />
    </div>
  );
}
