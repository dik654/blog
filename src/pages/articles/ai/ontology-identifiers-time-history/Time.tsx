import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TWO_TIME_AXES_SHORT } from "./viz/time.shorts";
import { ID_UNIT_HEAD } from "./viz/heads.shorts";
import { ID_HISTORY_HEAD } from "./viz/heads.shorts";
import { ID_DERIVED_HEAD } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: 5(units) → 6(two-axes) → 7(history) → 8(derived). 숫자는 ../ontology-identifiers-time-history.tsx 머리 주석의 공유 숫자. */
export default function Time() {
  return (
    <>
      <section id="units" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 단위와 빈 값의 뜻을 이름에 박는다</h2>
        <ShortExplainer spec={ID_UNIT_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            엑셀의 리드타임 칸에는 <code>20일</code>도 있고 <code>5</code>도 있다. 5가 닷새인지 5주인지는 칸을 만든 사람만 알고, 단가도 원인지 천 원인지가 칸마다 다를 수 있다. 그래서 <code>leadTimeDays</code>, <code>unitPriceKrw</code>처럼 속성 이름에 단위를 박는다.
          </p>
          <p className="leading-7">
            원천마다 단위가 다르면 파이프라인에서 환산하되 원래 값을 버리지 않는다. 3주는 21일, 18.5천 원은 18,500원이 된다(실행 확인). 환산한 값과 원래 값이 함께 남아 있어야 나중에 원천을 대조할 수 있다.
          </p>
          <p className="leading-7">
            날짜와 시각도 구별한다. 약속 납기는 달력의 하루라서 날짜 타입이지만, 편집이 원천보다 새로운지 따지는 비교에는 시각이 필요하다. Foundry 문서는 &quot;최근 값 우선&quot; 병합 전략에 쓰는 속성이 날짜가 아니라 타임스탬프 타입이어야 한다고 적는다(2026-12-25 확인). 시간대가 없는 날짜는 8절에서 다시 문제가 된다.
          </p>
          <p className="leading-7">
            빈 값은 모르는 것인지, 해당이 없는 것인지, 아직 정해지지 않은 것인지 겉으로는 구별되지 않는다. 해오름부품의 리드타임 칸이 비어 있을 때 지금까지 한 번도 안 적은 것인지 이 부품에는 해당이 없는 것인지에 따라 대체 후보 목록에서 뺄지가 달라진다. 그래서 속성 설명에 빈 값을 어떻게 읽는지 한 줄 적어 둔다.
          </p>
        </div>
      </section>

      <section id="two-axes" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 시간 두 축: 현실에서 참이던 때와 우리가 안 때</h2>
        <ShortExplainer spec={TWO_TIME_AXES_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            값에 붙는 날짜는 한 가지가 아니다. Martin Fowler의 글은 실제 시간(그 사실이 현실에서 참이던 시간)과 기록 시간(우리가 그 사실을 알고 기록한 시간)을 가르며, 각각 유효 시간과 트랜잭션 시간이라고도 한다고 적는다(2026-12-25 확인). 그 글의 예에서는 한 직원의 급여가 소급 인상과 뒤이은 정정으로 세 번 다르게 기록되는데도 그날 우리가 알던 값이 그대로 남는다.
          </p>
          <p className="leading-7">
            같은 일이 예제에서도 생긴다. 해오름부품의 승인은 1월 12일에 위원회가 정했는데 구매팀이 엑셀에 입력한 것은 1월 14일이었다고 가정한다. 그 이틀 사이에 구매 담당자가 대체 후보를 고르면 화면은 심사중이라고 알려 주었고, 그날의 판단은 그 정보로는 옳았다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 상황을 표에 넣으면 같은 승인 값이 줄 세 개로 남는다. 줄마다 유효 기간(현실)과 기록 기간(시스템)을 모두 들고 있고, 처음 기록이 틀려서가 아니라 사실이 두 번에 걸쳐 알려졌기 때문에 줄이 나뉜다. 기록이 끝난 줄은 지우지 않고 기록의 끝만 닫는다.
          </p>
        </div>
        <pre className={PRE}>{`offer         status     valid_from  valid_to    rec_from    rec_to
S-402|P-00417 IN_REVIEW  2026-12-10  9999-12-31  2026-12-10  2027-01-14   -- 처음 기록(나중에 닫힘)
S-402|P-00417 IN_REVIEW  2026-12-10  2027-01-12  2027-01-14  9999-12-31   -- 01-14에 고쳐 적은 현실
S-402|P-00417 APPROVED   2027-01-12  9999-12-31  2027-01-14  9999-12-31   -- 01-12부터 승인

select status from appr
 where valid_from <= :v and :v < valid_to and rec_from <= :r and :r < rec_to;
-- v=01-13, r=01-13 -> IN_REVIEW   (1/13에 우리가 알던 1/13)
-- v=01-13, r=01-20 -> APPROVED    (1/20에 아는 1/13)
-- v=01-10, r=01-13 -> IN_REVIEW,  v=01-10, r=01-20 -> IN_REVIEW
-- 실행 확인(SQLite). 해오름부품 승인 날짜는 이 글이 더한 가정이고, 열 이름은 설명용`}</pre>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">질문</th>
                <th className="py-2 pr-3">기록 시간을</th>
                <th className="py-2 pr-3">답</th>
                <th className="py-2">쓰는 곳</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">1/13에 화면이 보여 준 1/13의 상태</td><td className="py-2 pr-3">1/13에 맞춤</td><td className="py-2 pr-3">심사중</td><td className="py-2">그날의 지시가 왜 그랬는지 따질 때</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">지금 아는 1/13의 상태</td><td className="py-2 pr-3">오늘로</td><td className="py-2 pr-3">승인</td><td className="py-2">실제로 대체가 가능했는지 사후에 볼 때</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 구분이 없으면 Q5(지난 분기에 누가 어떤 대체 지시를 했고 결과가 어땠나)의 답이 흔들린다. 승인되지 않은 공급사로 지시했다는 비난과 그날은 심사중이라 고를 수 없었다는 사실이 같은 데이터에서 동시에 나오기 때문이다. 지시를 기록할 때 그 순간 본 값을 함께 적어 두는 이유도 같다.
          </p>
          <p className="leading-7">
            모든 속성에 두 축을 다 둘 필요는 없다. 입고 예정일은 공급사의 예측이라 현실의 유효 기간이 따로 없고 기록 시간만 의미가 있다는 것이 이 글의 판단이다.
          </p>
          <p className="leading-7">
            발주 7731의 예정일이 2026-12-20에는 1월 10일이었고 2027-01-03에 1월 28일로 바뀌었다고 가정해 보자. 출하 2일을 더한 도착일에서 약속일 1월 15일을 빼면 12월 20일 기록으로는 −3일(3일 일찍), 1월 3일 기록으로는 +15일(지연)이다(실행 확인). 라인이 지연 목록에 오른 날이 1월 3일이라는 사실은 기록 시간에서 나온다.
          </p>
        </div>
      </section>

      <section id="history" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 이력을 두는 세 방법과 버전 객체의 함정</h2>
        <ShortExplainer spec={ID_HISTORY_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            값이 바뀔 때 이력을 남기는 방법은 크게 덮어쓰기, 새 행을 더하고 유효 시작·끝을 두기, 이전 값을 담는 열 하나 두기로 갈리며, 데이터 웨어하우스에서는 이를 느리게 변하는 차원의 1형·2형·3형이라고 부른다. Kimball 그룹의 설명에서 1형은 옛 값을 덮어써 이력을 잃는 방식이고, 2형은 새 행을 더하며 행의 유효 시작·끝과 현재 행 표시 같은 열을 둔다(2026-12-25 확인). 3형은 열어 본 쪽에 정의가 없어 확인하지 못했다.
          </p>
          <p className="leading-7">
            운영 온톨로지에서 2형을 그대로 흉내 내면 같은 객체 타입에 버전 객체가 여럿 생긴다. Foundry 문서는 이를 &quot;time machine&quot; 안티패턴이라 부르며, 복사본을 구별하려고 version, revision, isCurrent 같은 속성이 생기고 현재 상태와 링크가 모호해진다고 설명한다. 처방은 개체당 객체 하나에 현재 상태를 두고, 이력은 연결된 객체 타입이나 편집 이력, 시계열 속성에 두는 것이다.
          </p>
          <p className="leading-7">
            예제로 보면 모호함이 바로 드러난다. 발주 7731의 예정일이 두 번 기록되어 버전 객체 둘이 생겼다면 할당 alloc_1은 어느 쪽을 가리킬까? &quot;열린 발주가 몇 건인가&quot;를 세려면 현재 버전만 걸러야 하고, 발주 1,000건이 평균 3번 바뀌면 객체는 4,000개가 된다(가정). 이 구조에서는 집계마다 isCurrent 조건을 잊지 않아야 한다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">설계</th>
                <th className="py-2 pr-3">발주 1,000건 × 변경 3회(가정)</th>
                <th className="py-2 pr-3">&quot;열린 발주&quot; 세기</th>
                <th className="py-2">할당 링크</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">버전 객체</td><td className="py-2 pr-3">객체 4,000개</td><td className="py-2 pr-3">현재 버전 조건이 필요</td><td className="py-2">어느 버전인지 모호</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">객체 하나 + 이력 타입</td><td className="py-2 pr-3">객체 1,000개 + 이력 3,000행</td><td className="py-2 pr-3">객체 수가 곧 발주 수</td><td className="py-2">발주 하나를 가리킴</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이력 타입은 6절의 두 축 표와 같은 모양이다. 객체에는 지금 보이는 값이 있고 이력 타입에는 (정본 키, 속성, 값, 유효 기간, 기록 기간) 줄이 쌓인다. 질문이 지금 값만 요구하면 이력을 열지 않고, 사후 분석이 필요할 때만 이력을 읽는다.
          </p>
        </div>
      </section>

      <section id="derived" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 오늘 날짜에 기대는 값은 미리 계산하면 자정에 틀린다</h2>
        <ShortExplainer spec={ID_DERIVED_HEAD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            파생 속성은 미리 계산해 두면 빠르지만 갱신 주기만큼 늦고, 읽을 때 계산하면 언제나 최신이지만 비용이 든다. 어느 쪽이 맞는지는 값이 오늘 날짜에 기대는지에 달렸다. 가령 발주 7731의 지연 일수는 예정일과 약속일만으로 정해져 미리 계산해도 되지만, 대체하면 납기를 맞추는지에는 오늘 날짜가 들어간다.
          </p>
        </div>
        <CalculationWalkthrough
          title="대체 가능한 마지막 날 손계산"
          question="마루씰(리드타임 7일, 출하 2일)로 대체하면 약속일 1월 15일을 맞추는 마지막 날은 언제인가?"
          scope="리드타임 7일과 출하 2일, 약속일 1월 15일은 예제 허브의 값이다. 실행 확인: 파이썬 날짜 계산."
          steps={[
            { label: "발주해서 도착까지", expression: "7일 + 2일", result: "9일", reason: "오늘 발주하면 입고까지 리드타임, 출하까지 2일이다." },
            { label: "마지막 발주일", expression: "1월 15일 − 9일", result: "1월 6일", reason: "이날 발주하면 정확히 1월 15일에 도착한다." },
            { label: "1월 5일 판정", expression: "1월 5일 + 9일 = 1월 14일 ≤ 1월 15일", result: "가능", reason: "예제 허브의 판정과 같고 하루 여유가 있다." },
            { label: "1월 7일 판정", expression: "1월 7일 + 9일 = 1월 16일 > 1월 15일", result: "불가능", reason: "같은 라인과 같은 공급사인데 이틀 지나면 답이 뒤집힌다." },
          ]}
          conclusion="이 값을 1월 5일 밤에 계산해 저장해 두면 1월 7일 아침 화면에는 &quot;가능&quot;이 남아 있고, 구매 담당자는 이미 불가능해진 대체 발주를 지시하게 된다."
          caveats={["1월 15일과 9일은 가정한 예제 값이고, 영업일이나 공휴일은 계산하지 않았다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            오늘이 어느 시간대의 오늘인지도 문제다. 서울의 2027-01-07 오전 8시는 UTC로는 1월 6일 23시라서, UTC 서버가 &quot;오늘&quot;을 1월 6일로 읽으면 이미 불가능한 날에 가능하다고 답한다(실행 확인). 그래서 날짜는 시간대와 함께 정하고 기준 시각을 화면에 같이 보인다.
          </p>
          <p className="leading-7">
            정리하면, 오늘에 기대는 값은 읽을 때 함수로 계산하거나, 미리 계산하더라도 &quot;몇 시 기준&quot;을 붙여 보이고 만료 시각이 지나면 다시 계산한다.
          </p>
        </div>
      </section>
    </>
  );
}
