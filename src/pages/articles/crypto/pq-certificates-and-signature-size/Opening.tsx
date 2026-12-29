import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_1, SECTION_2 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(count). 숫자는 ../pq-certificates-and-signature-size.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 키 교환을 바꾼 뒤에도 서버 인증서는 그대로일 수 있다</h2>
        <ShortExplainer spec={SECTION_1} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            한 사이트가 서버에 하이브리드 키 교환을 켰다고 가정하자. 점검표에는 &ldquo;서버 인증서도 양자내성 서명으로 바꿨는가?&rdquo;라는 질문이 남는다. 접속 기록을 보니 인증서는 여전히 예전 방식이다.
          </p>
          <p className="leading-7">
            키 교환은 클라이언트와 서버가 같은 방식을 지원하면 바꿀 수 있다. 이 예에서 양쪽이 보내는 값은 각각 1,000바이트대다. 인증서를 바꾸려면 발급 기관과 브라우저도 새 서명을 지원해야 한다. ML-DSA-44 서명은 하나에 2,420바이트이고, 이번 접속에는 이런 서명이 다섯 개 들어간다.
          </p>
          <p className="leading-7">
            이 사이트가 한 번 연결할 때 보내는 서명과 공개키를 세면 14,724바이트가 나온다. 이 수치를 첫 전송 한도와 비교한 다음, 인증서 구조에 따라 전송량이 어떻게 달라지는지 살펴본다. 문서의 상태는 2026년 12월을 기준으로 삼는다.
          </p>
          <p className="leading-7">
            관련 글에서 <Link to="/cs/crypto/post-quantum-signatures">양자내성 서명</Link>과 <Link to="/cs/crypto/hybrid-key-exchange-tls-ssh">하이브리드 키 교환</Link>을 각각 다룬다. 알고리즘별 크기는 <Link to="/cs/crypto/pqc-standards-map-and-families">양자내성암호 지도</Link>에서 비교할 수 있다.
          </p>
        </div>
        <ContentBoundary article="pq-certificates-and-signature-size" />
      </section>

      <section id="count" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 서명 5개와 공개키 2개를 세면 14,724바이트다</h2>
        <ShortExplainer spec={SECTION_2} />
        <div className={PROSE}>
          <p className="leading-7">
            웹사이트에 처음 접속할 때 서버가 인증서 두 장을 보낸다고 하자. 한 장은 사이트의 인증서인 리프 인증서다. 다른 한 장은 리프에 서명한 중간 인증 기관의 인증서다. 클라이언트에는 최상위 기관의 루트 인증서가 이미 있어 서버가 보내지 않는다.
          </p>
          <p className="leading-7">
            여기에 투명성 로그 두 곳이 인증서를 기록하겠다고 서명한 약속인 SCT를 하나씩 붙인다. 서버도 해당 개인키를 갖고 있음을 보이는 서명(CertificateVerify)을 하나 보낸다. 두 인증서 안의 서명까지 합하면 이 구성에는 서명 5개와 공개키 2개가 들어간다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">실리는 것</th>
                <th className="py-2 pr-3">서명</th>
                <th className="py-2">공개키</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">리프 인증서(중간 인증 기관이 서명)</td>
                <td className="py-2 pr-3">1</td>
                <td className="py-2">1(서버 키)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">중간 인증서(루트가 서명)</td>
                <td className="py-2 pr-3">1</td>
                <td className="py-2">1(중간 키)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">투명성 로그 증거 둘</td>
                <td className="py-2 pr-3">2</td>
                <td className="py-2">0</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">핸드셰이크 서명</td>
                <td className="py-2 pr-3">1</td>
                <td className="py-2">0(리프 키로 검증)</td>
              </tr>
              <tr className="border-b font-semibold">
                <td className="py-2 pr-3">합계</td>
                <td className="py-2 pr-3">5</td>
                <td className="py-2">2</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            X.509 인증서의 ML-DSA 형식을 정한 RFC 9881(2025-10, 표준 트랙)의 표 2에서 공개키와 서명 길이를 차례로 읽는다. ML-DSA-44는 1,312바이트와 2,420바이트다. ML-DSA-65는 1,952바이트와 3,309바이트이고 ML-DSA-87은 2,592바이트와 4,627바이트다.
          </p>
          <p className="leading-7">
            RFC 8032에 따르면 Ed25519의 공개키는 32바이트, 서명은 64바이트다. 이 서명 다섯 개는 320바이트여서 일반적인 패킷 하나에 들어간다. 인증서에 쓰는 ECDSA도 선택한 곡선과 표현 방식에 따라 서명 크기가 이와 비슷할 수 있다.
          </p>
          <p className="leading-7">
            아래 합계는 같은 방식으로 만든 서명과 공개키만 센 하한이다. 실제 전송량에는 인증서에 적은 이름과 확장 정보, 메시지 포장에 드는 바이트가 더해진다.
          </p>
        </div>
        <CalculationWalkthrough
          title="서명 5개와 공개키 2개의 크기"
          question="같은 구성에 Ed25519, ML-DSA-44, ML-DSA-65를 쓰면 합계는 각각 몇 바이트일까?"
          scope="서명 5개와 공개키 2개의 원시 크기는 RFC 9881과 RFC 8032를 따른다. 인증서 이름과 확장, ASN.1 포장, TLS 헤더는 제외한다."
          steps={[
            {
              label: "Ed25519",
              expression: "5 × 64 + 2 × 32",
              result: "384바이트",
              reason: "서명 320바이트와 공개키 64바이트이다.",
            },
            {
              label: "ML-DSA-44",
              expression: "5 × 2,420 + 2 × 1,312",
              result: "14,724바이트",
              reason: "서명 12,100바이트와 공개키 2,624바이트이다.",
            },
            {
              label: "ML-DSA-65",
              expression: "5 × 3,309 + 2 × 1,952",
              result: "20,449바이트",
              reason: "서명 16,545바이트와 공개키 3,904바이트이다.",
            },
            {
              label: "배율",
              expression: "14,724 ÷ 384",
              result: "약 38.3배",
              reason: "ML-DSA-44와 Ed25519를 비교한 배율이다. 키 교환의 두 공개값을 합친 크기는 X25519에서 X25519MLKEM768로 바꾸면 36.5배가 된다. 배율은 비슷해도 인증에 쓰는 바이트 수가 훨씬 많다.",
            },
          ]}
          conclusion="서명과 공개키의 합이 384바이트에서 14,724바이트로 늘어난다. ML-DSA-65를 쓰면 2만 바이트를 넘는다."
          caveats={["RFC 10024에 나온 키 교환 값은 각각 1,216바이트와 1,120바이트다. 14,724바이트는 이 둘을 합한 크기의 약 6.3배다.", "투명성 로그의 서명이나 중간 인증서를 빼면 개수와 합계도 달라진다."]}
        />
      </section>
    </>
  );
}
