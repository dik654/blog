import ShortExplainer from "@/components/viz/ShortExplainer";
import { EXPIRY } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(1,800만·8,000만·5억 원, 76.5점, 62.5만 원, 80일)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 수의계약 조건을 갖춰도 경쟁할 수 있는 이유</h2>
        <ShortExplainer spec={EXPIRY} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            경쟁 없이 계약할 수 있다고 기관이 꼭 수의계약을 맺어야 하는 것은 아니다. 1,800만 원 사업도 기관이 경쟁을 고르면 입찰을 거친다. 수의계약 자격은 거래를 보장하기보다 기관과 계약 방법을 논의할 근거가 된다.
          </p>
          <p className="leading-7">
            인증 제품으로 수의계약을 맺을 수 있는 기간은 유효기간 안에서 최대 6년이다. 인증이 만료되면 이를 근거로 경쟁 없이 계약할 수도 없다. 인증 하나에 매출을 의존하는 회사라면 만료일 전에 다음 인증이나 경쟁 입찰을 준비한다.
          </p>
          <p className="leading-7">
            경쟁 입찰에서는 예산보다 낮은 가격을 써낼수록 가격 점수는 높아져도 이익이 줄어 사라질 수 있다. 기술 점수의 하한을 채우지 못하면 가격으로 겨룰 수도 없다. 그래서 기술 제안서가 먼저다.
          </p>
          <p className="leading-7">
            금액 구간과 담보 비율, 지체상금률, 검사와 지급 기한은 2026년 12월 10일 시행된 시행령과 시행규칙을 따랐다. 세 사업의 금액과 회사 규모, 배점 90점, 하자 3%, 지연 일수와 서버 구매액은 계산을 위한 가정이다.
          </p>
          <p className="leading-7">
            협상계약 예규 별표의 기술·가격 배점 비율과 혁신제품 조달청고시 제2026-19호의 세부 사항(최대 6년, AI 트랙, 외국산 재료비 50% 기준)은 이번에 원문으로 대조하지 못했다. 다수공급자계약과 차세대 나라장터의 기능은 조사하지 않았다.
          </p>
          <p className="leading-7">
            큰 사업을 여럿 함께 맡을 때 보증서 발급 한도가 부족할 수 있다는 점은 실무 경험담이다. 회사마다 보증 기관과 맺은 약정에서 확인한다.
          </p>
        </div>

        <ProgressiveDetail
          title="민간 기업에 팔 때와 무엇이 다를까?"
          preview="민간 계약에서는 지체상금률과 검수 기한, 지급 기한을 서로 협상한다. 공공 계약에서는 법령이 그 숫자를 정한다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              민간 거래는 계약과 거래 관행에 따라 검수와 세금계산서 발행, 대금 회수 절차를 정한다. 공공 계약에서는 법령이 숫자를 정해 협상할 여지가 작지만 일정을 예측하기 쉽다. 민간 거래는 B2B 계약에서 현금을 받기까지의 과정을 다룬 글에서 살펴볼 수 있다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="정부 연구개발 과제와 무엇이 다를까?"
          preview="조달은 기관이 물건과 서비스를 사는 계약이다. 연구개발 과제는 정부가 연구비를 대고 정산받는 협약이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              조달 계약에서 받은 돈은 물건이나 서비스의 대금이므로 회사 매출이다. 연구개발 과제에서 정부가 내는 몫은 출연금이어서 사용 규칙과 정산 의무가 따른다. 같은 정부 돈이어도 장부에 다르게 적는다. 연구개발 과제는 정부 연구개발 글에서 다룬다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            어떤 방식으로 계약할까? 그 방식에서는 어떤 담보를 맡길까? 납품이 늦거나 작업 범위가 달라지면 어떤 비용과 기록이 남을까? 이 세 질문에 수치로 답할 수 있게 되면 공공 사업을 시작한다.
          </p>
          <p className="leading-7">
            매출이 생긴 날과 현금이 들어오는 날이 다른 이유는 <Link to="/economics/business/business-model-cashflow#need">사업 모델과 현금 흐름</Link>에서 살펴볼 수 있다. 공공 사업에서 담보와 검사 기간 때문에 현금이 묶이는 것도 같은 원리다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건이 달라지면 결과가 어떻게 바뀔까?</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 회사가 중기업으로 커진다면 8,000만 원짜리 데이터 화면 사업에서 어떤 계약 방식을 택할 수 있을까? (3절 참고)
          </p>
          <p className="leading-7">
            5억 원 사업을 구축 용역에서 소프트웨어 물품·용역 일괄 입찰로 바꾸면 하루 지체상금과 해지 여부를 판단하는 시점은 어떻게 달라질까? (6절과 7절 참고)
          </p>
          <p className="leading-7">
            같은 회사가 2억 원어치 기성 부분의 검사와 인수를 마친 뒤 20일 늦어졌다면 지체상금은 얼마일까? (6절과 7절 참고)
          </p>
        </div>
      </section>
    </>
  );
}
