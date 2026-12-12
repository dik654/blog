import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(1,800만·8,000만·5억 원, 76.5점, 62.5만 원, 80일)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 경쟁 없는 길의 한계와 이 글이 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            경쟁 없이 팔 수 있다는 말은 기관이 그 길을 쓸 수 있다는 뜻이지 써야 한다는 뜻이 아닙니다. 1,800만 원 사업도 기관이 경쟁을 고르면 경쟁입니다. 그래서 수의계약 자격은 영업의 끝이 아니라 기관과 대화를 시작할 근거에 가깝습니다.
          </p>
          <p className="leading-7">
            인증과 지정에도 끝이 있습니다. 인증 제품의 수의계약은 유효기간 안에서 최대 6년이고, 유효기간이 끝나면 경쟁 없는 계약의 근거도 끝납니다. 인증 하나에 매출을 기대는 회사라면 만료일 전에 다음 인증이나 경쟁 입찰 준비를 함께 세웁니다.
          </p>
          <p className="leading-7">
            반대로 경쟁 쪽에서는 가격의 함정이 있습니다. 예산보다 낮게 써 낼수록 가격 점수는 오르지만 이익이 사라집니다. 그런데 기술 문턱을 넘지 못하면 가격은 아무 의미가 없으니, 제안서의 무게가 먼저입니다.
          </p>
          <p className="leading-7">
            이 글의 숫자에도 경계가 있습니다. 금액 구간, 담보 비율, 지체상금률, 검사와 지급 기한은 2026년 12월 10일 시행 시행령과 시행규칙 기준입니다. 세 사업의 금액, 회사 규모, 배점 90점, 하자 3%, 지연 일수, 서버 구매액은 계산을 위한 가정입니다.
          </p>
          <p className="leading-7">
            확인하지 못한 것도 적어 둡니다. 협상계약 예규 별표의 기술·가격 배점 비율과 혁신제품 조달청고시 제2026-19호의 세부(최대 6년, AI 트랙, 외국산 재료비 50% 기준)는 이번에 원문으로 대조하지 못했습니다. 다수공급자계약과 차세대 나라장터의 기능은 조사하지 않았습니다.
          </p>
          <p className="leading-7">
            보증서 한도가 큰 사업 여럿을 동시에 막을 수 있다는 점은 실무 경험담 수준이라 회사마다 보증 기관과의 약정으로 확인합니다.
          </p>
        </div>

        <ProgressiveDetail
          title="민간 기업에 파는 계약과는 무엇이 다른가요?"
          preview="민간 계약은 지체상금률, 검수 기한, 지급 기한을 서로 협상하고, 공공 계약은 그 숫자가 법령에 박혀 있습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              민간 거래는 검수, 세금계산서 발행, 대금 회수를 계약서와 거래 관행으로 정합니다. 공공 계약은 같은 자리에 법령 숫자가 들어가 협상할 여지가 작은 대신 예측하기 쉽습니다. 민간 쪽 흐름은 이 묶음의 B2B 계약에서 현금까지를 다루는 글에서 봅니다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="정부 연구개발 과제와는 어떻게 다른가요?"
          preview="조달은 기관이 물건과 서비스를 사는 계약이고, 연구개발 과제는 정부가 연구비를 대고 정산받는 협약입니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              조달 계약에서 회사가 받는 돈은 대금이라 회사 매출입니다. 연구개발 과제의 정부 몫은 출연금이라 쓰는 규칙과 정산이 붙습니다. 같은 정부 돈이라도 장부에서 다르게 읽고, 연구개발 과제의 흐름은 이 묶음의 정부 연구개발 글에서 다룹니다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            고르는 기준은 첫 질문으로 돌아갑니다. 이 사업은 어느 길로 가는가, 그 길에서 무엇을 맡기는가, 늦거나 범위가 바뀌면 무엇이 남는가. 세 질문에 숫자로 답할 수 있을 때 공공 사업을 시작합니다.
          </p>
          <p className="leading-7">
            매출과 현금이 날짜에 따라 어긋나는 원리는{" "}
            <Link to="/economics/business/business-model-cashflow#need">사업 모델과 현금 흐름</Link>에서 먼저 볼 수 있습니다. 담보와 검사 기간이 공공 사업의 현금을 묶는 방식도 같은 원리로 읽습니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 회사가 중기업으로 커졌다면 8,000만 원 데이터 화면 사업은 어느 길로 가게 될까요? (답: 3절)
          </p>
          <p className="leading-7">
            5억 원 사업이 구축 용역이 아니라 소프트웨어 물품·용역 일괄 입찰이었다면 하루 지체상금과 해지 판단 지점은 어떻게 바뀔까요? (답: 6절, 7절)
          </p>
          <p className="leading-7">
            같은 회사가 이미 2억 원어치 기성 부분을 검사·인수받은 뒤 20일 늦었다면 지체상금은 얼마일까요? (답: 6절, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
