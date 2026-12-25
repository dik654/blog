import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "NVIDIA, 800 VDC Architecture Will Power the Next Generation of AI Factories (2025-05-20)",
    href: "https://developer.nvidia.com/blog/nvidia-800-v-hvdc-architecture-will-power-the-next-generation-of-ai-factories/",
    note: "랙 200kW 부근의 한계, 64U, 구리 200kg, 구리 45%·전송 85%·효율 5% 주장, 800V 옆 랙, 2027년. 공급자 글이고 요약 모델을 거쳐 읽음",
  },
  {
    label: "Google Cloud, Enabling 1 MW IT racks and liquid cooling at OCP EMEA Summit (2025)",
    href: "https://cloud.google.com/blog/topics/systems/enabling-1-mw-it-racks-and-liquid-cooling-at-ocp-emea-summit",
    note: "48V에서 ±400V로, 100kW에서 1MW, 500kW 초과 전망, 옆 랙과 종단 효율 약 3%, 전기차 공급망. 공급자 발표",
  },
  {
    label: "Microsoft Azure, Accelerating industry-wide innovations in datacenter infrastructure and security (2024-10-15)",
    href: "https://azure.microsoft.com/en-us/blog/accelerating-industry-wide-innovations-in-datacenter-infrastructure-and-security/",
    note: "Mt Diablo 분리형 400V 직류 전원 장치, 수백 kW에서 1MW, 가속기 15~35% 추가. 공급자 발표이며 기준·조건 없음",
  },
  {
    label: "NVIDIA, How New GB300 NVL72 Features Provide Steady Power for AI (2025-07-28)",
    href: "https://developer.nvidia.com/blog/how-new-gb300-nvl72-features-provide-steady-power-for-ai/",
    note: "전력 상한 단계 상승, 전해 커패시터, 번 모드, GPU당 65J, 계통 피크 최대 30% 감소(단일 랙 비교). 공급자 글",
  },
  {
    label: "NVIDIA, DGX GB200 사용자 가이드 · 하드웨어",
    href: "https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html",
    note: "랙 약 120kW, 전력 선반 8개(N+N), 개당 입력 33kW, 출력 50~51V 직류",
  },
  {
    label: "Open Compute Project, Open Rack 사양·설계 목록",
    href: "https://www.opencompute.org/wiki/Open_Rack/SpecsAndDesigns",
    note: "Mt Diablo 분리형 전력 랙 사양 V1.0.0, ±400V→50V 18kW PSU, HVDC-LVDC 100kW·160kW 전력 선반, BBU 선반·모듈 사양의 제목만 확인(본문은 읽지 않음)",
  },
];

/** 본문 대응: 6(sources) → review(prediction-questions). 질문은 공유 숫자(20,000A, 1,250A, 256, 65J, 4,680J)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-26 전후에 열어서 확인한 것입니다. 1MW, 모선 저항 0.1mΩ, 1Hz ±10kW는 설명을 위해 구성한 가정이고, 전류와 발열과 단면 비는 이 글에서 다시 계산했습니다. Uptime 2026 설문의 28%(4~5kW)와 24%(30kW 이상)는 앞선 조사에서 PDF 본문을 직접 읽은 값이고 이번에는 다시 열지 않았습니다.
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
            쓰지 않은 것도 있습니다. Kyber의 랙당 600kW 같은 숫자는 엔비디아 글에서 확인하지 못했고, Vera Rubin NVL72의 랙 전력, 직류 고전압의 사고 차단 방식, 국내 안전 기준, 슈퍼캐패시터 선반의 공급자 수치는 열어 본 범위에 없었습니다. OCP 사양 본문도 읽지 못했습니다.
          </p>
          <p className="leading-7">
            건물 전체의 전기 경로는 <Link to="/cs/gpu/dc-power-intake-path">데이터센터 전기 인입 경로</Link>에, 수냉 쪽 건물 요구는 <Link to="/cs/gpu/dc-liquid-cooling-building-retrofit">수냉은 건물에 무엇을 요구하나</Link>에 있습니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 조건을 바꾸면 결과가 어떻게 될까요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            같은 1MW를 400V로 보내면 전류와, 모선 저항 0.1mΩ(가정)에서의 발열은 얼마일까요? (답: 2,500A, 2,500² × 0.0001 = 625W, 3절)
          </p>
          <p className="leading-7">
            전압이 50V에서 800V로 16배가 될 때 전류와 발열이 각각 몇 분의 1이 되는지, 그 까닭은 무엇일까요? (답: 전류 16분의 1, 발열은 전류의 제곱이라 256분의 1, 2~3절)
          </p>
          <p className="leading-7">
            "800V면 구리 45% 절감"이라는 말을 읽을 때 무엇을 먼저 확인해야 할까요? (답: 누가 한 말인지, 비교 대상이 교류 415V인지 54V 직류인지, 조건이 적혀 있는지, 7절)
          </p>
          <p className="leading-7">
            GPU당 65J, 72개면 총 얼마이고, ±10kW 출렁임이 1Hz로 이어질 때 이 저장은 반주기에 필요한 에너지의 어느 정도일까요? (답: 4,680J, 필요한 5,000J의 약 94%, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
