import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LEARN, ROLES, COST, INFO, RESULT } from "./education-skills-and-signals/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import FundingSourceViz from "./education-skills-and-signals/viz/FundingSourceViz";
import PaybackCellsViz from "./education-skills-and-signals/viz/PaybackCellsViz";
import SelectionMixViz from "./education-skills-and-signals/viz/SelectionMixViz";
import SignalThresholdViz from "./education-skills-and-signals/viz/SignalThresholdViz";
import UkRepaymentBranchViz from "./education-skills-and-signals/viz/UkRepaymentBranchViz";

/** teach-system S→B→0…7. 공식 문서 확인 2026-10-04, 사례 수치는 가정. */
export default function EducationSkillsAndSignalsArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teaching-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">S · 배워서 일을 더 잘하게 됐을까, 원래 잘하던 일을 보여 줬을까?</h2>
        <ShortExplainer spec={LEARN} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">교육을 받으면 전에 못 하던 일도 할 수 있다. 이미 갖춘 능력을 고용주에게 보여 줄 기회가 생기기도 한다. 두 경우 모두 취업에 영향을 줄 수 있지만 배움의 효과를 따질 때는 서로 구분해야 한다.</p>
          <p className="leading-8">지금 학비로 내는 돈과 공부하느라 포기한 소득을 적고 나중에 임금이 오른 이유를 살펴보자. 교육의 가치는 임금 밖에도 있다. 돈으로 계산할 때 무엇이 빠지는지 분명히 해 둘 필요가 있다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">학교에 들어가는 돈은 누가 내며, 고용주는 교육 결과를 어디에 쓸까?</p>
      </section>
      <section id="black-box" data-teaching-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">B · 배우는 사람과 가르치는 곳, 채용하는 사람</h2>
        <ShortExplainer spec={ROLES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">학습자와 가계가 돈과 시간을 들이고 교육기관은 교사와 시설, 평가에 자원을 쓴다. 고용주는 결과를 보고 사람을 뽑거나 일을 맡긴다. 교육비 일부를 정부나 기업이 대신 내기도 한다.</p>
          <p className="leading-8">이때 교육기관이 받은 돈과 학습자가 최종 부담한 돈은 다를 수 있다. 돈이 어디서 나와 어디로 갔는지 따라가야 학교 수입에 이미 들어간 정부 지원금을 다시 더하지 않게 된다.</p>
        </div>
        <NumericPath title="학습과 평가를 거쳐 일할 기회를 얻기까지" steps={[{"label": "돈·시간 투입", "value": "1"}, {"label": "배우고 평가받기", "value": "2"}, {"label": "일할 기회 얻기", "value": "3"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">한 사람이 1년 더 공부하기로 했다. 학교에 낸 학비 외에 어떤 비용이 들까?</p>
      </section>
      <section id="case" data-teaching-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">0 · 학비 1천만 원과 공부하느라 벌지 못한 2천만 원</h2>
        <ShortExplainer spec={COST} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">학비로 1천만 원을 내고 취업을 1년 늦췄다고 하자(가정). 그동안 일했다면 2천만 원을 벌 수 있었다. 교육을 마친 뒤 연 임금이 200만 원 올라도 학비만 나눠서 구한 5년 동안에는 비용의 일부만 회수한다.</p>
          <p className="leading-8">학비와 포기한 소득을 합친 초기 비용은 3천만 원이다. 세금과 물가, 이자와 위험은 우선 생략했다. 이 계산은 특정 학교나 학위에서 실제로 측정한 수익률이 아니다.</p>
        </div>
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">학비 1천만 원과 전체 비용 3천만 원이 다른 이유를 확인했다. 그렇다면 임금이 오르는 이유는 무엇일까?</p>
      </section>
      <section id="picture" data-teaching-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1 · 같은 사람이 수업 뒤에 더 잘하는 일</h2>
        <SelectionMixViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">수업 전에 못 하던 작업을 수업 뒤에 해내면 능력이 달라졌다는 단서가 된다. 그런데 입학 전부터 능력이 높은 사람을 더 많이 뽑은 학교라면 어떨까? 졸업자와 비졸업자의 평균 임금 차이에는 처음부터 있던 차이도 섞인다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">학교에서 무엇을 배웠는지와 입학할 때 누구를 뽑았는지를 나눠 봤다. 그렇다면 고용주는 왜 시험 결과와 자격을 볼까?</p>
      </section>
      <section id="need" data-teaching-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2 · 짧은 면접으로 알기 어려운 능력을 어떻게 판단할까?</h2>
        <ShortExplainer spec={INFO} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">지원자마다 일을 맡겨 보려면 시간과 비용이 든다. 시험과 자격은 어떤 과정을 통과했는지 보여 줘 고용주의 채용 판단을 돕는다. 시험을 잘 보는 능력과 실제 일을 잘하는 능력이 완전히 같지는 않다.</p>
          <p className="leading-8">학교에서 만난 사람이나 학교를 통한 채용 기회 덕분에 취업이 쉬워질 수도 있다. 수업 내용과 평가, 사람들 사이의 연결이 각각 어떤 역할을 했는지 구별해야 비용이 더 적게 드는 교육과도 비교할 수 있다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">고용주가 자격을 보고 지원자를 구별할 수 있는 조건을 살펴보자.</p>
      </section>
      <section id="names" data-teaching-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3 · 인적자본 축적과 신호 효과, 기회비용</h2>
        <SignalThresholdViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">배운 뒤에 실제로 생산하고 판단하는 능력이 달라지는 효과를 교육의 인적자본 축적이라고 한다. 자격이 능력에 관한 정보를 고용주에게 전해 선택을 바꾸는 효과는 신호 효과다.</p>
          <p className="leading-8">신호 효과는 Spence의 1973년 논문 「Job Market Signaling」(The Quarterly Journal of Economics 87권 3호, 355~374쪽)에서 나온 개념이다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">자격이 신호가 되려면 어떤 조건이 필요할까? 자격을 따면 고용주가 임금을 모두 합쳐 1,200만 원 더 준다고 하자. 같은 자격을 따는 데 능력이 높은 사람은 600만 원, 낮은 사람은 1,800만 원이 든다(가정). 한 사람은 600만 원이 남고 다른 사람은 600만 원을 잃는다. 이때는 능력이 높은 사람만 자격을 딴다.</p>
          <p className="leading-8">두 사람의 비용이 모두 600만 원이면 둘 다 자격을 따므로 구별할 수 없다. Spence는 358쪽 &ldquo;A Critical Assumption&rdquo; 소절에서 신호 비용이 생산 능력과 음의 상관을 갖지 않으면 신호로 지원자를 구별할 수 없다고 썼다. 이 조건을 다른 숫자로도 비교해 보려면 <Link className="text-sky-700 underline dark:text-sky-300" to="/economics/market-failure/information-asymmetry#signaling">정보 비대칭 글의 신호 절</Link>을 참고하면 된다.</p>
          <p className="leading-8">교육을 선택하면서 포기한 다른 선택의 가치를 기회비용이라고 한다. 사례에서는 1년 동안 벌지 못한 2천만 원이다. 학교에 학비로 낸 돈과는 성격이 다르다.</p>
          <p className="leading-8">세 효과는 함께 나타날 수 있다. 학위가 신호로 쓰인다고 수업이 쓸모없는 것은 아니다. 임금이 올랐어도 오른 금액을 모두 학습 효과로 볼 수는 없다.</p>
        </div>
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">앞에서 계산한 비용을 매년 늘어난 임금으로 회수하는 데 얼마나 걸릴까?</p>
      </section>
      <section id="mechanism" data-teaching-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4 · 3천만 원을 연 200만 원으로 나누면 15년이 걸린다</h2>
        <PaybackCellsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">학비 1천만 원과 포기한 소득 2천만 원을 합치면 3천만 원이다. 해마다 임금으로 200만 원을 더 받으면 단순 회수 기간은 15년이다. 학비만 나눠서 구한 5년보다 길다. 세금과 할인(미래에 받을 돈을 지금 가치로 낮춰 세는 일), 임금 상승과 실업을 생략한 계산이다.</p>
        </div>
        <NumericPath title="(가정) 교육의 단순 비용 회수 계산" steps={[{"label": "학비·포기 소득", "value": "1천+2천만 원"}, {"label": "매년 추가 임금", "value": "÷200만 원"}, {"label": "단순 회수 기간", "value": "15년"}]} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">임금을 해마다 200만 원씩 더 받고 교육을 받지 않았을 때의 대안도 그대로여야 이 계산이 맞는다. 교육 도중 퇴학하거나 다른 산업으로 옮겨 가면 실제로 버는 돈은 달라진다.</p>
          <p className="leading-8">임금이 능력 향상 덕분에 올랐는지 알려면 이전의 능력과 배경, 같은 시기의 노동 수요를 맞춰 비교한다. 신호 효과를 보려면 실제 능력과 작업 결과가 비슷한데도 자격 표시만 다른 상황이 유용하다. 졸업자의 평균 임금만으로 두 효과를 나눌 수는 없다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">학비를 내는 데 장학금을 썼다면 학교 수입과 가계의 부담은 어떻게 달라질까?</p>
      </section>
      <section id="source" data-teaching-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5 · OECD는 학비가 처음 어디서 나왔는지 구분한다</h2>
        <FundingSourceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">OECD의 2026 교육 재정 설명은 정부가 민간에 돈을 이전하기 전과 후를 구분한다. 학습자가 학비 1천만 원을 냈어도 처음부터 가계가 그 돈을 모두 마련했는지는 따로 확인한다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">학비 중 정부 장학금이 400만 원이고 가계가 마련한 돈은 600만 원이라고 하자(가정). 학교 수입은 여전히 1천만 원이다. 초기 재원은 정부 400만 원과 가계 600만 원으로 나뉜다. 학습자가 직접 부담할 돈도 그만큼 달라진다.</p>
        </div>
        <SourceApplication source="OECD Education at a Glance 2026 · C1, Distribution by source of funds" excerpt="before government transfers to the private sector" application="학비 1천만 원 중 정부 장학금이 400만 원이고 가계가 600만 원을 냈다면 학교 수입과 초기 재원을 나눠 적는다. 포기한 소득 2천만 원은 학교 수입에 넣지 않는다." />
        <CitationBlock source="OECD Education at a Glance 2026 · C1, Distribution by source of funds" citeKey={1} href="https://www.oecd.org/en/publications/education-at-a-glance-2026_b4968bbc-en/full-report/key-system-level-indicators-of-education-finance_d143f855.html">2023년 관측자료를 포함한 2026년 보고서에서 교육 지출의 초기 재원과 최종 지급을 구분한다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">장학금을 받는 대신 돈을 빌려 학비를 먼저 내면 갚을 돈은 어떻게 정해질까?</p>
      </section>
      <section id="comparison" data-teaching-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6 · 영국의 소득 연계 상환에서는 대출 잔액 외에 무엇을 볼까?</h2>
        <UkRepaymentBranchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">영국 정부 안내에 따르면 해당 학자금 대출은 소득에 따라 상환한다. 어떤 상환 계획을 적용하는지, 소득이 기준을 넘는지에 따라 실제 낼 돈이 달라진다. 다른 나라의 학자금 대출이나 일반 대출에 이 규칙을 그대로 적용할 수는 없다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">사례처럼 연 임금이 200만 원 늘었다는 사실만으로는 상환액을 계산할 수 없다. 임금이 오르기 전 총소득과 해당 계획의 기준, 비율을 더 알아야 한다. 빌린 돈으로 학비를 먼저 냈어도 교육 비용은 사라지지 않는다.</p>
          <p className="leading-8">2026-10-04 확인한 OECD 재정 자료에서는 표마다 관측연도를 확인해야 한다. 나라별로 학위와 직업훈련, 공공 지원의 비중이 다르므로 등록금만 보고 개인 부담의 순위를 정할 수는 없다.</p>
        </div>
        <SourceApplication source="UK Government · Repaying your student loan, How to repay" excerpt="You start repaying when your income is more than the minimum amount." application="임금이 200만 원 더 늘었다고 상환액이 바로 정해지지는 않는다. 학비 1천만 원을 빌렸을 때 이번에 갚을 돈을 계산하려면 총소득과 적용할 계획의 소득 기준이 필요하다." />
        <CitationBlock source="UK Government · Repaying your student loan, How to repay" citeKey={2} href="https://www.gov.uk/repaying-your-student-loan/how-you-repay">영국의 해당 학자금 상환 계획에 적용되는 소득 조건을 2026-10-04 확인했다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 학비를 내도 지급 시기와 상환 규칙에 따라 부담이 달라진다. 졸업자 평균 임금만으로 알 수 없는 개인차도 살펴보자.</p>
      </section>
      <section id="limits" data-teaching-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7 · 졸업자의 평균 임금 차이가 내게도 생길까?</h2>
        <ShortExplainer spec={RESULT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">가정 배경과 원래 능력, 사는 곳과 전공 선택도 임금에 영향을 준다. 졸업자의 평균 임금이 높아도 특정 개인이 같은 만큼 더 번다는 보장은 없다. 기술과 산업 수요에 따라 자격의 가치도 달라진다.</p>
          <p className="leading-8">교육의 수익을 비교할 때는 과정을 마친 비율과 취업까지 걸린 기간, 직무와의 연관성, 빚을 갚는 비용과 다른 선택지를 살핀다. 건강과 시민 참여, 직업 선택의 폭처럼 돈으로 바로 세기 어려운 편익은 따로 적어 둔다.</p>
          <p className="leading-8">15년은 단순하게 계산한 결과다. 실제로는 미래 소득의 불확실성과 그동안 생활비를 감당할 수 있는지도 고려해야 한다.</p>
        </div>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">비용을 회수하는 기간과 학교 수입, 가계가 직접 내는 돈을 나눠 계산해 보자.</p>
        <ReviewPrompts questions={["학비 1천만 원과 포기한 소득 2천만 원을 해마다 늘어난 임금 200만 원으로 회수하면 단순 계산으로 몇 년이 걸릴까? (답: 4절)", "학비 1천만 원 중 정부 장학금이 400만 원이면 학교 수입과 가계의 직접 부담은 각각 얼마일까? (답: 5절)"]} />
      </section>
    </div>
  );
}
