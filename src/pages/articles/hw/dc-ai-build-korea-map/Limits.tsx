import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DC_MAP_STATUS_SHORT, DC_MAP_ORDER_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const STATES = [
  { state: "발표", means: "MOU·의향서·계획 공개. 땅과 전기가 확정되지 않았을 수 있음", ex: "스타게이트 코리아: 2025-10 의향서 뒤 2026-09-07 보도 기준 사업자들이 확정된 것이 없다고 밝힘. 3대 메가프로젝트 8.4GW: 2026-06-29 발표" },
  { state: "인허가", means: "건축허가, 평가 통과 같은 허락을 받음", ex: "새만금 165MW: 2026-12-23 건축허가, 착공은 2027-03 예정(정부 보도자료)" },
  { state: "착공", means: "착공식이나 착공 신고. 행사 날짜일 수 있어 공정은 따로 확인", ex: "울산 기공식 2025-08-29, 해남 착공식 2026-08-03(한전에 전기 사용을 신청한 상태라고 보도)" },
  { state: "준공", means: "건물이 끝남. 전기 계약과 별개", ex: "하남 센터: 2023-11-28 준공, 목표 IT 부하 25.44MW·계약 전력 40MW(사업자 자료)" },
  { state: "가동", means: "고객 서버가 실제로 돎", ex: "KT 가산 센터: 2025-11 개소, 운영 용량 152MW라는 보도" },
];

const LAWS = [
  { law: "AI 데이터센터 특별법", pub: "2026-06-09 공포(법률 제21759호)", eff: "2027-03-10 시행 예정", note: "공포 날짜만으로 면제나 일괄 처리가 적용되지 않음" },
  { law: "국가기간 전력망 확충 특별법 개정(법률 제21940호)", pub: "2026-09-15 공포", eff: "2027-03-16 시행 예정", note: "한전 외 민간의 송전 건설 참여(보도). 개정 조문은 읽지 못함" },
  { law: "산업용 지역요금제(한전 약관)", pub: "2026-12-22 확정 발표(정책브리핑 보도자료)", eff: "2027-04-01 시행 예정", note: "보도자료 본문 기준이고 한전 약관 조문은 확인하지 못함" },
];

/** 본문 대응: 6(read-status) → 7(reading-order) → 8(sources) → 9(prediction-questions). */
export default function Limits() {
  return (
    <>
      <section id="read-status" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 발표·인허가·착공·준공·가동, 공포와 시행을 가려 읽기</h2>
        <ShortExplainer spec={DC_MAP_STATUS_SHORT} />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            한국 AI 데이터센터 기사는 같은 이름을 서로 다른 상태에 붙인다. 같은 사업을 두고 어떤 기사는 발표를, 다른 기사는 착공식을 근거로 삼으니 상태를 다섯 칸으로 나눠 읽는 습관이 필요하다.
          </p>
        </div>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">상태</th>
                <th className="py-2 pr-3">뜻</th>
                <th className="py-2">예(기준일 2026-12-25)</th>
              </tr>
            </thead>
            <tbody>
              {STATES.map((s) => (
                <tr key={s.state} className="border-b align-top">
                  <td className="py-2 pr-3 font-semibold">{s.state}</td>
                  <td className="py-2 pr-3">{s.means}</td>
                  <td className="py-2">{s.ex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            규모 숫자에도 같은 주의가 붙는다. 사업자 보도자료의 MW는 대개 수전 용량인지 서버가 쓰는 IT 부하인지 밝히지 않는다. 하남 센터처럼 계약 전력 40MW에 목표 IT 부하 25.44MW로 두 값을 함께 적은 곳은 드물어서, 서로 다른 사업의 MW를 같은 줄에 놓고 비교하지 않는다.
            </p>
            <p className="leading-7">
              세 숫자의 구분은 <Link to="/cs/gpu/dc-colocation-due-diligence-ai">AI 랙을 넣을 센터를 고를 때 물을 것</Link>에서 다룬다.
          </p>
          <p className="leading-7">
            법에는 공포와 시행이 따로 있다. 아래 세 제도는 모두 공포됐거나 확정 발표됐지만 2026년 12월 25일에는 아직 시행 전이라, 시행 전의 면제와 요금 인하는 지금 센터의 일정을 바꾸지 못한다.
          </p>
        </div>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">제도</th>
                <th className="py-2 pr-3">공포·발표</th>
                <th className="py-2 pr-3">시행</th>
                <th className="py-2">읽을 때</th>
              </tr>
            </thead>
            <tbody>
              {LAWS.map((l) => (
                <tr key={l.law} className="border-b align-top">
                  <td className="py-2 pr-3 font-semibold">{l.law}</td>
                  <td className="py-2 pr-3">{l.pub}</td>
                  <td className="py-2 pr-3">{l.eff}</td>
                  <td className="py-2">{l.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 표에서 가장 쉽게 틀리는 것은 시행 예정을 이미 적용 중인 규칙처럼 읽는 일이다. 제도의 효과를 말하는 문장에는 언제나 시행 날짜를 붙인다.
          </p>
        </div>
      </section>

      <section id="reading-order" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 이 지도 뒤의 읽는 순서</h2>
        <ShortExplainer spec={DC_MAP_ORDER_SHORT} />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            문마다 한 편씩 풀어 둔 글이 있고, 순서는 건물 안에서 밖으로 나가는 방향을 따랐다.
          </p>
          <ul>
            <li>
              <Link to="/cs/gpu/dc-floor-load-structure">바닥은 몇 톤을 받나</Link>: 설계 활하중과 1.5톤 랙 계산
            </li>
            <li>
              <Link to="/cs/gpu/dc-liquid-cooling-building-retrofit">수냉은 건물에 무엇을 요구하나</Link>: 배관, 층고, 개조가 어려운 이유
            </li>
            <li>
              <Link to="/cs/gpu/dc-grid-impact-assessment-korea">10MW를 넘으면 받는 심사</Link>: 전력계통영향평가와 일정
            </li>
            <li>
              <Link to="/cs/gpu/dc-colocation-due-diligence-ai">AI 랙을 넣을 센터를 고를 때 물을 것</Link>: 위 세 편을 점검표로 묶음
            </li>
          </ul>
          <p className="leading-7">
            이미 운영 중인 센터의 전기는 <Link to="/cs/gpu/dc-power-intake-path">전기 인입 경로</Link>와{" "}
            <Link to="/cs/gpu/dc-power-usage-billing">전력 사용량과 요금</Link>에서, 물길 운영은{" "}
            <Link to="/cs/gpu/dc-cooling-operations">냉각 운영</Link>에서 이어진다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            기준일은 2026년 12월 25일이다. 이번에 직접 열어 확인한 것은 한 신문의 평촌 사례 기사(수전 90MW, 계약 45MW, 분과위 미통과)와 국가법령정보센터의 AI 데이터센터 특별법 서지(법률 제21759호, 제정 2026-06-09, 시행 2027-03-10)뿐이다.
            </p>
            <p className="leading-7">
              나머지는 앞선 조사가 같은 날 원문으로 열어 정리한 값이라 이번에 다시 열지 않았다.
          </p>
          <p className="leading-7">
            계산 값은 설명용 가정이다. 랙 1.5t, 발자국 0.72m², 분담 면적 1.44m²는 가정이고, 120~135kW는 공급자가 공개한 값이며, 사업 일정은 사업자의 발표 목표다.
          </p>
        </div>
        <div className="my-6 rounded-lg border border-dashed border-border p-4">
          <p className="text-base font-bold">확인하지 못한 것</p>
          <ul className="mt-2 space-y-2 pl-5 text-base leading-7">
            <li className="list-disc">분산에너지법 시행령 제25조와 운영규정 고시 본문은 이번에 열지 못했다(법령정보센터 본문이 비어 있었고 고시 PDF는 글자로 풀리지 않았다). 10MW 기준, 수도권 데이터센터 통과선 75점, 부하율 탈락 조건은 사전 조사의 원문 열람에 기댄 값이라 ④ 글을 쓰기 전에 다시 열어야 한다.</li>
            <li className="list-disc">한전 감사의 허수 신청 비율(1,001건 중 678건)과 송전망 평균 건설 기간은 언론 보도로만 확인했다. 지역요금제 인하 폭(최대 16.4원)은 정책브리핑 보도자료 본문으로 확인했지만 한전 약관 조문은 열지 못했다. 이 글 본문에서는 쓰지 않았거나 보도 기준으로 적은 값들이다.</li>
            <li className="list-disc">착공식은 행사 날짜라 실제 공정을 확인하지 못한 사업이 많다. 해남 센터의 전기 사용 신청 상태, 새만금 센터의 착공 여부는 2026년 12월 25일 이후 바뀌었을 수 있다.</li>
            <li className="list-disc">국내 센터의 물 사용량 통계, 154kV 인입의 한전 표준 공기, 서울의 MW당 건설비는 공개 자료로 확인하지 못했다. 옛 전산실의 설계 활하중(국가건설기준)도 원문을 열지 못해 쓰지 않았다.</li>
            <li className="list-disc">김포·고양의 착공신고 반려와 행정심판 연도는 기사마다 한 해씩 다르다. 그래서 연도를 적지 않았다.</li>
          </ul>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 조건을 바꾸면 결과는 어떻게 될까?</h2>
        <div className={PROSE}>
          <p className="leading-7">
            수전 90MW로 지은 센터가 45MW만 계약했다면 건물이 쓸 수 있는 전기는 몇 퍼센트일까? (답: 45 ÷ 90 = 50%, 1절)
          </p>
          <p className="leading-7">
            같은 1.5t 랙을 통로까지 나눠 지지한다고 보면 20.4kPa가 몇 kPa로 줄까? (답: 14.7kN ÷ 1.44m² ≈ 10.2kPa이고 발자국의 절반이다, 3절)
          </p>
          <p className="leading-7">
            시행 예정인 특별법의 평가 면제는 2026년 12월에 센터를 계획하는 사업자에게 적용될까? (답: 아니다. 시행일 2027년 3월 10일 전이고 면제 용량은 시행령에 맡겨져 있다, 6절)
          </p>
          <p className="leading-7">
            신청 522건 중 10건 통과(1.9%)와 통과한 27건 중 수도권 33%는 모순일까? (답: 분모가 신청 건수와 통과 건수로 달라 함께 맞을 수 있다, 4절)
          </p>
          <p className="leading-7">
            "착공식을 했다"는 기사만으로 그 센터가 언제 가동되는지 알 수 있을까? (답: 알 수 없다. 착공식은 행사 날짜이고 전기 신청과 공정은 따로 확인해야 한다, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
