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
        <h2 className="mb-6 text-2xl font-bold">5. 목록 조사는 설정만 읽어서는 끝나지 않고 여섯 층을 훑어야 합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            미국 지침은 수작업으로는 이 규모의 전환을 감당하기 어렵다고 보고 자동화된 암호 목록을 기초로 삼으라고 합니다. 소프트웨어 구성 분석 같은 도구로 자산을 찾고 그 결과를 한 곳의 암호 자재 명세서(CBOM)에 모아 실시간으로 보라는 것입니다.
          </p>
          <p className="leading-7">
            영국의 지침은 같은 일을 낮은 문턱에서 말합니다. 조사는 정식 자산 대장이 아니어도 되고, 각 시스템의 성격과 버전·패치 수준, 구성 요소 사이의 의존 관계를 기록하는 것에서 시작하면 된다는 것입니다.
          </p>
          <p className="leading-7">
            그림이 보이는 순서는 위에서 아래로 쉽게 읽히는 층에서 어려운 층으로입니다. 프로토콜 설정은 도구가 읽을 수 있고, 하드웨어와 외부 공급자는 사람이 묻고 찾아야 합니다. 어려운 층일수록 Y를 늘리므로 늦게 시작할 수 없습니다.
          </p>
        </div>
        <ShortExplainer spec={CRYPTO_INVENTORY_LAYERS_SHORT} />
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
            표의 마지막 칸이 보여 주듯 층마다 찾는 도구가 다르고, 하나의 도구로 여섯 층이 모두 나오지는 않습니다. 결과를 한 표로 모으는 이유는 같은 질문, 곧 이것을 양자내성으로 바꿀 수 있는가와 언제까지 바꿔야 하는가에 같은 열로 답하기 위해서입니다.
          </p>
        </div>
      </section>

      <section id="agility" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 암호 민첩성은 알고리즘 이름을 코드에서 빼는 것보다 넓은 조건입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            M-26-15는 암호 민첩성을 최소한의 혼란으로 알고리즘을 바꿀 수 있게 하는 구조 원칙으로 정의하고, 알고리즘 이름을 코드에 박지 않는 것만으로는 부족하다고 덧붙입니다. 민첩한 라이브러리, 하향 공격을 막는 설정, 민첩한 키 관리 시스템과 보안 모듈이 함께 필요하다고 적습니다.
          </p>
          <p className="leading-7">
            앞의 두 글의 숫자로 이 조건을 구체화할 수 있습니다. 첫째는 설정으로 알고리즘을 고를 수 있는 것입니다. 둘째는 협상에 새 알고리즘을 끼워 넣을 수 있는 것, 곧 키 교환 그룹 목록에 새 그룹을 더하는 일이 코드 수정 없이 되는 것입니다.
          </p>
          <p className="leading-7">
            셋째는 크기가 고정 칸에 박혀 있지 않은 것입니다. 서명을 64바이트 칸에 담도록 만든 데이터베이스 열이나 프로토콜 필드는 2,420바이트 서명을 받아들이지 못하고, 이런 칸은 코드의 알고리즘 이름보다 찾기 어렵습니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 크기가 박힌 칸이 새 서명을 받을 수 있나"
          question="서명을 128바이트 칸에, 공개키를 64바이트 칸에 저장하도록 만든 시스템은 ML-DSA-44의 서명과 공개키를 담을 수 있나요?"
          scope="칸의 크기 128·64바이트는 설명용 가정입니다. ML-DSA-44의 크기는 RFC 9881의 값(서명 2,420, 공개키 1,312)이고 Ed25519는 64·32바이트입니다."
          steps={[
            {
              label: "기존 서명",
              expression: "64 ≤ 128",
              result: "들어감",
              reason: "Ed25519 서명 64바이트가 128바이트 칸에 담깁니다.",
            },
            {
              label: "새 서명",
              expression: "2,420 − 128",
              result: "2,292바이트 초과",
              reason: "칸의 크기를 그대로 두면 서명이 잘리거나 저장이 거부됩니다.",
            },
            {
              label: "새 공개키",
              expression: "1,312 − 64",
              result: "1,248바이트 초과",
              reason: "공개키 칸도 같은 이유로 맞지 않습니다.",
            },
            {
              label: "필요한 배율",
              expression: "2,420 ÷ 128",
              result: "약 18.9배",
              reason: "칸의 크기를 고치려면 열과 필드, 그것을 읽는 모든 코드를 함께 바꿔야 합니다.",
            },
          ]}
          conclusion="기존 알고리즘에는 충분했던 칸이 새 서명에서는 18.9배 모자라고, 이런 고정 칸은 설정과 달리 목록 조사에서 눈에 띄지 않습니다."
          caveats={["칸의 크기가 가변이거나 넉넉한 시스템은 바로 담을 수 있으므로 목록 조사에서는 칸마다 상한을 적어 둡니다.", "TLS의 key_share 한 값은 65,535바이트까지 담을 수 있어 키 교환 쪽은 이 문제가 덜합니다(앞 글의 3절)."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            넷째는 인증서 갱신의 자동화입니다. 알고리즘이 바뀔 때 수백 개의 인증서를 사람이 갈아 끼워야 하면 Y가 길어지고, 자동 갱신이 되어 있으면 인증 기관이 새 알고리즘을 지원하는 날 설정 한 줄로 따라갈 수 있습니다.
          </p>
          <p className="leading-7">
            다섯째는 하향 방지입니다. 새 알고리즘을 협상에 넣어도 공격자가 옛 알고리즘으로 끌어내릴 수 있으면 의미가 없습니다. M-26-15는 이 점을 짚어 기기가 허용 가능한 알고리즘만 쓰도록 구성할 수 있어야 한다고 적습니다.
          </p>
        </div>
      </section>
    </>
  );
}
