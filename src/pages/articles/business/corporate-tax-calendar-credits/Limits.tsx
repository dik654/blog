import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIMITS } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(440만 원, 8,000만 원, 7,500만 원, 75%·50%, 7.5%)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 세금 달력만 보고는 알 수 없는 것</h2>
        <ShortExplainer spec={LIMITS} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            달력으로 납부일은 알 수 있어도 금액을 미리 알 수는 없다. 3절의 금액은 모두 가정이다. 실제 원천세와 부가가치세는 그달 급여와 매출에 달려 있다. 달력은 현금 계획의 일정을 짤 때 쓴다.
          </p>
          <p className="leading-7">
            연구소를 인정받아도 신고할 때 따로 공제를 신청해야 한다. 나중에 세무조사를 받으면 연구원이 실제로 연구만 했는지도 검증받는다. 인정받을 당시 갖춘 요건을 계속 유지해야 한다.
          </p>
          <p className="leading-7">
            특히 공제와 감면을 함께 쓸 때의 계산이 남아 있다. 같은 해 중복 적용 제한(조세특례제한법 제127조), 공제의 이월 기간(제144조), 최소한 내야 하는 세액 규정은 이번에 원문과 대조하지 못했다. 6절에서 둘을 따로 계산한 이유다.
          </p>
          <p className="leading-7">
            4대보험 취득 신고 기한과 수습 최저임금 감액률, 5인 미만 사업장의 적용 제외 범위는 2차 해설로만 확인했다. 접대비 기본한도와 매출 비율, E-7 임금 요건의 2026년 금액, 이노비즈·메인비즈의 점수 기준도 원문과 대조하지 못했다.
          </p>
          <p className="leading-7">
            포괄임금 금지 법안의 국회 통과 여부와 정보통신망법 인증 의무 조항의 2026년 개정 내용, 신설 사업장이 퇴직연금을 설정하지 않았을 때의 제재는 기준일 현재 확인하지 못했다. 창업 감면은 2027년 말 창업분까지 적용하므로 그 뒤에는 새 법을 봐야 한다.
          </p>
          <p className="leading-7">
            기존 사업을 이어받거나 개인사업을 법인으로 바꾸거나 폐업 뒤 같은 사업을 다시 여는 경우는 창업 감면에서 빠진다는 해설이 있다. 본점 주소만 지방에 두면 실제 상황을 따져 세금을 추징할 수 있다는 해설도 있다(2차 해설, 조문 세부 미대조).
          </p>
        </div>

        <ProgressiveDetail
          title="직원을 늘리면 얼마를 공제받을까?"
          preview="상시근로자가 직전 3년 중 한 해보다 늘면 통합고용세액공제를 받을 수 있다. 적용 기간은 원문에서 확인했지만 1인당 금액은 2차 해설에서만 확인했다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              조세특례제한법 제29조의8에 따라 2026년부터 2028년이 속하는 과세연도까지 상시근로자가 직전 3개 과세연도 중 하나 이상보다 늘면 공제한다. 청년 정규직과 장애인, 60세 이상, 경력단절 근로자의 증가분과 그 밖의 증가분을 나눠 계산한다.
            </p>
            <p className="leading-7">
              법령의 1인당 금액 계산식은 이미지여서 본문으로 추출하지 못했다. 세무 해설에 따르면 수도권 중소기업의 청년 등은 1년 차 700만 원, 2년 차 1,600만 원, 3년 차 1,700만 원으로 오래 고용할수록 더 주는 방식이다(2차 해설). 상시근로자 수는 매월 말 인원의 연평균이다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="정부 연구비를 받은 회사도 같은 공제를 받을까?"
          preview="정부 연구비는 쓰고 정산하는 돈이다. 세액공제는 회사가 쓴 연구비의 일부만큼 세금을 줄이는 일이다. 두 금액은 따로 계산한다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              정부 연구비 과제에서도 회사가 총액의 일부를 부담한다. 먼저 <Link to="/economics/business/tips-program-flow#trace">정부 몫과 회사 몫의 연구비 계산</Link>에서 두 몫이 어떻게 나뉘는지 살펴본다. 어느 인건비를 공제 계산에 넣을 수 있는지는 여기서 확인하지 못해 세무 검토로 남긴다.
            </p>
            <p className="leading-7">
              적자 회사는 공제가 생겨도 당장 현금이 늘지 않고 공제를 다음 해로 넘긴다. 그래서 정부 연구비와 세액공제를 같은 해의 현금으로 더하지 않는다. <Link to="/economics/business/business-model-cashflow#need">운전자금 간격</Link>을 셀 때도 둘을 나눈다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            3월 31일 신고 전에는 결산하고 주주총회에서 재무제표를 승인받는다. 외부감사 기준도 확인한다. 여기서는 날짜를 중심으로 살펴봤고 자세한 절차는 회사의 의사결정과 등기를 다룬 글에 있다.
          </p>
          <p className="leading-7">
            회사가 내는 돈은 잠시 맡아 둔 돈일까, 나눠 내는 자기 세금일까, 요건을 지키면 줄일 수 있는 세금일까? 세 번째 사례는 연구소에서 시작한다. 연구소 인정을 신청하기 전에 연구 인력의 역할과 확인서 만료일을 챙길 사람부터 정한다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과가 어떻게 달라질까?</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절 회사의 직원이 25명으로 늘었다. 1월과 7월에 반년치를 모아 내던 원천세 일정은 어떻게 바뀔 수 있을까? (3절과 4절 참고)
          </p>
          <p className="leading-7">
            같은 회사가 2025년 12월에 같은 경기도 비과밀 지역에서 창업했다면 6절의 75% 감면율은 그대로일까? (6절과 7절 참고)
          </p>
          <p className="leading-7">
            벤처 확인이 만료된 해에 연구전담요원이 2명뿐이라면 연구소 인정과 창업벤처 감면에는 각각 무슨 일이 생길까? (4절과 8절 참고)
          </p>
        </div>
      </section>
    </>
  );
}
