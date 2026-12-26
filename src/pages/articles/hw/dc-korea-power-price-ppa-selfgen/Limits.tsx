import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PLAN_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const OPENED = [
  { label: "전기사업법 제2조(정의)·제7조·제16조의5·제20조·제31조·제32조와 시행령 제1조의2·제19조·제20조", note: "국가법령정보센터 본문을 옮긴 사본으로 2026-12-25 대조. 열람본에 시행 예정 개정이 섞여 있어 제7조는 항 번호를 쓰지 않음" },
  { label: "분산에너지 활성화 특별법 제2조·제43조·제44조·제45조와 시행령 제2조·제3조", note: "같은 방식으로 대조" },
  { label: "기후에너지환경부 보도자료 「산업용 지역요금제, 내년(2027년) 4월 1일 시행」(2026-12-22)", note: "정책브리핑 첨부 문서 본문에서 11개 지역, 11.4+5+1원 구성, 181.9→172.9원, 연 약 2.5조 원, 시행일, 예산 확인" },
  { label: "기후에너지환경부 보도자료 「에너지위원회 커뮤니티형 분산특구 의결」(2026-12-22)", note: "제39차 에너지위원회 14곳과 유형별 구성 확인" },
  { label: "정책브리핑 정책뉴스 「산업용 지역 전기요금제 설계안」(2026-08-26)", note: "남부권 최대 18원 등 설계안 수치 확인" },
  { label: "12차 전기본 4·5차 정책토론회 보도참고자료(2026-08-14)와 원전 공론화 결과 보도자료(2026-12-17)", note: "6월 메가프로젝트 추진계획 뒤 수요 재전망, 750TWh 이상일 때 원전 비중 권고 확인" },
  { label: "ZDNet Korea 12차 전기본 수요 재전망(2026-08-20), 경향신문(2026-12-17), 뉴시스(2026-12-22·2026-05-05), 머니투데이(2025-11), 헤럴드경제(2025-12-25), 한국경제 기고(2026-09-03)", note: "기사를 직접 열어 수치와 일정을 확인. 보도 기준으로 표시" },
];

/** 본문 대응: 9(supply-plan) → 10(sources) → 11(prediction-questions). */
export default function Limits() {
  return (
    <>
      <section id="supply-plan" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 12차 전력수급기본계획이 보는 데이터센터</h2>
        <ShortExplainer spec={PLAN_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            전력수급기본계획(전기본)은 앞으로 15년의 전력 수요와 발전 설비를 정하는 법정 계획이다. 센터가 전기를 받는 변전소와 선로가 언제 늘어나는지도 이 수요 전망에서 출발한다고 읽힌다(제도 구조에서 나오는 해석이다). 12차 계획은 2026년부터 2040년까지를 다루며, 2026년 12월 25일 현재 정부안은 확정되지 않았다.
          </p>
          <p className="leading-7">
            2026년 4월 22일 3차 정책토론회에서 수요 전망 잠정안이 나왔고, 6월에 3대 메가프로젝트 추진계획이 발표되자 수요소위가 전망을 다시 살펴 8월 20일 5차 토론회에서 재전망을 공개했다(정부 보도참고자료).
          </p>
          <p className="leading-7">
            12월 17일에는 원전 공론화위원회가, 2040년 수요가 750TWh 이상이면 원전 발전량 비중을 30% 이상 50% 미만으로 계획하라는 권고안을 냈다.
          </p>
          <p className="leading-7">
            장관은 권고안을 받고 내년 1월 초·중순까지 정부안을 확정해 국회 보고와 공청회를 밟겠다고 말했다고 보도됐다(경향신문 2026-12-17). 8월 재전망 기사에서는 10월까지 정부안을 마련해 연내 확정한다는 방침이었으니, 일정이 두 달 넘게 밀린 셈이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">항목(2040년)</th>
                <th className="py-2 pr-3">값(2026-08-20 재전망 보도 기준)</th>
                <th className="py-2">이 글의 계산</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">목표 전력소비량</td>
                <td className="py-2 pr-3">847.3~885.1TWh(4월 대비 28.8% 증가)</td>
                <td className="py-2">비교의 분모</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">최대전력</td>
                <td className="py-2 pr-3">158.4~165.0GW(4월 대비 20.2% 증가)</td>
                <td className="py-2">증가율의 기준 시나리오와 4월 수치는 열지 못해 맞춰 계산하지 않음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">데이터센터 최대전력</td>
                <td className="py-2 pr-3">14.2GW(기존 추세를 뺀 순증 11.9GW)</td>
                <td className="py-2">순증 비중 11.9 ÷ 14.2 = 83.8%</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">계약전력 기준 투자계획</td>
                <td className="py-2 pr-3">20.8GW 중 1단계 10.8GW 반영, 2단계 10GW는 차기 계획</td>
                <td className="py-2">반영 비중 10.8 ÷ 20.8 = 51.9%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            전력량으로 바꿔 보면 크기가 감이 온다. 데이터센터 최대전력 14.2GW를 한 해 내내 쓴다고 보면 124.4TWh로, 2040년 소비량 847.3~885.1TWh의 14.7%에서 14.1% 사이다. 센터의 평균 부하는 최대보다 낮을 테니 이 비중은 상한이다.
          </p>
          <p className="leading-7">
            반영하지 않은 2단계 10GW도 같은 방식으로 환산하면 87.6TWh, 소비량의 약 10%다.
          </p>
          <p className="leading-7">
            이 숫자가 센터에 주는 뜻은 둘이다. 정부는 4월에서 8월 사이 소비량이 늘어난 것이 경제성장률 가정보다 6월 말 이후 구체화된 반도체와 AI 데이터센터 투자 계획 때문이라고 설명했고, 계획에 들어가지 않은 2단계 10GW는 사업 진척을 본 뒤 다음 계획에 반영한다고 했다.
          </p>
          <p className="leading-7">
            센터 쪽에서 보면, 발표만으로는 전기본에 들어가지 못하고 들어가지 않은 수요는 송변전 계획에서도 뒤로 밀릴 수 있다는 해석이 가능하다.
          </p>
          <p className="leading-7">
            11차 계획의 데이터센터 반영분과 확정일은 이번에 원문을 열지 못해 쓰지 않았고, 4월 잠정안의 데이터센터 수치도 같은 이유로 비교하지 않았다. 재전망 기사의 증가분(반도체 20.6GW, 데이터센터 7.9GW, 경제성장 약 1GW)이 4월 대비 증가율과 어떻게 맞는지도 기사만으로는 계산이 닫히지 않아 여기서 맞추지 않았다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 직접 열어 본 것과 열지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            기준일은 2026년 12월 25일이며, 아래는 직접 열어 대조한 자료다. 계산 장부의 40MW·평균 32MW·153.2원·태양광 이용률 15%·구역전기 가용률 90%·역률 0.95는 모두 설명용 가정이다. 한전 요금표 단가는 앞선 글이 2026년 12월 11일에 읽은 값이어서 이번에 다시 열어 확인한 것은 아니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {OPENED.map((s) => (
            <li key={s.label} className="list-disc">
              {s.label}
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className="my-6 rounded-lg border border-dashed border-border p-4">
          <p className="text-base font-bold">확인하지 못한 것</p>
          <ul className="mt-2 space-y-2 pl-5 text-base leading-7">
            <li className="list-disc">한전ON 요금표 현행 단가와 기후환경요금·연료비조정의 현행값(9원·5원은 가정). 2022년 4월~2023년 5월 인상폭의 1차 공고. 요금 한 해 이상의 후속 변경 여부.</li>
            <li className="list-disc">지역요금제의 약관 개정·인가 진행 상태, 11개 지역별 단가표 전문, 도매 지역가격제 설계, 2031년 재조정이라는 보도.</li>
            <li className="list-disc">직접 PPA 누적 체결 실적·망 이용요금 단가·제도 시작일과 용량 요건, 기후솔루션 설문 보고서 원문, 업체 보고서의 직접 구매 정산 항목 단가.</li>
            <li className="list-disc">송전제약발생지역전기공급사업의 고시와 등록 사례, 분산특구 직접거래 고시와 &quot;자체 발전 70%&quot; 요건, 특구에서 데이터센터가 실제로 직접거래 전기를 받기 시작했는지.</li>
            <li className="list-disc">AI 데이터센터 특별법 제20조(재생에너지 직접 공급)와 LNG 직접 PPA 조항 삭제의 조문 대조, 원전 직접 PPA 개정안의 의안 원문과 처리 상태.</li>
            <li className="list-disc">12차 전기본 재전망의 정부 원문(수치는 ZDNet 보도), 4월 잠정안 수치, 11차 계획의 데이터센터 반영분.</li>
          </ul>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            함께 읽을 글은 요금표 구조의 <Link to="/cs/gpu/dc-power-usage-billing">전기 사용량과 요금 구조</Link>, 센터가 전기를 받는 일정의 <Link to="/cs/gpu/dc-grid-impact-assessment-korea">전력계통영향평가</Link>, 입지의 갈등을 다룬 <Link to="/cs/gpu/dc-korea-siting-permits-opposition">입지와 주민 반대</Link>다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과가 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            1절의 센터가 평균 32MW가 아니라 24MW(계약의 60%)를 쓴다면 연간 전력량은 얼마일까? (답: 24,000kW × 8,760시간 = 210,240,000kWh, 약 210GWh, 1절)
          </p>
          <p className="leading-7">
            같은 센터를 154kV로 받는다고 가정하면 인상 누계는 고압A의 71.0원 대신 82.5원이다. 연 사용량 280.32GWh에서 그 차이는 얼마일까? (답: 11.5원 × 280.32GWh = 약 32.2억 원, 2절)
          </p>
          <p className="leading-7">
            센터가 지역요금제 17.4원을 받는다면 연 인하액은 얼마이고 인상분 199억 원의 몇 %일까? (답: 280.32GWh × 17.4원 = 약 48.8억 원, 48.8 ÷ 199.0 = 약 25%, 3절)
          </p>
          <p className="leading-7">
            4절의 태양광 설비이용률이 15%가 아니라 20%라면 40MW 설비가 채우는 몫은 얼마일까? (답: 40MW 설비가 연 70.08GWh를 내고 이를 280.32GWh로 나눈 25%, 4절)
          </p>
          <p className="leading-7">
            센터의 역률을 0.9로 가정하면 수전설비 40MW는 몇 kVA이고 3만kVA 문턱은 몇 MW 부근일까? (답: 40,000 ÷ 0.9 = 44,444kVA, 30,000 × 0.9 = 27MW, 5절)
          </p>
        </div>
      </section>
    </>
  );
}
