import { TRANSFER_CHECK } from "./viz/calculation.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EXIT } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 출구는 4절 펀드의 만기에서 출발하고, 질문은 공유 숫자(15개월, 500억 원, 12억 원, 68.2%)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 펀드가 만기 안에 주식을 현금으로 바꾸는 세 가지 방법</h2>
        <ShortExplainer spec={EXIT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            4절의 펀드는 만기 안에 3절 회사의 지분을 현금으로 바꿔야 한다. 크게 회사를 파는 방법과 주식시장에 상장하는 방법, 지분만 다른 투자자에게 넘기는 방법이 있다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">회사를 팔고 대금 일부를 나중에 받는 약정</h3>
          <p className="leading-7">
            인수자가 기존 주주의 주식을 사면 주주가 대금을 받는다. 회사가 새 주식을 발행해 팔면 회사가 받는다. 구주를 팔면 창업자와 투자자가 돈을 회수하고, 신주를 팔면 회사가 성장에 쓸 자금을 얻는다. 실제 거래에서는 둘을 섞는다.
          </p>
          <p className="leading-7">
            가격에 합의하지 못하면 대금 일부를 인수 뒤의 실적과 연동하기도 한다. 매각 대금 200억 원 중 160억 원을 먼저 받고 2년 안에 매출 목표를 채우면 40억 원을 더 받는 식이다(가정). 이렇게 서로 다르게 평가한 가격 차이를 미래 실적으로 메우는 약정을 언아웃이라고 한다.
          </p>
          <p className="leading-7">
            문제는 인수 뒤 경영권을 인수자가 갖는다는 점이다. 창업자가 직접 목표 달성을 이끌기 어려워지고 회계 기준이 바뀌면 실적 계산을 두고 다툼이 생긴다. 40억 원을 주식 대금으로 보느냐 근로의 대가로 보느냐에 따라 세금도 달라진다.
          </p>
          <p className="leading-7">
            합병에는 주주총회 특별결의가 필요하다. 합병에 반대한 주주는 회사에 주식을 사 달라고 청구할 수 있다. 상법 제374조의2에 따르면 주주는 결의일부터 20일 안에 청구하고 회사는 청구 기간이 끝난 날부터 2개월 안에 사야 한다. 먼저 받는 금액과 동반 매도 조항은 투자 계약 글에서 다룬다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">주식시장에 상장할 때의 투자자 보호 장치</h3>
          <p className="leading-7">
            아직 이익이 없는 기술 회사는 특례를 통해 상장할 수 있다. 거래소가 지정한 전문 평가기관 두 곳에서 기술 평가를 받거나 상장 주선인에게 성장성을 인정받아 추천을 받는 방법이다. 아직 실적을 검증하기 어려워 투자자 보호 장치도 둔다.
          </p>
          <p className="leading-7">
            주선인의 추천으로 이익이 없는 회사가 상장하면 인수회사는 일반 청약자에게 상장일부터 3개월 동안 공모가의 90% 이상으로 주식을 되팔 권리를 준다. 추천한 쪽에도 실패 위험을 일부 지워 아무 회사나 상장시키지 못하게 하려는 것으로 볼 수 있다(해석).
          </p>
          <p className="leading-7">
            상장 직후 최대주주는 일정 기간 주식을 팔 수 없다. 코스닥에서는 보통 6개월, 기술성장기업은 1년으로 알려져 있다. 내부자가 주식을 한꺼번에 팔아 주가가 급락하는 일을 막으려는 조치다. 다만 거래소 상장규정 원문과는 이번에 대조하지 못했다.
          </p>
          <p className="leading-7">
            상장할 때 공모로 새로 발행한 주식의 대금은 회사가 받는다. 기존 주주가 함께 판 구주매출의 대금은 그 주주가 받는다. 상장 전 상환전환우선주는 보통주로 바뀐다.
          </p>
          <p className="leading-7">
            상장 준비에는 보통 12~18개월이 걸리고 그동안 감사와 공시를 준비하느라 지출이 먼저 늘어난다(2차 자료). 이 시기에 3절의 런웨이 계산이 더 중요해지는 이유다.
          </p>

        </div>
        <ShortExplainer spec={TRANSFER_CHECK} />
        <div className={PROSE}>
          <h3 className="mt-8 text-xl font-semibold">지분만 다른 투자자에게 넘기는 경우</h3>
          <p className="leading-7">
            만기가 가까운 펀드는 회사 매각이나 상장을 기다리지 못해 세컨더리 펀드나 후속 투자자에게 지분을 넘기기도 한다. 주주 명부만 바뀌고 회사 통장에는 한 푼도 들어오지 않는다. 모태펀드도 세컨더리 분야 펀드에 출자한다. 기준수익률은 7%다.
          </p>
          <p className="leading-7">
            회사는 정관의 주식 양도 제한(이사회 승인)과 다른 주주의 우선매수권, 거래 가격을 살핀다. 할인해서 거래한 가격을 다음 스톡옵션 행사가를 정할 때 시가로 볼 수 있기 때문이다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">공고에 나온 값과 이번에 원문으로 확인하지 못한 값</h3>
          <p className="leading-7">
            관리보수 2.5%·2.3%·2.1%, 기준수익률, 성과보수 20%와 정책자금 조건은 2026년 공고에서 가져왔다. 해마다 다시 확인해야 한다. 회사의 현금과 지출, 주식 수, 펀드 규모와 회수액, 금리와 보증료는 계산을 위한 가정이다.
          </p>
          <p className="leading-7">
            기술보증기금의 보증 한도 30억 원과 연 0.5~3.0%의 보증료는 2차 자료를 따랐고 원문과 대조하지 못했다. 신용보증기금의 조건은 조사하지 못했다. 2026년 4분기 정책자금 기준금리도 확인하지 못했다.
          </p>
          <p className="leading-7">
            코스닥 상장규정의 기술 평가 등급 기준과 의무보유 기간, 창업기획자의 투자 의무 비율, 벤처기업 확인 유효기간은 원문과 대조하지 못했다. 펀드 주목적 투자 비율 60%는 공고의 예시다. 비수도권 투자 가점은 2차 기사에서만 확인했다.
          </p>
        </div>

        <ProgressiveDetail
          title="지분 투자와 빚, 정부 연구비는 무엇이 다를까?"
          preview="지분 투자를 받으면 갚을 의무 없이 소유권을 나눈다. 보증 대출과 정책자금은 대체로 소유권을 지키면서 돈을 갚는다. 정부 연구비는 상환과 지분 배정 대신 사용 규칙이 따른다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              정부 연구비를 받으면 지분을 주지 않지만 회사도 자기 몫을 내고 정산해야 한다. <Link to="/economics/business/tips-program-flow#small-case">TIPS 흐름 글</Link>에서 그 금액을 계산했다. 이 글의 보증 대출은 투자금과 정부 연구비에 더해 비교할 수 있는 세 번째 자금이다.
            </p>
            <p className="leading-7">
              성장공유형 대출처럼 정책자금이 전환사채 형태로 들어오면 빚이 지분으로 바뀔 수 있다. 그래서 자금 이름을 볼 때 지분표에 어떤 증권이 더해지는지 확인한다. 프리머니와 포스트머니에 따라 지분이 얼마나 나뉘는지는 투자 라운드 글에서 다룬다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            지금 가진 돈으로 몇 달을 버틸 수 있고 그사이에 무엇을 증명할 수 있을까? 그 기간에 펀드 만기와 대출 상환일이 언제 돌아오는지 함께 살핀다.
          </p>
          <p className="leading-7">
            매출이 나는 날과 현금이 들어오는 날이 다른 이유는 <Link to="/economics/business/business-model-cashflow#need">사업 모델과 현금 흐름</Link>에서 살펴볼 수 있다. 런웨이 계산에 넣은 월 회수액 0.5억 원도 실제로 받은 돈이다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건이 달라지면 결과가 어떻게 바뀔까?</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 회사가 고객에게서 매달 받는 돈을 1억 원으로 늘리면 런웨이와 다음 투자 준비를 시작할 시점은 어떻게 달라질까? (3절 참고)
          </p>
          <p className="leading-7">
            4절의 펀드가 700억 원 규모라면 관리보수 요율과 처음 3년간 해마다 받을 관리보수는 각각 얼마일까? (4절과 7절 참고)
          </p>
          <p className="leading-7">
            6절의 다운라운드에서 시리즈 A 계약에 리픽싱이 전혀 없다면 창업팀 지분은 얼마일까? 기존 스톡옵션의 문제도 사라질까? (6절 참고)
          </p>
        </div>
      </section>
    </>
  );
}
