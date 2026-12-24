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
        <h2 className="mb-6 text-2xl font-bold">1. 키 교환은 켰는데 인증서는 그대로인 서버가 아직 대부분입니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            앞 글처럼 서버에 하이브리드 키 교환을 켰다고 합시다. 보안 점검표의 다음 줄은 인증서도 양자내성으로 바꿨느냐는 질문인데, 답은 대개 아직이고 이유도 단순한 게으름이 아닙니다(설명용 가정 사례입니다).
          </p>
          <p className="leading-7">
            키 교환은 클라이언트와 서버 둘이 합의하면 바꿀 수 있고 값의 크기도 1,000바이트대에서 끝납니다. 인증은 서명이 얼마나 크고 누가 그것을 믿는지에 걸려 있어서, 서명 하나가 2,420바이트이고 한 번의 핸드셰이크에 서명이 다섯 개나 실립니다.
          </p>
          <p className="leading-7">
            이 글은 그 다섯 개를 세는 것에서 시작해 합계가 14,724바이트가 되는 계산, 그것이 패킷과 첫 전송량에 부딪히는 지점, 인증서의 구조를 바꾸는 방법과 표준 번호를 2026년 12월 기준으로 정리합니다.
          </p>
          <p className="leading-7">
            ML-DSA가 서명하는 원리는 <Link to="/cs/crypto/post-quantum-signatures">양자내성 서명 글</Link>이, 키 교환 쪽 전환은 <Link to="/cs/crypto/hybrid-key-exchange-tls-ssh">하이브리드 키 교환 글</Link>이 맡습니다. 어떤 알고리즘이 어떤 크기를 갖는지의 지도는 같은 묶음의 <Link to="/cs/crypto/pqc-standards-map-and-families">양자내성암호 지도 글</Link>에 있습니다.
          </p>
        </div>
        <ContentBoundary article="pq-certificates-and-signature-size" />
      </section>

      <section id="count" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 한 번의 방문에는 서명 5개와 공개키 2개가 실립니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            웹사이트에 처음 접속하면 서버는 자기 인증서 사슬을 보냅니다. 사슬은 서버 자신의 인증서(리프)와 그것에 서명한 중간 인증 기관의 인증서로 이루어지고, 맨 위 루트는 클라이언트가 이미 갖고 있어 보내지 않습니다.
          </p>
          <p className="leading-7">
            여기에 인증서가 공개 투명성 로그에 기록됐다는 증거(SCT)가 보통 둘 붙고, 마지막으로 서버가 자기 개인키를 가졌다는 것을 보이는 핸드셰이크 서명(CertificateVerify)이 하나 있습니다. 합치면 일반적인 구성에서 서명 5개와 공개키 2개입니다(구성은 흔한 경우를 가정한 것입니다).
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
            크기는 표준 문서에 있습니다. X.509에서 ML-DSA를 쓰는 방법을 정한 RFC 9881(2025-10, 표준 트랙)의 표에 따르면 ML-DSA-44는 공개키 1,312바이트에 서명 2,420바이트, ML-DSA-65는 1,952와 3,309바이트, ML-DSA-87은 2,592와 4,627바이트입니다.
          </p>
          <p className="leading-7">
            기존 알고리즘과 견주면 차이가 드러납니다. Ed25519는 공개키 32바이트에 서명 64바이트(RFC 8032)이고, 인증서 사슬 안에서 흔히 쓰는 ECDSA도 비슷한 크기라 지금까지는 서명 다섯 개가 한 패킷에 쉽게 들어갔습니다.
          </p>
          <p className="leading-7">
            이 구성은 인증서 확장 같은 나머지 바이트를 세지 않은 값입니다. 그래서 아래 계산은 서명과 공개키만 센 하한이고, 실제 사슬은 이름과 확장이 더해져 이보다 더 큽니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 서명 5개와 공개키 2개의 바이트"
          question="같은 구성을 기존 알고리즘과 ML-DSA-44, ML-DSA-65로 만들면 서명과 공개키의 합은 각각 몇 바이트인가요?"
          scope="서명 5개와 공개키 2개만 셉니다. 인증서의 이름·확장·ASN.1 포장, TLS 헤더는 세지 않습니다. 크기는 RFC 9881과 Ed25519의 원시 크기입니다."
          steps={[
            {
              label: "Ed25519",
              expression: "5 × 64 + 2 × 32",
              result: "384바이트",
              reason: "서명 320바이트와 공개키 64바이트입니다.",
            },
            {
              label: "ML-DSA-44",
              expression: "5 × 2,420 + 2 × 1,312",
              result: "14,724바이트",
              reason: "서명 12,100바이트와 공개키 2,624바이트입니다.",
            },
            {
              label: "ML-DSA-65",
              expression: "5 × 3,309 + 2 × 1,952",
              result: "20,449바이트",
              reason: "서명 16,545바이트와 공개키 3,904바이트입니다.",
            },
            {
              label: "배율",
              expression: "14,724 ÷ 384",
              result: "약 38.3배",
              reason: "ML-DSA-44 기준입니다. 키 교환 공개값이 36.5배였던 것과 같은 자릿수이지만 바이트의 절대량이 훨씬 큽니다.",
            },
          ]}
          conclusion="서명과 공개키만으로 384바이트가 14,724바이트가 되고, 한 등급 높은 ML-DSA-65는 2만 바이트를 넘습니다."
          caveats={["키 교환 쪽은 1,216과 1,120바이트였고 이 글의 합계는 그 6배 가까이 됩니다.", "투명성 로그 증거가 없거나 중간 인증서가 없는 구성은 개수가 달라집니다."]}
        />
      </section>
    </>
  );
}
