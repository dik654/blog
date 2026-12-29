import { SECTION_6 } from "./viz/sectionHeads.shorts";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CRYPTO_INVENTORY_LAYERS_SHORT } from "./viz/migration.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 5(layers) → 6(agility). 숫자는 ../pqc-migration-timelines-and-inventory.tsx 머리 주석. */
export default function Inventory() {
  return (
    <>
      <section id="layers" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 설정부터 외부 공급자까지 여섯 범주를 한 표에 모은다</h2>
        <ShortExplainer spec={CRYPTO_INVENTORY_LAYERS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            미국 예산관리국 지침은 암호 자산을 자동으로 조사하라고 권한다. 소프트웨어 구성 분석 도구 등으로 자산을 찾고 한곳에서 최신 상태를 확인하도록 암호 자재 명세서(CBOM)에 모은다. 수많은 제품과 버전을 사람이 일일이 추적하기 어렵기 때문이다.
          </p>
          <p className="leading-7">
            영국 지침에 따르면 처음부터 정식 자산 대장을 갖출 필요는 없다. 먼저 시스템별로 하는 일과 버전, 패치 수준, 어떤 구성 요소에 의존하는지 적는다.
          </p>
          <p className="leading-7">
            프로토콜 설정은 도구로 수집하기 쉽다. 반면 장비 안에 들어 있는 키는 제조사에 물어야 할 수 있다. 답을 받는 데 오래 걸릴수록 전환 기간 Y가 길어지므로 공급자에게 요청할 자료를 일찍 추린다.
          </p>
        </div>

        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">층</th>
                <th className="py-2 pr-3">기록할 것</th>
                <th className="py-2">찾는 방법</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">프로토콜 설정</td>
                <td className="py-2 pr-3">TLS·SSH·IPsec의 키 교환 그룹, 서명 알고리즘, 최소 버전</td>
                <td className="py-2">설정 파일 수집, 접속 시험</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">인증서와 키</td>
                <td className="py-2 pr-3">사슬의 서명 알고리즘, 발급 기관, 만료일, 갱신 자동화 여부</td>
                <td className="py-2">인증서 스캔, 투명성 로그 조회</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">라이브러리와 런타임</td>
                <td className="py-2 pr-3">암호 라이브러리와 언어 런타임의 버전, 지원 알고리즘</td>
                <td className="py-2">소프트웨어 구성 분석, 배포 목록</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">하드웨어</td>
                <td className="py-2 pr-3">보안 모듈, 스마트카드, 부트 롬 검증 키, 수명, 갱신 가능 여부</td>
                <td className="py-2">자산 대장, 제조사 문의</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">저장 데이터</td>
                <td className="py-2 pr-3">백업과 저장소 암호화의 키 감싸기, 보관 기간</td>
                <td className="py-2">키 관리 시스템 목록</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">외부 공급자</td>
                <td className="py-2 pr-3">서비스와 장비가 쓰는 알고리즘, 전환 계획</td>
                <td className="py-2">질문서(8절)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 오른쪽 열을 보면 범주마다 조사 방법이 다르다. 결과는 하나의 표에 모으고, 각 항목에 양자내성 방식으로 바꿀 수 있는지와 언제까지 바꿔야 하는지를 적는다.
          </p>
        </div>
      </section>

      <section id="agility" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 알고리즘을 바꿀 때는 저장 공간과 갱신 절차도 살핀다</h2>
        <ShortExplainer spec={SECTION_6} />
        <div className={PROSE}>
          <p className="leading-7">
            M-26-15가 말하는 암호 민첩성은 서비스를 거의 중단하지 않고도 알고리즘을 바꿀 수 있는 능력이다. 코드에서 알고리즘 이름을 지우는 것만으로는 부족하다. 라이브러리와 키 관리 시스템, 보안 모듈도 변경을 지원해야 한다. 사용할 수 있는 방식을 설정으로 제한하는 기능도 필요하다.
          </p>
          <p className="leading-7">
            우리 회사의 제품을 다섯 가지 기준으로 확인해 보자. 첫째, 설정에서 알고리즘을 고를 수 있는가? 둘째, 코드를 고치지 않고도 접속할 때 양쪽이 협의할 키 교환 그룹을 새로 추가할 수 있는가?
          </p>
          <p className="leading-7">
            셋째, 서명과 키가 커져도 저장하고 읽을 수 있는가? 서명에 64바이트만 배정한 데이터베이스 열이나 통신 필드에는 2,420바이트짜리 서명이 들어가지 않는다. 이런 제한은 설정에 드러나지 않아 별도 조사가 필요하다.
          </p>
        </div>
        <CalculationWalkthrough
          title="서명과 공개키를 저장할 공간"
          question="서명에 128바이트, 공개키에 64바이트를 배정한 시스템에 ML-DSA-44의 서명과 공개키를 담을 수 있을까?"
          scope="두 칸의 크기 128·64바이트는 설명용 가정이다. RFC 9881의 ML-DSA-44는 서명 2,420바이트와 공개키 1,312바이트를 쓴다. Ed25519는 각각 64·32바이트다."
          steps={[
            {
              label: "기존 서명",
              expression: "64 ≤ 128",
              result: "들어감",
              reason: "Ed25519 서명 64바이트가 128바이트 칸에 들어간다.",
            },
            {
              label: "새 서명",
              expression: "2,420 − 128",
              result: "2,292바이트 초과",
              reason: "칸을 그대로 두면 서명이 잘리거나 저장 요청이 거절될 수 있다.",
            },
            {
              label: "새 공개키",
              expression: "1,312 − 64",
              result: "1,248바이트 초과",
              reason: "공개키도 기존 칸에 다 들어가지 않는다.",
            },
            {
              label: "필요한 배율",
              expression: "2,420 ÷ 128",
              result: "약 18.9배",
              reason: "데이터베이스 열과 통신 필드의 크기를 바꿀 때 해당 값을 읽는 코드도 함께 고쳐야 한다.",
            },
          ]}
          conclusion="새 서명은 기존 저장 칸의 약 18.9배다. 설정에 표시되지 않는 고정 크기 칸도 목록에 올린다."
          caveats={["크기를 늘릴 수 있거나 이미 넉넉한 칸은 바로 쓸 수 있다. 목록에 각 칸의 상한을 적는다.", "TLS 1.3 key_share의 key_exchange 필드는 길이 표기로 최대 65,535바이트를 나타낸다. 실제 상한에는 바깥 메시지 길이도 영향을 준다(키 교환 글 3절)."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            넷째, 인증서 갱신을 자동화했는가? 수백 개의 인증서를 사람이 직접 바꿔야 하면 Y가 길어진다. 자동화해 두면 인증 기관과 제품이 새 알고리즘을 지원할 때 갱신 작업을 한꺼번에 진행할 수 있다.
          </p>
          <p className="leading-7">
            다섯째, 허용한 방식만 사용할 수 있도록 설정하는가? M-26-15는 승인하지 않은 이전 방식으로 되돌아가지 않도록 기기에서 사용할 수 있는 알고리즘을 제한해야 한다고 설명한다.
          </p>
        </div>
      </section>
    </>
  );
}
