import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Cabling Installation & Maintenance, TIA-942 초판 해설 기사 (2004-08-01)",
    href: "https://www.cablinginstall.com/data-center/article/16468481/tia-datacenter-standard-nearing-completion",
    note: "바닥 하중 최소 150·권장 250lb/ft², 천장 8.5ft, 랙 앞 4ft(최소 3ft)·뒤 3ft(최소 2ft). 표준 원문이 아니라 해설 기사",
  },
  {
    label: "Cabling Installation & Maintenance, TIA-942-C 개정 해설 기사 (2024-11-21)",
    href: "https://cablinginstall.com/standards/article/55245177/tia-942-c-data-center-standard-brings-a-host-of-changes-and-updates",
    note: "20m² 미만 전산실 최소 바닥 하중 5kPa(100lb/ft²), 구조 기술사 확인 권고. 표준은 2024년 5월 발행이라고 적음",
  },
  {
    label: "ASHRAE TC 9.9, Emergence and Expansion of Liquid Cooling in Mainstream Data Centers (2021 백서)",
    href: "https://www.ashrae.org/file%20library/technical%20resources/bookstore/emergence-and-expansion-of-liquid-cooling-in-mainstream-data-centers_wp.pdf",
    note: "타일 1,900cfm 대 40~50kW 랙 5,000cfm, 100cfm/U와 19U, 배관을 통로 위로, 트레이와 공간 다툼, 전산 공간의 치수·무게 수용. PDF 본문을 직접 추출해 읽음(일부 문장은 추출이 깨짐)",
  },
  {
    label: "Supermicro, SuperCluster GB200 NVL72 데이터시트",
    href: "https://www.supermicro.com/datasheet/datasheet_SuperCluster_GB200_NVL72.pdf",
    note: "랙 2,236 × 600 × 1,068mm, 동작 전력 125~135kW, 4U 250kW CDU와 1.3MW 인로 CDU. 무게 항목 없음. 공급자 자료",
  },
  {
    label: "NVIDIA, DGX GB200 사용자 가이드(하드웨어)",
    href: "https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html",
    note: "랙 전력 약 120kW. 무게·바닥 하중 항목 없음",
  },
  {
    label: "NVIDIA, GB200 NVL72 설계를 OCP에 기여한 글",
    href: "https://developer.nvidia.com/blog/nvidia-contributes-nvidia-gb200-nvl72-designs-to-open-compute-project",
    note: "강재 보강 100lb 초과, 결합력 6,000lb. 총 무게는 적지 않음. 공급자 발표",
  },
  {
    label: "Microsoft, Inside the world's most powerful AI datacenter (2025-09-18)",
    href: "https://blogs.microsoft.com/blog/2025/09/18/inside-the-worlds-most-powerful-ai-datacenter/",
    note: "강재 2,650만 lb, 기초 말뚝 46.6마일, 기계 배관 72.6마일, 랙을 두 층으로 쌓은 이유. 공급자 발표",
  },
];

/** 본문 대응: 7(sources) → review(prediction-questions). 질문은 공유 숫자(1,500kg, 0.72m², 1.44m², 20.4·10.2kPa, 5kPa 랙당 2.94m², 375kg)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 직접 열어 확인한 것입니다. 1,500kg, 통로 1.2m, 마주 보는 열과 반씩 쓴다는 것, 안지름 50mm 관은 설명을 위해 구성한 가정이고 kPa 값은 이 글에서 다시 계산했습니다.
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
            원문을 열지 못했거나 공개 문서에서 찾지 못해 쓰지 않은 것이 많습니다. 한국 건축 구조 기준의 전산실 설계 활하중, 미국 건축 기준표의 전산용 이중마루 하중, TIA-942 원문(유료)의 현행 값과 천장 매달림 하중, 이중마루 패널의 점하중 등급, NVL72급 랙의 공급자 공식 무게, 후속 랙의 무게가 그렇습니다.
          </p>
          <p className="leading-7">
            CDU와 물 찬 배관의 무게, 실제 신축의 층고 통계, 신축에서 이중마루를 걷는 비율, 바닥 보강의 비용도 공개 자료로 확인하지 못했고, 문서는 바뀔 수 있어 설치 전에 제조사와 설계 도면을 다시 받아야 합니다. 이어지는 글 <Link to="/cs/gpu/dc-liquid-cooling-building-retrofit">수냉이 건물에 요구하는 것</Link>은 냉각수가 이 바닥과 천장 위로 어떻게 지나가는지를 다룹니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과가 어떻게 될까요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            같은 1,500kg 랙을 통로 1.2m가 아니라 앞뒤 통로 각 2.4m인 방(마주 보는 열과 반씩)에 놓으면 분담 면적 기준 면하중은 얼마가 될까요? (답: 0.6 × (1.2 + 1.2 + 1.2) = 2.16m², 약 694kg/m² = 6.8kPa, 3절)
          </p>
          <p className="leading-7">
            허용 활하중이 7.2kPa인 방에서 이 랙 한 대에 필요한 바닥 면적과, 발자국 0.72m²의 몇 배인지 구해 보세요. (답: 14.7 ÷ 7.2 = 2.04m², 약 2.8배, 4절)
          </p>
          <p className="leading-7">
            이중마루 위에 이 랙을 올리면 발 하나가 받는 힘은 몇 kg이고, 이중마루를 걷으면 무엇이 판정 대상에서 사라질까요? (답: 375kg, 패널 한 장의 점하중 등급, 5절)
          </p>
          <p className="leading-7">
            도면 허용치 5kPa 방에 랙 8대를 놓는다면 약 몇 m²의 바닥이 필요할까요? (답: 8 × 2.94 = 약 23.5m², 1절·4절)
          </p>
        </div>
      </section>
    </>
  );
}
