import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "OMB M-26-15 · Execution of the Migration to Post-Quantum Cryptography(2026-06-24)",
    href: "https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf",
    note: "2026-12-24 PDF 본문 확인. 2030-12-31 위험 완화 목표, 다섯 국면, TLS 1.3 2030-01-02, 계획 제출 120일, 자동 목록과 CBOM, 암호 민첩성, 하이브리드, 지원 못 하는 시스템 교체 우선. 국가안보시스템 제외",
  },
  {
    label: "NIST IR 8547 · Transition to Post-Quantum Cryptography Standards(2026-10 최종)",
    href: "https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf",
    note: "2026-12-24 PDF 본문 확인. 2030년 이후 사용 자제, 2035년 이후 금지, 고가치 시스템의 이른 기한 불변, 2035 목표(NSM-10), 지원 못 하는 시스템 교체 우선, ML-KEM-768 기본 권고",
  },
  {
    label: "NCSC · Timelines for migration to post-quantum cryptography(2025-03-20, 1.0판)",
    href: "https://www.ncsc.gov.uk/guidance/pqc-migration-timelines",
    note: "2026-12-24 확인. 2028 조사·평가·초기 계획, 2031 가장 우선인 전환, 2035 전부. 목록은 정식 자산 대장이 아니어도 됨",
  },
];

/** 본문 대응: 7(immutable) → 8(ask) → 9(sources) → review(prediction-questions). 숫자는 ../pqc-migration-timelines-and-inventory.tsx 머리 주석. */
export default function Limits() {
  return (
    <>
      <section id="immutable" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 바꿀 수 없는 것은 일정에 먼저 올립니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            목록이 나오면 항목마다 두 질문을 합니다. 바꿔야 하는가, 바꿀 수 있는가. 둘째 질문의 답이 아니오인 항목, 곧 현장에서 갱신할 수 없는 부트 롬의 검증 키와 10년 넘게 쓰는 장비가 Y를 가장 길게 만듭니다.
          </p>
          <p className="leading-7">
            M-26-15와 IR 8547은 같은 문장을 적습니다. 양자내성 알고리즘이나 하이브리드를 지원하지 못하는 시스템은 식별해서 교체나 폐기의 우선순위에 올리라는 것입니다. 지원할 수 없는 것을 계속 쓰려면 위험을 감수한다는 결정이 따로 필요해집니다.
          </p>
          <p className="leading-7">
            갱신할 수 없는 서명 키는 앞 절의 계산이 보였듯 출하 시점에 이미 양자내성이어야 합니다. NIST IR 8547은 승인된 양자내성 서명으로 ML-DSA, SLH-DSA 외에 상태를 가진 해시 서명(SP 800-208의 LMS와 HSS)을 들고 있어, 검증기가 작고 서명 횟수가 적은 펌웨어 서명에는 이 선택지도 있습니다.
          </p>
          <p className="leading-7">
            이 선택지의 조건과 함정은 이 글의 범위가 아니므로 이름만 적습니다. 목록 조사가 할 일은 어느 장비의 검증 키가 갱신 불가능한지를 찾아 두는 것까지입니다.
          </p>
        </div>
      </section>

      <section id="ask" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 공급자에게는 여섯 질문을 하고, 점검표 한 장으로 닫습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            외부 공급자의 암호는 내가 설정을 읽을 수 없으므로 질문으로 얻습니다. M-26-15는 제3자와의 조율 계획을 전환 계획에 넣으라고 요구하며, 같은 질문을 모든 공급자에게 같은 열로 받아야 목록 표에 합칠 수 있습니다.
          </p>
        </div>
        <ol className="my-4 space-y-2 pl-5 text-base leading-7">
          <li className="list-decimal">제품이 현재 쓰는 키 교환과 서명 알고리즘은 무엇인가</li>
          <li className="list-decimal">양자내성 또는 하이브리드를 지원하는 버전과 날짜는 언제인가</li>
          <li className="list-decimal">지원되는 알고리즘이 표준 문서의 이름·번호와 일치하는가</li>
          <li className="list-decimal">서명과 키가 커져도 제품의 고정 크기 칸과 한도가 받아들이는가</li>
          <li className="list-decimal">현장에서 검증 키와 인증서를 갱신할 수 있는가, 갱신 불가능하다면 교체 계획은 무엇인가</li>
          <li className="list-decimal">구성 요소 목록(소프트웨어와 암호 자재)을 받을 수 있는가</li>
        </ol>
        <div className={PROSE}>
          <p className="leading-7">
            목록을 내고 일정에 올리는 일을 한 장의 점검표로 닫으면 다음과 같습니다. 각 줄은 앞 절들의 하나에서 나옵니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">확인</th>
                <th className="py-2">어디서 나온 질문인가</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">여섯 층의 목록이 한 표에 모였다</td>
                <td className="py-2">5절, 영국의 조사 기준과 미국의 CBOM</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">항목마다 X와 Y를 적었고 X + Y가 Z 가정보다 긴 것을 표시했다</td>
                <td className="py-2">3절</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">키 교환은 하이브리드로 먼저, 서명은 갱신 가능한지로 가렸다</td>
                <td className="py-2">4절과 앞의 두 글</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">고정 크기 칸의 상한을 적었다</td>
                <td className="py-2">6절</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">갱신할 수 없는 항목의 교체 일정이 있다</td>
                <td className="py-2">7절</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">공급자 질문서가 나갔다</td>
                <td className="py-2">8절</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="sources" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            기한과 인용은 아래 자료를 2026-12-24에 열어 확인한 값이고, X 10년·Y 6년·Z 15년과 펌웨어의 2년·15년, 128바이트·64바이트 칸은 계산을 보이려는 설명용 가정입니다. 어느 것도 실제 시스템이나 예측이 아닙니다.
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
        <ProgressiveDetail
          title="확인하지 못한 것"
          preview="국가안보시스템 지침, 행정명령 원문, 한국과 유럽연합의 일정, 암호 자재 명세서의 제출 기한은 원문을 열지 못했습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              미국 국가안보시스템 지침(CNSA 2.0)은 원문에 접근하지 못했고, 행정명령 14412의 본문과 서명의 2031-12-31 기한 표기는 메모의 국면 설명과 IR 8547의 인용으로만 보았습니다. 암호 자재 명세서의 제출 기한(일수)은 메모에서 찾지 못해 쓰지 않았습니다.
            </p>
            <p className="leading-7">
              한국의 마스터플랜과 국가정보원 지침 초안, 유럽연합의 공동 이행 로드맵, 그 밖의 나라 일정은 이번에 원문을 열지 못했습니다. 민간에 대한 강제가 조달 요건으로 어떻게 오는지도 확인하지 못했습니다. 한 사업자가 이 기한을 근거로 자체 일정을 당겼다는 발표는 옮기지 않았습니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            X가 20년, Y가 5년이고 Z를 20년으로 가정하면 늦었을까요? (답: 25 &gt; 20이라 5년 늦습니다. Y를 0으로 만들어도 X가 Z와 같아 여유가 없습니다, 3절)
          </p>
          <p className="leading-7">
            M-26-15에서 키 설정 전환과 서명 전환은 각각 어느 국면이고 해는 언제인가요? (답: 키 설정은 국면 3(2028~2030), 서명은 국면 4(2031), 2절)
          </p>
          <p className="leading-7">
            NIST IR 8547에서 RSA는 어떻게 되나요? (답: 2030년 이후 사용 자제, 2035년 이후 금지이고 고가치 시스템은 더 이른 기한이 적용됩니다, 2절)
          </p>
          <p className="leading-7">
            서명 칸이 256바이트인 시스템에서 ML-DSA-44 서명 2,420바이트는 얼마나 모자랄까요? (답: 2,420 − 256 = 2,164바이트 초과, 약 9.5배, 6절)
          </p>
          <p className="leading-7">
            14년 쓰는 기기를 지금 설계해 1년 뒤 출하하고 Z를 15년으로 가정하면 검증 키는 언제부터 양자내성이어야 할까요? (답: X + Y = 14 + 1 = 15로 Z와 같아 여유가 없고, 출하 시점에 이미 양자내성이어야 합니다, 4절)
          </p>
        </div>
      </section>
    </>
  );
}
