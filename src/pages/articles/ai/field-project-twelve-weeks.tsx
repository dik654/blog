import Opening from "./field-project-twelve-weeks/Opening";
import Data from "./field-project-twelve-weeks/Data";
import Pilot from "./field-project-twelve-weeks/Pilot";
import Handoff from "./field-project-twelve-weeks/Handoff";
import Check from "./field-project-twelve-weeks/Check";

/**
 * 현장 프로젝트 12주: 첫 방문에서 인수인계까지, 주마다 남기는 것 (4권 현장 엔지니어 묶음 F2)
 *
 * 쇼츠형 설명은 viz/weeks.shorts.ts(spec id field-twelve-weeks). 감사: node scripts/audit-short-explainer.mjs
 * 구성: 지어낸 예제(다온부품유통)의 열 장면 각각에 실제 사건 하나를 근거로 붙이고, 장면 끝 SceneBasis 상자에서
 *   "지어낸 부분 / 실제 사례에 기댄 부분 / 출처의 성격"을 나눠 적는다. 주차별 일정은 공개 자료에 없어 저자의 구성이다.
 * 근거(모두 2026-12-25에 원문을 열어 확인): 1인칭 회고 둘(nabeelqu, sarahconstantin), AI Engineer 강연 요약 페이지,
 *   FDE Hub 기고 둘, Hamel Husain 글, ZenML 요약과 TNW 기사(2차), The Register, BuzzFeed News, Ewerlöf 글,
 *   InformationWeek, First Round Review, 개인 블로그 1인칭 글 하나.
 * 공유 숫자(모두 설명용 가정): 2027-01-05 시작, SO-1042/2의 15일 지연과 마루씰 대체 140,000원(40 × 3,500),
 *   발주 1,200건 중 1,092건 일치(91.0%)·108건 남음(세트 64, 단종 대체 44)·9999-12-31 자리표시 72건(6%),
 *   정답 사례 60건 중 22건 틀림(세트 9, 부분 입고 8, 금지 공급사 5)·38/60=63.3%→43/60=71.7%,
 *   제안 29건 중 9건 승인(31.0%)→33건 중 24건(72.7%), 접근 계정은 신청 후 12영업일(3주차 수요일).
 * 코드 두 조각은 파이썬 표준 라이브러리로 실제 실행해 출력을 확인했다.
 */
export default function FieldProjectTwelveWeeksArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Data />
      <Pilot />
      <Handoff />
      <Check />
    </div>
  );
}
