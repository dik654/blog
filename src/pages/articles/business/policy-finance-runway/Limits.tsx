import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 출구는 4절 펀드의 만기에서 출발하고, 질문은 공유 숫자(15개월, 500억 원, 12억 원, 68.2%)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 펀드가 돈을 돌려받는 세 출구와 이 글의 경계</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            4절의 펀드는 만기 안에 3절 회사의 지분을 현금으로 바꿔야 합니다. 그 길은 크게 셋입니다. 회사를 파는 길, 주식시장에 올리는 길, 지분을 다른 투자자에게 넘기는 길입니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">회사를 파는 길과 대금을 나눠 받는 약정</h3>
          <p className="leading-7">
            인수자가 기존 주주의 주식을 사면 돈은 주주에게 가고, 회사가 새 주식을 발행해 팔면 돈은 회사로 들어옵니다. 앞의 것은 창업자와 투자자의 출구이고, 뒤의 것은 성장 자금입니다. 실제 거래는 둘을 섞습니다.
          </p>
          <p className="leading-7">
            값이 맞지 않으면 대금 일부를 인수 뒤 실적에 걸기도 합니다. 매각가 200억 원 가운데 160억 원을 먼저 받고, 2년 안에 매출 목표를 채우면 40억 원을 더 받는 식입니다(가정). 이런 약정을 언아웃이라 부르며, 서로 다르게 본 가격 차이를 미래 실적으로 메웁니다.
          </p>
          <p className="leading-7">
            함정은 인수 뒤 경영권이 인수자에게 있다는 점입니다. 목표 달성이 창업자 손을 떠나고, 회계 기준을 바꾸면 실적 계산을 두고 다툼이 생기며, 그 40억 원이 주식 대금인지 근로 대가인지에 따라 세금도 달라집니다.
          </p>
          <p className="leading-7">
            합병으로 가면 주주총회 특별결의가 필요하고, 반대한 주주는 회사에 주식을 사 달라고 청구할 수 있습니다. 상법 제374조의2는 결의일부터 20일 안에 청구하고, 회사가 청구 기간이 끝난 날부터 2개월 안에 사게 합니다. 우선 받는 금액이나 동반 매도 조항은 투자 계약 글의 몫입니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">주식시장에 올리는 길과 상장 뒤 보호 장치</h3>
          <p className="leading-7">
            이익이 아직 없는 기술 회사는 특례로 상장할 수 있습니다. 거래소가 지정한 전문 평가기관 두 곳의 기술 평가를 받거나, 상장 주선인이 성장성을 추천하는 길입니다. 실적이 검증되기 전이라 투자자 보호 장치가 함께 붙습니다.
          </p>
          <p className="leading-7">
            주선인 추천으로 이익 없는 회사를 올리면 인수회사가 일반 청약자에게 상장일부터 3개월 동안 공모가의 90% 이상으로 되팔 권리를 줍니다. 추천한 쪽이 실패의 일부를 지게 해 아무 회사나 올리지 못하게 하려는 장치로 읽힙니다(해석).
          </p>
          <p className="leading-7">
            상장 직후에는 최대주주가 일정 기간 주식을 팔 수 없습니다. 코스닥은 보통 6개월이고 기술성장기업은 1년으로 알려져 있습니다. 내부자가 한꺼번에 팔아 주가가 급락하는 일을 막으려는 것입니다. 다만 거래소 상장규정 원문은 이번에 대조하지 못했습니다.
          </p>
          <p className="leading-7">
            상장 때 새로 발행해 파는 공모 주식의 돈은 회사로 들어오고, 기존 주주가 함께 파는 구주매출의 돈은 그 주주에게 갑니다. 상장 전 상환전환우선주는 보통주로 바뀝니다.
          </p>
          <p className="leading-7">
            상장 준비에는 보통 12~18개월이 걸리고 그동안 감사와 공시 준비로 지출이 먼저 늘어납니다(2차 자료). 3절의 런웨이 계산이 상장 준비 기간에 오히려 더 중요해지는 이유입니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">지분만 다른 투자자에게 넘기는 길</h3>
          <p className="leading-7">
            만기가 다가온 펀드는 회사가 팔리거나 상장할 때까지 기다리지 못하고 지분을 세컨더리 펀드나 후속 투자자에게 넘기기도 합니다. 이때 회사 통장에는 한 푼도 들어오지 않고 주주 명부만 바뀝니다. 모태펀드도 세컨더리 분야 펀드에 출자하며, 기준수익률은 7%입니다.
          </p>
          <p className="leading-7">
            회사 쪽에서 볼 것은 정관의 주식 양도 제한(이사회 승인), 다른 주주의 우선매수권, 그리고 거래 가격입니다. 할인된 거래 가격이 다음 스톡옵션 행사가를 정할 시가로 잡힐 수 있기 때문입니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">이 글의 숫자를 믿어도 되는 범위</h3>
          <p className="leading-7">
            관리보수 2.5%·2.3%·2.1%, 기준수익률, 성과보수 20%, 정책자금 조건은 2026년 공고 기준이라 해마다 다시 확인합니다. 회사의 현금, 지출, 주식 수, 펀드 규모와 회수액, 금리와 보증료는 모두 계산을 위한 가정입니다.
          </p>
          <p className="leading-7">
            확인하지 못한 것도 적어 둡니다. 기술보증기금의 보증 한도 30억 원과 보증료 연 0.5~3.0%는 2차 정리 자료에 기댔고 원문과 대조하지 못했습니다. 신용보증기금 조건은 조사하지 못했고, 2026년 4분기 정책자금 기준금리 수치도 확인하지 못했습니다.
          </p>
          <p className="leading-7">
            코스닥 상장규정의 기술 평가 등급 기준과 의무보유 기간 원문, 창업기획자 투자 의무 비율, 벤처기업 확인 유효기간도 이번에 원문으로 대조하지 못했습니다. 펀드 주목적 투자 비율 60%는 공고의 예시이고, 비수도권 투자 가점은 2차 기사로만 확인했습니다.
          </p>
        </div>

        <ProgressiveDetail
          title="지분, 빚, 정부 연구비를 한 표로 놓으면 무엇이 다른가요?"
          preview="지분 투자는 갚지 않는 대신 소유권을 나누고, 보증 대출과 정책자금은 소유권을 지키는 대신 갚으며, 정부 연구비는 둘 다 없는 대신 쓰는 규칙이 붙습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              정부 연구비가 지분을 가져가지 않는 대신 회사 몫과 정산이라는 대가를 치른다는 점은{" "}
              <Link to="/economics/business/tips-program-flow#small-case">TIPS 흐름 글</Link>에서 숫자로 셌습니다. 이 글의 보증 대출은 그 사이에 있는 셋째 돈입니다.
            </p>
            <p className="leading-7">
              성장공유형 대출처럼 정책자금이 전환사채 형태로 들어오면 빚과 지분의 경계가 흐려집니다. 그래서 돈의 이름보다 지분표에 무엇이 생기는지를 먼저 봅니다. 프리머니와 포스트머니로 지분이 얼마나 나뉘는지는 투자 라운드 글에서 다룹니다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            고르는 기준은 첫 질문으로 돌아갑니다. 남은 개월 수는 몇 달이고, 그 시간 안에 무엇을 증명할 수 있는가. 펀드의 시계와 빚의 상환 일정은 그 질문에 정해진 마감일을 더할 뿐입니다.
          </p>
          <p className="leading-7">
            매출과 현금이 날짜에 따라 어긋나는 원리는{" "}
            <Link to="/economics/business/business-model-cashflow#need">사업 모델과 현금 흐름</Link>에서 먼저 볼 수 있습니다. 런웨이의 월 회수 0.5억 원도 같은 원리로 읽습니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 회사가 고객 회수를 월 1억 원으로 늘리면 런웨이와 다음 투자를 시작할 시점은 어떻게 바뀔까요? (답: 3절)
          </p>
          <p className="leading-7">
            4절의 펀드가 결성 700억 원이었다면 관리보수 요율과 처음 3년의 연 관리보수는 얼마가 될까요? (답: 4절, 7절)
          </p>
          <p className="leading-7">
            6절의 다운라운드에서 시리즈 A 계약에 리픽싱이 아예 없었다면 창업팀 몫은 얼마이고, 기존 스톡옵션 문제는 사라질까요? (답: 6절)
          </p>
        </div>
      </section>
    </>
  );
}
