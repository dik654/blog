import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { PQC_ASYMPTOTIC_SHORT } from "./viz/asymptotic.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "NIST, Post-Quantum Cryptography 사업 페이지",
    href: "https://csrc.nist.gov/Projects/Post-Quantum-Cryptography",
    note: "페이지 갱신 표기 2026-12-14. FIPS 203·204·205 2024-08 최종, Falcon 표준화 진행, HQC 선정, 추가 서명 공모. 개별 날짜는 이 페이지에 없는 것이 많아 다른 문서로 확인",
  },
  {
    label: "NIST IR 8547 최종본(2026-10-27 최종, 문서 이력 표기)",
    href: "https://csrc.nist.gov/pubs/ir/8547/final",
    note: "PDF 본문을 직접 읽음. 2030 사용 자제·2035 금지, ML-KEM-768 기본 권고, HQC 선정과 FIPS 개발 중, 추가 KEM 계획 없음, Falcon 기반 FIPS 개발 중, 하이브리드와 FIPS 140 수용, 보안 강도 표",
  },
  {
    label: "NIST, 추가 서명 3라운드 페이지",
    href: "https://csrc.nist.gov/projects/pqc-dig-sig/round-3-additional-signatures",
    note: "9종과 계열, HAWK 철회 표기. 발표 일자와 크기는 페이지에 없음",
  },
  {
    label: "NIST, SP 800-230 초안 공지",
    href: "https://csrc.nist.gov/News/2026/nist-releases-draft-sp-800-230",
    note: "2026-04-13 초안, 서명 2²⁴회 한정 6종, 범용 승인 아님, 의견 마감 2026-06-12",
  },
  {
    label: "NIST, SP 800-227 최종",
    href: "https://csrc.nist.gov/pubs/sp/800/227/final",
    note: "2025-09-18 최종, KEM 사용 권고",
  },
  {
    label: "NIST pqc-forum, FN-DSA 새 계획(2026-09-28)",
    href: "https://groups.google.com/a/list.nist.gov/g/pqc-forum/c/7z-y5qp-W2Y/m/a11CmUsuBQAJ",
    note: "FIPS 206 팀이 서명 절차를 하나로 고정해 시험 벡터로 검증하게 하고 키 생성 32.32·서명 64.64 고정소수점을 쓰는 안을 제안. 일정은 적혀 있지 않음",
  },
  {
    label: "RFC 9881(ML-DSA X.509), RFC 9909(SLH-DSA X.509), RFC 9935(ML-KEM X.509), RFC 10024(TLS 하이브리드 그룹)",
    href: "https://www.rfc-editor.org/rfc/rfc10024.txt",
    note: "각 RFC 본문을 열어 날짜와 크기 표를 확인(9881 2025-10, 9909 2025-12, 9935 2026-03, 10024 2026-08). 9881·9935는 앞 100,000자만 읽음",
  },
  {
    label: "Falcon 공식 사이트, HQC 공식 사이트, SQIsign 공식 사이트, UOV 공식 사이트",
    href: "https://falcon-sign.info/",
    note: "Falcon-512 897/666 바이트, HQC-1·3·5 크기와 주기 수, SQIsign 1등급 83/200 바이트와 주기 수, UOV 소개문의 272 KB·43 KB. 사이트 값이며 표준 본문과의 대조는 하지 않음",
  },
  {
    label: "한 AI 연구소가 공개한 기계 검증 저장소(Module-LWE 양자 알고리즘 정리문)",
    href: "https://github.com/anthropics/formal-math/tree/main/lattices",
    note: "정리문과 저자의 '점근 결과이며 ML-KEM·ML-DSA 매개변수에는 실용적이지 않다'는 문장을 읽음. 논문 본문과 독립 검토는 읽지 못함",
  },
  {
    label: "미국 국가사이버국·국가안보국·사이버보안·인프라보안국 공동 성명(2026-12-02)",
    href: "https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf",
    note: "PDF 본문을 직접 읽음. 즉각적이고 광범위한 위협은 아니라는 판단, 행정명령 14412 언급, 전환 가속 요구. 어떤 발견인지 이름은 적지 않음",
  },
];

/** 본문 대응: 7(lattice) → 8(next) → 9(sources) → review(prediction-questions). 숫자는 ../pqc-standards-map-and-families.tsx 머리 주석. */
export default function Closing() {
  return (
    <>
      <section id="lattice" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 2026년 12월 격자 결과는 점근 결과이고, 읽는 법이 따로 있습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            2026-12-02 미국의 세 기관(국가사이버국, 국가안보국, 사이버보안·인프라보안국)이 공동 성명을 냈습니다. 최근 AI의 발전으로 일부 암호의 안전성에 영향을 주는 발견이 공개됐으나 암호에 즉각적이고 광범위한 위협은 아니며, 인프라 전환을 서둘러야 한다는 내용입니다. 성명은 어떤 발견인지 이름을 적지 않았습니다.
          </p>
          <p className="leading-7">
            같은 시기에 한 AI 연구소가 Module-LWE를 푸는 양자 알고리즘의 정리문을 기계 검증 저장소로 공개했고, 이 문제가 ML-KEM과 ML-DSA가 기댄 문제라 소란이 일었습니다. 성명과 이 정리문이 같은 사건인지는 성명 본문만으로는 알 수 없어 이 글은 둘을 이어 붙이지 않습니다. 정리문이 말하는 것만 읽습니다.
          </p>
        </div>
        <ShortExplainer spec={PQC_ASYMPTOTIC_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            정리문(2026-12-24 확인)은 모듈 계수 rank를 고정하고 차수 n이 충분히 큰 2의 거듭제곱일 때, 시간 2^(c·rank⁸·(log₂ n)²)의 양자 프로그램이 거의 모든 사례를 푼다고 적습니다. 이 지수는 n에 다항식이 아니지만 지수 시간보다 훨씬 느리게 자라는 준다항 시간입니다. 저자는 결과가 점근적이며 ML-KEM·ML-DSA의 매개변수에는 실용적이지 않다고 명시합니다.
          </p>
          <p className="leading-7">
            이 문장을 믿기만 하지 말고 손으로 대입해 보면 읽는 법이 몸에 붙습니다. 아래 계산은 정리문에 ML-KEM-768의 값을 넣은 것이고, 정리문이 이 매개변수에서 무엇을 말하는지를 확정하지 않습니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 정리문에 ML-KEM-768을 넣어 보면"
          question="이 정리는 ML-KEM-768의 보안 수준을 위협하나요?"
          scope="ML-KEM-768은 모듈 계수 rank 3, 차수 n = 256, 모듈러스 q = 3,329입니다. 상수 c는 정리문에 값이 없는 자연수이고 가장 후하게 1로 둡니다. 정리문의 ForAllButFraction과 noise의 정의는 저장소 페이지에 없어 의미를 확정하지 않고 식에 값을 넣기만 합니다."
          steps={[
            { label: "지수의 크기", expression: "3⁸ × (log₂ 256)² = 6,561 × 8² = 6,561 × 64", result: "c × 419,904", reason: "rank⁸과 (log₂ n)²를 곱한 값이 시간 2^(...)의 제곱 자리입니다." },
            { label: "보안 목표와 비교", expression: "IR 8547 표의 ML-KEM-768 = 고전 보안 강도 192비트, 419,904 ÷ 192", result: "정확히 2,187배", reason: "공격 시간이 2^192 안쪽이어야 위협인데 지수가 그 2,187배라 비교가 되지 않습니다." },
            { label: "모듈러스 하한", expression: "11 × rank × noise² × n = 11 × 3 × 1 × 256", result: "8,448 > 3,329", reason: "정리문의 q 범위는 이 하한 이상입니다. noise가 1이어도 ML-KEM의 q는 범위 아래이고 noise를 키우면 하한이 더 올라갑니다." },
            { label: "예외 비율", expression: "2^(−n / (240 × rank)) = 2^(−256 / 720) = 2^(−0.356)", result: "약 0.78", reason: "정리문이 '거의 모든 사례'라 해도 허용되는 예외 비율이 n = 256에서는 78%에 이릅니다." },
            { label: "예외를 1%로 낮추려면", expression: "n / 720 ≥ log₂ 100 ≈ 6.64 → n ≥ 약 4,784", result: "2의 거듭제곱으로 n = 8,192", reason: "정리문이 의미 있게 말하려면 차수가 ML-KEM의 32배는 되어야 합니다." },
          ]}
          conclusion="ML-KEM-768의 값을 넣으면 지수가 목표의 2,187배이고 모듈러스와 예외 비율 조건도 맞지 않아, 이 정리는 현재 매개변수의 위협이 아닙니다."
          caveats={[
            "세 번째와 네 번째 확인은 정리문의 식에 손으로 값을 넣은 것이며 증명 논문을 읽고 해석한 것이 아닙니다.",
            "논문 본문과 암호학계의 독립 검토는 열지 못했습니다. 검토가 나오면 이 계산의 해석이 바뀔 수 있습니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그러면 왜 소란이었을까요. 격자 문제가 양자컴퓨터로도 지수 시간이 걸린다는 믿음의 한 형태가 점근적으로 달라졌고, 구조가 있는 격자(모듈·환)가 구조 없는 격자보다 약할 수 있다는 오랜 걱정에 구체적인 식이 생겼기 때문입니다. 다음 결과가 더 날카로울 수 있다는 경계도 있습니다.
          </p>
          <p className="leading-7">
            실무 결론은 셋입니다. 첫째 하이브리드를 유지합니다. IR 8547은 하이브리드를 구현 오류나 알고리즘 결함에 대한 방어로 설명하고, 한쪽이 약해져도 다른 쪽이 남습니다. 둘째 알고리즘을 설정으로 바꿀 수 있게 둡니다. 셋째 가정이 다른 대안(HQC, 해시 서명)이 있다는 점을 일정에 반영합니다.
          </p>
          <p className="leading-7">
            지금 ML-KEM과 ML-DSA를 쓰지 말라는 기관은 없습니다. IR 8547은 ML-KEM-768을 기본으로 권고하고 12월 성명은 전환을 서두르라고 요구했습니다. ML-KEM 쪽의 같은 계산은 <Link to="/cs/crypto/ml-kem-and-noisy-equations#limits">ML-KEM 글의 마지막 절</Link>이 이미 지수 부분을 다룹니다.
          </p>
        </div>
      </section>

      <section id="next" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 이 지도에서 이어 읽을 곳</h2>
        <div className={PROSE}>
          <p className="leading-7">
            키 설정과 서명의 내부는 <Link to="/cs/crypto/ml-kem-and-noisy-equations">ML-KEM</Link>과 <Link to="/cs/crypto/post-quantum-signatures">양자내성 서명</Link>에서 계산으로 따라갈 수 있습니다. 왜 전환을 서두르는지, 지금 수집하고 나중에 푸는 위협이 무엇인지는 <Link to="/cs/crypto/quantum-computing-and-cryptographic-risk">양자컴퓨터와 암호 위험</Link>이 설명합니다.
          </p>
          <p className="leading-7">
            양자 물리로 키를 만드는 다른 갈래는 <Link to="/cs/crypto/quantum-key-distribution">양자키분배</Link>와 <Link to="/cs/crypto/qkd-distance-nodes-and-device-attacks">QKD의 거리·신뢰 노드·장치 공격</Link>입니다. 두 갈래는 같은 문제를 다른 가정으로 풉니다. 한쪽은 계산 가정, 다른 쪽은 장치와 노드의 가정입니다.
          </p>
          <p className="leading-7">
            이 글이 다루지 않은 곳도 밝힙니다. 하이브리드 키 교환의 바이트 흐름은 <Link to="/cs/crypto/hybrid-key-exchange-tls-ssh">하이브리드 키 교환 글</Link>이, 인증서와 서명 크기가 핸드셰이크에 주는 영향은 <Link to="/cs/crypto/pq-certificates-and-signature-size">인증서와 서명 크기 글</Link>이 이어서 다룹니다. 전환 일정 지침의 기관별 비교와 구현 함정은 이 글의 범위 밖입니다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료를 2026-12-24에 직접 열어 확인했습니다. 상태와 날짜는 빨리 바뀌므로 읽는 시점에 NIST 사업 페이지의 갱신일부터 다시 보세요. 표의 크기는 표준 RFC와 알고리즘 공식 사이트에서 가져왔고 보안 수준이 같은 것끼리의 비교가 아닙니다.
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
          preview="한국·유럽의 표준, 다변수 후보의 크기, 격자 논문 본문, 제품 지원과 인증 모듈 수는 쓰지 않았습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              한국의 KpqC 선정 알고리즘과 유럽 각국의 권고, 중국의 별도 권고는 열어 보지 않아 표에 넣지 않았습니다. FN-DSA의 초안 공개일과 최종 일정, 추가 서명 후보의 표준 일정도 확인하지 못했습니다.
            </p>
            <p className="leading-7">
              MAYO, SNOVA, QR-UOV, MQOM, SDitH, FAEST의 크기와 UOV의 3라운드 매개변수는 열지 못했습니다. 한 사업자가 정리한 크기 표는 SQIsign과 UOV에서 공식 사이트의 값과 달랐기 때문에 옮기지 않았습니다. Ed25519의 크기는 잘 알려진 값으로 적었습니다.
            </p>
            <p className="leading-7">
              격자 정리의 논문 본문과 독립 검토, 그리고 12월 성명이 가리키는 발견과 이 정리의 관계는 확인하지 못했습니다. NIST 보안 범주의 정의도 이번에 열지 않아 IR 8547 표의 '고전 보안 강도' 값만 썼습니다. 제품 지원 현황과 FIPS 140 인증 모듈 수는 확인하지 않았습니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            ML-DSA-65의 키와 서명을 한 쌍으로 보내면 Ed25519의 몇 배일까요? (답: 1,952 + 3,309 = 5,261, 5,261 ÷ 96 ≈ 54.8배, 5절)
          </p>
          <p className="leading-7">
            HQC-1과 ML-KEM-768의 주고받는 바이트 합의 비는 얼마일까요? (답: 약 2.9배, 단 보안 등급이 달라 같은 3등급 HQC-3은 5.9배, 5절)
          </p>
          <p className="leading-7">
            rank가 2이고 n이 256이면 정리문의 지수 값은 상수의 몇 배일까요? (답: 2⁸ × 64 = 16,384배, 7절)
          </p>
          <p className="leading-7">
            TLS 핸드셰이크에 서명이 다섯 번 실리고 모두 ML-DSA-44로 바꾸면 서명 바이트만 얼마일까요? (답: 5 × 2,420 = 12,100바이트, 5절)
          </p>
          <p className="leading-7">
            2030년과 2035년은 각각 무엇의 기한일까요? (답: 양자 취약 공개키 사용 자제와 금지, IR 8547, 2절)
          </p>
        </div>
      </section>
    </>
  );
}
