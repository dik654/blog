import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DC_MAP_KOREA_SHORT, DC_MAP_RESPONSE_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const RESPONSES = [
  { who: "사업자", move: "비수도권 산업단지·간척지에서 착공", fact: "울산 기공식 2025-08-29, 포항 착공식 2026-07-20, 해남 착공식 2026-08-03, 동해 착공식 2026-11-28", basis: "사업자·정부 보도자료, 보도" },
  { who: "사업자", move: "전력이 이미 확정된 부지만 수도권에서 개발", fact: "파주 200MW는 전력 공급이 확정됐다고 발표했고, 1동은 2027-06 준공 예정에 임대 계약 완료라고 밝힘", basis: "회사 발표" },
  { who: "사업자·투자사", move: "전력과 인허가를 받아 둔 자산을 사고팔기", fact: "한 안산 사례는 지분 약 1,000억 원에 토지·전력·인허가 프리미엄이 포함됐다고 보고서가 적음", basis: "시장 보고서" },
  { who: "사업자", move: "공랭에 칩 직접 수냉을 섞은 신축", fact: "울산·파주·구미 계획이 공랭과 수랭을 섞는다고 발표", basis: "사업자 보도자료" },
  { who: "제도", move: "평가 통보서 양도 금지·유효 1년", fact: "전력계통영향평가 운영규정 고시(2026-11 제정·시행)", basis: "고시, 이번에 원문 재확인 못 함" },
  { who: "제도", move: "인허가 일괄 처리와 비수도권 평가 면제 근거", fact: "AI 데이터센터 특별법: 2026-06-09 공포, 2027-03-10 시행 예정, 면제 용량은 시행령에 위임", basis: "법률 서지 확인, 조문은 확인 못 함" },
  { who: "제도", move: "산업용 지역요금제", fact: "2026-12-22 확정 발표, 2027-04-01 시행 예정, 비수도권 최대 16.4원/kWh 인하", basis: "공식 발표(보도자료)" },
];

/** 본문 대응: 4(korea-gates) → 5(responses). 숫자의 출처와 기준일은 등록 모듈 EVIDENCE와 Limits의 확인 상자. */
export default function Field() {
  return (
    <>
      <section id="korea-gates" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 한국에서 문마다 걸리는 것</h2>
        <ShortExplainer spec={DC_MAP_KOREA_SHORT} />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            가장 오래 닫혀 있는 문은 전기다. 10MW 이상을 쓰려면 분산에너지 활성화 특별법에 따른 전력계통영향평가를 통과해야 하며, 이 10MW 기준은 법이 아니라 시행령에 적혀 있다. AI 센터는 거의 모두 이 선을 넘는다.
          </p>
          <p className="leading-7">
            평가는 서류 점수보다 근처 변전소에 자리가 있는지를 먼저 본다. 조사 노트가 고시를 읽어 정리한 바로는 변전소나 선로의 부하율이 정해진 선을 넘으면 점수와 무관하게 떨어지는데, 부하율은 신청한 계약전력을 다 쓴다고 가정해 계산한다.
            </p>
            <p className="leading-7">
              넉넉하게 신청할수록 통과가 어려워진다는 뜻이 된다. 이 해석은 ④ 글에서 조문과 함께 다시 본다.
          </p>
          <p className="leading-7">
            결과 숫자는 집계마다 다르다. 한 시장 보고서는 2024년 8월부터 2026년 3월까지 수도권 신청 522건 가운데 최종 통과가 10건(1.9%)이라고 적었다. 정부는 통과한 27건 가운데 수도권이 33%라고 했는데, 앞은 분모가 신청 건수이고 뒤는 통과 건수라 두 숫자가 함께 맞을 수 있다.
          </p>
          <p className="leading-7">
            송전선은 더 느리다. 산업부 보도자료에 따르면 345kV 북당진–신탕정 선로는 2003년 착수해 2024년 11월 첫 운전까지 21년이 걸렸다. 새 선로가 필요한 지역의 센터라면 그 일정에 기댈 수밖에 없다. 평가 절차와 시한은 <Link to="/cs/gpu/dc-grid-impact-assessment-korea">전력계통영향평가와 전기를 받는 일정</Link>에서 푼다.
          </p>
          <p className="leading-7">
            허가 문은 다른 방식으로 막힌다. 보도에 따르면 데이터센터는 건축법상 방송통신시설이라 환경영향평가 없이 지을 수 있고, 구청은 건축허가가 기속행위라 취소에 한계가 있다고 답한다. 그래서 주민의 반대는 착공신고 때 터진다.
            </p>
            <p className="leading-7">
              반려가 행정심판에서 뒤집힌 사례도 보도됐는데, 연도가 기사마다 달라 이 글은 연도를 쓰지 않는다.
          </p>
          <p className="leading-7">
            건물 문은 사업자의 일이지만 AI 랙을 받는 방식으로 바뀌면 바닥, 층고, 배관 경로가 함께 문제다. 이 문은 <Link to="/cs/gpu/dc-floor-load-structure">바닥 하중과 구조</Link>와{" "}
            <Link to="/cs/gpu/dc-liquid-cooling-building-retrofit">수냉이 건물에 요구하는 것</Link>이 푼다.
          </p>
          <p className="leading-7">
            냉각과 물은 공개 자료가 가장 얇은 문이다. 보도에 따르면 국내 데이터센터의 물 사용 효율은 정부 조사 결과가 없고, 물이 사업을 멈춘 국내 사례도 조사에서 찾지 못했다. 그런 사례가 없다는 말이 아니라 확인하지 못했다는 말이다.
          </p>
          <p className="leading-7">
            통신 문은 전기가 풀린 뒤에 드러난다. 한 칼럼에 따르면 국내 국제 해저케이블 육양국은 부산 6, 거제 1, 태안 1로 동남권에 몰려 있는 반면 사업자 사이의 접속점은 수도권에 있다. 그러니 지방 대형 단지는 회선이 올라오는 길까지 계약해야 한다.
            </p>
            <p className="leading-7">
              새만금에 육양국을 짓는 계획은 2026년 7월 투자협약, 2027년 1월 착공, 2029년 하반기 개통 목표로 보도됐다.
          </p>
          <p className="leading-7">
            장비 문에서는 발표와 도입이 섞이기 쉽다. 정부는 2025년 12월 APEC 계기 민간 투자와 함께 GPU 26만 장을 확보했다고 밝혔지만 보도자료는 공급자를 적지 않았고 납품 일정과 실제 도입량도 없다. 이 글은 이 숫자를 공급 의향·확보 발표로만 읽는다.
          </p>
        </div>
      </section>

      <section id="responses" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 업체와 제도가 문을 여는 방식</h2>
        <ShortExplainer spec={DC_MAP_RESPONSE_SHORT} />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            막힌 문 앞에서 사업자는 문이 열려 있는 곳으로 센터를 옮기거나 이미 열린 자산을 사고, 제도는 문의 규칙 자체를 바꾸려 한다. 아래 표에는 확인된 것과 아직 시행 전인 것을 근거 상태와 함께 놓았다.
          </p>
        </div>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">누가</th>
                <th className="py-2 pr-3">무엇을</th>
                <th className="py-2 pr-3">확인된 내용</th>
                <th className="py-2">근거 상태</th>
              </tr>
            </thead>
            <tbody>
              {RESPONSES.map((r) => (
                <tr key={r.move} className="border-b align-top">
                  <td className="py-2 pr-3 font-semibold">{r.who}</td>
                  <td className="py-2 pr-3">{r.move}</td>
                  <td className="py-2 pr-3">{r.fact}</td>
                  <td className="py-2">{r.basis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            사업자가 비수도권으로 가면 전기 문은 피하지만 통신 문과 인력 문을 지게 된다. 한국은행 강원본부 보고서는 강원의 가장 큰 약점으로 전문 인력을 꼽았다.
            </p>
            <p className="leading-7">
              거꾸로 수도권은 문이 좁은 대신 짓는 대로 찬다. 한 시장 보고서가 적은 2024·2025년 공급분의 임차·선임차 비중은 99.7%와 99.4%다.
          </p>
          <p className="leading-7">
            한편 제도의 대응은 대부분 시행 전이다. 이 표의 날짜를 어떻게 읽어야 같은 사업을 두 번 세지 않을지가 다음 절의 주제다.
          </p>
        </div>
      </section>
    </>
  );
}
