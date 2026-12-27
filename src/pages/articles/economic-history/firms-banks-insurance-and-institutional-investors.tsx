import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import BankLiabilityTimelineViz from "./firms-banks-insurance-and-institutional-investors/viz/BankLiabilityTimelineViz";
import FireLossClaimsViz from "./firms-banks-insurance-and-institutional-investors/viz/FireLossClaimsViz";
import { BLACK_BOX_SPEC, COMPARISON_SPEC, LIMITS_SPEC, MECHANISM_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC, PICTURE_SPEC } from "./firms-banks-insurance-and-institutional-investors/viz/sections.shorts";

export default function FirmsBanksInsuranceAndInstitutionalInvestorsArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 공장 100, 한 가족이 다 잃지 않고 세우는 법</h2>
        <ShortExplainer spec={OVERVIEW_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">공장을 짓자면 기계와 건물에 100이 든다. 한 가족이 혼자 대기에는 벅찬 돈이라, 여기서는 주식 30과 5년 만기 은행대출 60에 그동안 번 이익 10을 보태 채운다고 하자. 사업이 잘되면 은행이 약정한 원리금을 먼저 받고, 빚을 갚고 남은 이익이 주주 몫이 된다.</p>
          <p className="text-lg leading-8">그런데 불이 나서 자산 40을 잃는다면? 보험 계약이 어디까지 보상하는지, 자기부담금은 얼마인지부터 따져야 한다. 회사와 은행, 보험은 모두 돈을 모으는 조직이지만 소유권과 지급 시점, 위험을 나누는 방식은 제각각이다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          주식 30·은행대출 60·유보금 10으로 기업의 자금과 책임을 나눠 본다.
        </p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 잔여 몫, 지급 약속, 조건부 지급</h2>
        <ShortExplainer spec={BLACK_BOX_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">주식에는 정해진 상환일이 없다. 회사에 남는 가치를 나눠 갖는 권리이기 때문이다. 반면 대출은 만기와 이자가 정해진 선순위 청구권이며, 고객이 맡긴 예금은 은행 쪽에서 보면 갚아야 할 부채다.</p>
          <p className="leading-8">보험료는 사고가 없었다고 돌려받는 예금이 아니다. 계약에 적어 둔 화재·질병·사망 같은 일이 실제로 생겼을 때, 보장 한도와 면책 조건 안에서만 지급받는 권리를 산 셈이다.</p>
        </div>
        <FlowRail title="가계 저축이 기업 자본·은행 신용·보험 보장으로 나뉘는 길" steps={[
          { actor: "가계·투자자", movement: "예금·주식·보험료로 서로 다른 청구권을 산다.", receives: "지급·잔여·보장 권리" },
          { actor: "은행·보험·시장", movement: "시점과 위험이 다른 돈을 모아 기업에 배분한다.", receives: "대출 60·보상 30" },
          { actor: "기업", movement: "주식 30·대출 60·유보금 10으로 생산한다.", receives: "자산 100" },
        ]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          금융기관이라는 한 상자에서 서로 다른 청구권을 꺼내 놓는다.
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 손실 40은 누가 얼마나 지나?</h2>
        <FireLossClaimsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">공장이 모은 돈은 30+60+10=100이다. 화재로 자산 100 가운데 40이 사라졌는데 보험이 30을 지급하면, 순손실은 10이고 남은 자산 가치는 90이 된다.</p>
          <p className="leading-8">그렇다고 은행대출 60의 청구권이 저절로 10 줄지는 않는다. 회사 가치 90에서 대출 60부터 갚는다고 단순하게 보면 주주에게 남는 가치는 30이다. 실제의 이자·감가상각·세금·보험 자기부담은 뺀 설명용 사례다.</p>
        </div>
        <NumericPath title="조달 100과 화재 손실을 두 장부로 나누기" steps={[
          { label: "주식", value: "30", detail: "원리금이 고정되지 않은 잔여청구권이다." },
          { label: "대출·유보금", value: "60+10", detail: "5년 대출과 회사 안에 남긴 이익이다." },
          { label: "화재와 보험", value: "−40+30", detail: "손실 40 가운데 계약상 30을 보상한다." },
          { label: "남은 자산", value: "100−40+30=90", detail: "대출 60의 청구권은 별도로 남는다." },
        ]} />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          조달 장부와 사고 장부는 섞지 않고 따로 계산한다.
        </p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 가족 동업에서 기관투자자까지</h2>
        <ShortExplainer spec={PICTURE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">처음에는 상인과 가족이 서로를 아는 사이에서 돈을 모아 동업했는데, 일이 틀어지면 책임이 개인 재산까지 번질 수 있었다. 19세기에 주식회사와 유한책임이 넓어지자 많은 투자자의 작은 몫을 철도나 공장 같은 큰 사업에 모을 길도 함께 넓어졌다.</p>
          <p className="leading-8">은행은 짧게 맡긴 예금과 결제를 긴 대출에 이었고, 보험사는 여러 가입자의 보험료를 모아 그중 사고를 당한 일부에게 지급했다. 이후 연기금·투자신탁·보험사 같은 기관투자자가 커지면서 기업의 돈줄도 은행대출에 더해 채권과 주식시장으로 뻗었다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          큰 사업에 필요한 자금의 규모와 기간이 어떻게 달라졌을까?
        </p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 나눠 진 위험은 사라지지 않는다</h2>
        <ShortExplainer spec={NEED_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">유한책임은 투자자가 잃는 돈을 투자액까지로 묶어 두니 자금을 널리 모으기에 좋다. 다만 바로 그 때문에 주주가 채권자보다 위험한 사업을 더 반길 유인이 생길 수 있고, 소유자와 경영자가 갈라지면 누가 무엇을 알고 누가 통제하느냐는 문제도 따라온다.</p>
          <p className="leading-8">은행의 약한 고리는 시점이다. 언제든 찾아갈 수 있는 예금을 늦게 돌려받는 대출에 이어 두었으니, 인출이 한꺼번에 몰리면 현금이 모자랄 수 있다. 보험도 마찬가지로 홍수나 전쟁처럼 사고가 한꺼번에 터지거나 위험이 큰 사람만 가입하면, 예상했던 풀링(여러 가입자가 위험을 함께 지는 것)이 약해진다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          제도가 새로 만든 약한 고리도 같은 장부에 남겨 둔다.
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 자본 결합·책임 체제·기관투자 전환</h2>
        <ShortExplainer spec={NAMES_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">여러 투자자의 돈을 법인 장부 하나에 모은 뒤 지분과 의결권, 잔여청구권으로 다시 나누는 방식을 기업 자본 결합이라고 부른다. 은행 책임 체제는 은행이 실패했을 때 주주·경영자·예금자·국가가 손실과 지급 의무를 어디까지 지는지 정해 둔 규칙이다.</p>
          <p className="leading-8">기관투자 전환은 가계의 장기 저축이 연기금·보험사·투자기금을 거쳐 주식·채권과 부동산에 배분되는 변화를 가리킨다. 이때 마지막 저축자와 기업 사이에는 자산운용자와 수탁자, 그리고 시장가격이 끼어든다.</p>
        </div>
        <TermBreakdown title="기업과 금융기관의 장기 변화를 읽는 세 도구" items={[
          { term: "기업 자본 결합", description: "여러 투자자의 돈을 법인에 모아 지분·의결권·남는 이익의 권리로 나누는 방식이다.", example: "주식 30을 여러 사람이 나눠 공장 100의 일부를 댄다.", boundary: "주주가 회사 자산을 개인 물건처럼 바로 꺼낼 수 있다는 뜻은 아니다." },
          { term: "은행 책임 체제", description: "은행이 실패할 때 주주·예금자·국가가 손실과 지급 의무를 어디까지 지는지 정한 규칙이다.", example: "무한책임과 유한책임에서 주주의 최대 손실을 비교한다.", boundary: "유한책임 하나가 예금 안전을 결정하지는 않는다." },
          { term: "기관투자 전환", description: "가계 저축이 연기금·보험사·기금을 거쳐 기업의 주식·채권에 배분되는 변화다.", example: "보험료가 장기 채권과 주식 자금으로 옮겨 간다.", boundary: "은행이 사라졌거나 시장 위험이 줄었다는 뜻은 아니다." },
        ]} />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          회사·은행·보험이 자라며 생긴 제도 변화는 서로 구분해야 한다.
        </p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 저축이 기계와 보험금이 되어 돌아오는 길</h2>
        <ShortExplainer spec={MECHANISM_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">가계가 예금·보험·연금·주식 가운데 무엇을 고르면, 기관은 돈을 언제 내줘야 하고 어떤 위험을 질 수 있는지에 맞춰 대출·채권·주식에 나눠 넣는다. 기업은 그렇게 모인 100을 설비에 써서 매출을 올리고, 임금·재료값·이자·보험료를 치른 뒤 남은 돈을 배당하거나 다시 투자한다.</p>
          <p className="leading-8">손실이 나면 먼저 보험 계약의 보장 범위를 가리고, 그다음에는 회사의 자산과 부채 순서가 채권자와 주주의 몫을 정한다. 만약 은행이나 보험사가 약속을 지키지 못하면, 계약 하나의 문제가 결제와 고용, 다른 기관의 자산가격으로까지 번질 수 있다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          100을 모은 일 뒤에는 계약과 시간 차이가 숨어 있다.
        </p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 영란은행 연구가 본 은행의 유한책임</h2>
        <BankLiabilityTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">영란은행 연구에 따르면 19세기 중엽 영국 은행에서는 무한책임이 널리 쓰였다. 1826년 이후 런던 밖에 주식은행을 세울 수 있게 됐어도 제한된 책임까지 곧바로 허용되지는 않았는데, 예금자의 돈을 다루는 은행은 다른 회사와 다르다고 보는 시각도 있었다.</p>
          <p className="leading-8">같은 연구는 이 논쟁의 결말도 연도로 적는다. 1857년 법으로 은행이 개별 허가 없이 유한책임 법인이 될 수 있었고, 주식 최소 액면 하한을 없앤 1862년 법 뒤에야 유한책임 은행이 늘기 시작했다. 1875년 영국과 아일랜드에는 유한책임 은행 52곳과 무한책임 은행 82곳이 함께 있었다.</p>
          <p className="leading-8">이 공존은 1878년 글래스고 시티 은행이 파산하면서 갑자기 끝났다. 그리고 1879년 회사법이 '유보책임(reserve liability)'이라는 새 개념을 들여왔는데, 주주가 파산 때에만 추가 납입 의무를 지는 방식이다.</p>
          <p className="leading-8">논쟁의 핵심은 저울질이었다. 자본을 더 쉽게 모으는 편익이 한쪽에 있고, 주주의 감시와 손실 부담이 약해질 위험이 다른 쪽에 있었다. 그러니 오늘의 은행 규제를 옛 법률 하나에서 곧장 끌어내기보다 당시의 계약과 제도를 먼저 보아야 한다.</p>
        </div>
        <SourceApplication source="Bank of England · Were banks special?" excerpt="limited liability was not permitted" application="은행 주주의 책임 범위가 자금 모집과 안전성 논쟁에 어떻게 이어졌는지 확인한다." />
        <CitationBlock source="Bank of England Staff Working Paper 755, Were banks special?" citeKey={1} href="https://www.bankofengland.co.uk/-/media/boe/files/working-paper/2018/were-banks-special-contrasting-viewpoints-in-mid-nineteenth-century-britain.pdf">19세기 영국의 은행 책임 논쟁을 다룬 연구이므로 다른 나라나 오늘의 규제에 그대로 적용할 수는 없다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          유한책임은 모든 업종에 같은 속도로 들어오지 않았다.
        </p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. LSE 과정이 함께 묻는 시장과 기관투자자</h2>
        <ShortExplainer spec={COMPARISON_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">LSE의 기업금융·기관투자 역사 과정은 19세기 이후 기업이 자본시장을 어떻게 써 왔고 기관투자자가 어떻게 발전했는지를 미국과 영국 중심으로 다룬다. 상장·채권·자본구조의 이야기와 연기금·보험사의 성장을 한 흐름에서 묻는 것이다.</p>
          <p className="leading-8">기업이 채권을 발행해도 그것을 은행이 사거나 결제와 인수를 맡을 수 있다. 보험사가 주식을 들고 있어도 먼 훗날까지 지급하겠다는 약속이 투자 선택을 묶는다. 나라마다의 금융을 은행형 아니면 시장형 하나로만 나누면 이런 연결이 빠진다.</p>
        </div>
        <SourceApplication source="LSE · History of Corporate Finance and Institutional Investment" excerpt="how firms have used modern capital markets" application="기업의 자금 조달과 기관투자자의 성장을 19세기 이후의 긴 변화로 잇는다." />
        <CitationBlock source="LSE EH449, History of Corporate Finance and Institutional Investment" citeKey={2} href="https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EH/2026_EH449.htm">2026/27 석사 과정의 미국·영국 중심 범위를 가져온 것이라 세계 금융사의 모든 경로를 대표하지는 않는다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          은행 중심과 시장 중심, 두 이름 사이에 실제 경로가 있다.
        </p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 영국·미국이 세계의 종착점은 아니다</h2>
        <ShortExplainer spec={LIMITS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">장기 자금을 댄 곳이 주식시장만은 아니었다. 여러 나라에서 가족기업과 상호금융, 협동조합, 국영은행과 개발은행이 그 일을 했고, 식민 법과 외국 은행의 지배, 종교적 계약과 지역 신용망에 따라 기업의 규모와 소유 모습도 달라졌다.</p>
          <p className="leading-8">100을 모은 구조가 똑같더라도 누가 의결권을 쥐는지, 손실이 났을 때 누가 구제받는지, 노동자와 주민이 환경 비용을 얼마나 떠안았는지는 다를 수 있다. 금융이 깊어졌다는 것과 사회 전체의 후생이 커졌다는 것은 같은 값이 아니다.</p>
        </div>
        <ReviewPrompts questions={[
          "주식 30·대출 60·유보금 10의 합과 화재 뒤 자산 100−40+30은 각각 얼마일까? (답: 3절)",
          "예금·주식·보험료가 서로 다른 권리인 까닭을 지급 조건으로 설명해 보자. (답: 2절)",
          "유한책임이 자금 모집을 도우면서도 위험한 선택의 유인을 만들 수 있는 까닭은 무엇일까? (답: 5·8절)",
        ]} />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          협동조합·국가은행·가족기업과 비공식 금융은 다른 길을 걸었다.
        </p>
      </section>
    </div>
  );
}
