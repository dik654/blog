import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PQC_SIZE_SHORT } from "./viz/sizes.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(map). 숫자와 날짜는 ../pqc-standards-map-and-families.tsx 머리 주석. 기준일 2026-12-24. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 양자내성 전환을 맡았는데 NIST 페이지에 이름이 열 개가 넘습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            보안 담당자가 양자내성암호(PQC)로 전환하라는 지시를 받고 NIST 사업 페이지를 열었다고 해 봅시다(설명용 가정 사례입니다). ML-KEM, ML-DSA, SLH-DSA 사이에 FN-DSA, HQC, 아홉 개의 추가 서명 후보가 섞여 있어 무엇이 지금 쓸 것이고 무엇이 기다릴 것인지 가려지지 않습니다.
          </p>
          <p className="leading-7">
            이 글은 그 목록에 지도를 그립니다. 2026-12-24 기준으로 이름마다 상태를 적고, 알고리즘이 기대는 어려운 문제의 종류로 묶고, 가장 실무에 와닿는 값인 키와 서명의 바이트 수로 나란히 놓습니다. 알고리즘 내부는 이미 다룬 글이 있어 링크로 넘깁니다.
          </p>
          <p className="leading-7">
            먼저 필요한 글은 둘입니다. 왜 바꿔야 하는지는 <Link to="/cs/crypto/quantum-computing-and-cryptographic-risk">양자컴퓨터와 암호 위험</Link>에, 격자 계열의 동작은 <Link to="/cs/crypto/ml-kem-and-noisy-equations">ML-KEM</Link>과 <Link to="/cs/crypto/post-quantum-signatures">양자내성 서명</Link>에 있습니다.
          </p>
        </div>
        <ShortExplainer spec={PQC_SIZE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림에서 읽을 것은 둘입니다. 양자내성 서명은 기존 타원곡선 서명보다 키나 서명 중 하나가 거의 반드시 크고, 표준이 된 것 중에는 둘 다 작은 것이 없습니다. 이 사실이 뒤에서 보듯 인증서와 프로토콜 쪽 전환이 느린 이유가 됩니다.
          </p>
          <p className="leading-7">
            주의할 점이 있습니다. 표에 나오는 이름들은 서로 다른 상태입니다. 최종 표준, 개발 중, 후보가 한 줄에 섞이므로 이름보다 상태를 먼저 읽어야 합니다. 상태와 날짜는 빨리 낡으니 이 글의 모든 날짜는 2026-12-24에 직접 연 문서의 값입니다.
          </p>
        </div>
        <ContentBoundary article="pqc-standards-map-and-families" />
      </section>

      <section id="map" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 2026-12 기준 표준 현황: 최종, 개발 중, 후보를 가릅니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 표는 NIST 사업 페이지, 전환 문서 IR 8547 최종본(2026-10-27), 추가 서명 3라운드 페이지, 개별 공지를 2026-12-24에 열어 확인한 것입니다. 한 줄이 한 알고리즘 또는 한 문서입니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">용도</th>
                <th className="py-2 pr-3">이름</th>
                <th className="py-2 pr-3">계열</th>
                <th className="py-2">상태(2026-12-24)</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">키 설정</td><td className="py-2 pr-3">ML-KEM (FIPS 203)</td><td className="py-2 pr-3">격자</td><td className="py-2">최종(2024-08). IR 8547은 기본 매개변수로 ML-KEM-768을 권고</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">키 설정</td><td className="py-2 pr-3">HQC</td><td className="py-2 pr-3">부호</td><td className="py-2">2025년 ML-KEM의 대안으로 선정, FIPS는 개발 중. 추가 KEM 선정 계획은 현재 없음</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">서명</td><td className="py-2 pr-3">ML-DSA (FIPS 204)</td><td className="py-2 pr-3">격자</td><td className="py-2">최종(2024-08)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">서명</td><td className="py-2 pr-3">SLH-DSA (FIPS 205)</td><td className="py-2 pr-3">해시</td><td className="py-2">최종(2024-08). 서명 횟수를 2²⁴로 제한한 매개변수 6종은 SP 800-230 초안(2026-04-13)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">서명</td><td className="py-2 pr-3">LMS·XMSS (SP 800-208)</td><td className="py-2 pr-3">상태 유지 해시</td><td className="py-2">IR 8547이 두 방식을 명시. 소프트웨어·펌웨어 서명 같은 용도</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">서명</td><td className="py-2 pr-3">FN-DSA (FIPS 206)</td><td className="py-2 pr-3">격자(Falcon)</td><td className="py-2">개발 중. 2026-09-28 NIST 담당자가 서명을 고정소수점 산술로 못 박는 새 계획을 공개 제안</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">서명</td><td className="py-2 pr-3">추가 서명 3라운드 9종</td><td className="py-2 pr-3">다변수 4, MPC-in-the-head 2, 아이소제니 1, 대칭 기반 1, 격자 1</td><td className="py-2">후보. 격자 후보 HAWK는 제출팀이 철회했다고 표기</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">지침</td><td className="py-2 pr-3">SP 800-227</td><td className="py-2 pr-3">KEM 사용법</td><td className="py-2">최종(2025-09-18)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">일정</td><td className="py-2 pr-3">IR 8547</td><td className="py-2 pr-3">전환 문서</td><td className="py-2">최종(2026-10-27). 양자 취약 공개키는 2030년 이후 사용 자제, 2035년 이후 금지</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표에서 셋을 짚습니다. 최종 표준 서명은 격자의 ML-DSA와 해시의 SLH-DSA 둘뿐이고, 서명이 작은 FN-DSA는 서명 절차를 어떻게 고정할지를 아직 정하는 중입니다. 키 설정은 ML-KEM 하나가 표준이고 HQC는 보험입니다.
          </p>
          <p className="leading-7">
            전환 일정의 뜻도 정확히 읽어야 합니다. IR 8547은 2030년 이후 양자 취약 공개키를 NIST 표준·지침에서 사용 자제로, 2035년 이후 금지로 둡니다. 2035년 완료라는 전체 목표는 그대로이고 더 민감한 시스템은 더 일찍 옮겨야 한다고 적습니다.
          </p>
          <p className="leading-7">
            추가 서명 후보 아홉 개는 NIST 페이지에 계열과 제출 자료만 있고 표준 날짜는 없습니다. 그러니 후보를 기다리며 전환을 미루기보다 최종 표준으로 시작하고 교체할 수 있게 짜 두는 쪽이 현실적입니다. 표의 FN-DSA 행도 같은 점검이 필요합니다.
          </p>
        </div>
      </section>
    </>
  );
}
