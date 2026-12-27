import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { VISIT, POOL } from "./healthcare-payment-systems/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import ClaimCheckViz from "./healthcare-payment-systems/viz/ClaimCheckViz";
import DoubleCountViz from "./healthcare-payment-systems/viz/DoubleCountViz";
import KoreaFeeRouteViz from "./healthcare-payment-systems/viz/KoreaFeeRouteViz";
import MoneyPathViz from "./healthcare-payment-systems/viz/MoneyPathViz";
import PayUnitViz from "./healthcare-payment-systems/viz/PayUnitViz";
import PoolSizeViz from "./healthcare-payment-systems/viz/PoolSizeViz";
import ThreeFunctionsViz from "./healthcare-payment-systems/viz/ThreeFunctionsViz";
import VisitLedgerViz from "./healthcare-payment-systems/viz/VisitLedgerViz";

/** teach-system S→B→0…7. 공식 문서 확인 2026-10-04, 사례 수치는 가정. */
export default function HealthcarePaymentSystemsArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teaching-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">S · 창구에서 2만 원을 냈다면 병원은 얼마를 받았을까?</h2>
        <ShortExplainer spec={VISIT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">병원 창구에서 낸 돈이 진료에 들어간 돈의 전부일까? 다른 가입자와 정부가 미리 낸 돈도 병원에 들어온다. 창구 영수증에서 내가 낸 금액만 보면 진료비의 일부를 놓칠 수 있다.</p>
          <p className="leading-8">한 번 진료를 받았을 때 환자와 돈을 모아 둔 곳에서 병원으로 각각 얼마를 보내는지 따라가 보자. 병원이 어떤 진료를 더 하거나 비용을 아끼려는 이유도 돈을 받는 방식에 따라 달라진다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">환자가 창구에서 낸 돈과 병원이 받는 돈은 어디서 만나게 될까?</p>
      </section>
      <section id="black-box" data-teaching-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">B · 미리 모은 돈과 창구에서 낸 돈이 병원에서 합쳐진다</h2>
        <MoneyPathViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">사람들은 건강할 때부터 돈을 내 공동 재원을 마련한다. 아픈 사람이 치료를 받으면 지급을 맡은 곳에서 계약상 보장하는 진료인지 확인한 뒤 병원에 돈을 보낸다. 환자는 자기 몫을 따로 낸다.</p>
          <p className="leading-8">병원은 받은 돈으로 의료진의 인건비와 약품비, 시설에 드는 비용을 댄다. 어떤 진료를 할지 결정하는 사람과 진료비를 지급하는 쪽은 서로 다를 수 있다.</p>
        </div>
        <NumericPath title="돈을 모으고 진료비를 지급하기까지" steps={[{"label": "미리 모으기", "value": "1"}, {"label": "진료·지급 확인", "value": "2"}, {"label": "치료 제공하기", "value": "3"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">한 번 진료한 병원이 두 곳에서 모두 10만 원을 받는 사례로 계산해 보자.</p>
      </section>
      <section id="case" data-teaching-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">0 · 진료비 10만 원 중 환자가 2만 원, 공동 재원이 8만 원을 낸다</h2>
        <VisitLedgerViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">한 번 진료하고 병원이 받는 돈은 모두 10만 원이다(가정). 이 중 환자가 2만 원을 내고 공동 재원에서 8만 원을 지급한다. 특정 국가의 실제 본인부담률을 적용한 값은 아니다.</p>
          <p className="leading-8">이 진료에 병원이 들인 비용을 7만 원으로 잡으면 3만 원이 남는다(가정). 시설 유지비와 여러 진료에 공통으로 드는 인건비까지 7만 원 안에 모두 넣었는지에 따라 차액 3만 원의 의미가 달라진다.</p>
        </div>
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">환자가 2만 원을 낸 뒤 공동 재원에서 8만 원을 더 보내 병원이 10만 원을 받으려면 어떤 확인을 거칠까?</p>
      </section>
      <section id="picture" data-teaching-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1 · 청구를 받으면 자격과 보장 대상, 가격을 확인한다</h2>
        <ClaimCheckViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">병원이 진료 기록과 청구 내역을 보내면 지급자는 환자의 자격과 보장 대상, 정해진 가격을 확인한다. 환자는 창구에서 이미 2만 원을 냈다. 청구가 그대로 인정되면 지급자가 8만 원을 따로 보낸다. 청구를 조정하거나 거절하면 병원이 실제로 받는 돈은 10만 원과 달라질 수 있다.</p>
        </div>
        <NumericPath title="(가정) 한 진료의 두 지급이 합쳐지는 경로" steps={[{"label": "환자 창구 지급", "value": "2만 원"}, {"label": "공동 재원 지급", "value": "+8만 원"}, {"label": "의료기관 총수입", "value": "10만 원"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">아플 때 필요한 돈을 건강할 때부터 여럿이 모으면 무엇이 달라질까?</p>
      </section>
      <section id="need" data-teaching-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2 · 아프면 치료비가 늘고 일해서 버는 돈은 줄 수 있다</h2>
        <PoolSizeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">아프면 지출이 늘면서 일을 하지 못해 소득까지 줄 수 있다. 미리 돈을 모아 두면 지금 아픈 사람이 치러야 할 비용을 여럿이 나눠 낸다. 건강한 사람과 아픈 사람을 어디까지 한데 묶느냐에 따라 각자가 받는 보호도 달라진다.</p>
          <p className="leading-8">같은 돈을 모아도 병원에 지급하는 기준에 따라 진료량은 달라질 수 있다. 진료를 더 할 때마다 수입도 늘어나는 병원과 정해진 수입 안에서 비용을 감당하는 병원은 진료를 늘릴 유인이 서로 다르다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">돈을 모으고 위험을 나누고 진료비를 지급하는 일에 각각 이름을 붙여 보자.</p>
      </section>
      <section id="names" data-teaching-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3 · 의료 재정의 세 가지 기능은 재원 조달, 위험 풀 형성, 구매다</h2>
        <ThreeFunctionsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">보험료와 세금 등으로 돈을 모으는 일이 재원 조달이다. 여러 사람이 낸 돈을 함께 관리해 아픈 사람의 부담을 나누는 일을 위험 풀 형성이라고 한다.</p>
          <p className="leading-8">구매는 의료기관이 제공하는 서비스 가운데 어떤 서비스에 얼마를 지급할지 정하는 일이다. 한 기관이 세 기능을 모두 맡을 수도 있고 여러 기관이 나눠 맡을 수도 있다.</p>
          <p className="leading-8">환자 본인부담은 개인이 창구에서 내는 돈이다. 제도 전체 비용을 셀 때는 환자가 직접 낸 2만 원과 병원에 지급한 총액 10만 원을 구분해야 한다.</p>
        </div>
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 치료 과정에서 진료를 두 번 했다면 병원은 두 번 다 돈을 받을까?</p>
      </section>
      <section id="mechanism" data-teaching-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4 · 건별 지급과 묶음 지급은 같은 두 번의 진료를 어떻게 셀까?</h2>
        <PayUnitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">같은 조건의 진료를 두 번 하고 한 번에 10만 원씩 받으면 병원 수입은 20만 원이다. 환자가 모두 4만 원을 내고 공동 재원에서 16만 원을 지급한다(가정). 진료 한 건마다 돈을 주는 방식을 건별 지급이라고 한다.</p>
          <p className="leading-8">치료 과정 전체에 10만 원을 지급하는 방식도 있다(가정). 같은 과정에서 진료를 두 번 해도 수입이 20만 원으로 늘지는 않는다. 이런 방식을 묶음 지급이라고 한다. 인두제에서는 정해진 사람을 돌보는 기간에 따라 돈을 주므로 지급 단위가 또 다르다.</p>
          <p className="leading-8">건별 지급은 필요한 진료를 늘리는 데 도움이 될 수 있지만 과잉 진료를 부추길 수도 있다. 정액으로 받으면 병원은 비용을 아끼려고 한다. 그러다 필요한 진료까지 줄이거나 위험이 큰 환자를 피할 수 있다. 진료의 질과 환자 구성을 함께 평가하는 이유다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">병원에 지급할 돈 중 공동 재원이 맡은 8만 원은 누구의 부담을 어떻게 나눴을까?</p>
      </section>
      <section id="source" data-teaching-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5 · WHO가 말하는 위험 공유와 진료비 8만 원의 출처</h2>
        <ShortExplainer spec={POOL} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">WHO는 여럿이 미리 모은 돈으로 의료비 위험을 나누는 목적을 설명한다. 사례의 8만 원도 여러 사람이 미리 낸 돈에서 나왔다. 병원에서 비용이 저절로 사라진 것은 아니다.</p>
          <p className="leading-8">그렇다고 모든 나라가 한 기관에 돈을 모아야 한다는 뜻은 아니다. 실제 제도를 설계할 때는 여러 위험 풀을 어떻게 연결하고 누구를 보장할지 정해야 한다.</p>
        </div>
        <SourceApplication source="WHO · Pooling revenues and reducing fragmentation" excerpt="The purpose of pooling is to spread financial risk across the population" application="총 10만 원에서 환자가 낸 2만 원을 뺀 8만 원은 공동 재원에서 나온다. 이미 모은 보험료를 같은 진료비에 다시 더하지 않는다." />
        <CitationBlock source="WHO · Pooling revenues and reducing fragmentation" citeKey={1} href="https://www.who.int/activities/pooling/pooling">의료 재정에서 위험을 나누는 기능을 설명한 WHO 원문이다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">위험을 나누는 목적이 같아도 진료비를 지급하는 규칙은 나라마다 어떻게 다를까?</p>
      </section>
      <section id="comparison" data-teaching-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6 · 한국과 잉글랜드, 미국에서 지급 규칙을 적용하는 범위</h2>
        <KoreaFeeRouteViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">한국 국민건강보험공단은 급여 항목과 비용 부담을 구분해 안내한다. 사례의 20%를 모든 진료에 적용할 수는 없다. 급여 대상인지와 어떤 진료를 받았는지 등을 확인해야 한다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">4절에서 본 방식 중 한국이 기본으로 삼는 것은 건별 지급이다. 건강보험심사평가원에 따르면 한국은 의료보험을 도입할 때부터 진료 행위의 사용량과 가격으로 진료비를 정하는 행위별수가제(fee-for-service)를 채택했다. 이를 보완하려고 질병군별 포괄수가제(DRG)와 요양병원·보건기관 등의 정액수가제를 함께 쓴다.</p>
          <p className="leading-8">포괄수가제는 7개 질병군에 대해 2013년 7월부터 전국 모든 의료기관에 적용됐다. 사례의 10만 원이 검사와 처치 항목별 가격을 더한 값이면 행위별수가제다. 같은 질병군의 입원 한 건에 미리 정한 금액이면 포괄수가제다. 1절의 &lsquo;지급자 확인&rsquo;도 한국에서는 심평원의 심사와 국민건강보험공단의 지급으로 나뉜다(<a className="text-sky-700 underline dark:text-sky-300" href="https://www.hira.or.kr/dummy.do?pgmid=HIRAA020028000000">심평원 수가제도 안내</a>, 2026-10-09 확인).</p>
          <p className="leading-8">미국 CMS의 fee schedule은 Original Medicare가 해당 서비스에 얼마를 지급할지 정한 표다. 사례의 10만 원처럼 서비스에 지급할 가격을 정한다. 미국 민간보험 전체에 적용하는 가격표는 아니다.</p>
          <p className="leading-8">잉글랜드의 2026/27 NHS Payment Scheme은 대상 서비스의 지급 규칙을 정한다. 스코틀랜드 등 영국 전역이 같은 규칙을 쓰는 것은 아니다. NHS의 총재원 규모를 정하는 규칙도 아니다. 제도 비교는 2026-10-04 확인한 자료를 기준으로 했다.</p>
        </div>
        <SourceApplication source="US CMS · Fee Schedules, General Information" excerpt="A fee schedule is a complete listing of fees used by Medicare to pay doctors or other providers/suppliers." application="이 지급표는 사례의 총지급액 10만 원에 해당하는 가격을 정한다. 환자가 2만 원을 내고 지급자가 8만 원을 내는 식의 분담을 알려면 별도의 보장 규칙도 확인해야 한다." />
        <CitationBlock source="US CMS · Fee Schedules, General Information" citeKey={2} href="https://www.cms.gov/medicare/payment/fee-schedules">미국 Original Medicare의 해당 서비스 지급표다. 모든 보험에 같은 가격을 적용하지 않는다.</CitationBlock>
        <CitationBlock source="국민건강보험공단 · 급여의 범위 및 비용부담" citeKey={3} href="https://www.nhis.or.kr/static/html/wbma/c/wbmac0103.html">한국의 급여 범위와 비용 부담을 설명한 공식 안내다. 2026-10-04 확인했다.</CitationBlock>
        <CitationBlock source="NHS England · NHS Payment Scheme" citeKey={4} href="https://www.england.nhs.uk/pay-syst/nhs-payment-scheme/">잉글랜드의 대상 서비스에 적용하는 지급 규칙이다. NHS의 총재원을 정하지는 않는다. 2026-10-04 확인했다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">지급액이 줄었다면 필요한 진료를 제때 받을 수 있는지도 살펴보자.</p>
      </section>
      <section id="limits" data-teaching-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7 · 비용이 줄었을 때 대기 시간과 건강은 어떻게 달라졌을까?</h2>
        <DoubleCountViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">창구에서 낸 2만 원에 공동 재원에서 보낸 8만 원을 합하면 10만 원이다. 환자의 부담을 전체 의료비와 비교할 때 쓰는 총액이다. 이미 모아 둔 보험료를 여기에 다시 더하면 돈을 마련할 때와 쓸 때 같은 돈을 두 번 세게 된다.</p>
          <p className="leading-8">전체 지급액이 줄어도 필요한 진료를 받지 못하거나 대기가 길어졌다면 비용을 아꼈다는 이유만으로 제도가 좋다고 말하기 어렵다. 같은 건강 결과를 더 적은 자원으로 얻었다면 효율이 좋아졌을 수 있다.</p>
          <p className="leading-8">나라별로 비교할 때는 나이와 질병 구성, 필요한데도 받지 못한 진료, 치료 결과와 가계 부담을 함께 살핀다. 10만 원 사례는 돈을 지급하는 과정을 보여 주는 예다. 어떤 치료를 받아야 하는지 판단하는 의료 지침으로 쓸 수는 없다.</p>
        </div>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">지급 단위를 바꿔서 계산한 뒤 같은 돈을 두 번 세지 않았는지 확인해 보자.</p>
        <ReviewPrompts questions={["같은 진료를 두 번 받고 한 건에 10만 원씩 지급하면 환자와 공동 재원은 각각 얼마를 낼까? (답: 4절)", "병원이 받은 10만 원에 미리 낸 보험료까지 더하면 무엇을 두 번 세게 될까? (답: 7절)"]} />
      </section>
    </div>
  );
}
