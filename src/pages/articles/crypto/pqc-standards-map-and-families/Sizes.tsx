import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import SignatureScatterViz from "./viz/SignatureScatterViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 5(sizes) → 6(choose). 크기는 ../pqc-standards-map-and-families.tsx 머리 주석의 표(바이트). */
export default function Sizes() {
  return (
    <>
      <section id="sizes" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 크기를 나란히 놓으면 계열의 성격이 숫자로 드러납니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            크기는 프로토콜이 한 번에 실어야 하는 바이트이므로 알고리즘을 고르는 실제 제약입니다. 아래 값은 표준 문서와 공식 사이트에서 2026-12-24에 열어 확인한 것입니다. 단위는 바이트이고 보안 수준이 서로 같지는 않아 대략의 비교입니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">서명</th>
                <th className="py-2 pr-3">공개키</th>
                <th className="py-2 pr-3">서명</th>
                <th className="py-2">상태</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">Ed25519(기존)</td><td className="py-2 pr-3">32</td><td className="py-2 pr-3">64</td><td className="py-2">양자 취약</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">ML-DSA-44</td><td className="py-2 pr-3">1,312</td><td className="py-2 pr-3">2,420</td><td className="py-2">최종 표준(RFC 9881 표)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">ML-DSA-65</td><td className="py-2 pr-3">1,952</td><td className="py-2 pr-3">3,309</td><td className="py-2">최종 표준</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">FN-DSA-512(Falcon-512)</td><td className="py-2 pr-3">897</td><td className="py-2 pr-3">666</td><td className="py-2">개발 중(공식 사이트)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">SLH-DSA-SHA2-128s</td><td className="py-2 pr-3">32</td><td className="py-2 pr-3">7,856</td><td className="py-2">최종 표준(RFC 9909 표)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">SLH-DSA-SHA2-128f</td><td className="py-2 pr-3">32</td><td className="py-2 pr-3">17,088</td><td className="py-2">최종 표준, 서명 속도를 택한 쪽</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">SQIsign(1등급)</td><td className="py-2 pr-3">83</td><td className="py-2 pr-3">200</td><td className="py-2">3라운드 후보(공식 사이트)</td></tr>
            </tbody>
          </table>
        </div>
        <SignatureScatterViz />
        <div className={PROSE}>
          <p className="leading-7">
            읽는 법은 열마다 다릅니다. ML-DSA는 둘 다 킬로바이트이고, FN-DSA는 서명을 ML-DSA의 약 4분의 1로 줄인 대신 계산이 까다롭고, SLH-DSA는 키가 Ed25519와 같은 대신 서명이 수 kB에서 십수 kB입니다. 같은 SLH-DSA도 s와 f에서 서명 크기가 두 배 넘게 다릅니다.
          </p>
          <p className="leading-7">
            SQIsign은 둘 다 작지만 공식 사이트의 한 CPU 기준 서명이 약 9,390만 사이클, 검증이 약 1,210만 사이클로 서명이 검증의 약 8배 비쌉니다(사이트의 최적화 구현 값). 공개키가 작다는 사실만으로 쓰기 좋다고 할 수 없는 예입니다.
          </p>
          <p className="leading-7">
            다변수 계열은 이 표에 싣지 못했습니다. UOV 공식 사이트의 소개문은 1등급 공개키로 272 KB(기본형)와 43 KB(작은 변형) 두 값을 적지만 서명 크기와 3라운드 매개변수는 확인하지 못했습니다. MAYO 사이트의 매개변수 주소는 열리지 않았습니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 키와 서명을 한 쌍으로 보내면 몇 바이트인가"
          question="공개키와 서명을 함께 실어야 할 때(예: 인증서에 키와 서명이 모두 들어갈 때) 기존 대비 몇 배가 되나요?"
          scope="공개키 + 서명의 단순 합입니다. 위 표의 값을 쓰고 프로토콜 헤더와 인코딩은 넣지 않습니다. 보안 수준이 다른 알고리즘끼리의 비교라 크기 감각용입니다."
          steps={[
            { label: "기존 Ed25519", expression: "32 + 64", result: "96 바이트", reason: "비교의 기준입니다." },
            { label: "ML-DSA-44", expression: "1,312 + 2,420 = 3,732, 3,732 ÷ 96", result: "약 38.9배", reason: "표준이 된 격자 서명이 한 쌍에 3.7 kB입니다." },
            { label: "FN-DSA-512", expression: "897 + 666 = 1,563, 1,563 ÷ 96", result: "약 16.3배", reason: "서명이 작은 격자 서명도 한 쌍은 1.5 kB를 넘습니다." },
            { label: "SLH-DSA-128s", expression: "32 + 7,856 = 7,888, 7,888 ÷ 96", result: "약 82.2배", reason: "키가 작아도 서명 때문에 한 쌍은 7.9 kB입니다." },
            { label: "SQIsign", expression: "83 + 200 = 283, 283 ÷ 96", result: "약 2.9배", reason: "후보 가운데 가장 가깝지만 아직 표준이 아닙니다." },
          ]}
          conclusion="표준이 된 서명으로 키와 서명을 한 쌍으로 보내면 기존 Ed25519의 약 39배에서 82배입니다."
          caveats={[
            "Ed25519의 32·64바이트는 잘 알려진 값이며 이번에 RFC를 다시 열어 확인하지 않았습니다.",
            "TLS 핸드셰이크처럼 서명이 여러 번 실리는 곳에서는 이 배수가 곱해지므로 영향은 더 큽니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            키 설정 쪽은 한 번 주고받는 공개키와 암호문의 합으로 비교합니다. ML-KEM-768은 1,184 + 1,088 = 2,272바이트(RFC 9935 표)입니다. HQC는 공식 사이트 기준 HQC-1이 2,241 + 4,433 = 6,674, HQC-3이 4,514 + 8,978 = 13,492, HQC-5가 7,237 + 14,421 = 21,658바이트입니다.
          </p>
          <p className="leading-7">
            같은 3등급끼리 보면 HQC-3은 ML-KEM-768의 13,492 ÷ 2,272 ≈ 5.9배입니다. 가정이 겹치지 않는 대신 주고받는 바이트가 약 6배라는 것이 보험의 값입니다. 그래서 HQC는 ML-KEM이 약해질 때를 위한 대안이고 기본을 바꿔야 한다는 근거는 아닙니다.
          </p>
        </div>
      </section>

      <section id="choose" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 지금 고를 수 있는 것과 기다려야 하는 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            지도를 실무 선택으로 접으면 짧아집니다. 키 설정은 ML-KEM-768이 NIST 권고의 기본이고, TLS에서는 X25519와 겹친 하이브리드 그룹의 표준(RFC 10024)이 있습니다. 서명은 범용으로 ML-DSA와 SLH-DSA가 최종 표준입니다.
          </p>
          <p className="leading-7">
            서명 횟수가 정해진 곳은 길이 다릅니다. 펌웨어나 부트 코드처럼 서명이 드물고 검증기가 작아야 하면 LMS·XMSS, 또는 서명 횟수를 2²⁴로 제한한 SLH-DSA 매개변수 초안(SP 800-230)이 겨냥하는 영역입니다. 이 초안은 범용 승인이 아니고 사용자가 한도를 넘지 않음을 보장해야 합니다.
          </p>
          <p className="leading-7">
            기다리는 것은 셋입니다. 서명이 작은 FN-DSA, 보험 KEM인 HQC, 그리고 서명 크기를 줄이려는 추가 후보 아홉 개입니다. 이 가운데 어느 것도 표준 날짜를 NIST 페이지에서 확인하지 못했으므로, 일정에 넣을 수 있는 것은 최종 표준 네 개(ML-KEM, ML-DSA, SLH-DSA, 상태 유지형 해시)뿐입니다.
          </p>
          <p className="leading-7">
            이 판단은 IR 8547의 틀과 맞습니다. 2030년 이후 사용 자제의 대상이 되는 RSA·ECDSA·EdDSA·DH를 대체할 최종 표준이 이미 있고, 남은 일은 이를 어디에 어떻게 싣느냐입니다. 후보가 표준이 되면 갈아 끼울 수 있게 알고리즘을 설정으로 고르는 구조(암호 민첩성)가 그 대비입니다.
          </p>
        </div>
      </section>
    </>
  );
}
