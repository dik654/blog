import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DCO_COMPARE_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const ROWS = [
  { place: "텍사스", ask: "75MW 이상 신청에 부지 증명, MW당 보증, 중복 신청 공개, 최소 10만 달러 수수료, 비상 때 감축 또는 비상 발전", doc: "주 의회 법안문(공식 법령)", korea: "한국은 서류 순서와 부하율 판정이 중심이고 신청서에 붙는 보증금은 이 글에서 확인하지 못함" },
  { place: "미국 PJM", ask: "공동 입지 부하는 서비스 세 가지 중 택일, 자가 발전 상계에 상한(50MW, 2차)", doc: "FERC 명령(규제기관)과 재심 해설(2차)", korea: "한국은 공동 입지 전용 송전 서비스 메뉴를 확인하지 못함" },
  { place: "아일랜드", ask: "10MVA 이상은 접속 용량만큼의 발전·저장을 따로 두고 시장 참여, 1MVA 이상은 재생 80%(6년 경과)", doc: "CRU 결정문(규제기관)", korea: "한국은 사업자에게 발전·저장 동반을 요구하는 조문을 평가 글에서 확인하지 못함" },
  { place: "싱가포르", ask: "정부가 총량(최소 300MW)을 공모로 배분, 효율·저탄소 제안 요구", doc: "IMDA 로드맵(정부 문서)", korea: "한국은 총량 배분 대신 지역 분산을 정책 방향으로 둠(해석)" },
  { place: "일본", ask: "여유 지도 공개, 접속 규칙 정비 검토, GW급 거점의 전기·통신 선행 정비", doc: "총무성 게재 정리 1.0(안)", korea: "수도권 집중을 전력망 관점에서 푼다는 문제 설정이 가장 비슷함(해석)" },
];

/** 본문 대응: 8(compare) → 9(sources) → 10(prediction-questions). */
export default function Limits() {
  return (
    <>
      <section id="compare" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 한국과 닮은 곳, 다른 곳</h2>
        <ShortExplainer spec={DCO_COMPARE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            표는 각 나라가 대형 부하에게 무엇을 요구하는지를 열어 본 문서 기준으로 줄인 것이고, 오른쪽 열의 한국 비교는 이 글이 다시 읽은 범위의 한계를 함께 적었다. 네덜란드는 정부 문서를 열지 못해 이 표에 넣지 않았다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">나라</th>
                <th className="py-2 pr-3">요구하는 것</th>
                <th className="py-2 pr-3">근거 문서</th>
                <th className="py-2">한국과 견주면</th>
              </tr>
            </thead>
            <tbody className="align-top">
              {ROWS.map((r) => (
                <tr key={r.place} className="border-b">
                  <td className="py-2 pr-3">{r.place}</td>
                  <td className="py-2 pr-3">{r.ask}</td>
                  <td className="py-2 pr-3">{r.doc}</td>
                  <td className="py-2">{r.korea}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            텍사스와 PJM, 아일랜드의 공통점은 계통에 붙는 센터가 자기 몫의 비용이나 설비, 책임을 신청 조건으로 내놓게 한다는 점이다. 한국의 심사는 붙을 수 있는지를 묻고, 텍사스는 신청의 진지함을, PJM과 아일랜드는 발전·저장 동반을 묻는다는 차이는 분명하지만 한국 조문의 모든 항목을 이 글이 다시 대조한 것은 아니라서 &quot;한국에는 없다&quot;로 단정하지 않는다.
          </p>
          <p className="leading-7">
            그렇다면 한국의 문제를 해외 규칙으로 푼다는 말은 어느 정도 조건이 맞을 때만 성립한다. 아일랜드의 요구는 시장에서 발전 설비가 자유롭게 거래되는 구조를, 일본의 지도는 일반송배전사업자가 지역별로 있는 구조를 전제하는데 한국은 송전을 한전이 맡고 있어, 같은 장치가 같은 효과를 낼지는 이 글에서 확인하지 못했다(해석).
          </p>
          <p className="leading-7">
            한국의 규칙과 사업 사례는 <Link to="/cs/gpu/dc-grid-impact-assessment-korea">평가 글</Link>과 <Link to="/cs/gpu/dc-korea-project-status-2026">사업 현황 글</Link>에서 이어 읽을 수 있고, 센터를 고르는 쪽의 질문은 <Link to="/cs/gpu/dc-colocation-due-diligence-ai">센터를 고를 때 물을 것</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 직접 열어 본 것과 열지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            2026년 12월 25일에 아래 문서를 직접 열어 조항과 날짜를 대조했다. PDF 문서는 본문 텍스트를 직접 뽑아 읽었고, 웹 페이지 일부는 요약 도구를 거쳤다는 점을 표시했다. 4절과 5절의 계산은 설명용 가정과 문서의 값을 섞은 것이고 실제 센터의 값이 아니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          <li className="list-disc">텍사스 의회 · SB 6 최종 법안문과 이력 — 75MW, 보증, 수수료, 120일·60일, 2025-06-20 서명·즉시 발효 확인(요약 도구를 거침).</li>
          <li className="list-disc">미국 FERC · PJM 공동 입지 명령(EL25-49-000, 2025-12-18) — PDF 본문에서 서비스 세 가지, 60일·30일 제출 기한, 자가 발전 상계 규칙 판단 확인.</li>
          <li className="list-disc">아일랜드 CRU · 결정안 발표(2025-02-18)와 결정문(CRU/2025236, 2025-12-12) — 결정문 PDF 본문에서 규모별 요건, 재생 80%·6년, 3월 31일 기한 확인.</li>
          <li className="list-disc">아일랜드 통계청 CSO · 데이터센터 계량 전력 소비 2024 — 5%, 21%, 22% 확인.</li>
          <li className="list-disc">싱가포르 IMDA · 녹색 데이터센터 로드맵 — PDF 본문에서 300MW, PUE 1.3, WUE 2.0, 배분 방식 확인(발행일은 파일 정보 기준 2024년 5월).</li>
          <li className="list-disc">일본 총무성 게재 · 와트·비트 연계 민관 간담회 정리 1.0(안, 2025년 6월) — PDF 본문 확인.</li>
        </ul>
        <div className="my-6 rounded-lg border border-dashed border-border p-4">
          <p className="text-base font-bold">확인하지 못한 것</p>
          <ul className="mt-2 space-y-2 pl-5 text-base leading-7">
            <li className="list-disc">FERC 2026-12-17 재심 명령 원문(상계 한도 50MW와 3년 전환은 법무법인 해설로만 확인했고, 이 값은 2차다).</li>
            <li className="list-disc">일본 경제산업성 공표 페이지(접속 거부로 열리지 않음), 일본 문서에 거점 지역명이 있는지, 정리 1.0이 최종본으로 확정되었는지.</li>
            <li className="list-disc">네덜란드 정부 문서 전부(주소를 찾지 못했고 이 글에서는 어떤 내용도 쓰지 않았다).</li>
            <li className="list-disc">미국 대형 부하 접속 대기 통계(LBNL 사이트가 열리지 않았다)와 버지니아 주 보고서.</li>
            <li className="list-disc">싱가포르의 과거 신규 중단과 2023년 공모 선정 결과, 아일랜드 2021년 지침, 텍사스 위원회의 후속 규칙 제정 상태.</li>
            <li className="list-disc">텍사스 법안문 제39.169조가 어떤 신청에 적용되는지, 감가 계수 같은 아일랜드 결정문의 세부 규칙.</li>
          </ul>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과가 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            4절의 센터가 80MW가 아니라 40MW 부하라면 송전 서비스로 덮을 몫은 얼마일까? (답: 상계 한도 50MW 안에 들어가니 자가 발전이 부하를 충분히 감당한다는 가정에서 0MW다. 한도는 해설 기준이며 원문은 확인하지 못했다)
          </p>
          <p className="leading-7">
            5절의 아일랜드 센터 MIC가 8MVA라면 어느 요건 구간에 속할까? (답: 1MVA 이상 10MVA 미만이라 감가 기준으로 MIC만큼을 맞추는 자가 발전 설비를 두고 시장에 참여하며, 재생 80% 요건도 적용된다)
          </p>
          <p className="leading-7">
            텍사스에서 공동 입지 검토가 120일 걸리고 위원회가 결과를 받은 뒤 45일 만에 결정하면 합계는 며칠일까? (답: 165일로 상한 180일 안이다, 3절)
          </p>
        </div>
      </section>
    </>
  );
}
