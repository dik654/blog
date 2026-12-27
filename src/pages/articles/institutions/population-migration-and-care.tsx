import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TOWN, MOVE, BASE, BALANCE, LIMITS } from "./population-migration-and-care/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import AgeGridViz from "./population-migration-and-care/viz/AgeGridViz";
import CareLedgerViz from "./population-migration-and-care/viz/CareLedgerViz";
import CareTimeMoneyViz from "./population-migration-and-care/viz/CareTimeMoneyViz";
import CohortShiftViz from "./population-migration-and-care/viz/CohortShiftViz";
import DependencyRatioViz from "./population-migration-and-care/viz/DependencyRatioViz";

export default function Article() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">인구가 같은 두 마을에 같은 가게가 필요할까?</h2>
        <ShortExplainer spec={TOWN} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            똑같이 100명이 사는 마을이라도 어린이가 많은 곳과 하루 종일 일할 수 있는 사람이 많은 곳은 필요한 가게와 서비스가 다르다. 가족을 돌보느라 일할 시간을 내지 못하는 사람도 있다. 돈을 버는 데 쓸 수 있는 시간은 생활 여건에 따라 달라진다.
          </p>
          <p className="leading-8">한 마을의 인구가 어떻게 달라지는지, 한 가구에서 하루를 어떻게 나눠 쓰는지 따라가 보자. 학교와 주택, 병원, 일자리 수요가 인구와 똑같은 속도로 움직이지 않는 이유를 찾을 수 있다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">먼저 마을에 누가 들어오고 누가 떠나는지 살펴보자.</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">새로 이사 오는 사람도 있고 남아서 나이를 먹는 사람도 있다</h2>
        <ShortExplainer spec={MOVE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            마을에는 새로 태어난 사람과 이사 온 사람이 있다. 세상을 떠나거나 다른 곳으로 이사한 사람도 있다. 계속 남아 있는 사람도 나이가 들면서 학교를 졸업하고 직업을 바꾸고 돌봄이 필요한 시기를 맞는다.
          </p>
          <p className="leading-8">생활하려면 일해서 버는 돈과 누군가를 돌볼 시간이 모두 필요하다. 가족과 공공기관, 민간업체가 돌봄을 나눠 맡는다. 돌보는 사람이 바뀌면 누구에게 얼마를 내야 하는지, 어느 시간에 일할 수 있는지도 달라진다.</p>
        </div>

        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">한 마을의 인구는 1년 동안 얼마나 변할까? 한 가구에서 일에 쓸 수 있는 시간은 하루에 얼마나 될까?</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">마을의 100명과 한 가구의 하루 8시간</h2>
        <ShortExplainer spec={BASE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            연초 A 마을에 100명이 산다고 하자(가정). 한 해 동안 출생 2명, 사망 1명, 전입 3명, 전출 2명을 같은 거주지 기준으로 센다. 연초에 0–14세는 20명, 15–64세는 60명, 65세 이상은 20명이다. 60명 중 실제 유급 취업자는 45명으로 가정한다.
          </p>
          <p className="leading-8">
            그중 한 가구의 성인에게 하루 8시간이 있고 가족을 돌보는 데 4시간이 필요하다고 하자(가정). 돌봄과 유급 일을 동시에 할 수 없고 통근과 휴식은 생략하면 밖에서 일할 수 있는 시간은 4시간이다. 모든 가구의 시간표가 이와 같지는 않다.
          </p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">마을에서는 1년 동안 변한 인구를 세고 가구에서는 하루에 쓸 수 있는 시간을 센다. 먼저 마을의 연말 인구를 구해 보자.</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">출생과 사망, 전입과 전출을 나눠 세는 이유</h2>
        <ShortExplainer spec={BALANCE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">연초 100명에 태어난 2명을 더하고 사망한 1명을 빼면 101명이다. 여기에 전입 3명을 더하고 전출 2명을 빼면 102명이 된다. 늘어난 2명 중 1명은 출생과 사망의 차이에서, 1명은 전입과 전출의 차이에서 나왔다.</p>
          <p className="leading-8">이 그림에서 알 수 있는 것은 전체 인구다. 전입한 3명이 아기인지 취업할 수 있는 성인인지 모르면 당장 일할 사람이 3명 늘었다고 결론 내릴 수 없다. 그래서 인구를 나이별로 나눠 기록한다.</p>
        </div>
        <NumericPath title="(가정) 같은 거주지·같은 1년의 사람 수" steps={[{"label": "연초", "value": "100명", "detail": "출발 시점"}, {"label": "출생−사망", "value": "+1명", "detail": "2−1"}, {"label": "전입−전출", "value": "+1명", "detail": "3−2"}, {"label": "연말", "value": "102명", "detail": "나이별 구성은 별도"}]} />

        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">102명 중 누가 무엇을 사며 얼마나 일할 수 있을지 알려면 어떤 정보가 더 필요할까?</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">같은 나이라도 일할 수 있는 조건이 다르다</h2>
        <AgeGridViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">연초에 15–64세인 60명을 모두 취업자로 세면 실제 45명보다 15명을 더 센다. 이 15명 중에는 공부하거나 일자리를 구하는 사람, 건강 때문에 일하지 못하는 사람, 가족을 돌보는 사람이 있을 수 있다. 일하지 않는 이유에 따라 필요한 지원도 다르다.</p>
          <p className="leading-8">이주한 사람도 나이가 맞는다고 바로 직장을 얻지는 않는다. 언어와 자격, 거주지에서 일자리까지의 거리, 합법적으로 일할 권리와 고용주의 채용 조건이 맞아야 한다. 가족과 함께 이사하면 학교와 주택, 돌봄 수요도 생긴다.</p>
          <p className="leading-8">
            하루 8시간 중 가족을 돌보는 데 필요한 4시간을 남는 시간에 알아서 해결할 수 있을까? 방문 일정이 근무시간과 겹치거나 다른 사람에게 돌봄을 맡길 돈이 없으면 일을 줄여야 할 수 있다. 이런 제약을 빼면 노동공급을 실제보다 크게 잡는다.
          </p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">나이에 따라 구한 비율과 실제 일하는 시간을 어떻게 구별할까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">인구 장부와 연령 부양비, 돌봄 노동</h2>
        <DependencyRatioViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            처음 인구에 태어난 사람과 새로 이사 온 사람을 더하고 사망하거나 이사 나간 사람을 빼는 기록을 인구의 잔액·출입 장부라고 한다. 관측 기간의 길이와 거주자를 정하는 기준이 같아야 계산이 맞는다.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">15–64세 인구를 분모로, 다른 연령 인구를 분자로 놓은 비율을 여기서는 연령 부양비라고 한다. UN 표준 지표명은 총부양비(total dependency ratio)다. A 마을은 (20+20)/60×100=약 66.7이다. 15–64세 100명당 다른 연령이 66.7명이라는 뜻이다. 65세 이상은 모두 경제적으로 의존한다거나 15세부터 모두 취업한다고 볼 수는 없다.</p>
          <p className="leading-8">다른 사람의 생활과 능력을 유지하도록 돕는 활동이 돌봄 노동이다. 식사를 직접 돕거나 청소와 준비를 맡아 간접적으로 돌볼 수도 있다. 임금을 받는지와 실제로 노동을 하는지는 다른 질문이다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">연초 인구 100명으로 출발한 마을과 하루 8시간을 쓸 수 있는 가구를 다시 살펴보자.</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">마을 인구 102명과 가구에 더 남은 1만 원은 어떻게 계산했을까?</h2>
        <CareTimeMoneyViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">연말 인구는 100+2−1+3−2=102명이다. 전입자가 모두 어린이라도 102명이라는 결과는 같다. 다만 전입으로 당장 일할 성인이 늘지는 않는다. 20/60/20은 연초의 연령별 인구다. 연말의 연령별 인구를 구하려면 사망하거나 이동한 사람의 나이와 주민들의 생일을 알아야 한다.</p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            가족 돌봄 4시간 중 2시간을 외부 서비스에 맡긴다고 하자(가정). 요금은 시간당 1.5만 원이다. 비운 2시간 동안 시간당 2만 원을 받고 일하면 수입이 4만 원 늘고 서비스 요금으로 3만 원이 나간다. 차액은 1만 원이다. 세금과 통근비는 생략했다.
          </p>
          <p className="leading-8">서비스가 집에서 너무 멀거나 고용주가 근무시간을 늘려 주지 않으면 4만 원을 더 벌 수 없다. 서비스를 안정적으로 이용할 수 있어야 하고 돌봄을 받는 사람의 필요에도 맞아야 한다. 시간을 비울 수 있는지와 그 시간에 돈을 벌 수 있는지는 따로 확인한다.</p>
        </div>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">마을에서 학교에 다닐 아이가 몇 명일지 알려면 연령별 인구가 어떻게 달라지는지도 알아야 한다. UN은 이를 어떻게 계산할까?</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">UN은 같은 나이의 사람들을 한 해씩 옮겨 센다</h2>
        <CohortShiftViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">UN의 WPP2024 방법론에서는 현재 인구를 나이와 성별로 나눈 뒤 출생과 사망, 이동을 반영해 다음 해 인구를 구한다. 총인구에 같은 증가율만 계속 곱해서는 A 마을 102명 중 학교에 다닐 사람이 얼마나 될지 알기 어렵다.</p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            지금 10세인 집단에서 다음 해까지 살아남은 사람은 11세 집단으로 옮긴다. 새로 태어난 2명은 새 연령 집단에 들어간다. 전입 3명과 전출 2명은 각자의 나이에 맞춰 반영한다. 이 사례에는 자세한 나이가 없어 다음 해 학생 수를 계산할 수 없다.
          </p>
          <p className="leading-8">나이가 같은 집단마다 생존과 출생, 이동을 반영하며 한 해씩 옮기는 방식을 코호트 요인법이라고 한다. WPP2024 방법론은 이를 cohort-component method for projecting population(CCMPP)이라 부른다. 2024판의 추계와 전망에서 핵심이 되는 방법이다.</p>
          <p className="leading-8">UN은 나라 사이의 이동을 순국제이동(net international migration)으로 추정한다. 마을의 전입 3명과 전출 2명을 따로 세는 대신 순이동 3 − 2 = +1명만 나이별로 나눠 반영하는 셈이다. 앞에서 전입과 전출을 구분한 것은 마을을 설명하기 위해서다. UN의 방법을 그대로 옮긴 것은 아니다.</p>
          <p className="leading-8">2024판 전망값에는 앞으로의 출생과 사망, 이동에 관한 가정이 들어간다. 먼 미래로 갈수록 정책과 생활 여건의 변화가 쌓인다. 중간 시나리오와 함께 불확실성의 범위도 살펴야 한다.</p>
        </div>

        <SourceApplication source="UN DESA · WPP2024 Methodology, p.1–2 및 II.G" excerpt="fertility, mortality, and migration" application="100명에서 102명으로 늘어난 결과는 세 경로를 합친 값이다. 다음 해에 학생과 노동자, 고령자가 몇 명일지 알려면 각 연령 집단에서 살아남아 한 살씩 나이를 먹는 사람과 출생이나 이동으로 각 나이에 더해지는 인원을 알아야 한다." />
        <CitationBlock source="UN DESA · WPP2024 Methodology, p.1–2 및 II.G" citeKey={1} href="https://population.un.org/wpp/assets/Files/WPP2024_Methodology.pdf">2024판은 연령과 성별에 따라 출생과 사망, 국제이동을 적용해 다음 해의 인구를 계산한다. 추정과 전망을 구분한다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">나이별 인구를 나눠 본 것처럼 돌봄 시간도 돈을 받고 하는 일과 받지 않는 일로 나눠 보자.</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">ILO의 돌봄 범위에는 집에서 가족을 돌본 4시간도 들어간다</h2>
        <CareLedgerViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">ILO는 유급 서비스와 함께 가족과 공동체가 무급으로 맡은 활동도 돌봄으로 본다. A 가구가 돌봄에 돈을 쓰지 않았다고 4시간을 0으로 적으면 실제로 일할 시간을 제한하는 조건이 사라진다.</p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">2시간을 유료 서비스에 맡기면 장부에는 3만 원의 거래가 새로 기록된다. 그전에도 가족이 같은 2시간 동안 돌봄을 맡고 있었다. 통계에 잡히는 지출과 돌봄의 양과 질, 다른 일에 쓸 수 있는 시간이 각각 얼마나 늘었는지는 따로 재야 한다.</p>
          <p className="leading-8">나라를 비교할 때는 공공 서비스 이용 자격과 대기 시간, 이용 가능한 시간대, 가계 부담과 종사자의 근무조건을 확인한다. 세금으로 낸 비용을 무료로 보거나 싼 요금을 제공자의 낮은 보수와 불안정한 지위에서 떼어 놓고 보면 누가 부담을 대신 지는지 놓치게 된다.</p>
        </div>

        <SourceApplication source="ILO · Care economy, What is the care economy?" excerpt="paid and unpaid, direct and indirect" application="집에서 가족을 돌보는 4시간도 실제 노동이다. 2시간을 유료로 바꾸면 장부에 3만 원의 서비스 거래가 생긴다. 돌봄 자체가 0에서 새로 생긴 것은 아니다." />
        <CitationBlock source="ILO · Care economy, What is the care economy?" citeKey={2} href="https://www.ilo.org/topics-and-sectors/care-economy">유급과 무급, 직접과 간접 돌봄을 구분하고 제공자와 수혜자, 고용주와 서비스 기관의 범위를 2026-10-04 확인했다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">인구와 돌봄 시간을 모두 세어도 더 알아야 할 조건이 있다. 같은 연령 부양비에서 가계 부담이 달라지는 경우를 보자.</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">인구의 연령 구성만으로 나라의 앞날을 알 수 있을까?</h2>
        <ShortExplainer spec={LIMITS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">연령 부양비가 66.7로 같아도 취업률과 임금, 건강과 재산, 공공서비스가 다르면 가계 부담은 달라진다. 연금 재정도 가입과 기여, 급여 규칙과 고용에 달려 있다. 나이 비율만으로 결과를 단정할 수 없다.</p>
          <p className="leading-8">
            이주는 출발지와 도착지 모두를 바꾼다. 돈을 송금하거나 숙련을 전할 수도 있고 가족이 흩어지거나 특정 직종에서 일할 사람이 부족해질 수도 있다. 모든 이주자에게 같은 효과가 나타난다고 보기 전에 누가 언제 어떤 권리로 이동했는지 살핀다.
          </p>
          <p className="leading-8">정책 효과를 판단하려면 인구와 함께 실제 취업자와 근무시간, 시간 사용 조사 결과, 대기 시간과 돌봄의 질을 관찰해야 한다. 마을의 102명과 가구에 더 남은 1만 원은 그중 일부를 설명하려고 조건을 가정해 계산한 값이다.</p>
        </div>

        <CitationBlock source="ONS · National population projections methodology" citeKey={3} href="https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationprojections/methodologies/methodologyusedtoproducethenationalpopulationprojections">출생과 사망, 이동을 가정해 내놓은 전망이다. 한국의 장기 전망이나 다른 나라의 실제 수치를 대신할 수 없다.</CitationBlock>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">사람 수와 나이, 실제 일하고 돌보는 시간을 구별해 세 가지 질문에 답해 보자.</p>
        <ReviewPrompts questions={["전입한 3명이 모두 어린이라면 102명이라는 결과와 당장 일할 사람 수는 각각 어떻게 달라질까? (답: 7절)", "가족 돌봄 2시간을 외부에 맡기면 가구에 남는 돈이 반드시 늘어날까? (답: 7절)", "연령 부양비 66.7만 보고 연금이 고갈된다고 결론 내릴 수 있을까? (답: 10절)"]} />
      </section>
    </div>
  );
}
