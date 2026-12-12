import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(300,000주, 자본금 1.5억 원, 손실 8.2억·4.2억 원, 4개 중 2개)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 서류가 답하는 것과 서류로도 답하지 못하는 것</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            서류 사슬은 누가 무엇을 언제 정했는지를 증명하지만, 그 결정이 좋은 결정인지는 증명하지 않습니다. 정관 변경 특별결의가 문턱을 넘었다고 해서 그 투자 조건이 회사에 유리하다는 뜻은 아닙니다.
          </p>
          <p className="leading-7">
            투자자가 몇 주를 받는지, 그 결과 창업자 지분이 얼마로 줄어드는지는 이 글이 다루지 않았습니다. 3절의 100,000주는 가정으로 주어진 값이고, 그 수를 정하는 계산과 투자 계약 조항은 이 묶음의 투자 라운드 글에서 다룹니다.
          </p>
          <p className="leading-7">
            소규모 회사 특례에도 경계가 있습니다. 자본금 10억 원 선은 넘기 어렵지만, 투자자가 이사를 보내 이사가 셋이 되면 그때부터는 이사회를 실제로 열어야 합니다. 특례는 자본금 기준이고, 회의를 어떻게 여는지는 이사 수가 정합니다.
          </p>
          <p className="leading-7">
            이 글의 숫자에도 경계가 있습니다. 결의 문턱, 2주 기한, 500만 원 이하 과태료, 외부감사의 네 기준은 2026년 12월 기준 법령 본문입니다. 주식 수, 액면가, 투자 금액, 서버 가격, 손익, 다음 해 자산과 직원 수는 계산을 위한 가정입니다.
          </p>
          <p className="leading-7">
            확인하지 못한 것도 적어 둡니다. 주주총회 의사록의 공증 요건과 예외, 사용인감계 실무, 결의 없는 대표 서명의 효력에 관한 판례 법리는 2차 해설과 관행에만 근거했습니다. 이번에 원문으로 대조하지 못했습니다.
          </p>
          <p className="leading-7">
            회계 쪽도 같습니다. 개발비 자산화 요건(K-IFRS 제1038호)과 감가상각의 세법상 처리(법인세법 제23조와 시행령)는 기준서와 조문 원문을 대조하지 못했고, 외부감사인 선임 기한과 감사 보수 수준도 확인하지 않았습니다.
          </p>
        </div>

        <ProgressiveDetail
          title="상장회사가 되면 무엇이 달라지나요?"
          preview="외부감사는 규모와 상관없이 대상이 되고, 이사회에는 회사와 독립된 이사를 일정 비율 이상 두어야 합니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              2025년 상법 개정으로 상장회사의 사외이사는 독립이사로 이름이 바뀌었고, 이사 총수의 3분의 1 이상을 두며 일정 규모 이상은 3명 이상이면서 과반수여야 합니다(상법 제542조의8). 같은 개정으로 이사의 충실의무 대상에 회사와 함께 주주가 들어갔습니다(제382조의3).
            </p>
            <p className="leading-7">
              상장을 준비하는 회사는 상장 예정 단계부터 외부감사 대상이 됩니다. 과거에 자산으로 올린 개발비를 비용으로 되돌리는 수정이 이때 자주 나온다는 해설이 있습니다(2차 해설).
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="세금 신고 날짜는 3월 31일 하나뿐인가요?"
          preview="아닙니다. 지방소득세, 중간예납, 부가가치세, 원천세가 각자 다른 날에 옵니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              12월 결산 법인의 법인지방소득세는 4월 30일, 법인세 중간예납은 8월입니다. 부가가치세와 직원 급여의 원천세는 분기와 매달 날짜가 따로 있습니다.
            </p>
            <p className="leading-7">
              이 날짜들이 왜 그날인지와 세율, 세액공제는 이 묶음의 세금 달력 글에서 다룹니다. 이 글은 결산과 주주 승인이 3월 31일 신고 앞에 와야 한다는 순서만 다뤘습니다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            결국 이 흐름에서 회사가 지킬 것은 두 가지로 모입니다. 결정은 맞는 기관이 맞는 문턱으로 하고, 결정한 것은 기한 안에 등기부와 주주명부에 올립니다. 숫자가 커질수록 두 번째를 놓치는 비용이 커집니다.
          </p>
          <p className="leading-7">
            개발비를 자산으로 올려 손실이 줄어도 통장의 돈이 그대로라는 점은{" "}
            <Link to="/economics/business/business-model-cashflow#need">운전자금 간격</Link>과 같은 원리입니다. 장부의 이익과 손에 쥔 현금을 따로 읽어야 결산표를 보고 런웨이를 착각하지 않습니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 회사가 액면 100원짜리 주식으로 시작했다면, 같은 주식 수에서 자본금은 얼마이고 10억 원 선까지는 몇 주가 필요할까요? (답: 3절)
          </p>
          <p className="leading-7">
            세 주주가 모두 출석한 정관 변경 안건에서 창업자 B가 반대로 돌아서면 결과는 어떻게 될까요? (답: 3절, 7절)
          </p>
          <p className="leading-7">
            다음 해 말 직원이 95명이고 부채가 75억 원이었다면, 그다음 해 이 회사는 외부감사 대상일까요? (답: 6절, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
