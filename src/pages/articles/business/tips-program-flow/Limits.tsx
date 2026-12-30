import ShortExplainer from "@/components/viz/ShortExplainer";
import { OUTCOME } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(90%·10%, 8억 원, 2.67억 원, 1,500만 원)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 선정되지 않으면 먼저 받은 투자금은 어떻게 될까?</h2>
        <ShortExplainer spec={OUTCOME} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            정부 평가를 통과하지 못해도 투자금은 남는다는 말은 대체로 맞다. 투자 계약은 평가와 별개로 이미 맺었기 때문이다. 3절의 회사라면 투자금 2억 원과 투자사의 지분 10%가 남는다. 회사는 이 돈으로 다음 접수를 준비하거나 다른 자금을 알아본다.
          </p>
          <p className="leading-7">
            다만 계약서에 선정되지 않을 때 투자금을 돌려주거나 지분을 조정한다는 조항이 있다면 결과가 달라진다. 탈락한 날 회사에 어떤 의무가 생길지는 투자 계약서를 봐야 알 수 있다. 선정된 뒤에 투자 계약이 취소되면 어떻게 될까? 민간 투자를 전제로 한 지원이므로 정부는 연구비 지급을 멈추고 선정도 취소한다.
          </p>
          <p className="leading-7">
            신청 시점도 중요하다. 팁스 연구개발비를 받은 회사는 일반 트랙에 다시 참여할 수 없다. 매출이나 누적 투자가 기준에 닿거나 넘으면 자격을 잃는다. 너무 일찍 신청하면 사용 계획이 부족하고 늦게 신청하면 자격이 사라질 수 있다. 언제 쓸지가 금액만큼 중요하다.
          </p>
          <p className="leading-7">
            8억 원과 75% 대 25%의 분담, 60%와 30%의 지분 기준은 2026년 공고의 조건이다. 해마다 다시 확인해야 한다. 3절의 주식 수와 회사 가치, 6절의 잔액과 매출은 계산을 위한 가정이다.
          </p>
          <p className="leading-7">
            회사 부담액의 10% 이상을 현금으로 내는 기준은 일반 트랙 공고와 시행령 별표 1에서 확인했다. 연구비 사용 기준 고시의 항목별 한도와 팁스 운영지침의 세부 정산 규칙은 따로 확인해야 한다.
          </p>
        </div>

        <ProgressiveDetail
          title="연구개발비 세액공제와 겹치면 어떻게 할까?"
          preview="연구 인력의 인건비는 세액공제 대상이 될 수 있다. 정부가 낸 부분과 회사가 낸 부분을 섞어 계산하지 않도록 구분한다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              중소기업이 해당 연도에 지출한 일반 연구·인력개발비를 기준으로 세액공제를 계산하면 공제율은 25%다(조세특례제한법 제10조). 국가에서 받은 출연금으로 쓴 금액은 공제 대상 비용에서 뺀다(같은 법 시행령 제9조 제1항). 같은 사람의 인건비라도 재원별로 나눈 다음 회사가 부담한 몫이 공제 요건에 맞는지 확인한다.
            </p>
            <p className="leading-7">
              적자여서 낼 법인세가 없다면 공제액이 이월돼 당장 쓸 현금은 생기지 않는다. 정부 연구비와 세액공제를 같은 해에 들어온 돈으로 더하지 않는 이유다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="선정되지 않았을 때 알아볼 수 있는 자금은?"
          preview="지분을 내주지 않는 보증 대출과 정책자금도 있고 다음 투자 라운드도 있다. 각각 상환 의무나 지분 희석이 따른다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              보증 기관의 보증서로 은행 대출을 받거나 정책자금 직접 대출을 받으면 지분은 그대로지만 돈을 갚아야 한다. 주식을 새로 발행해 투자받으면 원금을 갚을 의무는 없지만 지분이 나뉜다. 정부 출연금은 원금 상환과 지분 배정 대신 정해진 곳에 쓰기로 약속한 돈이다.
            </p>
            <p className="leading-7">
              세 가지 자금을 한 표에서 비교하는 방법과 투자에 따른 희석 계산은 이 책의 다른 글에서 다룬다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            자금을 비교할 때는 지분을 줘야 하는지, 갚아야 하는지, 사용 규칙이 있는지 묻는다. 이 제도의 연구비에는 사용 규칙이 붙는다. 신청 전에 2년 동안 규칙에 맞춰 일할 사람과 기록을 남길 장부를 준비한다.
          </p>
          <p className="leading-7">
            매출이 생기는 날과 현금이 들어오는 날이 다른 이유는 <Link to="/economics/business/business-model-cashflow#need">사업 모델과 현금 흐름</Link>에서 살펴볼 수 있다. 정부 연구비를 받은 회사의 통장에도 같은 원리가 적용된다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건이 달라지면 결과가 어떻게 바뀔까?</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 회사에 운영사 외의 다른 엔젤 투자자가 협약 전에 새로 투자해 지분 25%를 가져갔다. 창업팀은 60% 이상을 유지할까? (3절과 4절 참고)
          </p>
          <p className="leading-7">
            같은 회사가 정부 몫 6억 원을 총연구비의 75%로 잡았다. 회사 몫과 그중 현금 하한은 각각 얼마일까? (6절 참고)
          </p>
          <p className="leading-7">
            과제를 끝낸 지 4년 뒤에야 첫 수익이 났다. 7절의 시행령상 일반 규정에서 두 기한 중 어느 쪽이 먼저 끝날까? 6절의 팁스 공고는 언제부터 5년을 셀까? (6절과 7절 참고)
          </p>
        </div>
      </section>
    </>
  );
}
