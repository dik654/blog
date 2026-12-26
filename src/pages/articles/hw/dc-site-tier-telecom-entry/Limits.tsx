import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Uptime Institute, Tier 분류 설명",
    href: "https://uptimeinstitute.com/tiers",
    note: "Tier I~IV의 정의와 인증은 Uptime만 줄 수 있다는 기관 스스로의 설명. 가동률 숫자와 N+1·2N 표기는 없음. 2026-12-25 확인",
  },
  {
    label: "Cabling Installation & Maintenance, TIA-942-C 개정 해설",
    href: "https://cablinginstall.com/standards/article/55245177/tia-942-c-data-center-standard-brings-a-host-of-changes-and-updates",
    note: "ANSI/TIA-942-C가 2024년 5월 발행, Rated 1~4의 이름, 냉각을 열 제거로 고침. 표준 원문이 아니라 해설 기사. 2026-12-25 확인",
  },
  {
    label: "Cabling Installation & Maintenance, TIA-942 초판 해설 기사 (2004-08-01)",
    href: "https://www.cablinginstall.com/data-center/article/16468481/tia-datacenter-standard-nearing-completion",
    note: "인입실은 전산실 안팎 어디든 가능하고 이중화로 여러 개를 둘 수 있음, MDA·HDA·ZDA·EDA 정의. 입지 권고는 없음(부속서 주제로만 언급). 해설 기사. 2026-12-25 확인",
  },
  {
    label: "새만금개발청, 국제 해저광케이블 육양국 투자협약 보도자료 (2026-07-08)",
    href: "https://m.korea.kr/briefing/pressReleaseView.do?newsId=156770046",
    note: "새만금 국가산단 2공구 육양국, AUG East 8,900km·11개 기업, 착공 2027년 1월, 개통 2029년 하반기 목표, 동남권 집중 분산 취지. 2026-12-25 확인(웹 요약으로 읽음)",
  },
  {
    label: "지디넷코리아, 최홍석 칼럼 「바다 밑에서 다시 시작된 인프라 경쟁」 (2026-11-05)",
    href: "https://zdnet.co.kr/view/?no=20261103163130",
    note: "육양국 부산 6·거제 1·태안 1, 국내 운영 9개, 2001~2002년 개통 케이블이 설계 수명 25년에 근접, 고장 80% 이상이 어업·닻, 74%가 수심 200m 이하. 전문가 칼럼(웹 요약으로 읽음)",
  },
];

/** 본문 대응: 5(sources) → review(prediction-questions). 질문은 공유 숫자(36개월, 1,000kW, 250kW, 0.99, 99.9%)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="sources" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 직접 열어 확인한 것이다. UPS 모듈 250kW와 가용도 99%, 통신 경로 99.9%, 전기 일정의 공사 기간은 설명을 위한 가정이고, 확률과 대수는 이 글에서 계산했다.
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
            열지 못했거나 찾지 못해 쓰지 않은 것이 많다. Uptime Tier Standard 원문과 TIA-942 현행 원문은 열지 못해 N+1·2N 대응, 입지 권고, 인입 맨홀 분리 거리, 현행 판의 인입실 규정을 확인하지 못했다.
            </p>
            <p className="leading-7">
              지반과 홍수와 지진 기준과 한국의 용도지역 규정, 센터 입지에 대한 한전의 공개 용량 조회 서비스 여부도 확인하지 못했다.
          </p>
          <p className="leading-7">
            통신 쪽으로는 집적정보통신시설 보호지침에서 통신 인입 이중화 조항을 찾지 못했고, KT 아현 사례의 우회 경로 유무와 중립 IX 사업자의 센터 목록, 사업자의 해저케이블 수요 추정은 원문을 열지 못했다. 한국에서 맨홀 간 이격이나 관로 공동 사용에 대한 규정이 있는지도 알지 못한다.
          </p>
          <p className="leading-7">
            전기 일정은 <Link to="/cs/gpu/dc-grid-impact-assessment-korea">전력계통영향평가 글</Link>에, 센터를 빌릴 때의 질문은 <Link to="/cs/gpu/dc-colocation-due-diligence-ai">AI 랙을 넣을 센터를 고를 때 물을 것</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 조건을 바꾸면 결과는?</h2>
        <div className={PROSE}>
          <p className="leading-7">
            IT 1,000kW를 250kW UPS로 받칠 때 N, N+1, 2N, 2(N+1)의 설치 대수와 용량 비율은 얼마일까? (답: 4, 5, 8, 10대, 100%, 125%, 200%, 250%, 3절)
          </p>
          <p className="leading-7">
            2N 구성에서 한 경로를 정비하는 동안 남은 경로의 모듈 하나가 고장 나면 부하에 무슨 일이 생길까? (답: 남은 경로가 750kW만 내 1,000kW를 못 받친다, 3절)
          </p>
          <p className="leading-7">
            모듈 가용도 99%일 때 N+1이 2N보다 높게 나오는데 그래도 2N을 두는 이유는 무엇일까? (답: 모듈만 센 값이고, 2N은 한 경로 전체의 정비와 공통 경로 고장에도 부하가 끊기지 않는다, 3절)
          </p>
          <p className="leading-7">
            경로 하나가 99.9%일 때 독립한 두 경로와 같은 관로를 쓰는 두 회선이 모두 끊기는 시간은 각각 얼마일까? (답: 연 약 0.53분과 525.6분, 5절)
          </p>
          <p className="leading-7">
            소개서의 &quot;Tier III급&quot;이라는 말을 받으면 무엇부터 확인해야 할까? (답: 인증서인지 자기 표현인지, 4절)
          </p>
          <p className="leading-7">
            국내 육양국은 어디에 몰려 있고 새만금 계획은 어느 단계일까? (답: 부산 6·거제 1·태안 1, 투자협약 단계로 착공은 2027년 1월 예정, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
