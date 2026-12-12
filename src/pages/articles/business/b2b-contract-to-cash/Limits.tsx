import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(1억 원, 11월 10일, 60일, 1,200만 원, 102%, 1,000만 엔)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 이 흐름이 답하지 못하는 것과 숫자를 믿어도 되는 범위</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            검수가 늦으면 현금이 한 달 밀린다는 말은 고객사가 월 단위로 지급할 때 맞습니다. 고객사가 주 단위로 지급하거나 선금과 중도금을 나눠 주는 계약이라면 지연의 크기가 달라집니다. 그래서 첫 질문은 늘 고객사의 지급 규정입니다.
          </p>
          <p className="leading-7">
            하도급법의 보호도 모든 거래에 붙지 않습니다. 상대가 법의 원사업자 규모 요건에 해당하는지와 위탁이 제조·수리·건설·용역 중 무엇인지에 따라 적용 여부가 갈립니다. 제2조의 규모 기준은 이번에 원문으로 대조하지 못했습니다.
          </p>
          <p className="leading-7">
            계약 조항의 숫자는 법정 기준이 아닙니다. 책임 한도를 직전 12개월 받은 돈으로 두는 구성, SLA 크레딧, 리셀러 할인 폭은 업계 관행이라 거래마다 다르고, 이 글은 특정 비율을 기준값으로 제시하지 않습니다.
          </p>
          <p className="leading-7">
            확인하지 못한 것도 적어 둡니다. K-IFRS 제1115호의 조문, SaaS 지표의 표준 정의, 채널 마진, 한·일 조세조약의 사용료 제한세율 10%는 이번에 원문으로 대조하지 못했고 일반 원칙이나 2차 자료 수준입니다.
          </p>
          <p className="leading-7">
            3절과 6절의 회사 규모, 금액, 날짜, 지급 규정, 해지 시점, 환불 조항, 환율은 계산을 위한 가정입니다. 법령의 기한과 비율(60일, 10일, 15.5%, 3개월, 다음 달 10일, 1%와 2%)은 2026년 12월 12일 기준 원문 값입니다.
          </p>
        </div>

        <ProgressiveDetail
          title="공공기관이 고객이면 무엇이 달라지나요?"
          preview="계약 방식, 보증금, 늦게 끝냈을 때 물어내는 돈의 요율과 상한이 법령에 박혀 있어 협상할 자리가 훨씬 좁습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              공공 계약에서는 입찰과 계약 이행, 하자를 보증하는 돈을 따로 내고, 지체상금의 하루 요율과 상한도 국가계약법 시행령과 시행규칙이 정합니다. 검사와 대가 지급 기한도 법령에 있습니다.
            </p>
            <p className="leading-7">
              이 글의 검수→청구→입금 원리는 같지만, 보증금과 지체상금 계산, 과업 변경 절차는 공공조달 흐름을 다루는 글의 몫으로 남깁니다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="해외 고객이 늘면 현지 법인을 세워야 하나요?"
          preview="현지에 상주 인력이나 계약 체결 권한이 있으면 현지 고정사업장으로 보일 수 있어, 세금 구조 전체가 바뀝니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              SaaS 대가를 상대국이 사용료로 볼지 사업소득으로 볼지는 나라마다 다릅니다. 사업소득이고 현지 고정사업장이 없으면 원천징수 대상이 아닐 수 있는데, 고객 경리팀은 보수적으로 떼는 경우가 많습니다(경험담).
            </p>
            <p className="leading-7">
              현지 법인과 고정사업장 판단은 이 글의 범위 밖입니다. 거래 규모가 커지면 조약 원문과 현지 세무 자문으로 넘깁니다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            고르는 기준은 첫 질문으로 돌아갑니다. 이 돈은 언제 합격을 받고, 언제 청구서를 끊고, 고객사의 어느 지급일에 들어오는가. 세 날짜를 계약 전에 알면 같은 1억 원이라도 12월 현금 계획을 지킬 수 있습니다.
          </p>
          <p className="leading-7">
            매출과 현금이 날짜에 따라 어긋나는 원리는{" "}
            <Link to="/economics/business/business-model-cashflow#need">사업 모델과 현금 흐름</Link>에서 먼저 볼 수 있습니다. 이 글의 받을 돈 표는 그 원리를 거래 한 건 단위로 옮긴 것입니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 고객사가 지급 규정을 “합격 후 매월 25일”로 바꿨습니다. 합격이 11월 26일이면 입금은 언제가 될까요? (답: 3절)
          </p>
          <p className="leading-7">
            하도급 거래에서 작업을 11월 25일에 넘겼다면 지급기일의 상한은 언제이고, 1월 31일 지급은 며칠 늦은 것일까요? (답: 6절, 7절)
          </p>
          <p className="leading-7">
            연 1,200만 원 구독 고객이 7월 말에 해지하고 남은 기간 환불 조항이 있다면 돌려줄 돈과 그때까지 잡힌 매출은 얼마일까요? (답: 6절)
          </p>
        </div>
      </section>
    </>
  );
}
