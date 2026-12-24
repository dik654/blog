import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(states) → 4(families). 날짜는 ../pqc-standards-map-and-families.tsx 머리 주석. */
export default function Standards() {
  return (
    <>
      <section id="states" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 표준이 됐다, 제품에서 쓴다, 인증된 모듈이 있다는 서로 다른 시점입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            같은 알고리즘이라도 문서가 나온 날과 내 서버에서 켜지는 날은 다릅니다. 표준 이름이 FIPS인지 RFC인지에 따라 주는 약속도 다릅니다. FIPS는 알고리즘 자체를, RFC는 그 알고리즘을 인증서나 프로토콜에 어떻게 싣는지를 정합니다.
          </p>
          <p className="leading-7">
            ML-KEM으로 보면 흐름이 보입니다. 알고리즘은 FIPS 203(2024-08)이 정하고, X.509 인증서에 키를 싣는 방법은 RFC 9935(2026-03)가, TLS 1.3에서 X25519와 겹쳐 쓰는 그룹은 RFC 10024(2026-08, Standards Track)가 정합니다. 알고리즘 표준이 나온 뒤 프로토콜 표준까지 2년이 걸렸습니다.
          </p>
          <p className="leading-7">
            서명도 같습니다. ML-DSA를 X.509에 싣는 방법은 RFC 9881(2025-10, Standards Track), SLH-DSA는 RFC 9909(2025-12)입니다. TLS가 핸드셰이크 서명으로 ML-DSA를 협상하는 규격의 상태는 이번에 열어 보지 않았습니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">시점</th>
                <th className="py-2 pr-3">무엇이 생기나</th>
                <th className="py-2">이 글이 확인한 것</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">알고리즘 표준</td><td className="py-2 pr-3">FIPS 203·204·205</td><td className="py-2">2024-08 최종(NIST 사업 페이지)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">프로토콜·인증서 표준</td><td className="py-2 pr-3">RFC 9881·9909·9935·10024</td><td className="py-2">번호·날짜·상태를 RFC 본문에서 확인</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">제품 지원</td><td className="py-2 pr-3">라이브러리·서버·장비</td><td className="py-2">확인하지 못함. 사업자 집계는 쓰지 않음</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">인증된 모듈</td><td className="py-2 pr-3">FIPS 140 검증</td><td className="py-2">IR 8547이 하이브리드 모드를 검증에서 수용하겠다고 적음. 검증된 모듈 수는 확인하지 못함</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그래서 표준 문서를 읽었다는 사실이나 공개 구현이 있다는 사실은 특정 제품이 인증을 받았다는 뜻이 아닙니다. 조달이나 감사에서 인증 모듈을 요구받으면 이 네 줄을 나눠서 물어야 합니다. 어느 줄까지 왔는지가 일정을 정합니다.
          </p>
          <p className="leading-7">
            하이브리드도 이 틀에서 읽습니다. IR 8547은 NIST가 하이브리드 기법을 표준에 수용하려 하며, 두 알고리즘 가운데 하나라도 안전하면 안전하도록 설계하는 것이 보통이라고 적고 구현 오류나 알고리즘 결함에 대한 방어책으로 쓰인다고 설명합니다. 같은 문서는 하이브리드 채택 여부를 각 응용이 정할 일로 남깁니다.
          </p>
        </div>
      </section>

      <section id="families" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 알고리즘이 많은 이유는 어려운 문제의 종류를 나눠 걸어 두려는 것입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            목록이 긴 까닭은 한 문제가 풀려도 나머지가 살도록 서로 다른 가정에 나눠 걸기 때문입니다. 계열마다 기대는 문제의 모양이 다르고, 그 모양이 곧 키와 서명이 얼마나 큰지를 정합니다.
          </p>
          <p className="leading-7">
            격자 계열은 오류가 섞인 연립방정식에서 비밀을 찾기 어렵다는 가정에 기댑니다. 작은 오류가 공개값에 남기 때문에 값이 수백에서 수천 바이트가 됩니다. 동작은 <Link to="/cs/crypto/ml-kem-and-noisy-equations">ML-KEM</Link>과 <Link to="/cs/crypto/post-quantum-signatures">ML-DSA</Link> 글이 계산으로 보입니다.
          </p>
          <p className="leading-7">
            해시 계열은 해시 함수를 거꾸로 돌릴 수 없다는 점만 가정합니다. 가정이 가장 적은 대신 서명이 큽니다. 서명 횟수를 미리 정하는 상태 유지형(LMS·XMSS)과 정하지 않는 SLH-DSA가 있고, 후자의 동작은 양자내성 서명 글의 해시 사슬 절에 있습니다.
          </p>
          <p className="leading-7">
            부호 계열은 오류 정정 부호의 디코딩이 구조를 모르면 어렵다는 가정입니다. 구조를 아는 사람만 오류를 벗겨 내고, HQC가 이 계열에서 표준 대기 중입니다. 오류를 일부러 넣는다는 점이 격자와 닮았지만 다루는 수학이 달라 가정이 겹치지 않습니다.
          </p>
          <p className="leading-7">
            다변수 계열은 변수 여러 개의 이차 연립방정식을 푸는 일이 어렵다는 가정이고 UOV, MAYO, SNOVA, QR-UOV가 3라운드에 있습니다. 아이소제니는 타원곡선 사이의 사상을 찾는 문제로 SQIsign이 대표입니다. 둘 다 서명을 작게 만드는 쪽이지만 후보입니다.
          </p>
          <p className="leading-7">
            MPC-in-the-head와 대칭 기반(MQOM, SDitH, FAEST)은 문제를 하나 고르는 방식이 아니라, 어떤 비밀을 안다는 사실을 영지식으로 증명한 기록 자체를 서명으로 쓰는 구성법입니다. 기댈 문제는 대칭 암호나 잘 연구된 문제라 가정이 보수적입니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">계열</th>
                <th className="py-2 pr-3">기대는 어려움</th>
                <th className="py-2 pr-3">대표</th>
                <th className="py-2">무엇이 커지나</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">격자</td><td className="py-2 pr-3">오류가 섞인 연립방정식</td><td className="py-2 pr-3">ML-KEM, ML-DSA, FN-DSA</td><td className="py-2">키와 서명이 모두 킬로바이트(FN-DSA는 서명이 작음)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">해시</td><td className="py-2 pr-3">해시를 거꾸로 못 돌림</td><td className="py-2 pr-3">SLH-DSA, LMS, XMSS</td><td className="py-2">서명</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">부호</td><td className="py-2 pr-3">구조 모르는 부호의 디코딩</td><td className="py-2 pr-3">HQC</td><td className="py-2">키와 암호문</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">다변수</td><td className="py-2 pr-3">이차 연립방정식</td><td className="py-2 pr-3">UOV, MAYO</td><td className="py-2">공개키</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">아이소제니</td><td className="py-2 pr-3">곡선 사이 사상 찾기</td><td className="py-2 pr-3">SQIsign</td><td className="py-2">서명 계산량</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">대칭 기반·MPC</td><td className="py-2 pr-3">대칭 암호·해시</td><td className="py-2 pr-3">FAEST, MQOM, SDitH</td><td className="py-2">서명(수치는 확인하지 못함)</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 마지막 열은 계열의 일반적인 특징이고 후보마다 다릅니다. 다변수의 공개키가 크다는 점은 한 후보의 공식 소개문이 수십 kB와 수백 kB 두 변형을 적는 것으로 확인했을 뿐 후보별 정확한 값은 다음 절의 표에 싣지 않았습니다.
          </p>
        </div>
      </section>
    </>
  );
}
