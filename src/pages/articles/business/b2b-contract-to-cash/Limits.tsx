import ShortExplainer from "@/components/viz/ShortExplainer";
import { CASES } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(1억 원, 11월 10일, 60일, 1,200만 원, 102%, 1,000만 엔)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 검수가 늦어져도 입금이 꼭 한 달씩 밀리지는 않는다</h2>
        <ShortExplainer spec={CASES} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            검수가 늦어져 다음 달로 넘어가면 현금이 한 달 늦게 들어온다는 말은 고객사가 월 단위로 지급할 때 맞는다. 매주 대금을 지급하거나 선금과 중도금을 나눠 주는 계약이라면 늦어지는 기간도 달라진다. 그래서 고객사의 지급 규정부터 묻는다.
          </p>
          <p className="leading-7">
            하도급법도 모든 거래를 보호하지는 않는다. 상대가 법에서 정한 원사업자 규모 요건에 맞는지, 제조와 수리, 건설, 용역 중 어떤 일을 위탁했는지에 따라 적용 여부가 달라진다. 제2조의 규모 기준은 이번에 원문과 대조하지 못했다.
          </p>
          <p className="leading-7">
            직전 12개월에 받은 돈을 책임 한도로 정하는 방식과 SLA 크레딧, 리셀러 할인 폭은 업계 관행이다. 법정 기준이 아니므로 거래마다 다르다. 이 글도 특정 비율을 기준값으로 제시하지 않는다.
          </p>
          <p className="leading-7">
            K-IFRS 제1115호의 조문과 SaaS 지표의 표준 정의, 채널 마진, 한·일 조세조약의 사용료 제한세율 10%는 이번에 원문으로 대조하지 못했다. 일반 원칙이나 2차 자료를 따랐다.
          </p>
          <p className="leading-7">
            3절과 6절의 회사 규모와 금액, 날짜, 지급 규정, 해지 시점, 환불 조항과 환율은 계산을 위해 가정했다. 법령의 기한과 비율(60일, 10일, 15.5%, 3개월, 다음 달 10일, 1%와 2%)은 2026년 12월 12일 기준 원문 값이다.
          </p>
        </div>

        <ProgressiveDetail
          title="공공기관이 고객이면 무엇이 달라질까?"
          preview="법령에서 계약 방식과 보증금, 납품이 늦었을 때 물어낼 돈의 요율과 상한을 정하므로 협상할 여지가 훨씬 작다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              공공 계약에서는 입찰과 계약 이행, 하자를 보증하는 돈을 따로 낸다. 지체상금의 하루 요율과 상한은 국가계약법 시행령과 시행규칙에서 정한다. 검사와 대가 지급 기한도 법령에 있다.
            </p>
            <p className="leading-7">
              검수에서 청구를 거쳐 입금으로 이어지는 원리는 같다. 보증금과 지체상금 계산, 과업 변경 절차는 공공조달 글에서 다룬다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="해외 고객이 늘면 현지 법인을 세워야 할까?"
          preview="현지에 상주 인력이나 계약 체결 권한이 있으면 고정사업장으로 볼 수 있어 세금 구조 전체가 달라진다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              SaaS 대가를 사용료로 보는지 사업소득으로 보는지는 나라마다 다르다. 사업소득이고 현지에 고정사업장이 없으면 원천징수 대상이 아닐 수 있다. 그래도 고객사 경리팀이 보수적으로 세금을 떼는 경우가 많았다(경험담).
            </p>
            <p className="leading-7">
              현지 법인과 고정사업장에 관한 판단은 이 글의 범위를 벗어난다. 거래 규모가 커지면 조약 원문과 현지 세무 자문을 통해 확인할 문제다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            언제 합격을 받고 청구서를 발급하며 고객사의 어느 지급일에 대금이 들어올까? 이 세 날짜를 계약 전에 알면 같은 1억 원짜리 일에서도 12월 현금 계획을 지킬 수 있다.
          </p>
          <p className="leading-7">
            매출과 현금이 들어오는 날이 다른 이유는 <Link to="/economics/business/business-model-cashflow#need">사업 모델과 현금 흐름</Link>에서 살펴볼 수 있다. 이 원리를 거래 한 건씩 적용한 것이 받을 돈을 적은 표다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건이 달라지면 결과가 어떻게 바뀔까?</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 고객사가 지급 규정을 “합격 후 매월 25일”로 바꿨다. 11월 26일에 검수에 합격했다면 입금은 언제일까? (3절 참고)
          </p>
          <p className="leading-7">
            하도급 거래에서 11월 25일에 작업을 넘기면 지급기일의 상한은 언제일까? 1월 31일에 지급하면 며칠 늦은 것일까? (6절과 7절 참고)
          </p>
          <p className="leading-7">
            연 1,200만 원을 내는 구독 고객이 7월 말에 해지했다. 남은 기간의 요금을 환불하는 조건이라면 돌려줄 돈과 그때까지 기록한 매출은 각각 얼마일까? (6절 참고)
          </p>
        </div>
      </section>
    </>
  );
}
