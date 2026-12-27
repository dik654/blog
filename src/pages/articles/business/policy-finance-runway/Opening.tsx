import ShortExplainer from "@/components/viz/ShortExplainer";
import { DATES, KINDS } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import RunwayLedgerViz from "./viz/RunwayLedgerViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 policy-finance-runway.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 회사 통장에 30억 원이 있으면 몇 달을 버틸까?</h2>
        <ShortExplainer spec={DATES} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            처음으로 기관 투자를 받은 지 1년 된 회사에 현금 30억 원이 남아 있다(가정). 대표는 넉넉하다고 여기지만 투자사 담당자는 벌써 다음 투자를 준비하자고 한다. 같은 잔액을 보고 왜 생각이 다를까?
          </p>
          <p className="leading-7">
            이 글은 2026년 공고와 법령 문구를 기준으로 일반적인 절차를 설명한다. 법률·세무 자문을 대신할 수 없다. 실제 대출이나 투자 전에는 그해 공고와 계약서, 투자사 펀드의 규약을 다시 확인해야 한다.
          </p>
          <p className="leading-7">
            대표는 잔액을 본다. 투자사 담당자는 잔액이 바닥나는 날짜와 자기 펀드에 남은 시간을 함께 본다. 투자사도 누군가에게 받은 돈을 운용하다가 정해진 날까지 돌려줘야 하기 때문이다.
          </p>
          <p className="leading-7">
            이 회사가 받을 수 있는 돈은 어디서 와서 어떻게 움직일까? 투자사의 펀드에서 받은 돈, 공공기관의 보증으로 빌리는 돈, 정부가 직접 빌려주는 돈을 같은 회사의 숫자로 비교한다. 마지막으로 투자자가 돈을 어떻게 회수하는지도 짚어 본다.
          </p>
          <p className="leading-7">
            잔액을 보면 그 돈으로 몇 달을 버틸 수 있을지부터 따져 본다. 남은 개월 수를 바꿀 수 있는 돈은 누가 어떤 조건으로 줄까?
          </p>
        </div>
        <ContentBoundary article="policy-finance-runway" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 투자금과 보증 대출, 직접 대출은 누구에게 받을까?</h2>
        <ShortExplainer spec={KINDS} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            회사가 큰돈을 마련하는 방법은 세 가지다. 방법마다 누구에게서 어떤 절차로 돈을 받고 무엇을 내줘야 하는지가 다르다.
          </p>
          <ol>
            <li>정부 예산과 연기금, 금융사의 돈이 펀드로 모인다. 투자사는 이 펀드를 운용하며 회사 주식을 사고 회사에 현금을 넣는다.</li>
            <li>공공기관은 회사의 기술이나 신용을 평가해 보증서를 발급한다. 은행은 이 보증서를 믿고 별도 담보 없이 돈을 빌려준다.</li>
            <li>정부 기관은 은행을 거치지 않고 정해진 금리로 회사에 바로 빌려주기도 한다. 회사가 발행한 전환 가능한 채권을 사 주기도 한다.</li>
            <li>몇 해 뒤 투자사는 주식을 다른 회사나 펀드에 넘기거나 시장에서 판다. 이렇게 받은 현금은 투자사에 돈을 맡긴 쪽에 돌려준다.</li>
          </ol>
          <p className="leading-7">
            투자받은 돈은 갚지 않아도 되지만 회사 소유권을 나눠 줘야 한다. 보증 대출과 직접 대출은 소유권을 거의 건드리지 않지만 이자와 원금을 갚아야 한다. 남은 개월 수와 다음 투자 때의 회사 가치를 함께 보고 세 방법을 비교한다.
          </p>
          <p className="leading-7">
            먼저 회사 통장에 남은 30억 원으로 몇 달을 보낼 수 있는지 계산해 보자.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 30억 원에서 매달 2억 원씩 줄면 15개월이 남는다</h2>
        <RunwayLedgerViz />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            회사는 한 달에 2.5억 원을 쓴다. 그중 70%는 인건비다. 매달 고객에게 받는 돈은 0.5억 원이다(모두 가정). 통장에 남은 30억 원은 몇 달 뒤에 바닥날까?
          </p>
        </div>
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            한 달 동안 통장에서 실제로 줄어든 돈을 번레이트라고 부른다. 지출 2.5억 원에서 들어온 0.5억 원을 빼면 한 달 순유출은 2억 원이다. 30억 원을 이 금액으로 나누면 15개월이다. 현금이 바닥날 때까지 남은 이 기간을 런웨이라고 한다.
          </p>
          <p className="leading-7">
            런웨이를 구할 때는 통장에 실제로 있는 돈만 센다. 계약서에 서명했어도 아직 입금되지 않은 투자금은 뺀다. 정부 연구비처럼 용도가 정해진 돈도 따로 둔다. 연구비는 계획한 연구 지출만 대신할 수 있고 회사가 아무 데나 쓸 수는 없다.
          </p>
          <p className="leading-7">
            앞으로 늘어날 지출도 계산에 넣는다. 다음 달부터 두 명을 더 뽑아 지출이 매달 0.2억 원 늘면 순유출은 2.2억 원이 된다. 런웨이는 약 13.6개월로 줄어든다. 채용 계획을 빼고 본 15개월만큼 여유가 있지는 않다.
          </p>
          <p className="leading-7">
            투자자를 처음 만난 뒤 돈이 들어오기까지 보통 3~6개월 이상이 걸린다고 가정하자. 런웨이가 12개월 남으면 다음 투자 유치를 시작한다는 경험칙이 흔하다. 이 회사가 채용을 늘리지 않는다면 3개월 뒤가 그때다.
          </p>
        </div>
        <CalculationWalkthrough
          title="현금이 바닥날 때까지 남은 개월 수"
          question="현금 30억 원에 월 지출 2.5억 원, 월 회수액 0.5억 원이면 런웨이는 얼마일까? 다음 투자 유치는 언제 시작할까?"
          scope="통장에 실제로 있는 현금만 센다. 약속만 하고 아직 입금하지 않은 투자금과 용도가 정해진 정부 연구비는 제외한다."
          steps={[
            {
              label: "월 순유출(번레이트)",
              expression: "2.5억 원 − 0.5억 원",
              result: "2억 원",
              reason: "회사가 쓴 돈에서 고객에게 실제로 받은 돈을 뺀다. 매출로 잡았어도 아직 받지 못한 돈은 빼지 않는다.",
            },
            {
              label: "런웨이",
              expression: "30억 원 ÷ 2억 원",
              result: "15개월",
              reason: "지금처럼 돈이 줄어들 때 현금이 바닥날 때까지 남은 개월 수다.",
            },
            {
              label: "채용 계획을 넣은 순유출",
              expression: "2억 원 + 0.2억 원",
              result: "2.2억 원",
              reason: "다음 달부터 늘어날 인건비를 미리 반영해야 언제 돈이 바닥날지 더 정확히 짚을 수 있다.",
            },
            {
              label: "채용 계획을 넣은 런웨이",
              expression: "30억 원 ÷ 2.2억 원",
              result: "약 13.6개월",
              reason: "잔액은 같아도 예정된 지출을 반영하면 1.4개월이 줄어든다.",
            },
            {
              label: "다음 투자를 시작할 때",
              expression: "15개월 − 12개월",
              result: "3개월 뒤",
              reason: "투자금이 들어오기까지 걸리는 시간과 실패하면 다시 투자자를 찾을 여유를 합쳐 12개월을 남긴다(경험칙).",
            },
          ]}
          conclusion="30억 원을 매달 빠지는 2억 원으로 나누면 15개월이다. 다음 투자 유치를 준비할 시간을 빼면 남은 시간은 3개월뿐이다."
          caveats={[
            "현금과 지출, 회수액과 채용 계획은 계산을 위한 가정이다.",
            "12개월은 법이나 공고에서 정한 기간이 아니다. 업계에서 흔히 쓰는 경험칙이다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            매출을 올려도 대금을 늦게 받으면 순유출이 줄지 않는다. <Link to="/economics/business/business-model-cashflow#need">운전자금 간격</Link>에서 본 원리와 같다. 이 글의 0.5억 원은 실제로 통장에 들어온 돈만 센 값이다.
          </p>
          <p className="leading-7">
            회사는 15개월을 버틸 수 있지만 3개월 뒤에는 다음 투자를 준비해야 한다. 투자사 담당자가 이 3개월을 중요하게 보는 이유를 알려면 그가 운용하는 펀드의 돈부터 살펴봐야 한다.
          </p>
        </div>
      </section>
    </>
  );
}
