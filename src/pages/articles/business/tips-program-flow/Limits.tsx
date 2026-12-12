import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(90%·10%, 8억 원, 2.67억 원, 1,500만 원)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 떨어졌을 때 남는 것과 이 흐름이 답하지 못하는 것</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            떨어지면 투자금만 남는다는 말은 대체로 맞습니다. 투자 계약은 정부 평가와 별개로 이미 맺었기 때문입니다. 3절의 회사라면 2억 원과 투자사 지분 10%가 남고, 회사는 그 돈으로 다음 접수 회차나 다른 자금을 준비합니다.
          </p>
          <p className="leading-7">
            다만 계약서에 따로 적은 조건은 남는 것을 바꿉니다. 미선정 때 투자금을 돌려주거나 지분을 조정하는 조항이 있다면 떨어진 날 회사가 떠안는 의무가 생깁니다. 그래서 떨어지면 무엇이 남는지는 제도가 아니라 계약서로 답합니다.
          </p>
          <p className="leading-7">
            시점도 하나의 경계입니다. 이 제도의 연구개발비는 한 번만 받을 수 있고, 매출이나 누적 투자가 기준을 넘으면 자격을 잃습니다. 너무 이르면 쓸 계획이 약하고 너무 늦으면 자격이 사라지므로, 언제 쓸지가 금액만큼 중요합니다.
          </p>
          <p className="leading-7">
            이 글의 숫자에도 경계가 있습니다. 8억 원, 75% 대 25%, 60%와 30%는 2026년 공고 기준이라 해마다 다시 확인합니다. 3절의 주식 수와 회사 가치, 6절의 잔액과 매출은 계산을 위한 가정입니다.
          </p>
          <p className="leading-7">
            확인하지 못한 것도 적어 둡니다. 회사 몫 중 현금 비율의 분모와 시행령 별표의 부담 비율 원문, 연구비 사용 기준 고시의 항목별 한도, TIPS 운영지침의 세부 정산 규칙은 이번에 원문으로 대조하지 못했습니다.
          </p>
        </div>

        <ProgressiveDetail
          title="연구개발비 세액공제와는 어떻게 겹치나요?"
          preview="연구 인력 인건비는 세액공제 대상이 될 수 있지만, 정부 돈으로 낸 부분과 회사 돈으로 낸 부분을 섞어 계산하지 않도록 따로 봅니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              조세특례제한법 제10조의 연구·인력개발비 세액공제는 회사가 쓴 연구비 일부를 법인세에서 빼 줍니다. 중소기업 일반 연구비는 25%입니다. 같은 인건비를 정부 연구비와 세액공제에 어떻게 나눠 넣는지는 이 글에서 확인하지 않았으므로 세무 검토로 넘깁니다.
            </p>
            <p className="leading-7">
              적자 회사라면 공제를 받아도 낼 법인세가 없어 당장 현금이 생기지 않고 이월됩니다. 정부 연구비와 세액공제를 같은 해의 현금으로 더하지 않는 이유입니다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="떨어진 뒤 다른 자금은 무엇이 있나요?"
          preview="지분을 내주지 않는 보증 대출과 정책자금, 그리고 다음 투자 라운드가 있습니다. 각각 갚을 의무나 희석이 따라옵니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              보증 기관의 보증서로 은행 대출을 받거나 정책자금 직접 대출을 받으면 지분은 나뉘지 않지만 갚아야 합니다. 투자를 더 받으면 갚을 의무는 없지만 지분이 나뉩니다. 정부 출연금은 두 가지가 다 없는 대신 쓰는 규칙이 붙습니다.
            </p>
            <p className="leading-7">
              세 종류의 돈을 한 표에 놓고 고르는 법과 투자 라운드의 희석 계산은 이 묶음의 다른 글에서 다룹니다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            고르는 기준은 첫 질문으로 돌아갑니다. 이 돈은 지분을 가져가는가, 갚아야 하는가, 쓰는 규칙이 붙는가. 이 제도의 연구비는 셋째에 해당하므로 규칙을 2년 동안 지킬 사람과 장부를 먼저 갖춘 뒤에 신청합니다.
          </p>
          <p className="leading-7">
            매출과 현금이 날짜에 따라 어긋나는 원리는{" "}
            <Link to="/economics/business/business-model-cashflow#need">사업 모델과 현금 흐름</Link>에서 먼저 볼 수 있습니다. 정부 연구비를 받은 회사의 통장도 같은 원리로 읽습니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 회사에 운영사가 아니라 다른 엔젤 투자자가 협약 전에 지분 25%만큼 새로 들어왔습니다. 창업팀 몫은 60% 선을 지킬까요? (답: 3절, 4절)
          </p>
          <p className="leading-7">
            같은 회사가 정부 몫을 6억 원만 받기로 계획을 줄이면 회사 몫과 그중 현금 하한은 얼마로 바뀔까요? (답: 6절)
          </p>
          <p className="leading-7">
            개발한 제품이 과제 종료 4년 뒤에야 첫 매출을 냈다면, 기술료를 내는 기간은 몇 해가 될까요? (답: 6절, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
