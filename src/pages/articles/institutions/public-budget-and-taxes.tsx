import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BUDGET, STAGES, SPEND, BALANCES, IMF } from "./public-budget-and-taxes/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import BalanceWaterfallViz from "./public-budget-and-taxes/viz/BalanceWaterfallViz";
import CashCellsViz from "./public-budget-and-taxes/viz/CashCellsViz";
import CashVsNetWorthViz from "./public-budget-and-taxes/viz/CashVsNetWorthViz";
import FiscalBalanceLineViz from "./public-budget-and-taxes/viz/FiscalBalanceLineViz";
import ForeignDebtViz from "./public-budget-and-taxes/viz/ForeignDebtViz";
import TaxBurdenViz from "./public-budget-and-taxes/viz/TaxBurdenViz";

/** teach-system S→B→0…7. 공식 문서 확인 2026-10-04, 사례 수치는 가정. */
export default function PublicBudgetAndTaxesArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teaching-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">S · 정부가 올해 쓴 돈 중 나중에 갚을 돈은 얼마일까?</h2>
        <ShortExplainer spec={BUDGET} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">정부가 지출을 늘리면 누구에게 혜택이 돌아가고 누가 비용을 낼까? 오늘 걷은 세금과 빌린 돈은 당장 같은 일에 쓸 수 있다. 다만 앞으로 갚을 의무는 서로 다르다.</p>
          <p className="leading-8">한 해에 들어오고 나간 돈을 맞춘 뒤 서비스에 쓴 비용과 새로 얻은 자산, 빚의 변화를 나눠 보자. 그래야 나라별 적자를 비교하거나 어떤 사업에 돈을 더 쓸지 판단할 수 있다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">먼저 누가 돈을 내고 정부가 어디에 지급하는지 살펴보자.</p>
      </section>
      <section id="black-box" data-teaching-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">B · 걷고 빌린 돈을 승인받은 목적에 따라 지급한다</h2>
        <ShortExplainer spec={STAGES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">가계와 기업이 세금을 내고 정부에 돈을 빌려주는 사람이 자금을 보탠다. 정부는 승인받은 목적에 따라 병원과 학교, 공사를 맡은 곳과 채권자에게 돈을 지급한다. 서비스를 제공하는 곳은 이 돈으로 사람을 고용하고 자재를 산다.</p>
          <p className="leading-8">예산을 승인한 날과 통장에서 돈이 나간 날, 실제로 서비스를 제공한 날은 다를 수 있다. 세 시점을 섞으면 아직 집행하지 않은 사업도 이미 성과를 냈다고 오해할 수 있다.</p>
        </div>
        <NumericPath title="돈을 걷고 서비스를 제공하기까지" steps={[{"label": "걷고 빌리기", "value": "1"}, {"label": "승인·배분하기", "value": "2"}, {"label": "서비스 제공하기", "value": "3"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">예산을 승인한 뒤 실제로 1년 동안 들어오고 나간 돈을 맞춰 보자.</p>
      </section>
      <section id="case" data-teaching-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">0 · 세금 80과 새로 빌린 돈 20으로 지출 100을 맞춘다</h2>
        <CashCellsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">한 해에 세금 80을 걷고 20을 새로 빌린다고 하자(가정). 의료 40, 교육 30, 도로 건설 20, 이자 10을 지급하면 총지출은 100이다. 기존 빚의 원금은 갚지 않고 다른 수입도 없다고 가정했다.</p>
          <p className="leading-8">기초 부채가 200이었다면 20을 더 빌려 기말 부채는 220이 된다(가정). 세금 80은 갚아야 할 빚이 아니다. 차입한 20은 계약에 따라 갚아야 한다.</p>
        </div>
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">올해 현금으로 100을 쓰고 연말에 부채 220이 남았다. 나간 돈 100을 모두 올해 비용으로 셀까?</p>
      </section>
      <section id="picture" data-teaching-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1 · 올해 쓴 서비스와 앞으로도 쓸 자산</h2>
        <ShortExplainer spec={SPEND} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">의료 40과 교육 30, 이자 10은 당기 비용으로 잡고 도로 20은 새 자산을 취득한 것으로 본다(가정). 도로 건설에 돈을 냈어도 그 금액을 전부 올해 비용에 넣지 않는 회계 기준이 있기 때문이다.</p>
        </div>
        <NumericPath title="(가정) 한 해의 현금 조달과 사용" steps={[{"label": "세금과 차입", "value": "80+20"}, {"label": "의료·교육·도로·이자", "value": "40+30+20+10"}, {"label": "조달과 지급", "value": "100=100"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">공사 대금을 제때 낼 수 있는지와 공사를 마친 뒤 무엇이 남았는지는 어느 장부에서 확인할까?</p>
      </section>
      <section id="need" data-teaching-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2 · 도로가 생겨도 당장 지급할 현금은 모자랄 수 있다</h2>
        <CashVsNetWorthViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">현금 장부를 보면 약속한 날에 대금을 지급할 수 있는지 알 수 있다. 자산과 부채 장부는 돈을 쓰고 무엇이 남았는지 보여 준다. 도로를 지어 자산이 남아도 현금이 모자라면 공사 대금을 제때 내기 어렵다.</p>
          <p className="leading-8">정부가 채권을 팔아 현금이 늘어났을 때도 두 장부를 같이 보자. 받은 돈만큼 나중에 갚을 의무도 생긴다. 현금이 늘었다고 나라가 그만큼 부유해진 것은 아니다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">현금과 순자산의 변화를 나눠 보려면 재정통계에서 어떤 항목을 찾아야 할까?</p>
      </section>
      <section id="names" data-teaching-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3 · 세입과 비용, 자산 취득과 금융 조달</h2>
        <ShortExplainer spec={BALANCES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">재정통계에서는 세금처럼 정부의 순자산을 늘리는 돈을 수입으로 분류한다. 돈을 빌리면 갚을 의무도 함께 늘어난다. 그래서 차입은 수입과 구별해 금융 조달로 기록한다.</p>
          <p className="leading-8">수입에서 비용을 뺀 값이 순운영수지다. 여기서 비금융자산 순취득액을 더 빼면 순융자·순차입이 나온다. 거래가 발생한 때와 현금이 오가는 때가 다르면 현금수지와도 차이가 날 수 있다.</p>
          <p className="leading-8">국채는 정부가 약속한 원금과 이자를 지급할 의무를 지는 채무다. 올해 적자는 한 해 동안의 흐름이고 부채는 특정 날짜에 남은 잔액이다. 이 둘을 같은 숫자로 볼 수는 없다.</p>
        </div>
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">세금 80, 현금 지출 100, 새로 빌린 돈 20을 각각 장부에 넣어 보자.</p>
      </section>
      <section id="mechanism" data-teaching-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4 · 같은 해에 순운영수지 0과 순차입 20이 함께 나오는 이유</h2>
        <BalanceWaterfallViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">거래가 발생한 해에 지급까지 마쳤다고 가정한다. 도로의 감가상각과 자산 매각은 생략했다. 수입은 세금 80이다. 비용은 의료 40+교육 30+이자 10=80이므로 순운영수지는 0이다.</p>
          <p className="leading-8">도로의 비금융자산 순취득 20을 빼면 순융자·순차입은 −20이다. 부족한 현금 20을 새 빚으로 마련해 한 해 현금은 맞고 부채는 200에서 220으로 늘어난다. 현금 지출 100을 모두 비용에 넣고 순운영수지를 −20이라고 적으면 다른 지표를 구한 셈이다.</p>
          <p className="leading-8">예산을 승인한 뒤 도로 공사가 늦어지면 돈을 지급한 때와 자산을 취득한 때가 달라진다. 실제 통계와 이 계산을 비교하려면 미지급액과 감가상각, 평가 변화까지 조정해야 한다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">IMF가 정의한 순운영수지에 같은 숫자를 대입해 보자.</p>
      </section>
      <section id="source" data-teaching-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5 · IMF의 정의로 순운영수지를 계산한다</h2>
        <ShortExplainer spec={IMF} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">IMF는 정부재정통계에서 수입과 비용의 차이를 순운영수지라고 정의한다. 이 사례에서는 차입 20을 수입에 넣지 않는다. 도로 20도 당기 비용과 구별하므로 순운영수지는 80−80=0이다.</p>
          <p className="leading-8">이 계산은 어떤 거래를 언제 기록할지 정한 결과다. 도로 투자가 성공했는지는 알 수 없다. 통행 시간이 줄었는지, 유지 비용은 얼마나 드는지 살펴야 사업 성과를 판단할 수 있다.</p>
        </div>
        <SourceApplication source="IMF · About GFS, Analytical Framework" excerpt="The difference between revenue and expense is the net operating balance" application="차입 20을 수입에서 빼고 도로 20을 자산 취득으로 분류하면 수입 80−비용 80=0이다. 이어 비금융자산 순취득 20을 빼면 순차입 20이 나온다." />
        <CitationBlock source="IMF · About GFS, Analytical Framework" citeKey={1} href="https://www.imf.org/external/pubs/ft/gfs/manual/aboutgfs.htm">현금주의와 발생주의를 구분하고 수입과 비용, 자산 취득을 연결한다. 사례에서는 감가상각 등을 생략했다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 부채와 적자를 두고도 통계에서 어느 범위까지 포함했느냐에 따라 숫자가 달라진다.</p>
      </section>
      <section id="comparison" data-teaching-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6 · 중앙정부만 셀까, 지방정부와 사회보험도 넣을까?</h2>
        <FiscalBalanceLineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">IMF 비교 자료에는 정부 수입과 지출, 자산과 부채, 금융 조달이 함께 들어 있다. 사례의 부채 220을 다른 나라와 비교하려면 정부의 범위를 먼저 맞춰야 한다. 중앙정부만 셌는지, 지방정부와 사회보험까지 넣은 일반정부를 셌는지 확인한다.</p>
          </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">한국 통계청 e-나라지표에서는 통합재정수지에서 국민연금·사학연금·고용보험·산재보험 등 사회보장성기금의 수지를 뺀 값을 관리재정수지라고 한다(2026-10-09 확인). 통합재정수지가 −10이고 사회보장성기금 수지가 +40이라면(가정) 관리재정수지는 −10 − 40 = −50이다. 같은 해를 두고 &lsquo;적자 10&rsquo;과 &lsquo;적자 50&rsquo;이 모두 맞을 수 있으므로 어떤 지표인지부터 본다.</p>
          </div>
        <TaxBurdenViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">법에 따라 세금을 내는 사람과 실제로 비용을 부담하는 사람도 다를 수 있다. 판매자에게 세금 1을 부과한 뒤 판매자가 가격을 0.6 올리고 다른 조건이 같다고 가정해 보자. 구매자는 0.6을 더 내고 판매자는 0.4를 부담한다. 실제 전가 비율은 수요와 공급의 반응을 살펴 확인한다. 세금을 부담하는 쪽과 공공서비스의 혜택을 받는 쪽은 따로 본다.</p>
          <p className="leading-8">미국 CBO는 의회의 예산 판단을 돕는 분석 기관이다. 예산을 승인하는 기관과 지방정부의 권한은 나라마다 다르다. 2026-10-04 확인한 국제 분류를 각 나라에서 예산 권한을 정하는 법으로 적용하지 않는다.</p>
        </div>
        <SourceApplication source="IMF · Quarterly Government Finance Statistics" excerpt="balance sheet data on government assets and liabilities" application="기초 부채 200에 새 차입 20을 더하면 220이다. 나라별로 비교할 때는 정부의 범위와 자산·부채를 측정한 날짜를 맞춘다." />
        <CitationBlock source="IMF · Quarterly Government Finance Statistics" citeKey={2} href="https://data.imf.org/en/Datasets/QGFS">정부 재정의 흐름과 자산·부채 자료의 범위를 제시한다.</CitationBlock>
        <CitationBlock source="US CBO · Introduction to CBO" citeKey={3} href="https://www.cbo.gov/about/overview">미국 의회의 예산 절차에서 분석을 맡는 기관이다. 2026-10-04 확인했다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 부채 220을 지고 있어도 갚을 때의 부담은 왜 달라질까?</p>
      </section>
      <section id="limits" data-teaching-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7 · 부채의 통화와 만기에 따라 재정 여력이 달라진다</h2>
        <ForeignDebtViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">부채 220 중 외화로 갚아야 하는 돈이 있다고 하자. 자국 통화가 약해지면 외화 원금은 그대로여도 자국 통화로 환산한 부담이 커질 수 있다. 자국 통화로 빌린 돈도 물가와 금리, 차환 조건의 제약을 받는다.</p>
          <p className="leading-8">만기가 짧은 빚을 갚기 위해 계속 새로 빌려야 한다면 금리가 오르거나 차환에 실패했을 때 더 큰 영향을 받을 수 있다. 같은 적자 20이 얼마나 부담스러운지 비교하려면 금리와 성장, 세입 기반도 함께 본다.</p>
          <p className="leading-8">도로에 쓴 20이 미래 생산성을 높일지, 의료에 쓴 40이 필요한 서비스를 늘렸는지는 금액만으로 알 수 없다. 재정 여력은 지급 능력에 달려 있다. 사업이 정당한지와 효과가 있는지는 따로 검증한다.</p>
        </div>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 예산을 다른 장부에 기록한 뒤 갚아야 할 돈의 조건을 비교해 보자.</p>
        <ReviewPrompts questions={["도로 20을 새 자산으로 분류하면 이 사례의 순운영수지와 순차입은 각각 얼마일까? (답: 4절)", "기말 부채가 220으로 같은 두 나라의 위험을 비교할 때 통화와 만기를 살펴야 하는 이유는 무엇일까? (답: 7절)"]} />
      </section>
    </div>
  );
}
