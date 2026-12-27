import ShortExplainer from "@/components/viz/ShortExplainer";
import { REPO_BOND, REPO_DATES, REPO_CASH, REPO_GAP, REPO_SIDE, REPO_RATIO } from "./repo-and-collateral-funding/viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import CentralBankDirectionViz from "./repo-and-collateral-funding/viz/CentralBankDirectionViz";
import MarginGapViz from "./repo-and-collateral-funding/viz/MarginGapViz";
import RolloverFailViz from "./repo-and-collateral-funding/viz/RolloverFailViz";
import TwoDateRepoViz from "./repo-and-collateral-funding/viz/TwoDateRepoViz";

/** 공식 자료 확인: 2026-10-04. 별도 표시한 숫자 사례는 설명용 가정이다. */
export default function Article() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 국채를 가진 회사에 오늘 현금이 없다면</h2>
        <ShortExplainer spec={REPO_BOND} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">
            국채를 가진 회사에 오늘 지급할 현금이 모자란다. 회사는 국채를 계속 보유하고 싶고 며칠만 돈이 필요하다. 나중에 정해진 값에 되사겠다고 약속하고 증권을 넘기면 그동안 쓸 현금을 구할 수 있다.
          </p>
<p className="leading-8">오늘 증권을 넘겨 돈을 받고 만기에 되사는 두 거래를 따라가 보자. 안전해 보이는 자산을 맡겨도 가격이 떨어지거나 계약을 연장하지 못하면 현금이 얼마나 부족해질지 계산해 본다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">자산이 있어도 오늘 쓸 현금이 모자랄 수 있다. 이때 증권을 내주는 쪽과 돈을 내주는 쪽은 무엇을 주고받을까?</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 오늘 넘긴 증권은 만기에 돌아온다</h2>
        <ShortExplainer spec={REPO_DATES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">돈이 필요한 쪽이 먼저 증권을 넘기고 현금을 받는다. 만기에는 약속한 금액을 내고 동등한 증권을 돌려받을 차례다. 거래를 관리하는 곳에서는 증권의 종류와 가치, 양쪽이 주고받은 기록을 확인한다.</p>
<p className="leading-8">두 방향을 정했어도 증권의 가격은 중간에 바뀔 수 있다. 돈을 내준 쪽은 증권을 처분해 회수할 여유가 남는지 계속 살핀다.</p>
        </div>
<FlowRail title="두 날짜의 증권과 현금 교환" steps={[{"actor": "자금이 필요한 곳", "movement": "오늘 증권을 넘기고 현금을 받는다.", "receives": "짧은 기간의 자금"}, {"actor": "현금을 가진 곳", "movement": "현금을 주고 증권을 받는다.", "receives": "만기 원금과 이자"}, {"actor": "결제·보관 관리자", "movement": "증권과 현금의 이동을 확인한다.", "receives": "중간 가치와 반환 의무"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">처음 거래와 만기에 주고받는 방향을 나눠 봤다. 그렇다면 오늘 100억 원짜리 증권을 넘기면 얼마를 받을까?</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 100억 원에서 5%를 공제하면 95억 원을 빌릴 수 있다</h2>
        <TwoDateRepoViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">시장가치가 100억 원인 국채를 넘기고 그 가치에서 5%를 뺀 95억 원을 하루 빌려 보자. 금리는 연 3.65%, 1년은 365일로 잡는다. 모든 금액과 요율은 설명을 위한 가정이다.</p>
<p className="leading-8">하루 이자는 95억×0.0365÷365=95만 원이다. 다음 날 95억 95만 원을 내면 증권이 돌아온다. 처음부터 증권값을 전부 빌려주지 않았으므로 거래를 시작할 때는 5억 원의 여유가 있다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">95억 원은 조달한 돈이고 95만 원은 하루 동안 쓴 비용이다. 두 금액을 정할 때는 얼마를 공제하고 언제 돌려줄지도 약속한다.</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 증권의 시가와 오늘 받을 돈, 내일 갚을 돈</h2>
        <ShortExplainer spec={REPO_CASH} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">계약을 맺을 때는 증권의 가치를 얼마로 인정할지, 처음 받을 현금과 만기에 돌려줄 돈은 얼마인지 정한다. 중간에 값이 달라지면 증권을 더 내거나 현금 일부를 돌려주기로 약속할 수도 있다.</p>
<p className="leading-8">다른 증권으로 바꿔 줄 수 있는지와 증권에서 나온 이자를 누가 받을지도 정한다. 한쪽이 실패했을 때 여러 거래를 어떻게 합칠지도 계약에 들어간다. 한 줄의 금리만으로 실제 위험을 알 수 없다.</p>
        </div>
<FlowRail title="거래 안의 세 금액" steps={[{"actor": "증권은 얼마인가?", "movement": "처음 시장가치 100억 원이다.", "receives": "가격 변동 기준"}, {"actor": "현금은 얼마인가?", "movement": "5% 공제 후 95억 원이다.", "receives": "실제 조달액"}, {"actor": "얼마에 되사나?", "movement": "하루 이자 95만 원을 더한다.", "receives": "95억 95만 원"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">금리가 같아도 담보와 반환 조건이 다르면 위험이 달라진다. 처음부터 증권 가치의 일부를 공제하는 이유도 여기에 있다.</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 증권값을 다 빌려주지 않는 이유</h2>
        <ShortExplainer spec={REPO_GAP} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">돈을 빌린 쪽이 갚지 못하면 현금을 내준 쪽은 증권을 팔아야 한다. 그사이에 가격이 떨어지거나 매각 비용이 들 수 있다. 이 위험에 대비해 증권값의 일부를 빼고 현금을 내준다.</p>
<p className="leading-8">
            계약 기간이 짧으면 금리를 자주 바꿀 수 있지만 자금을 쓰는 쪽은 새 거래를 자주 구해야 한다. 자산의 만기는 한참 남았는데 돈을 돌려줄 날이 먼저 오면 어떨까? 상대가 연장을 거절하는 순간 목돈이 필요해진다.
          </p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">증권을 팔 때를 대비해 남긴 여유와 짧은 만기 때문에 생기는 부담을 구별해 봤다. 어느 쪽이 증권을 주는지, 얼마를 공제하는지에 따라 다른 이름을 쓴다.</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 같은 거래가 레포와 역레포로 불리는 까닭</h2>
        <ShortExplainer spec={REPO_SIDE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">증권을 팔면서 나중에 되사기로 약속하는 환매조건부매매를 레포(repo)라 한다. 증권을 사서 나중에 되파는 쪽에서 보면 역레포다. 이름이 둘이라고 별개의 거래로 세면 같은 거래를 두 번 계산할 수 있다.</p>
<p className="leading-8">담보 시장가치에서 처음 현금액을 줄이는 비율은 헤어컷이다. 중간 가치 변화에 따라 보충하는 담보나 현금은 변동 마진에 해당한다. 제삼자가 담보 배분과 관리를 맡는 형태는 삼자간 레포라고 한다.</p>
<p className="leading-8">법적 형식은 증권 매매여도 경제적으로는 증권으로 뒷받침한 단기 자금조달과 비슷하다. 소유권 이전·재사용·상계의 효력은 준거법과 계약에 따라 확인한다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">매매 형식을 빌려 돈을 조달하는 동안 처음 100억 원이던 증권값이 떨어지면 어떻게 될까?</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 담보 가격이 내리고 공제율도 오르면 얼마나 모자랄까?</h2>
        <MarginGapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">거래 도중 담보 가치가 90억 원으로 떨어졌다고 하자. 계산을 단순하게 하려고 갚을 현금은 95억 원으로 둔다. 헤어컷 5%를 적용하면 인정액은 85.5억 원이다. 모자란 9.5억 원을 현금으로 갚거나 같은 인정률을 적용한 담보를 더 내야 한다. 실제로는 누적 이자와 계약의 최소 이체액도 계산에 넣는다.</p>
<p className="leading-8">담보를 더 주는 방식이면 95÷0.95=100억 원의 총담보가 필요하므로 10억 원을 추가한다. 계약에 따라 공제율을 다시 정하거나 새 거래를 맺으며 헤어컷까지 10%로 오르면 같은 90억 원 담보에서 허용액은 81억 원이고 현금 부족액은 14억 원이다.</p>
<p className="leading-8">가격이 그대로 100억 원이어도 헤어컷이 10%이면 조달액은 90억 원으로 줄어든다. 자산 가격 전망을 맞혔다는 사실만으로 95억 원 차입을 계속 유지할 수는 없다.</p>
        </div>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">가격이 내리거나 공제율이 오르면 조달할 돈이 줄어든다. 공제율을 구할 때 어느 값을 분모에 두는지도 공식 정의와 맞춰 보자.</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 증권가치 100과 현금 95 중 무엇으로 나눌까?</h2>
        <ShortExplainer spec={REPO_RATIO} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">ICMA는 공식 시장 관행 설명에서 거래를 시작할 때 증권의 시장가치와 현금 매입가격의 차이를 헤어컷으로 설명한다. 처음의 100억 원과 95억 원은 5억 원 차이다. 그 차액을 증권 시장가치 100억 원으로 나누면 헤어컷은 5%다.</p>
<p className="leading-8">같은 여유를 현금액 기준의 담보 비율로 표시하면 100÷95≈105.26%이다. 5% 헤어컷을 담보 비율 105%라고 정확히 같은 것으로 쓰면 분모를 바꾼 차이를 놓친다.</p>
        </div>
<SourceApplication source="ICMA · Repo FAQ 21, What is a haircut?" excerpt="the difference between the initial market value of an asset and the purchase price" application="100억 원 증권과 95억 원 현금의 차이 5억 원을 증권가치로 나누면 5%이다. 현금 대비 담보 비율은 105.26%로 다른 표현이다." />
<CitationBlock source="ICMA · Repo FAQ 21, What is a haircut?" citeKey={1} href="https://www.icmagroup.org/market-practice-and-regulatory-policy/repo-and-collateral-markets/icma-ercc-publications/frequently-asked-questions-on-repo/21-what-is-a-haircut/">원문 위치: ICMA · Repo FAQ 21, What is a haircut? · 2026-10-04 확인. 예시의 금액은 별도 가정이다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">원문처럼 증권 시장가치를 분모에 두면 헤어컷을 구할 수 있다. 중앙은행이 같은 거래를 할 때는 어느 쪽이 현금을 주는지도 살펴보자.</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 중앙은행이 증권을 사면 준비금은 어느 쪽으로 움직일까?</h2>
        <CentralBankDirectionViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">뉴욕 연방준비은행은 자신이 증권을 사서 나중에 되파는 레포 거래를 은행 준비금을 일시적으로 늘리는 거래로 설명한다. 민간 차입자가 100억 원 증권을 넘기고 95억 원을 받는 사례와 현금 제공 방향이 같다. 상대방은 자금을 얻고 중앙은행은 증권을 받는다.</p>
<p className="leading-8">한국은행의 RP매입도 정해진 기간 동안 자금을 공급하는 데 쓰인다. 반대로 중앙은행이 증권을 팔고 나중에 되사기로 하면 자금을 흡수하는 방향이다. 미국·한국의 실제 적격 증권, 거래 상대방과 만기는 각각 공고를 확인해야 한다.</p>
<p className="leading-8">미국에서는 중앙은행의 거래 관행에 따라 레포와 역레포라는 이름을 붙이기도 한다. 시중에 자금이 풀렸는지를 알려면 명칭보다 먼저 어느 쪽이 현금을 줬는지 확인해야 한다.</p>
        </div>
<SourceApplication source="New York Fed · Repo and Reverse Repo Agreements" excerpt="temporarily increases the supply of reserve balances" application="중앙은행이 100억 원 증권을 받고 95억 원을 공급하는 가정에서는 상대방 쪽에 현금이 들어간다. 만기에 95억 95만 원을 돌려받는 흐름과 구별한다." />
<CitationBlock source="New York Fed · Repo and Reverse Repo Agreements" citeKey={2} href="https://www.newyorkfed.org/markets/domestic-market-operations/monetary-policy-implementation/repo-reverse-repo-agreements">원문 위치: New York Fed · Repo and Reverse Repo Agreements · 2026-10-04 확인. 예시의 금액은 별도 가정이다.</CitationBlock><CitationBlock source="한국은행 · RP매입을 통한 시장안정화 조치 이해하기" citeKey={3} href="https://www.bok.or.kr/portal/bbs/B0000347/view.do?menuNo=201106&nttId=10088622">한국은행 · RP매입을 통한 시장안정화 조치 이해하기</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 사례를 중앙은행 거래에 대입해 현금이 향하는 곳을 확인했다. 이제 돈을 갚을 날이 다가와 상대가 연장을 거절하는 경우를 보자.</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 만기 연장이 끊기면 담보로 원금을 갚을 수 있을까?</h2>
        <RolloverFailViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
<p className="leading-8">내일도 95억 원을 빌릴 수 있을 것으로 생각했는데 상대가 전액 연장을 거절하면 만기에는 95억 95만 원을 구해야 한다. 이때 환매와 연계한 매각이나 계약 종료 정산에서 증권을 90억 원으로만 평가받는다면 원금 기준으로 5억 원이 모자란다. 담보로 넘긴 증권을 차입자가 아무 조건 없이 먼저 팔 수 있다는 뜻은 아니다. 처음의 5% 여유가 실제 가격 하락 10%를 모두 막지 못한 것이다.</p>
<p className="leading-8">차입자가 어려워질 때 담보 발행자도 함께 어려워지면 보호가 더 약해질 수 있다. 담보 재사용 사슬과 법적 상계가 끊기는 경우도 확인해야 한다. 장기 자산을 짧은 돈으로 보유할 때는 가격·헤어컷·만기 연장 실패를 따로 스트레스 계산에 넣는다.</p>
        </div>

        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">담보가 있어도 실제로 회수할 수 있는 돈은 달라진다. 아래 질문에서 거래 첫날과 만기에 오가는 현금을 다시 계산해 보자.</p>
        <ReviewPrompts questions={["100억 원 증권에 5% 헤어컷과 연 3.65% 하루 계약이면 조달액과 하루 이자는 얼마일까? (답: 3절)", "담보가 90억 원이고 헤어컷이 10%가 되면 95억 원 차입에서 얼마가 부족할까? (답: 7절)", "5% 헤어컷과 담보 비율 105%가 정확히 같지 않은 이유는 무엇일까? (답: 8절)"]} />
      </section>
    </div>
  );
}
