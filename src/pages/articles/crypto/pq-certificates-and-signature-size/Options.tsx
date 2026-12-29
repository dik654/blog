import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_5, SECTION_7 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import MerkleProofViz from "./viz/MerkleProofViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 5(options) → 6(mtc) → 7(elsewhere). 숫자는 ../pq-certificates-and-signature-size.tsx 머리 주석. */
export default function Options() {
  return (
    <>
      <section id="options" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 큰 서명을 수용하거나 도입을 기다리거나 구조를 바꾼다</h2>
        <ShortExplainer spec={SECTION_5} />
        <div className={PROSE}>
          <p className="leading-7">
            첫째, 사설 인증 기관과 내부망 서버처럼 양쪽 소프트웨어를 함께 갱신할 수 있는 곳에서 ML-DSA를 시범 적용한다. 서비스끼리 서로를 인증하는 상호 TLS도 한 예다. 이때는 14,724바이트에 나머지 메시지까지 더한 크기를 감당할 수 있는지 확인한다.
          </p>
          <p className="leading-7">
            TLS의 ML-DSA 사용 규격(draft-ietf-tls-mldsa)은 2026-09-11자 06판이 RFC 편집 대기열에 있다. 정보 제공용으로 발행할 예정이다. X.509의 RFC 9881은 표준 트랙에 있다. 사설 환경에서는 두 문서와 실제 제품의 지원 범위를 함께 살핀다.
          </p>
          <p className="leading-7">
            둘째, 더 작은 서명을 쓸 수 있을 때까지 기다린다. 다만 인증 기관과 브라우저의 계획은 몇 해에 걸쳐 있고 표준이 나온 뒤에도 구현과 인증에 시간이 든다. 그동안 기존 서명에 계속 의존해야 하므로 필요한 시점에 전환을 마치지 못할 수 있다.
          </p>
          <p className="leading-7">
            셋째, 인증서의 구조를 바꾼다. 처음 예에서 서명이 다섯 개인 이유는 인증서와 투명성 로그가 저마다 서명을 덧붙이기 때문이다. 이 중 여러 서명을 해시 경로 하나로 대체하자는 제안이 있다.
          </p>
          <p className="leading-7">
            두 종류의 서명을 함께 쓰는 선택도 있다. RFC 10073(2026-11, 표준 트랙)은 ML-DSA와 RSA·ECDSA·Ed25519·Ed448 중 하나를 함께 쓰는 합성 서명을 정한다. 두 방식으로 함께 확인할 수 있고 전송량에는 양쪽 서명 길이가 모두 들어간다.
          </p>
        </div>
      </section>

      <section id="mtc" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 인증서가 2의 20제곱 개면 포함 증명에 해시 20개가 든다</h2>
        <MerkleProofViz />
        <div className={PROSE}>
          <p className="leading-7">
            이 제안의 이름은 Merkle Tree Certificates(draft-ietf-plants-merkle-tree-certs)다. 2026-12-02자 09판은 작업 그룹에서 최종 검토 중인 초안이다. 인증 기관은 발급한 인증서를 나무 모양으로 정리해 공개한다. 사이트는 자신의 인증서가 그 기록 안에 있다는 포함 증명을 보낸다.
          </p>
          <p className="leading-7">
            나무 맨 아래의 잎 하나가 인증서 한 장이다. 자식 두 개의 해시를 순서대로 이어 다시 해시하면 부모의 값이 나온다. 이렇게 맨 위까지 올라가면 루트가 하나 남는다. 신뢰할 수 있는 루트를 아는 클라이언트는 각 단계에서 짝이 되는 해시만 받아도 포함 여부를 확인할 수 있다.
          </p>
          <p className="leading-7">
            잎이 8개인 나무에서 0부터 번호를 매기자. 5번 잎의 짝은 먼저 4번 잎이고, 위로 올라가면 6·7번 묶음과 0~3번 묶음이 차례로 짝이 된다. 5번에서 시작해 각 단계의 왼쪽과 오른쪽 순서를 지키며 계산한 값이 루트와 같아야 한다. 필요한 해시는 나무 높이인 log₂ 8 = 3개다.
          </p>
        </div>

        <CalculationWalkthrough
          title="포함 증명에 드는 바이트 수"
          question="나무에 인증서가 2의 20제곱 개(약 105만 개) 들어 있다면 포함 증명은 몇 바이트일까? ML-DSA-44 서명 하나와 비교해 보자."
          scope="초안에 따르면 잎이 n개인 나무의 포함 증명에는 해시가 최대 ceil(log₂ n)개 들어간다. 나무 크기와 해시 한 개의 길이 32바이트(SHA-256 기준)는 설명을 위한 가정이다."
          steps={[
            {
              label: "증명의 해시 개수",
              expression: "ceil(log₂ 1,048,576)",
              result: "20개",
              reason: "잎의 수가 두 배가 될 때마다 한 단계씩 높아지는 나무다. 단계마다 해시가 하나씩 늘어난다.",
            },
            {
              label: "증명의 크기",
              expression: "20 × 32",
              result: "640바이트",
              reason: "해시 20개를 이어 붙인 길이다.",
            },
            {
              label: "ML-DSA-44 서명 하나",
              expression: "고정",
              result: "2,420바이트",
              reason: "서명 하나만으로 증명 크기의 3배를 넘는다.",
            },
            {
              label: "초안이 꼽은 세 서명",
              expression: "3 × 2,420",
              result: "7,260바이트",
              reason: "초안 서론에서 로그 서명 둘과 리프 서명 하나를 ML-DSA-44로 보낼 때의 합계다. ML-DSA-65라면 9,927바이트다.",
            },
          ]}
          conclusion="이 예에서 잎은 100만 개가 넘지만 포함 증명은 640바이트다. 서명 세 개의 합계 7,260바이트는 그 11배가 넘는다."
          caveats={["나무의 높이가 한 단계 늘 때 증명에는 해시가 한 개 더 든다.", "초안에서 실제 인증서 크기를 추정한 절은 확인하지 못했다. 여기서 640바이트는 해시 길이만 더한 값이다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            초안에는 독립형과 기준점 상대형이 있다. 독립형에는 포함 증명과 함께 인증 기관과 공동 서명자의 서명을 싣는다. 기준점 상대형에서는 클라이언트가 미리 받은 나무의 일부를 기준점으로 삼는다. 이때는 기준점까지의 포함 증명만 싣고 인증서 자체의 서명을 생략한다.
          </p>
          <p className="leading-7">
            초안의 초록은 서명을 생략하는 방식을 선택 사항으로 둔다. 클라이언트가 최신 기준점을 유지할 수 있어야 하기 때문이다. 기준점을 갖고 있지 않다면 서명을 담은 독립형이 필요하다.
          </p>
          <p className="leading-7">
            09판은 여전히 초안이다. 브라우저와 인증 기관이 이 방식을 언제 도입할지는 확인하지 못했다. 여기서는 구조에 따라 전송량이 얼마나 달라질 수 있는지 비교하는 데 쓴다.
          </p>
        </div>
      </section>

      <section id="elsewhere" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. DNS 응답과 토큰, 펌웨어도 서명 길이를 따져야 한다</h2>
        <ShortExplainer spec={SECTION_7} />
        <div className={PROSE}>
          <p className="leading-7">
            DNSSEC에서는 DNS 응답에 서명을 실어 보낸다. MTU가 1,500바이트라면 서명 하나가 2,420바이트일 때 그 서명만으로도 UDP 패킷 한 개의 크기를 넘는다. 환경에 따라 조각화가 일어나거나 TCP로 다시 요청해야 할 수 있다.
          </p>
          <p className="leading-7">
            HTTP 헤더에 서명한 토큰을 실을 때도 크기가 달라진다. 패딩을 쓰는 Base64는 3바이트를 4글자로 적으므로 2,420바이트는 4 × ceil(2,420 ÷ 3) = 3,228글자가 된다. 약 4/3배로 늘어나는 셈이다. 패딩을 뺀 표현은 길이가 달라진다. 서버와 중간 장비마다 헤더 상한을 확인해야 한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="패딩을 포함한 Base64 길이"
          question="서명 2,420바이트를 Base64로 적으면 왜 3,228글자가 될까?"
          scope="서명 한 개만 계산한다. RFC 4648의 Base64를 따르고 마지막 묶음의 빈자리는 패딩으로 채운다."
          steps={[
            {
              label: "완전한 묶음",
              expression: "2,420 = 806 × 3 + 2",
              result: "806묶음과 2바이트",
              reason: "3바이트씩 묶으면 마지막에 2바이트가 남는다.",
            },
            {
              label: "마지막 묶음",
              expression: "806 + 1",
              result: "807묶음",
              reason: "남은 2바이트도 한 묶음으로 센다. 마지막 글자 자리에 패딩 기호를 쓴다.",
            },
            {
              label: "문자 수",
              expression: "807 × 4",
              result: "3,228글자",
              reason: "패딩을 포함하면 모든 묶음의 길이가 4글자다.",
            },
          ]}
          conclusion="서명 하나만 적어도 헤더에서 3,228글자를 차지한다."
          caveats={["패딩을 생략하는 형식은 길이가 다르다.", "토큰의 나머지 부분과 헤더 이름은 별도로 더해야 한다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            부트 롬이나 펌웨어의 검증 키를 현장에서 갱신할 수 없다면 기기를 설계할 때부터 교체 계획이 필요하다. 서명 횟수가 적고 검증기가 작아야 하는 환경에서는 상태를 관리하는 해시 기반 서명도 검토 대상이다. 자산을 조사할 때는 이런 장치부터 목록에 올린다.
          </p>
          <p className="leading-7">
            블록체인에서는 서명이 커지면 블록 안에서 차지하는 공간도 커진다. <Link to="/cs/blockchain/pq-account">양자내성 계정 글</Link>은 ERC-4337 계정의 ML-DSA-44 서명 검증을 다룬다. 서명이 수십 배 커질 때는 여러 서명을 묶거나 별도 증명으로 전송량을 줄이는 방안도 검토한다.
          </p>
        </div>
      </section>
    </>
  );
}
