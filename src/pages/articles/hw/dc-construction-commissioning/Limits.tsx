import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Turner & Townsend, 2025-26 데이터센터 비용 지수 보도자료 (2025-11-05)",
    href: "https://www.turnerandtownsend.com/news/ai-data-centre-rush-raises-alarm-over-construction-supply-chain",
    note: "W당 건설비 8개 시장, 52개 시장, 전통 시설 원가 상승 평균 5.5%, 미국 AI 프리미엄 7~10%, 응답자 48%가 전력 확보를 일정의 최대 장애로 꼽음. 페이지의 앞 10만 자를 읽음(컨설팅 업체 보도자료)",
  },
  {
    label: "JLL, 2026 Global Data Center Market Outlook (2026-01-05)",
    href: "https://www.jll.com/en-us/insights/market-outlook/data-center-outlook",
    note: "shell & core MW당 2020년 770만, 2025년 1,070만, 2026년 전망 1,130만 달러, 임차인 설비 최대 2,500만 달러, 계통 연결 평균 대기 4년 초과",
  },
  {
    label: "Wood Mackenzie, 변압기 공급 부족 보도자료 (2025-08-14)",
    href: "https://www.woodmac.com/press-releases/power-transformers-and-distribution-transformers-will-face-supply-deficits-of-30-and-10-in-2025/",
    note: "2025년 미국 전력용 30%, 배전용 10% 공급 부족, 2019년 이후 수요 116%·41% 증가, 납기는 구체적 수치 없음",
  },
  {
    label: "CBRE, North America Data Center Trends H1 2025",
    href: "https://www.cbre.com/insights/reports/north-america-data-center-trends-h1-2025",
    note: "18~36개월 안에 전력 접근이 가능한 부지 선호, 변압기·스위치기어·발전기의 긴 납기를 장애로 지목하나 숫자는 없음",
  },
  {
    label: "Prismecs, 데이터센터 시운전 다섯 단계 설명 (시운전·운영 서비스 업체의 글)",
    href: "https://prismecs.com/blog/a-guide-to-data-center-commissioning-best-practices",
    note: "L1 공장 입회 시험, L2 반입 검사, L3 사전 기능, L4 성능 시험, L5 통합 시험(설계 부하, 정전과 냉각 고장 시나리오, 규모 있는 시설에서 며칠 단위). 업체가 서비스를 파는 글이라 단계 정의는 자료마다 다를 수 있음",
  },
];

/** 본문 대응: 7(sources) → review(prediction-questions). 질문은 공유 숫자(20, 24, 28, 34, 30개월, 1달러/W, 12.9 × 1.07)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-26 전후에 열어서 확인한 것입니다. 달력의 모든 개월 수와 20MW는 설명을 위해 구성한 가정이고, 환산과 곱셈은 이 글에서 다시 계산했습니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            찾지 못해 쓰지 않은 것도 많습니다. 설계에서 가동까지 걸리는 통상 기간의 단일 공개 수치, 변압기·발전기·스위치기어·냉동기 납기의 주 단위 값, 서울의 MW당 건설비, 한국 건축 인허가의 조문별 기간, 프리팹 업체의 공기 단축률은 1차 자료로 확인하지 못했습니다. 시운전 단계의 단일 표준 원문도 열지 못했습니다.
          </p>
          <p className="leading-7">
            전기를 받는 일정은 <Link to="/cs/gpu/dc-grid-impact-assessment-korea#calendar">전력계통영향평가와 전기를 받는 일정</Link>에, 한국 프로젝트의 큰 그림은 <Link to="/cs/gpu/dc-ai-build-korea-map">한국에서 AI 데이터센터 짓기</Link>에 있습니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과가 어떻게 될까요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            변압기 납기가 18개월로 줄면 4개월째 발주했을 때 도착과 가동은 언제일까요? (답: 22개월째 도착, 건물이 끝나는 20개월보다 2개월 늦어 22 + 2 + 4 = 28개월에 가동, 3절)
          </p>
          <p className="leading-7">
            시운전 2단계와 4단계가 각각 무엇을 증명하는지, 4단계가 합격해도 5단계가 필요한 이유는 무엇일까요? (답: 2단계는 온전한 도착, 4단계는 시스템 하나의 설계 성능이고 시스템끼리 맞물린 동작은 5단계에서만 확인, 4절)
          </p>
          <p className="leading-7">
            W당 14.5달러는 MW당 얼마이고, 20MW(가정)이면 총 얼마일까요? 두 보고서의 MW당 값을 더하면 안 되는 이유는? (답: 1,450만 달러/MW, 2억 9,000만 달러, 건설비 범위와 shell &amp; core 범위가 달라서, 5절)
          </p>
          <p className="leading-7">
            센터가 "시운전을 마쳤다"고 할 때 계약 전에 무엇을 요청해야 할까요? (답: 5단계 통합 시험 기록과 부하 단계, 시운전 계획서에서 통합 시험을 다룬 장, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
