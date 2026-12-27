import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SHARE, MONEY, CLAIM, BEHAVIOR, TERMS, POLICY } from "./insurance-risk-pooling/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import CoveredBranchViz from "./insurance-risk-pooling/viz/CoveredBranchViz";
import DeductibleCapViz from "./insurance-risk-pooling/viz/DeductibleCapViz";
import PoolLedgerViz from "./insurance-risk-pooling/viz/PoolLedgerViz";
import SimultaneousLossViz from "./insurance-risk-pooling/viz/SimultaneousLossViz";

/** teach-system S→B→0…7. 공식 문서 확인 2026-10-04, 사례 수치는 가정. */
export default function InsuranceRiskPoolingArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teaching-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">S · 혼자 감당하기 어려운 손실을 어떻게 나눌까?</h2>
        <ShortExplainer spec={SHARE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">집이나 차가 크게 망가지면 평소 생활비만으로는 수리비를 대기 어렵다. 여러 사람이 조금씩 미리 돈을 모았다가 사고를 당한 사람에게 나눠 주면 어떨까? 저마다 큰돈을 따로 마련해 두는 부담을 덜 수 있다.</p>
          <p className="leading-8">여럿이 모은 돈에서 누구에게 얼마를 지급할지 정하고 나면 사고를 당한 사람이 직접 부담할 몫도 드러난다. 가입자가 많을수록 나누기 쉬운 위험도 있지만, 사람이 많아도 감당하기 어려운 위험이 있다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">먼저 가입자가 낸 돈이 누구를 거쳐 사고를 당한 사람에게 가는지 보자.</p>
      </section>
      <section id="black-box" data-teaching-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">B · 가입자가 낸 돈을 모아 사고가 났을 때 지급한다</h2>
        <ShortExplainer spec={MONEY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">가입자는 미리 정한 금액을 낸다. 돈을 모은 운영자는 계약에서 약속한 사건이 일어났는지 확인하고 정해진 돈을 지급한다. 사고를 당한 사람은 그 돈으로 피해를 복구한다. 계약에서 보장하지 않는 손실은 본인이 부담한다.</p>
          <p className="leading-8">처음에 모은 돈을 전부 바로 나눠 줄 수는 없다. 사고를 조사하는 데도 돈이 들고 뒤늦게 지급할 일이 생길 수도 있기 때문이다.</p>
        </div>
        <NumericPath title="가입자가 낸 돈을 지급하기까지" steps={[{"label": "미리 내기", "value": "1"}, {"label": "모으고 확인하기", "value": "2"}, {"label": "사고 뒤 받기", "value": "3"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">1천 명이 돈을 모으고 그해에 20명이 사고를 당한다면 얼마가 남을까?</p>
      </section>
      <section id="case" data-teaching-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">0 · 1천 명이 10만 원씩 내고 20명이 300만 원씩 받는다</h2>
        <PoolLedgerViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">1천 명이 한 해에 10만 원씩 내면 모두 1억 원이다(가정). 그해 사고를 당한 20명에게 각각 300만 원을 주면 6천만 원이 나간다. 모은 돈과 지급한 돈의 차이는 4천만 원이다.</p>
          <p className="leading-8">남은 4천만 원을 곧바로 순이익으로 볼 수는 없다. 운영비와 사고 조사비가 들고 아직 보고되지 않은 사고에도 돈을 지급해야 할 수 있다. 실제로 매년 정확히 20명만 사고를 당한다는 보장도 없다.</p>
        </div>
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">모은 1억 원에서 6천만 원을 지급해 4천만 원이 남았다. 보험금을 받을 사람은 어떻게 정했을까?</p>
      </section>
      <section id="picture" data-teaching-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1 · 사고가 나면 어떤 계약에서 돈을 받을 수 있을까?</h2>
        <ShortExplainer spec={CLAIM} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">돈을 지급하는 쪽은 사고의 종류와 계약이 유효한 기간을 살피고 손실을 입증할 자료도 확인한다. 300만 원을 잃었더라도 계약에서 보장하지 않는 사고라면 지급액이 달라질 수 있다.</p>
        </div>
        <NumericPath title="(가정) 첫 사례의 한 해 공동 장부" steps={[{"label": "1천 명이 낸 돈", "value": "1억 원"}, {"label": "20명에게 지급", "value": "−6천만 원"}, {"label": "비용·의무 차감 전", "value": "4천만 원"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">손실액만 보고 지급액을 정하지 않는 데는 어떤 이유가 있을까?</p>
      </section>
      <section id="need" data-teaching-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2 · 보장 범위가 달라지면 가입할 사람과 가입 뒤 행동도 바뀐다</h2>
        <ShortExplainer spec={BEHAVIOR} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">위험이 큰 사람만 모이면 처음 예상한 20명보다 더 많은 사람이 사고를 당할 수 있다. 가입할 때 위험 정보를 확인하는 이유다. 가입한 뒤 보장을 믿고 사고 예방에 소홀해지면 실제 사고 비용이 늘 수도 있다.</p>
          <p className="leading-8">작은 손실의 일부를 가입자에게 남기는 이유는 청구 처리 비용과 사고를 예방할 동기를 함께 고려하기 때문이다. 다만 본인이 부담할 돈이 너무 많으면 정작 필요할 때 보호받기 어렵다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">보험에서는 여러 사람이 함께 마련한 돈과 각자 부담하는 손실을 무엇이라고 부를까?</p>
      </section>
      <section id="names" data-teaching-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3 · 보험료와 보험금, 면책과 한도, 자기부담금</h2>
        <ShortExplainer spec={TERMS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">여러 사람이 돈을 모아 약속한 사고의 손실을 나누는 공동 장부를 보험 위험 풀이라고 한다. 가입자가 내는 돈이 보험료이고 사고 뒤에 받는 돈이 보험금이다.</p>
          <p className="leading-8">계약에 따라 보험금을 지급하지 않는 사고나 조건을 면책이라고 한다. 보상 한도는 보험금으로 지급할 수 있는 최대 금액이고 자기부담금은 가입자가 먼저 부담하는 돈이다. 면책과 한도, 자기부담금은 각각 역할이 다르다.</p>
          <p className="leading-8">2절의 두 현상도 나눠 보자. 자신의 위험을 보험사보다 잘 아는 고위험자가 더 많이 가입해 사고를 당하는 사람이 예상한 20명을 넘어설 수 있다. 이런 가입자 구성의 변화를 역선택(adverse selection)이라고 한다. 가입한 뒤 보장을 믿고 예방을 줄여 사고 비용이 늘어나는 현상은 도덕적 해이(moral hazard)다.</p>
          <p className="leading-8">역선택 문제는 Akerlof의 1970년 논문(The Quarterly Journal of Economics 84권 3호)과 Rothschild·Stiglitz의 1976년 보험시장 논문(같은 학술지 90권 4호)으로 이어진다. 여기서는 두 논문의 서지만 확인했다. 역선택으로 시장이 무너지는 과정과 자기부담금이 행동을 바꾸는 예는 <Link className="text-sky-700 underline dark:text-sky-300" to="/economics/market-failure/information-asymmetry#unravelling">정보 비대칭 글의 역선택 절</Link>과 <Link className="text-sky-700 underline dark:text-sky-300" to="/economics/market-failure/information-asymmetry#hidden-action">숨은 행동 절</Link>에서 숫자로 볼 수 있다.</p>
          <p className="leading-8">한 재난으로 많은 가입자가 한꺼번에 손해를 입을 수도 있다. 이를 동시 사고의 위험이라고 한다. 손실이 함께 움직이면 가입자가 아무리 많아도 같은 시기에 돈이 모자랄 수 있다.</p>
        </div>
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">이제 실제 손실이 300만 원인 사람에게 자기부담금과 한도가 있는 계약을 적용해 보자.</p>
      </section>
      <section id="mechanism" data-teaching-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4 · 손실 300만 원을 보험금 230만 원과 본인 부담 70만 원으로 나눈다</h2>
        <DeductibleCapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">첫 사례의 300만 원은 지급하기로 약속한 보험금이었다. 이번에는 실제 손실이 300만 원인 사람에게 다른 계약을 적용한다(가정). 자기부담금 20만 원을 먼저 빼면 280만 원이 남는다. 지급 한도가 230만 원이므로 이 중 230만 원만 지급한다. 가입자가 떠안는 손실은 70만 원이다.</p>
          <p className="leading-8">20명이 같은 사고를 겪으면 보험사가 지급하는 돈은 4,600만 원이다. 첫 사례의 6천만 원보다 1,400만 원 적다. 그만큼 손실이 가입자에게 더 남기 때문에 보험료가 낮다는 이유만으로 유리한 계약이라고 판단하기 어렵다.</p>
          <p className="leading-8">자기부담금과 한도를 적용하는 순서는 계약마다 다를 수 있다. 여기서는 계산을 설명하려고 순서를 정했다. 실제 보장 대상과 계산 순서는 약관에서 확인한다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">230만 원을 계산하기 전에 보장하는 사고부터 확인하는 이유를 미국의 계약 설명에서 찾아보자.</p>
      </section>
      <section id="source" data-teaching-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5 · NAIC가 설명하는 보험의 출발점은 계약이다</h2>
        <ShortExplainer spec={POLICY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">미국 보험감독자협의회(NAIC)의 입문 자료는 보험이 계약에서 시작한다고 설명한다. 같은 300만 원의 손실이어도 계약에 어떤 지급 조건이 적혀 있는지부터 읽어야 한다.</p>
          <p className="leading-8">사진과 수리 견적, 사고 보고 자료를 마련해 보장 대상인지 확인한 뒤 자기부담금과 한도를 적용한다. 가입자가 걱정하는 모든 손실이 저절로 보장 대상이 되지는 않는다.</p>
        </div>
        <SourceApplication source="NAIC · How Does Insurance Work?" excerpt="Insurance starts with a contract called a policy." application="300만 원의 손실을 보장하는지 확인한다. 이 사례처럼 자기부담금 20만 원을 먼저 빼고 지급 한도 230만 원을 적용하면 보험금은 230만 원이고 남은 손실은 70만 원이다." />
        <CitationBlock source="NAIC · How Does Insurance Work?" citeKey={1} href="https://content.naic.org/consumer/how-does-insurance-work">미국 보험 입문 안내에서 약관이 보장하는 사건과 자기부담금의 구조를 설명한다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 집이 300만 원어치 손해를 입었어도 원인이 홍수라면 이 계약에서 230만 원을 받을 수 있을까?</p>
      </section>
      <section id="comparison" data-teaching-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6 · 미국의 일반 주택보험과 홍수보험이 보장하는 범위</h2>
        <CoveredBranchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">미국 NFIP의 공식 안내에 따르면 일반적인 주택보험 대부분은 홍수 피해를 보장하지 않는다. 사례의 300만 원 손실이 홍수 때문이라면 손실액을 따지기 전에 계약이 홍수 피해를 보장하는지부터 확인한다.</p>
          <p className="leading-8">이 설명을 한국이나 다른 나라의 주택보험 약관에 그대로 적용할 수는 없다. 현지 감독기관의 안내와 실제 보험증권이 보장하는 사건, 면책과 특별약정을 함께 읽는다. 사회보험은 재원과 가입 의무, 급여 기준이 다른 별도 제도다.</p>
          <p className="leading-8">제도 설명은 2026-10-04 확인한 자료에 근거한다. 이 글의 보험료와 한도는 실제 상품 조건이 아니다.</p>
        </div>
        <SourceApplication source="US NFIP · Eligibility, frequently asked questions" excerpt="most homeowners insurance does not cover flood damage" application="홍수가 면책 대상이면 손실이 300만 원이어도 이 계약에서 보험금을 지급하지 않을 수 있다. 지급 한도 230만 원을 적용하기 전에 보장 대상부터 확인한다." />
        <CitationBlock source="US NFIP · Eligibility, frequently asked questions" citeKey={2} href="https://www.floodsmart.gov/get-insured/eligibility">미국의 일반 주택보험과 홍수보험이 어떻게 다른지 2026-10-04 확인했다. 2026-10-09에는 이 페이지가 자동 조회를 차단해(403) 원문을 다시 대조하지 못했다. 같은 문구가 FEMA/NFIP 공식 자료 제목에 있다는 점만 검색으로 확인했다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">이번에는 보장 대상인 사고가 여러 사람에게 한꺼번에 일어나면 돈이 얼마나 필요할지 살펴보자.</p>
      </section>
      <section id="limits" data-teaching-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7 · 500명이 동시에 손해를 입으면 모은 돈으로 충분할까?</h2>
        <SimultaneousLossViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">첫 사례처럼 1인당 300만 원을 지급하기로 했는데 500명이 함께 사고를 당했다고 하자(가정). 총 15억 원이 필요하다. 보험료 1억 원만으로는 모자란다. 약속대로 지급하려면 자본과 미리 쌓아 둔 돈, 다른 보험자와 손실을 나누는 계약이 필요하다.</p>
          <p className="leading-8">서로 독립적인 작은 사고를 많이 모을수록 실제 사고 비율이 예상 비율에 가까워지는 성질을 대수의 법칙이라고 한다. 한 지역 전체가 겪는 재난에는 이 효과를 그대로 적용할 수 없다. 가입 지역과 사고 원인이 얼마나 한쪽에 쏠렸는지, 보험금을 지급할 수 있는지, 보장이 끊길 가능성은 없는지도 함께 본다.</p>
          <p className="leading-8">처음에 남은 4천만 원이 이익인지 알려면 운영비와 앞으로 지급할 돈을 확인해야 한다. 보험은 계약에서 약속한 만큼 재정 부담을 옮기는 장치다. 사고를 막아 주거나 모든 손실을 보장하지는 않는다.</p>
        </div>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">한 사람에게 남는 부담과 여러 사람이 함께 손해를 입었을 때 필요한 돈을 각각 계산해 보자.</p>
        <ReviewPrompts questions={["손실 300만 원에서 자기부담금 20만 원을 뺀 뒤 지급 한도 230만 원을 적용하면 가입자가 얼마를 부담할까? (답: 4절)", "처음 계약에서 500명이 한꺼번에 사고를 당하면 보험료 1억 원으로 지급액을 감당할 수 있을까? (답: 7절)"]} />
      </section>
    </div>
  );
}
