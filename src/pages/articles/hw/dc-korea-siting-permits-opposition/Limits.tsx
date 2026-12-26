import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CHECK_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const OPENED = [
  { label: "건축법 제11조·제18조·제21조(국가법령정보센터에 올라온 본문을 2026-12-25에 대조)", note: "허가권자, 허가·착공 제한 주체와 기간, 착공신고 3일 통지와 수리 간주 확인" },
  { label: "세계일보, 데이터센터·변전소 지역 반발(2024-09-02)", note: "고양 덕이동 날짜와 시뮬레이션 5.90·13.82mG, 김포 2024-05·07, 하남 변전소, 세빌스 33건 확인" },
  { label: "파이낸셜뉴스, 김포 구래동 행정심판 인용(2024-10-27)", note: "인용 날짜 21일(보도), 시의 4차례 보완 요구, 대책위 반발 확인" },
  { label: "경기일보, 고양 덕이동 착공신고 허가(2024-10-30)", note: "8월 28일 반려, 심판위 판단, 시의 허가와 소통 요청 확인" },
  { label: "주간경향, 아파트 옆 데이터센터(2026-10-26)", note: "독산동·양평동·무안 경과, 구청의 기속행위 설명, 시행사·주민·정부 입장 확인" },
  { label: "디지털데일리, 과기정통부 데이터센터 전자파 측정(2025-09)", note: "측정 대상 10곳, 기준의 1% 안팎, 833mG 확인" },
  { label: "법무법인 세종 뉴스레터(2023-12-27)", note: "용인 사건 요약으로만 읽음. 판결문·사건번호는 열지 못함" },
  { label: "기후에너지환경부 보도자료 「산업용 지역요금제, 내년(2027년) 4월 1일 시행」(2026-12-22)", note: "정책브리핑에 올라온 한글 문서 본문 확인: 11개 지역, 최대 16.4원·17.4원, 어느 지역도 인상 없음" },
];

/** 본문 대응: 8(checklist) → 9(sources) → 10(prediction-questions). */
export default function Limits() {
  return (
    <>
      <section id="checklist" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 터를 고르는 쪽에서 미리 물어볼 것</h2>
        <ShortExplainer spec={CHECK_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            사례에서 얻는 실용적인 결론은, 법이 허락한 일도 일정은 두어 달에서 몇 년까지 달라진다는 것이다. 이 위험은 허가 서류만으로는 보이지 않으니 터를 고르거나 센터를 빌리려는 쪽은 아래 다섯 가지를 따로 물어야 한다. 법적 요건이라는 뜻은 아니고, 사례에서 갈등이 붙은 자리를 모았을 뿐이다.
          </p>
        </div>
        <ol className="my-4 space-y-3 pl-5 text-base leading-7">
          <li className="list-decimal">
            주거 시설까지의 거리와 인입 선로 경로. 독산동은 아파트에서 약 90m, 김포는 초등학교 100m 앞의 특고압선이 쟁점이었다. 부지 경계보다 지중선로가 지나는 길이 더 큰 변수가 된다.
          </li>
          <li className="list-decimal">
            전자파 측정점의 위치. 3절의 값은 두 자료 모두 위치가 공개되지 않았으니, 인입로 위와 부지 경계 두 곳의 값을 함께 받아 두는 편이 낫다.
          </li>
          <li className="list-decimal">
            주민 설명회를 허가 전에 했는가. 갈등은 신고 단계에서 터졌고 시가 요구한 것도 설명회와 보완이었다. 허가 전에 열면 시와 주민이 같은 자료를 일찍 보게 된다.
          </li>
          <li className="list-decimal">
            수전 용량의 의미. 4.98MW가 입구의 크기인지 IT 부하인지에 따라 열과 소음, 심사 대상 여부가 달라지므로 <Link to="/cs/gpu/dc-colocation-due-diligence-ai">센터를 고를 때 물을 것</Link>의 첫 질문과 같은 방식으로 확인한다.
          </li>
          <li className="list-decimal">
            분쟁 상태와 일정 여유. 센터 쪽 일정에 두어 달의 행정심판 기간을 넣을지, 소송이 걸린 부지인지부터 계약서에 적어 두는 것이 안전하다.
          </li>
        </ol>
        <div className={PROSE}>
          <p className="leading-7">
            이 목록은 사업자 쪽만을 위한 것이 아니다. 주민이 설명회에서 같은 다섯 가지를 물으면 시와 사업자가 답할 근거가 한 곳에 모이고 그만큼 값에 대한 불신도 줄 것이다. 사례에서 거듭 드러난 것은, 숫자가 좋아도 위치와 시점을 모르면 서로 믿기 어렵다는 점이었다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 직접 열어 본 것과 열지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            기준일은 2026년 12월 25일이다. 앞선 조사에서는 김포·고양의 착공신고 반려 연도가 기사마다 한 해 어긋나 있었는데, 2024년 9월과 10월 기사 원문을 열어 2024년으로 확정했다(2025년으로 적힌 2026년 기사 요약은 쓰지 않았다). 3절의 3mG와 6절의 PUE 1.4·랙 10kW는 설명용 가정이다.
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
            <li className="list-disc">833mG가 어느 고시의 몇 조에 있는 값인지. 보도마다 &quot;국제 권고&quot;와 &quot;전기설비 기준&quot;이 섞여 나오고, 한 학술 논문 검색 결과는 전기설비 기술기준을 가리켰으나 원문은 열지 못했다.</li>
            <li className="list-disc">데이터센터가 건축법 시행령 별표의 방송통신시설로 분류되는지, 환경영향평가 대상 사업에 들어 있는지. 시행령 별표 본문을 열지 못했다.</li>
            <li className="list-disc">김포·고양 행정심판 재결서 원문과 인용 이유, 용인 사건 판결문과 사건번호, 김포 사업자의 행정소송 경과.</li>
            <li className="list-disc">독산동 가처분·행정심판·행정소송의 날짜와 결정문, 정부 측정에서 측정 위치와 시설별 mG 값, 2026년 상반기 생활환경 측정 결과.</li>
            <li className="list-disc">2~4mG를 문턱으로 인용하는 보도의 출처 기관, 인공지능 데이터센터 특별법의 주민 의견 수렴·전자파 측정 조문과 하위 법령(제18조·제19조 외에는 열지 못함).</li>
            <li className="list-disc">세빌스 보고서 원문, 한국데이터센터연합회의 지연·취소 집계, 네이버 용인 철회·부천 삼정동 지중선로 매설 같은 뉴스레터 요약 항목은 원 기사를 찾지 못해 쓰지 않았다.</li>
          </ul>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이어 읽을 글은 셋이다. 센터가 전기를 받기까지의 일정은 <Link to="/cs/gpu/dc-grid-impact-assessment-korea">전력계통영향평가</Link>, 전체 지도는 <Link to="/cs/gpu/dc-ai-build-korea-map">한국에서 AI 데이터센터 짓기</Link>, 전기를 어디서 얼마에 사는가는 <Link to="/cs/gpu/dc-korea-power-price-ppa-selfgen">전기요금과 직접 거래</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과가 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 인입로 값이 13.82mG가 아니라 27.64mG로 두 배가 된다면 보도된 기준에 견준 비율은 얼마일까? (답: 27.64 ÷ 833 = 3.3%이고 (가정) 3mG에는 9.2배, 3절)
          </p>
          <p className="leading-7">
            6절의 4.98MW 센터에서 PUE가 1.4가 아니라 1.2라면 IT 부하는 몇 MW일까? (답: 4.98 ÷ 1.2 = 4.15MW, 랙당 10kW 가정이면 약 415랙, 6절)
          </p>
          <p className="leading-7">
            착공신고를 낸 날부터 시가 3일 안에 아무 통지도 하지 않으면 어떻게 될까? (답: 기간이 끝난 다음 날 수리한 것으로 본다. 처리기간 연장을 알리면 이 간주는 일어나지 않고, 연장 뒤 처리 기간의 한도는 이 글에서 확인하지 못했다, 2절)
          </p>
          <p className="leading-7">
            7절의 신청 수가 수도권 601곳, 비수도권 131곳이 아니라 수도권 300곳, 비수도권 300곳이었다면 수도권 몫은 얼마일까? (답: 300 ÷ 600 = 50%, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
