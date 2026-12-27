import ShortExplainer from "@/components/viz/ShortExplainer";
import { BOUNDS } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(300,000주, 자본금 1.5억 원, 손실 8.2억·4.2억 원, 4개 중 2개)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 서류로 어디까지 확인할 수 있을까?</h2>
        <ShortExplainer spec={BOUNDS} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            서류로는 누가 무엇을 언제 결정했는지 증명할 수 있다. 그 결정이 좋았는지는 알 수 없다. 정관을 바꾸는 특별결의가 통과됐어도 투자 조건은 회사에 불리할 수 있다.
          </p>
          <p className="leading-7">
            투자자에게 줄 주식 수를 정하는 방법과 그 결과 창업자 지분이 얼마나 줄어드는지는 여기서 다루지 않았다. 3절의 100,000주는 가정이다. 주식 수를 정하는 계산과 투자 계약 조항은 투자 라운드를 다룬 글에서 살펴본다.
          </p>
          <p className="leading-7">
            소규모 회사 특례도 적용 범위가 있다. 자본금이 10억 원에 이르기 어려워도 투자자가 이사를 보내 이사가 셋이 되면 그때부터는 이사회를 실제로 열어야 한다. 특례를 적용할지는 자본금에 달려 있고 회의를 어떻게 열지는 이사 수에 달려 있다.
          </p>
          <p className="leading-7">
            결의 요건과 2주 기한, 500만 원 이하 과태료, 외부감사 기준 네 가지는 2026년 12월 기준 법령 본문에 나온다. 주식 수와 액면가, 투자 금액, 서버 가격, 손익, 다음 해의 자산과 직원 수는 계산을 위한 가정이다.
          </p>
          <p className="leading-7">
            주주총회 의사록의 공증 요건과 예외, 사용인감계를 쓰는 실무, 결의 없이 대표가 서명했을 때의 효력에 관한 판례 법리는 2차 해설과 관행에만 근거했다. 이번에는 원문과 대조하지 못했다.
          </p>
          <p className="leading-7">
            개발비를 자산으로 올리는 요건(K-IFRS 제1038호)과 감가상각의 세법상 처리(법인세법 제23조와 시행령)도 기준서와 조문 원문으로 확인하지 못했다. 외부감사인을 선임할 기한과 감사 보수 수준도 확인하지 않았다.
          </p>
        </div>

        <ProgressiveDetail
          title="상장회사가 되면 무엇이 달라질까?"
          preview="규모와 상관없이 외부감사 대상이 된다. 이사회에는 회사와 독립된 이사를 일정 비율 이상 둬야 한다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              2025년 상법 개정으로 상장회사의 사외이사는 독립이사로 이름이 바뀌었다. 이사 총수의 3분의 1 이상을 독립이사로 두며 일정 규모 이상인 회사는 3명 이상이면서 과반수여야 한다(상법 제542조의8). 같은 개정으로 이사가 충실의무를 지는 대상에 회사와 함께 주주가 들어갔다(제382조의3).
            </p>
            <p className="leading-7">
              상장을 준비하는 회사는 상장 예정 단계부터 외부감사를 받아야 한다. 이때 과거에 자산으로 올린 개발비를 비용으로 되돌리는 경우가 잦다는 해설이 있다(2차 해설).
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="세금 신고 날짜는 3월 31일뿐일까?"
          preview="지방소득세와 중간예납, 부가가치세와 원천세의 기한은 저마다 다르다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              12월 결산 법인의 법인지방소득세 기한은 4월 30일이고 법인세 중간예납은 8월이다. 부가가치세는 분기마다, 직원 급여의 원천세는 매달 따로 날짜가 있다.
            </p>
            <p className="leading-7">
              여기서는 3월 31일 신고 전에 결산과 주주 승인을 마치는 순서를 살펴봤다. 각 날짜를 정한 이유와 세율, 세액공제는 세금 달력을 다룬 글에서 알아본다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            회사는 우선 권한을 가진 기관에서 결의 요건에 맞게 결정해야 한다. 다음으로 기한 안에 등기부와 주주명부에 그 내용을 반영해야 한다. 회사 규모가 커질수록 기록을 빠뜨렸을 때 생기는 비용도 커진다.
          </p>
          <p className="leading-7">
            개발비를 자산으로 올려 손실이 줄어도 통장 잔액은 그대로다. <Link to="/economics/business/business-model-cashflow#need">운전자금 간격</Link>과 같은 원리다. 장부의 이익과 손에 쥔 현금을 따로 봐야 지금 가진 돈으로 얼마나 버틸 수 있을지 잘못 짚지 않는다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과가 어떻게 달라질까?</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 회사가 액면 100원짜리 주식으로 시작했다면 같은 주식 수에서 자본금은 얼마이고 10억 원이 되려면 몇 주가 필요할까? (3절 참고)
          </p>
          <p className="leading-7">
            세 주주가 모두 출석하고 투자자가 정관 변경에 찬성하지 않는다고 하자. 창업자 B도 반대로 돌아서면 결과는 어떻게 될까? (3절과 7절 참고)
          </p>
          <p className="leading-7">
            다음 해 말에 직원이 95명이고 부채가 75억 원이었다면 그다음 해 이 회사는 외부감사 대상일까? (6절과 7절 참고)
          </p>
        </div>
      </section>
    </>
  );
}
