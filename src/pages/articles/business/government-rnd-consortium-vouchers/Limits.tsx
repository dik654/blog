import ShortExplainer from "@/components/viz/ShortExplainer";
import { CONSEQUENCE } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(A 4억 원·B 2억 원, 1,700만 원, 3,000만 원, 5,700만 원)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 돈을 돌려주고도 제재가 따를 수 있는 경우</h2>
        <ShortExplainer spec={CONSEQUENCE} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            쓰고 남았거나 기록이 부족한 돈은 회수로 끝난다. 일부러 규칙을 어기거나 돌려줄 돈을 내지 않으면 참여 제한과 제재부가금이 따를 수 있다. 같은 200만 원도 어떤 사유인지에 따라 결과가 크게 달라진다.
          </p>
          <p className="leading-7">
            2027년 3월 16일부터 참여 제한 상한은 두 배, 제재부가금 상한은 여섯 배로 올라간다. 여러 해에 걸친 과제를 하는 회사라면 그 전에 정산 절차를 정비하는 편이 안전하다고 본다(해석).
          </p>
          <p className="leading-7">
            컨소시엄에 참여한 A와 B는 자기 몫을 각각 정산하지만 한 과제로 함께 평가받는다. 한 기관의 연구가 늦어지면 다른 기관의 일정에도 차질이 생긴다. 그래서 협약 전에 기관별로 역할과 결과물을 나눠 적어 둔다.
          </p>
          <p className="leading-7">
            바우처 사업에서는 공급기업이 수요기업을 모아 온다. 바우처 매출에 많이 의존하면 사업이 끝나는 해에 매출이 끊길 수 있다. 같은 내용으로 다른 정부 지원을 함께 받는 일도 공고마다 제한한다.
          </p>
          <p className="leading-7">
            A와 B의 규모와 금액, 정산 잔액, 매출과 기술기여도, 바우처 거래액은 계산을 위한 가정이다. 바우처 한도와 비율은 2026년 공고에서 가져왔으므로 해마다 다시 확인한다.
          </p>
          <p className="leading-7">
            시행령 별표 1의 기업 규모별 부담 비율과 현금 비율의 분모, 연구비 사용 기준 고시의 비목 한도와 참여율 한도, 간접비 비율은 이번에 원문으로 대조하지 못했다.
          </p>
          <p className="leading-7">
            자기 몫의 현금을 연차 종료 3개월 전까지 낸다는 일정도 2차 자료에서만 봤다. 2027년 3월 16일 전에 시작한 과제에 어느 제재 기준을 적용하는지와 바우처 부담금을 대신 낼 때 제재하는 근거 조항도 확인하지 못했다.
          </p>
        </div>

        <ProgressiveDetail
          title="연구개발비 세액공제를 받으려면 어떤 돈을 구분할까?"
          preview="정부 몫으로 쓴 연구비와 회사 돈으로 쓴 연구비를 구분한다. 세액공제 계산은 세금 달력 글에서 다룬다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              A가 자기 몫으로 낸 인건비는 회사 돈으로 쓴 연구비라 세액공제 대상이 될 수 있다. 정부 몫으로 낸 인건비를 어떻게 처리하는지는 이 글에서 확인하지 못해 별도의 세무 검토가 필요하다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="바우처와 정부에 직접 파는 거래는 무엇이 다를까?"
          preview="바우처에서는 정부가 기업의 구매를 돕고 공공조달에서는 정부 기관이 직접 사는 계약을 맺는다. 조달 절차는 공공조달 글에서 다룬다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              바우처에서는 수요기업이 공급기업을 고르고 정부가 값의 일부를 낸다. 공공조달에서는 정부 기관이 입찰과 계약으로 공급자를 고르고 값 전부를 낸다. 같은 클라우드 서비스라도 계약 상대와 보증, 대금 지급 규칙이 달라진다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            단계가 끝나면 3개월 안에 잔액과 기준 밖 지출을 정산해 돌려준다. 성과가 팔리면 상한까지 기술료를 내고, 크게 어기면 환수와 제재를 받을 수 있다. 반면 서비스를 판 회사의 바우처 대금은 나중에 들어오는 매출이다.
          </p>
          <p className="leading-7">
            투자사가 먼저 투자해야 받을 수 있는 창업 지원 연구비는 <Link to="/economics/business/tips-program-flow#why-two">TIPS 흐름 글</Link>에서 살펴볼 수 있다. 그 글에서 다룬 정산과 기술료 규칙은 여기서 본 컨소시엄에도 적용된다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건이 달라지면 결과가 어떻게 바뀔까?</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 B가 중견기업에서 중소기업으로 바뀌어도 정부 몫은 1.4억 원으로 같다. B의 총액과 자기 몫은 어떻게 달라질까? (3절 참고)
          </p>
          <p className="leading-7">
            A가 간접비 300만 원을 남기지 않고 다 썼고 회의비 증빙도 갖췄다면 정산할 때 얼마를 돌려줄까? (6절과 8절 참고)
          </p>
          <p className="leading-7">
            A가 바우처 공급기업으로서 10%를 부담한다면 실제로 얼마를 언제 받을까? (6절 참고)
          </p>
        </div>
      </section>
    </>
  );
}
