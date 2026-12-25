import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "ASHRAE TC 9.9, Emergence and Expansion of Liquid Cooling in Mainstream Data Centers (2021 백서)",
    href: "https://www.ashrae.org/file%20library/technical%20resources/bookstore/emergence-and-expansion-of-liquid-cooling-in-mainstream-data-centers_wp.pdf",
    note: "타일 1,900cfm 대 40~50kW 랙 5,000cfm과 19U, 후면 도어 열 간격, 배관을 통로 위로, 바닥 하중으로 늘어나는 빈 공간, 코로케이션 약정의 물 배제, 유전체 대안, 208V에서 480V로의 변곡점. PDF 본문을 직접 추출해 읽음(일부 문장은 끊김)",
  },
  {
    label: "NIST Chemistry WebBook, 물 포화 물성표",
    href: "https://webbook.nist.gov/cgi/fluid.cgi?TLow=20&THigh=100&TInc=10&Digits=5&ID=C7732185&Action=Load&Type=SatP&TUnit=C&PUnit=MPa&DUnit=kg%2Fm3&HUnit=kJ%2Fkg&WUnit=m%2Fs&VisUnit=uPa*s&STUnit=N%2Fm&RefState=DEF",
    note: "30°C 포화액 밀도 995.61kg/m³, 비열 4.1801kJ/kg·K",
  },
  {
    label: "NVIDIA, Vera Rubin NVL72 AI 팩토리 참조 설계: 데이터센터 설계",
    href: "https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/data-center-design",
    note: "640kW급과 1,350kW급 CDU는 예시, CDU 용량은 열 부하·온도·유량·시설수 조건·이중화 목표로 확인. 바닥 하중과 층고, 열 분담 비율은 적지 않음. 공급자 사양",
  },
  {
    label: "QCT, QoolRack Stand-alone for NVIDIA GB200 NVL72",
    href: "https://blog.qct.io/wp-content/uploads/2025/04/QCT-Qoolrack-Stand-Alone_Advanced-Liquid-Cooling-for-NVIDIA-GB200-NVL72-Systems.pdf",
    note: "액체 115kW, 공기 17kW, 최대 130LPM, SSD·M.2·NIC는 공랭. 공급자 사양",
  },
  {
    label: "Supermicro, SuperCluster GB200 NVL72 데이터시트",
    href: "https://www.supermicro.com/datasheet/datasheet_SuperCluster_GB200_NVL72.pdf",
    note: "랙 2,236 × 600 × 1,068mm, 동작 전력 125~135kW, 4U 250kW CDU, 1.3MW 인로 CDU, 시설 물이 없는 곳용 액체-공기형 180·240kW. 공급자 자료",
  },
  {
    label: "NVIDIA, DGX GB200 사용자 가이드(하드웨어)",
    href: "https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html",
    note: "랙 전력 약 120kW",
  },
  {
    label: "Cabling Installation & Maintenance, TIA-942 초판 해설 기사 (2004-08-01)",
    href: "https://www.cablinginstall.com/data-center/article/16468481/tia-datacenter-standard-nearing-completion",
    note: "천장 높이 8.5ft. 표준 원문이 아니라 해설 기사",
  },
];

/** 본문 대응: 7(sources) → review(prediction-questions). 질문은 공유 숫자(100kW, 10K, 29,700m³/h, 144L/분, 13%)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 직접 열어 확인한 것입니다. 100kW, 온도차 10K, 유속 2m/s, 랙 50대는 설명을 위해 구성한 가정이고, 유량과 비는 이 글에서 다시 계산했습니다.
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
            열지 못했거나 찾지 못해 쓰지 않은 것도 있습니다. 공기의 비열 1.006kJ/kg·K는 공학 편람 값을 이번에 다시 열어 보지 않았고, Vertiv와 Schneider 같은 공급사의 개조 가이드는 읽지 않았습니다. 후면 도어의 용량, 침지 통의 바닥 하중, 개조 비용과 기간, 후속 랙의 CDU 규정값은 공개 자료에서 확인하지 못했습니다.
          </p>
          <p className="leading-7">
            바닥과 층고 쪽 근거는 <Link to="/cs/gpu/dc-floor-load-structure">바닥은 몇 톤을 받나</Link>에 있고, 냉각수의 수질과 펌프 정지 시간은 <Link to="/cs/gpu/dc-cooling-operations">데이터센터 냉각 운영</Link>에 있습니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과가 어떻게 될까요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            같은 100kW를 온도차 20K로 빼면 공기와 물의 유량은 각각 얼마일까요? (답: 공기 약 14,900m³/h, 물 72L/분, 3절)
          </p>
          <p className="leading-7">
            수랭 랙 하나가 액체로 115kW, 공기로 17kW를 낸다면 공기로 나가는 몫과, 랙 20대 홀에서 공기로 나가는 열은 얼마일까요? (답: 약 13%, 17 × 20 = 340kW, 5절)
          </p>
          <p className="leading-7">
            2차 루프와 1차 루프는 CDU의 어디서 만나고, 두 물이 섞이지 않는 이유는 무엇일까요? (답: 열교환기에서 만나고 판 하나가 물을 가르며 열만 넘깁니다, 2절)
          </p>
          <p className="leading-7">
            코로케이션에 수냉 랙을 넣으려는데 약정에 랙 가까이 물을 들이지 못한다는 조항이 있다면 무엇을 확인하고 어떤 대안을 물을 수 있을까요? (답: 조항이 1차 물을 꺼리는지 2차 유체까지 꺼리는지 확인하고 액체-공기형 CDU나 유전체 냉각을 문의, 6절·7절)
          </p>
        </div>
      </section>
    </>
  );
}
