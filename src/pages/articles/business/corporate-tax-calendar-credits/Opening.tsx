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
        <h2 className="mb-6 text-2xl font-bold">1. 세금은 1년에 한 번이 아니라 거의 매달 나갑니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            개발자로 일하다 작은 법인의 대표나 재무 담당을 맡으면 곧 놀라게 됩니다. 세금은 봄에 한 번 내는 것이 아니라 매달 10일과 분기마다 25일 근처에 통장에서 빠져나갑니다. 여름에는 아직 끝나지도 않은 올해 몫까지 미리 냅니다.
          </p>
          <p className="leading-7">
            이 글은 법률·세무 자문이 아니라 법령과 공고 문구 기준의 일반 흐름입니다. 실제 신고와 신청 전에는 그해 법령과 세무 대리인의 검토를 다시 거쳐야 합니다.
          </p>
          <p className="leading-7">
            그러다 어느 날 세무 대리인이 연구 조직을 정부에 신고해 두라고 권합니다. 그 신고 하나가 이익에 붙는 세금을 줄이고, 다른 인정과 병역 대체 인력 채용의 문까지 연다는 것입니다. 왜 날짜는 흩어져 있고, 신고 하나가 왜 그렇게 많은 것을 바꿀까요?
          </p>
          <p className="leading-7">
            이 글은 두 개의 뼈대로 답합니다. 하나는 돈이 나가는 날짜와 그 날짜의 이유를 모은 1년 달력이고, 다른 하나는 연구 조직 신고에서 시작해 세금 감면과 인력으로 이어지는 연쇄입니다. 채용, 인증, 법인카드 같은 일상 운영은 뒤쪽 운영 절에 압축합니다.
          </p>
          <p className="leading-7">
            지금은 회사가 내는 세금 가운데 상당수가 회사 돈이 아니라 남의 돈을 잠시 맡은 것이라는 점만 들고 가면 됩니다. 누구의 돈을 맡는지는 다음 절에서 그립니다.
          </p>
        </div>
        <ContentBoundary article="corporate-tax-calendar-credits" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 회사가 직원과 거래처의 세금을 맡았다가 국가에 넘깁니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 당사자는 넷입니다. 회사, 월급을 받는 직원, 물건과 서비스를 사고파는 거래처, 그리고 세금을 받는 국가와 지방자치단체입니다. 여기에 연구 조직을 인정해 주는 정부 부처가 하나 더 붙습니다.
          </p>
          <ol>
            <li>회사가 직원 월급에서 세금을 떼어 두었다가 다음 달 국가에 냅니다.</li>
            <li>회사가 거래처에서 판매 대금과 함께 세금을 얹어 받고, 자기가 산 것에 붙은 세금을 뺀 차액을 냅니다.</li>
            <li>1년 동안 남긴 이익에 붙는 세금은 이듬해 봄에 정산하고, 여름에 그다음 해 몫 일부를 미리 냅니다.</li>
            <li>연구 조직을 인정받은 회사는 연구 인력에 쓴 돈의 일부를 이익에 붙는 세금에서 뺍니다.</li>
          </ol>
          <p className="leading-7">
            첫째와 둘째는 회사가 남의 돈을 대신 걷는 일입니다. 직원의 세금과 거래처가 낸 세금이 잠시 회사 통장에 머물 뿐이라, 국가는 그 기간을 짧게 두고 날짜를 촘촘하게 잡습니다. 그래서 이 두 세금은 늦게 냈을 때 가볍게 넘어가지 않습니다.
          </p>
          <p className="leading-7">
            셋째만 회사 자신의 세금입니다. 국가는 이 돈을 한 해에 한 번만 받으면 세수가 한 달에 몰리고, 회사도 한 번에 큰돈이 나가 버겁습니다. 그래서 1년치를 봄 정산과 여름 선납으로 나눕니다.
          </p>
          <p className="leading-7">
            넷째는 방향이 반대입니다. 국가가 연구에 쓴 회사 돈의 일부를 세금을 덜 받는 방식으로 함께 부담합니다. 대신 연구 조직이 실제로 연구만 하는지라는 형식 요건을 붙입니다.
          </p>
          <p className="leading-7">
            큰 흐름은 이 정도면 충분합니다. 다음 절에서는 직원 10명 회사의 한 해 달력에 실제 금액을 적어 봅니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 직원 10명 회사의 한 해 달력에 금액을 적어 봅니다</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            2026년 이후 경기도의 한 도시에서 34세 대표가 세운 소프트웨어 법인이 있습니다(가정). 12월에 회계연도를 닫고, 직원은 10명이며 그중 3명이 연구만 합니다. 3년 차 매출은 40억 원, 과세 대상 이익은 5억 원입니다(가정).
          </p>
        </div>
        <TaxCalendarViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            매달 10일에는 지난달 월급에서 뗀 근로소득세를 냅니다. 이 회사의 한 달 원천세가 400만 원이면(가정) 지방소득세 40만 원이 따로 붙어 440만 원이 나갑니다. 지방소득세는 국세의 10%를 지자체 몫으로 함께 떼는 것입니다.
          </p>
          <p className="leading-7">
            직원이 20명 이하라 세무서 승인을 받으면 이 돈을 반년치씩 모아 1월과 7월 10일에 낼 수 있습니다. 매달 신고하는 수고는 줄지만, 7월 10일 하루에 2,640만 원이 한꺼번에 나간다는 뜻이기도 합니다.
          </p>
          <p className="leading-7">
            1월·4월·7월·10월 25일에는 부가가치세가 나갑니다. 판매할 때 얹어 받은 세금에서 살 때 낸 세금을 뺀 차액이라, 매출이 큰 분기일수록 많이 나갑니다. 이 사례에서는 분기마다 2,000만 원 안팎으로 둡니다(가정).
          </p>
          <p className="leading-7">
            가장 큰 돈은 봄에 나갑니다. 3년 차 이익 5억 원에 2026년 이후 세율을 적용하면 산출세액은 8,000만 원이고, 3월 31일까지 신고하고 냅니다. 한 달 뒤 4월 30일에는 그 10% 수준인 약 800만 원을 지방소득세로 따로 신고합니다.
          </p>
          <p className="leading-7">
            8월 31일에는 올해 상반기 몫을 미리 냅니다. 작년 세액의 절반 정도를 내는 방식이면 약 4,000만 원입니다. 공제와 감면을 빼기 전으로 단순화한 값이라, 실제 금액은 신고서 계산으로 확인합니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 한 해 달력"
          question="직원 10명, 이익 5억 원인 회사의 달력에는 어느 날 얼마가 나가나요?"
          scope="12월 결산 법인, 일반과세자, 상시 직원이 있는 경우만 셉니다. 공제와 감면은 6절에서 뺍니다."
          steps={[
            {
              label: "매달 10일",
              expression: "원천세 400만 원 + 지방소득세 40만 원",
              result: "440만 원",
              reason: "지방소득세는 원천징수한 소득세의 10%를 함께 떼어 냅니다. 원천세 금액은 가정입니다.",
            },
            {
              label: "반기납부 승인을 받은 경우의 7월 10일",
              expression: "440만 원 × 6개월",
              result: "2,640만 원",
              reason: "직전 연도 상시고용 20명 이하 회사가 승인을 받으면 1월과 7월에 반년치를 모아 냅니다.",
            },
            {
              label: "3월 31일 법인세 산출세액",
              expression: "2억 원 × 10% + 3억 원 × 20%",
              result: "8,000만 원",
              reason: "2026년 이후 세율은 과세표준 2억 원까지 10%, 200억 원까지 20%입니다. 공제·감면 전 금액입니다.",
            },
            {
              label: "4월 30일 법인지방소득세",
              expression: "8,000만 원 × 10%",
              result: "약 800만 원",
              reason: "법인세와 따로, 한 달 늦은 4개월 기한으로 신고합니다. 정확한 값은 지방세 표준세율로 계산합니다.",
            },
            {
              label: "다음 해 8월 31일 중간예납",
              expression: "8,000만 원 × 6/12",
              result: "약 4,000만 원",
              reason: "직전 연도 세액 기준을 고르면 대략 절반입니다. 공제·감면과 이미 낸 세금을 빼기 전으로 단순화했습니다.",
            },
          ]}
          conclusion="이 회사의 큰 돈은 3월 31일, 4월 30일, 8월 31일, 그리고 분기마다 25일에 나가고, 매달 10일의 440만 원은 바닥에 깔립니다."
          caveats={[
            "원천세 400만 원, 분기 부가세 2,000만 원 안팎, 과세표준 5억 원은 계산을 보이려고 정한 값입니다(가정).",
            "창업 첫 해 법인은 중간예납 의무가 없고, 직전 기준 계산액이 50만 원 미만인 중소기업도 면제입니다. 1천만 원을 넘으면 나눠 낼 수 있습니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            달력을 그려 보면 현금이 빠지는 자리가 보입니다. 3월 말, 4월 말, 7월 초중순, 8월 말이 몰리는 달이고, 이 회사는 그 달에 쓸 돈을 미리 떼어 두어야 합니다.
          </p>
          <p className="leading-7">
            이제 금액 다섯 개가 손에 있습니다. 매달 440만 원, 반기 2,640만 원, 봄의 8,000만 원과 800만 원, 여름의 4,000만 원입니다. 다음 절은 날짜마다 왜 그 날인지, 그리고 8,000만 원을 줄이는 연구 조직의 연쇄가 어떻게 생겼는지 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
