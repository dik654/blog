import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(440만 원, 8,000만 원, 7,500만 원, 75%·50%, 7.5%)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 이 달력과 연쇄가 답하지 못하는 것</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            달력은 날짜를 알려 주지만 금액은 알려 주지 않습니다. 3절의 금액은 모두 가정이고, 실제 원천세와 부가가치세는 그달의 급여와 매출이 정합니다. 그래서 달력은 현금 계획의 뼈대일 뿐 예측값이 아닙니다.
          </p>
          <p className="leading-7">
            연쇄도 자동으로 굴러가지 않습니다. 연구소를 인정받아도 공제는 신고 때 신청해야 하고, 사후 세무조사에서 연구원이 정말 연구만 했는지를 실질로 검증받습니다. 형식을 갖추는 것과 형식을 유지하는 것은 다른 일입니다.
          </p>
          <p className="leading-7">
            공제와 감면을 함께 쓸 때의 계산이 가장 큰 빈칸입니다. 같은 해 중복 적용 제한(조세특례제한법 제127조), 공제의 이월 기간(제144조), 최소한 내야 하는 세액 규정은 이번에 원문으로 대조하지 못했습니다. 6절이 둘을 따로 계산한 이유입니다.
          </p>
          <p className="leading-7">
            그 밖에 원문으로 대조하지 못한 값도 적어 둡니다. 4대보험 취득 신고 기한, 수습 최저임금 감액률, 5인 미만 사업장의 적용 제외 범위, 접대비 기본한도와 매출 비율, E-7 임금 요건의 2026년 금액, 이노비즈·메인비즈 점수 기준은 2차 해설로만 확인했습니다.
          </p>
          <p className="leading-7">
            움직이는 규칙도 있습니다. 포괄임금 금지 법안의 국회 통과 여부, 정보통신망법 인증 의무 조항의 2026년 개정 내용, 신설 사업장이 퇴직연금을 설정하지 않았을 때의 제재는 기준일 현재 확인하지 못했습니다. 창업 감면은 2027년 말 창업분까지라 그 뒤는 새 법을 봐야 합니다.
          </p>
          <p className="leading-7">
            창업이 아닌 것도 경계입니다. 기존 사업을 이어받거나 개인사업을 법인으로 바꾸거나 폐업 뒤 같은 사업을 다시 여는 경우는 감면에서 빠진다는 해설이 있고, 본점 주소만 지방에 두는 것은 실질로 판단해 추징될 수 있다는 해설이 있습니다(2차 해설, 조문 세부 미대조).
          </p>
        </div>

        <ProgressiveDetail
          title="직원을 늘리면 받는 공제는 얼마인가요?"
          preview="상시근로자가 직전 3년 가운데 한 해보다 늘면 받는 통합고용세액공제가 있습니다. 적용 기간은 원문으로 확인했지만 1인당 금액은 2차 해설로만 확인했습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              조세특례제한법 제29조의8은 2026년부터 2028년이 속하는 과세연도까지, 상시근로자가 직전 3개 과세연도 가운데 하나 이상보다 늘면 공제합니다. 청년 정규직·장애인·60세 이상·경력단절 근로자 증가분과 그 밖의 증가분을 나눠 계산합니다.
            </p>
            <p className="leading-7">
              1인당 금액은 법령 계산식이 이미지라 본문으로 뽑지 못했습니다. 세무 해설로는 수도권 중소기업 청년 등 1년 차 700만 원, 2년 차 1,600만 원, 3년 차 1,700만 원이고, 오래 고용할수록 더 주는 방향이라고 합니다(2차 해설). 상시근로자 수는 매월 말 인원의 연평균입니다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="정부 연구비를 받은 회사도 같은 공제를 받나요?"
          preview="정부 연구비는 쓰고 정산하는 돈이고 세액공제는 회사가 쓴 연구비의 일부를 세금으로 돌려받는 일이라, 두 계산을 섞지 않고 따로 세웁니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              정부 연구비 과제에서도 회사는 총액의 일부를 자기 몫으로 냅니다. 그 몫과 정부 몫이 어떻게 나뉘는지는{" "}
              <Link to="/economics/business/tips-program-flow#trace">정부 몫과 회사 몫의 연구비 계산</Link>에서 먼저 세웁니다. 어느 인건비를 공제 계산에 넣을 수 있는지는 이 글에서 확인하지 않았으므로 세무 검토로 넘깁니다.
            </p>
            <p className="leading-7">
              적자 회사라면 공제가 생겨도 당장 현금이 되지 않고 다음 해로 넘어갑니다. 정부 연구비와 세액공제를 같은 해의 현금으로 더하지 않는 이유이며,{" "}
              <Link to="/economics/business/business-model-cashflow#need">운전자금 간격</Link>을 셀 때도 둘을 나눕니다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            결산과 주주총회, 재무제표 승인, 외부감사 기준은 3월 31일 앞에서 일어나지만 이 글은 날짜만 썼습니다. 그 절차는 이 묶음의 거버넌스 글에서 따로 다룹니다.
          </p>
          <p className="leading-7">
            고르는 기준은 첫 질문으로 돌아갑니다. 이 돈은 맡아 둔 돈인가, 나눠 내는 자기 세금인가, 요건을 지키면 줄일 수 있는 세금인가. 셋째의 출발점이 연구소이므로, 연구 인력의 역할과 확인서 만료일을 지킬 사람을 먼저 정한 뒤 인정을 신청합니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절 회사의 직원이 25명으로 늘었습니다. 1월과 7월에 반년치를 모아 내던 원천세 일정은 어떻게 바뀔 수 있을까요? (답: 3절, 4절)
          </p>
          <p className="leading-7">
            같은 회사가 2025년 12월에 같은 경기도 비과밀 지역에서 창업했다면, 6절의 75% 감면율은 그대로일까요? (답: 6절, 7절)
          </p>
          <p className="leading-7">
            벤처 확인이 만료된 해에 연구전담요원이 2명뿐이라면, 연구소 인정과 창업벤처 감면에는 각각 무슨 일이 생길까요? (답: 4절, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
