import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "NIST Chemistry WebBook, 물 포화 물성표",
    href: "https://webbook.nist.gov/cgi/fluid.cgi?TLow=20&THigh=100&TInc=10&Digits=5&ID=C7732185&Action=Load&Type=SatP&TUnit=C&PUnit=MPa&DUnit=kg%2Fm3&HUnit=kJ%2Fkg&WUnit=m%2Fs&VisUnit=uPa*s&STUnit=N%2Fm&RefState=DEF",
    note: "30°C 밀도 995.61kg/m³, 포화 액체 125.73·포화 증기 2,555.5kJ/kg, 20°C와 100°C 엔탈피. 2026-12-25에 열어 확인",
  },
  {
    label: "미국 에너지부 FEMP, 냉각탑 관리 모범 사례",
    href: "https://www.energy.gov/femp/best-management-practice-10-cooling-tower-management",
    note: "보충수 = 증발 + 블로다운 + 비산, 농축 배수 2~4가 흔하고 6 이상도 가능, 3에서 6으로 올리면 보충수 20%·블로다운 50% 감소. 2026-12-25 확인(웹 요약으로 읽음)",
  },
  {
    label: "마이크로소프트, 냉각에 물을 쓰지 않는 차세대 데이터센터 (2024-12-09)",
    href: "https://www.microsoft.com/en-us/microsoft-cloud/blog/2024/12/09/sustainable-by-design-next-generation-datacenters-consume-zero-water-for-cooling/",
    note: "닫힌 고리, 연 1억 2,500만 L 이상(회계연도 2024 평균 WUE 0.30 기준), 2021년 0.49에서 0.30으로, PUE 상승 인정, 피닉스·위스콘신 2026 시범과 2027년 말 가동. 공급자 발표",
  },
  {
    label: "Meta, 데이터센터 지속가능성 페이지",
    href: "https://sustainability.atmeta.com/data-centers/",
    note: "AI 최적화 설계의 냉각 계통은 운영 중 물 사용이 없고 칩 직접 수냉과 닫힌 고리, 건식 냉각기를 쓴다는 설명. WUE 숫자는 없음. 사업자 자료",
  },
  {
    label: "기후에너지환경부, 수열에너지 범위 확대 보도자료 (2026-11-10)",
    href: "https://m.korea.kr/briefing/pressReleaseView.do?newsId=156788582",
    note: "강원도 수열에너지 융복합 클러스터 2020~2027년 3,936억 원, 수원 7종 추가, 시행령 개정 11월 17일 시행 예정. 데이터센터 언급 없음",
  },
];

/** 본문 대응: 6(sources) → review(prediction-questions). 질문은 공유 숫자(1,488L, 2,232L, 1,786L, 14,881L, 0.2)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="sources" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 직접 열어 확인한 것입니다. 열 1MW, 농축 배수, IT 10MW, 더운 날 연 10%는 설명을 위한 가정이고, 증발량과 보충수와 WUE는 이 글에서 계산했습니다.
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
            열지 못했거나 찾지 못해 쓰지 않은 것이 있습니다. 싱가포르 정부의 물 사용 집계와 AWS의 WUE는 문서를 읽어내지 못해 숫자를 쓰지 않았고, 구글의 WUE 수치는 공개 페이지에서 찾지 못했습니다. Fairwater 설계의 구성 비율과 참조 설계의 45°C 수냉 문장도 이 글에서 다시 열지 못했습니다.
          </p>
          <p className="leading-7">
            국내 쪽으로는 데이터센터의 물 사용량 통계, 센터별 용수 계약, 수도법과 용수 관련 인허가의 데이터센터 적용 여부를 확인하지 못했습니다. FEMP 문서의 블로다운 50% 감소는 이 글의 식이 내는 60%와 다르고 원인을 밝히지 못했습니다. 전력을 만드는 데 드는 물(간접 사용)은 계산에 넣지 않았습니다.
          </p>
          <p className="leading-7">
            냉각 설비의 운영은 <Link to="/cs/gpu/dc-cooling-operations">데이터센터 냉각 운영</Link>에, 수냉이 건물에 요구하는 것은 <Link to="/cs/gpu/dc-liquid-cooling-building-retrofit">수냉이 건물에 요구하는 것</Link>에 있습니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과가 어떻게 될까요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            열 1MW를 한 시간 증발로 버리면 물이 몇 리터 증발할까요? (답: 약 1,488L, 3절)
          </p>
          <p className="leading-7">
            농축 배수가 3일 때와 6일 때 보충수는 각각 얼마이고 몇 퍼센트 줄까요? (답: 2,232L와 1,786L, 20% 감소, 3절)
          </p>
          <p className="leading-7">
            IT 10MW 홀이 열을 전부 증발로 버리고 농축 배수가 4라면 시간당 증발과 보충수는 얼마일까요? (답: 약 14,881L와 약 19,840L, 3절)
          </p>
          <p className="leading-7">
            같은 홀에서 증발이 필요한 시간이 연 10%뿐이면 연 물 사용량과 WUE는 어떻게 될까요? (답: 약 17,400m³, 약 0.2L/kWh, 4절)
          </p>
          <p className="leading-7">
            수냉 랙을 쓰는 센터의 물 사용량을 가르는 것은 서버 쪽 물일까요, 건물이 열을 마지막에 버리는 장치일까요? (답: 마지막 장치, 6절)
          </p>
          <p className="leading-7">
            물을 안 쓰는 건식 설계로 바꾸면 무엇을 치러야 할까요? (답: 팬과 냉동기 전력으로 PUE가 오르고 가장 더운 날은 보조가 필요, 5절·7절)
          </p>
        </div>
      </section>
    </>
  );
}
