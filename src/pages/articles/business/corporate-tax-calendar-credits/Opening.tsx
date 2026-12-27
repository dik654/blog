import ShortExplainer from "@/components/viz/ShortExplainer";
import { HELD, PARTIES } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import TaxCalendarViz from "./viz/TaxCalendarViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 corporate-tax-calendar-credits.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 법인 통장에서는 거의 매달 세금이 나간다</h2>
        <ShortExplainer spec={HELD} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            개발자로 일하다 작은 법인의 대표나 재무 담당을 맡으면 세금이 자주 나가 놀라기 쉽다. 봄에 한 번 큰돈을 내고도 매달 10일과 분기마다 25일 무렵에 세금이 빠져나간다. 여름에는 아직 끝나지도 않은 올해 몫까지 미리 낸다.
          </p>
          <p className="leading-7">
            여기서는 법령과 공고 문구를 바탕으로 일반적인 절차를 살펴본다. 개별 사안에 관한 법률·세무 자문은 아니다. 실제로 신고하거나 신청하기 전에는 그해 법령을 확인하고 세무 대리인과 다시 검토해야 한다.
          </p>
          <p className="leading-7">
            그러던 어느 날 세무 대리인이 연구 조직을 정부에 신고해 두라고 권한다. 그러면 이익에 붙는 세금을 줄이고 다른 인정도 받을 수 있다고 한다. 병역을 대신해 연구할 사람을 뽑을 길까지 생긴다. 세금 내는 날은 왜 이렇게 흩어져 있고 연구 조직 신고 한 번으로 왜 이렇게 많은 일이 달라질까?
          </p>
          <p className="leading-7">
            먼저 세금이 나가는 날짜를 1년 달력에 적고 그 날짜에 내는 이유를 알아보자. 이어서 연구 조직을 신고하면 세금을 얼마나 줄일 수 있고 누구를 채용할 수 있는지 살펴본다. 채용과 인증, 법인카드 같은 일상 업무는 뒤에서 따로 다룬다.
          </p>
          <p className="leading-7">
            회사가 내는 세금 중에는 남의 돈을 잠시 맡았다가 넘기는 몫이 상당하다. 회사 통장에 들어 있는 그 돈은 원래 누구의 돈일까?
          </p>
        </div>
        <ContentBoundary article="corporate-tax-calendar-credits" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 회사가 잠시 맡는 직원과 거래처의 세금</h2>
        <ShortExplainer spec={PARTIES} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            세금을 주고받는 쪽은 크게 넷이다. 회사와 월급을 받는 직원, 물건과 서비스를 사고파는 거래처, 세금을 받는 국가와 지방자치단체다. 여기에 연구 조직을 인정하는 정부 부처도 관여한다.
          </p>
          <ol>
            <li>회사는 직원 월급에서 세금을 떼어 두었다가 다음 달 국가에 낸다.</li>
            <li>회사는 거래처에서 판매 대금과 함께 세금을 받는다. 이 금액에서 회사가 물건 등을 살 때 낸 세금을 빼고 차액을 낸다.</li>
            <li>한 해 동안 남긴 이익에 붙는 세금은 이듬해 봄에 정산한다. 그해 여름에는 다음 해에 정산할 몫 중 일부를 미리 낸다.</li>
            <li>연구 조직을 인정받은 회사는 연구 인력에 쓴 돈의 일부를 이익에 붙는 세금에서 뺀다.</li>
          </ol>
          <p className="leading-7">
            처음 두 경우에는 회사가 남의 세금을 대신 걷는다. 직원과 거래처의 세금이 잠시 회사 통장에 머무는 셈이다. 국가는 회사가 보관하는 기간을 짧게 두려고 납부일을 촘촘히 정한다. 두 세금을 늦게 내면 그에 따른 책임도 무겁다.
          </p>
          <p className="leading-7">
            회사가 자기 몫으로 내는 세금은 셋째다. 한 해에 한 번만 걷으면 국가는 한 달에 세수가 몰리고 회사도 큰돈을 한꺼번에 내야 해서 부담스럽다. 그래서 1년치를 봄에 정산할 몫과 여름에 미리 낼 몫으로 나눈다.
          </p>
          <p className="leading-7">
            넷째는 국가가 세금을 덜 걷는 방식으로 회사 연구비 일부를 분담하는 경우다. 그만큼 연구 조직이 실제로 연구에 전념해야 한다는 요건이 붙는다.
          </p>
          <p className="leading-7">
            직원 10명이 일하는 회사를 예로 들어 언제 얼마를 내는지 달력에 적어 보자.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 직원 10명인 회사는 언제 얼마를 낼까?</h2>
        <TaxCalendarViz />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            2026년 이후 34세 대표가 경기도의 한 도시에 소프트웨어 법인을 세웠다고 하자(가정). 12월에 결산하고 직원 10명 중 3명은 연구만 한다. 3년 차 매출은 40억 원, 과세 대상 이익은 5억 원이다(가정).
          </p>
        </div>
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            매달 10일에는 지난달 월급에서 뗀 근로소득세를 낸다. 한 달 원천세가 400만 원이면(가정) 지방소득세 40만 원까지 합해 440만 원이 나간다. 지방소득세로 국세의 10%를 지방자치단체 몫으로 함께 떼기 때문이다.
          </p>
          <p className="leading-7">
            이 회사는 직원이 20명 이하라 세무서 승인을 받으면 반년치를 모아 1월과 7월 10일에 낼 수 있다. 매달 신고할 수고는 줄지만 7월 10일 하루에 2,640만 원이 한꺼번에 나간다.
          </p>
          <p className="leading-7">
            1월과 4월, 7월과 10월의 25일에는 부가가치세를 낸다. 판매할 때 받은 세금에서 살 때 낸 세금을 뺀 차액이다. 살 때 낸 세금이 같다면 매출이 큰 분기일수록 많이 낸다. 여기서는 분기마다 2,000만 원 안팎이라고 가정한다.
          </p>
          <p className="leading-7">
            가장 큰돈은 봄에 나간다. 3년 차 이익 5억 원에 2026년 이후 세율을 적용한 산출세액은 8,000만 원이다. 3월 31일까지 신고하고 낸다. 한 달 뒤인 4월 30일까지는 그 10% 수준인 약 800만 원을 지방소득세로 따로 신고한다.
          </p>
          <p className="leading-7">
            8월 31일에는 올해 상반기 몫을 미리 낸다. 작년 세액의 절반 정도를 내는 방식이면 약 4,000만 원이다. 계산을 단순하게 하려고 공제와 감면을 빼기 전 금액을 썼다. 실제 금액은 신고서에서 계산해 확인한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="날짜별로 낼 세금"
          question="직원 10명에 이익 5억 원인 회사의 통장에서는 언제 얼마가 빠져나갈까?"
          scope="상시 직원이 있는 12월 결산 법인 중 일반과세자를 예로 든다. 공제와 감면은 6절에서 반영한다."
          steps={[
            {
              label: "매달 10일",
              expression: "원천세 400만 원 + 지방소득세 40만 원",
              result: "440만 원",
              reason: "원천징수한 소득세의 10%를 지방소득세로 함께 떼어 낸다. 원천세 금액은 가정이다.",
            },
            {
              label: "반기납부 승인을 받으면 7월 10일",
              expression: "440만 원 × 6개월",
              result: "2,640만 원",
              reason: "직전 연도에 상시 고용한 직원이 20명 이하인 회사가 승인을 받으면 1월과 7월에 반년치를 모아 낸다.",
            },
            {
              label: "3월 31일 법인세 산출세액",
              expression: "2억 원 × 10% + 3억 원 × 20%",
              result: "8,000만 원",
              reason: "2026년 이후 세율은 과세표준 2억 원까지 10%, 2억 원을 넘어 200억 원까지는 20%다. 공제와 감면을 빼기 전 금액이다.",
            },
            {
              label: "4월 30일 법인지방소득세",
              expression: "8,000만 원 × 10%",
              result: "약 800만 원",
              reason: "신고 기한이 법인세보다 한 달 긴 4개월이다. 따로 신고하며 정확한 금액은 지방세 표준세율로 계산한다.",
            },
            {
              label: "다음 해 8월 31일 중간예납",
              expression: "8,000만 원 × 6/12",
              result: "약 4,000만 원",
              reason: "직전 연도 세액을 기준으로 삼으면 대략 절반이다. 공제와 감면, 이미 낸 세금을 빼기 전으로 계산을 단순화했다.",
            },
          ]}
          conclusion="매달 10일마다 440만 원을 낸다. 여기에 3월 31일과 4월 30일, 8월 31일, 분기마다 25일에 낼 큰돈이 더해진다."
          caveats={[
            "원천세 400만 원과 분기당 부가가치세 2,000만 원 안팎, 과세표준 5억 원은 계산을 위한 가정이다.",
            "창업 첫해의 법인은 중간예납 의무가 없다. 직전 연도 기준 계산액이 50만 원 미만인 중소기업도 면제받는다. 1천만 원을 넘으면 나눠 낼 수 있다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            달력에 적어 보니 3월 말과 4월 말, 7월 초중순과 8월 말에 지출이 몰린다. 회사는 그때 낼 돈을 미리 떼어 둬야 한다.
          </p>
          <p className="leading-7">
            매달 내면 440만 원, 반기마다 내면 2,640만 원이다. 봄에는 8,000만 원과 약 800만 원, 여름에는 약 4,000만 원이 나간다. 납부일을 이렇게 정한 이유는 무엇일까? 연구 조직을 인정받으면 8,000만 원 중 얼마나 줄일 수 있을까?
          </p>
        </div>
      </section>
    </>
  );
}
