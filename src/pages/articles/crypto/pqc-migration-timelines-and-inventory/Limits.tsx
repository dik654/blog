import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_7, SECTION_8 } from "./viz/sectionHeads.shorts";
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
        <h2 className="mb-6 text-2xl font-bold">7. 현장에서 갱신할 수 없는 장비의 교체 일정을 먼저 잡는다</h2>
        <ShortExplainer spec={SECTION_7} />
        <div className={PROSE}>
          <p className="leading-7">
            각 항목에 두 질문을 던진다. 전환해야 하는가? 현장에서 갱신할 수 있는가? 갱신이 어려운 부트 롬의 검증 키나 10년 넘게 쓰는 장비는 교체에 오래 걸려 전환 기간 Y를 늘릴 수 있다.
          </p>
          <p className="leading-7">
            M-26-15와 NIST IR 8547은 양자내성 방식이나 하이브리드 방식을 지원하지 못하는 시스템을 식별하고 교체 또는 폐기할 우선순위를 정하라고 한다. 계속 사용해야 한다면 위험을 검토하고 그 결정을 따로 기록할 필요가 있다.
          </p>
          <p className="leading-7">
            앞의 기기 예시에서는 출하할 때부터 양자내성 서명을 확인할 수 있어야 한다. NIST IR 8547은 ML-DSA와 SLH-DSA 외에 상태를 관리하는 해시 기반 서명도 제시한다. SP 800-208의 LMS와 HSS 등이 여기에 속한다. 검증기가 작고 서명 횟수가 적은 펌웨어 환경에서 검토할 수 있는 선택지다.
          </p>
          <p className="leading-7">
            여기서는 어떤 방식을 고를지 결정하기 전에 현장에서 검증 키를 바꿀 수 없는 장비가 무엇인지 목록에 표시하는 데까지 다룬다.
          </p>
        </div>
      </section>

      <section id="ask" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 공급자에게 여섯 가지를 묻고 관리 책임자를 적는다</h2>
        <ShortExplainer spec={SECTION_8} />
        <div className={PROSE}>
          <p className="leading-7">
            외부 서비스나 장비의 설정을 직접 볼 수 없으면 공급자에게 묻는다. M-26-15도 전환 계획에 제3자와 조율할 방법을 넣도록 요구한다. 공급자마다 같은 형식으로 답을 받아야 자산 목록에 합치기 쉽다.
          </p>
        </div>
        <ol className="my-4 space-y-2 pl-5 text-base leading-7">
          <li className="list-decimal">제품이 지금 쓰는 키 교환과 서명 알고리즘은 무엇인가?</li>
          <li className="list-decimal">어떤 버전부터 양자내성 또는 하이브리드 방식을 지원하며 출시일은 언제인가?</li>
          <li className="list-decimal">지원하는 알고리즘의 이름과 번호가 표준 문서와 일치하는가?</li>
          <li className="list-decimal">서명과 키가 커져도 제품의 고정 크기 칸과 전송 한도 안에 들어가는가?</li>
          <li className="list-decimal">현장에서 검증 키와 인증서를 갱신할 수 있는가? 어렵다면 교체 계획은 무엇인가?</li>
          <li className="list-decimal">소프트웨어와 암호 자재의 구성 요소 목록을 받을 수 있는가?</li>
        </ol>
        <div className={PROSE}>
          <p className="leading-7">
            답을 받은 뒤에는 제품별로 교체 날짜와 관리 책임자를 기록한다. 첫 질문으로 돌아가 2031년까지 무엇을 누가 바꿀지 말할 수 있는지 아래 점검표로 확인한다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">확인</th>
                <th className="py-2">관련 절과 자료</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">여섯 범주의 자산을 한 표에 모았다</td>
                <td className="py-2">5절, 영국의 조사 기준과 미국의 CBOM</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">항목별로 X와 Y를 기록하고 X + Y가 가정한 Z보다 긴 항목을 표시했다</td>
                <td className="py-2">3절</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">키 교환은 하이브리드 지원 여부를 먼저 확인하고 서명은 갱신 가능 여부로 분류했다</td>
                <td className="py-2">4절과 키 교환·인증서 글</td>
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
                <td className="py-2 pr-3">공급자에게 질문서를 보내고 관리 책임자를 정했다</td>
                <td className="py-2">8절</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="sources" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 지침에서 확인한 기한과 예시의 가정</h2>
        <div className={PROSE}>
          <p className="leading-7">
            기한과 인용은 2026-12-24에 아래 자료에서 확인했다. X 10년·Y 6년·Z 15년과 펌웨어의 2년·15년, 서명과 공개키에 배정한 128바이트·64바이트는 설명을 위한 가정이다. 실제 회사의 자료나 미래를 예측한 수치는 따로 제시하지 않는다.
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
          preview="국가안보시스템 지침과 행정명령 원문, 한국과 유럽연합의 일정, 암호 자재 명세서의 제출 기한은 확인하지 못했다."
        >
          <div className={PROSE}>
            <p className="leading-7">
            미국 국가안보시스템 지침(CNSA 2.0)과 행정명령 14412의 원문은 확인하지 못했다. M-26-15는 서명 전환 단계를 2031년으로 제시한다. 미 연방 고가치 자산과 고영향 시스템에 해당하는 2031-12-31 기한은 NIST IR 8547에 명시돼 있다. 메모에서 전환 계획 제출 기한은 확인했지만 암호 자재 명세서 자체의 제출 일수는 찾지 못했다.
          </p>
            <p className="leading-7">
            한국의 마스터플랜과 국가정보원 지침 초안, 유럽연합의 공동 이행 로드맵, 다른 나라 일정은 원문을 확인하지 못했다. 민간에 적용될 조달 요건도 확인하지 못했다. 한 사업자가 이 기한을 근거로 자체 일정을 앞당겼다는 발표는 인용하지 않았다.
          </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 기간이나 저장 공간을 바꾸면 판단은 어떻게 달라질까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            X가 20년, Y가 5년, Z가 20년이라면 여유가 있을까? 3절처럼 합하면 25 &gt; 20이므로 5년 모자란다. Y를 0으로 줄여도 X와 Z가 같아 여유가 없다.
          </p>
          <p className="leading-7">
            M-26-15에서 키 설정과 서명은 각각 언제 전환할까? 2절의 표에서 우선 대상 키 설정은 3단계(2028~2030), 서명은 4단계(2031)에 해당한다.
          </p>
          <p className="leading-7">
            NIST IR 8547에서 RSA 사용 시기는 어떻게 정할까? 2절에 나온 적용 범위에서는 2030년 이후 사용 자제, 2035년 이후 사용 금지다. 고가치 자산과 고영향 시스템의 기한은 더 이르다.
          </p>
          <p className="leading-7">
            서명 칸이 256바이트라면 ML-DSA-44의 서명 2,420바이트를 담을 공간이 얼마나 부족할까? 6절의 방식으로 계산하면 2,420 − 256 = 2,164바이트가 더 필요하다. 서명 길이는 칸의 약 9.5배다.
          </p>
          <p className="leading-7">
            지금 설계해 1년 뒤 출하하고 14년 쓰는 기기에서 Z가 15년이라면 어떨까? 4절처럼 현장 갱신이 불가능하다고 가정하면 X + Y = 14 + 1 = 15로 Z와 같아 여유가 없다. 이 예에서는 출하할 때부터 양자내성 서명을 검증할 수 있게 준비한다.
          </p>
        </div>
      </section>
    </>
  );
}
