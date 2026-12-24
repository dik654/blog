import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "RFC 9881 · X.509 Algorithm Identifiers for ML-DSA(2025-10, 표준 트랙)",
    href: "https://www.rfc-editor.org/rfc/rfc9881.txt",
    note: "2026-12-24 확인. 부록 B 표 2의 ML-DSA-44·65·87 공개키와 서명 크기. 문서의 앞 10만 자만 읽음",
  },
  {
    label: "draft-ietf-plants-merkle-tree-certs-09 · Merkle Tree Certificates(2026-12-02)",
    href: "https://datatracker.ietf.org/doc/draft-ietf-plants-merkle-tree-certs/",
    note: "2026-12-24 확인(앞 10만 자). 작업 그룹 최종 검토 중, 만료 2027-06-05. 독립형과 기준점 상대형, 포함 증명 길이 상한, 서론의 7,260과 9,927바이트. 크기 추정 절은 읽지 못함",
  },
  {
    label: "RFC 10073 · Composite ML-DSA for X.509(2026-11, 표준 트랙)",
    href: "https://datatracker.ietf.org/doc/rfc10073/",
    note: "2026-12-24 데이터 트래커의 번호·상태·초록만 확인. 합성 크기가 든 부록은 읽지 못함",
  },
  {
    label: "RFC 9935 · X.509 Algorithm Identifiers for ML-KEM(2026-03, 표준 트랙)",
    href: "https://datatracker.ietf.org/doc/rfc9935/",
    note: "2026-12-24 데이터 트래커의 번호·상태·초록만 확인",
  },
  {
    label: "draft-ietf-tls-mldsa-06 · Use of ML-DSA in TLS 1.3",
    href: "https://datatracker.ietf.org/doc/draft-ietf-tls-mldsa/",
    note: "2026-12-24 확인. RFC 편집 대기열, 정보 제공용 예정, 06판 2026-09-11",
  },
  {
    label: "RFC 9000 · QUIC 8.1절과 RFC 6928 · TCP 초기 창",
    href: "https://www.rfc-editor.org/rfc/rfc9000.txt",
    note: "2026-12-24 확인. 서버는 받은 양의 3배까지, 클라이언트 첫 데이터그램 1,200바이트 이상. RFC 6928은 실험적 문서이고 식 min(10 × MSS, max(2 × MSS, 14,600))",
  },
  {
    label: "OpenSSH · Post-Quantum Cryptography 안내와 NIST IR 8547",
    href: "https://www.openssh.org/pq.html",
    note: "2026-12-24 확인. 서명에는 소급 위험이 없다는 설명, IR 8547의 표준 서명 목록과 인증서 발급·검증 절차 수정 필요성",
  },
];

/** 본문 대응: 8(standards) → 9(order) → 10(sources) → review(prediction-questions). 숫자는 ../pq-certificates-and-signature-size.tsx 머리 주석. */
export default function Limits() {
  return (
    <>
      <section id="standards" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 인증서 쪽 문서 번호는 2026년 12월 기준으로 이렇게 갈립니다</h2>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">문서</th>
                <th className="py-2 pr-3">내용</th>
                <th className="py-2">상태와 날짜</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">RFC 9881</td>
                <td className="py-2 pr-3">X.509 인증서의 ML-DSA 식별자와 키·서명 형식</td>
                <td className="py-2">표준 트랙, 2025-10</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">RFC 9935</td>
                <td className="py-2 pr-3">X.509 인증서의 ML-KEM 공개키 형식</td>
                <td className="py-2">표준 트랙, 2026-03</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">RFC 10073</td>
                <td className="py-2 pr-3">ML-DSA와 기존 서명을 묶는 합성 서명</td>
                <td className="py-2">표준 트랙, 2026-11</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">draft-ietf-tls-mldsa</td>
                <td className="py-2 pr-3">TLS 1.3 핸드셰이크에서의 ML-DSA 사용</td>
                <td className="py-2">RFC 편집 대기열, 06판 2026-09</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">draft-ietf-plants-merkle-tree-certs</td>
                <td className="py-2 pr-3">포함 증명으로 서명을 줄이는 인증서</td>
                <td className="py-2">작업 그룹 최종 검토, 09판 2026-12</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 문서는 인증서에 알고리즘을 담는 방법을 정하는 것이고, 어떤 인증 기관이 언제부터 그 인증서를 발급하고 브라우저가 언제 믿는지는 따로 있습니다. 후자는 이 글이 확인한 문서가 없어서 일정을 적지 않았습니다.
          </p>
          <p className="leading-7">
            NIST IR 8547은 전환 주체에게 인증서 발급 절차가 새 알고리즘을 지원하도록, 그리고 검증과 폐지 방식도 고치도록 요구한다고 적습니다. 인증서 쪽 전환이 알고리즘 교체보다 넓은 일이라는 뜻입니다.
          </p>
        </div>
      </section>

      <section id="order" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 통제할 수 있는 곳부터, 갱신할 수 없는 키는 일정에 올려 둡니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            판단 기준은 양 끝을 내가 갱신할 수 있는지입니다. 사설 인증 기관과 서비스 사이의 인증은 클라이언트와 서버를 같이 올릴 수 있으니 큰 서명을 받아 보는 시범에 알맞고, 이때 14,724바이트가 실제 환경에서 어디에 걸리는지 재 보는 것이 목적입니다.
          </p>
          <p className="leading-7">
            공개 웹의 서버 인증서는 인증 기관과 브라우저의 일정에 달려 있어 운영자가 앞서 갈 수 있는 부분이 적습니다. 할 수 있는 일은 키 교환을 먼저 켜는 것, 인증서 갱신을 자동화해 알고리즘이 바뀔 때 빨리 따라가게 하는 것, 서명 크기가 걸릴 만한 곳을 미리 점검하는 것입니다.
          </p>
          <p className="leading-7">
            갱신할 수 없는 곳은 일찍 일정에 올립니다. 부트 롬과 펌웨어 검증 키, 오래 쓰는 루트 인증서가 그렇습니다. 어디에 무엇이 있는지 먼저 알아야 하므로 목록 조사가 순서의 첫 일이고, 그 일정과 방법은 <Link to="/cs/crypto/pqc-migration-timelines-and-inventory">전환 일정과 암호 목록 조사 글</Link>이 이어 받습니다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            표준 번호와 크기는 아래 자료를 2026-12-24에 열어 확인했고, 14,724바이트와 640바이트, 4,372바이트는 이 글이 가정한 구성에서 계산한 값입니다. 실제 서버의 인증서 사슬이나 측정값이 아닙니다.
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
          preview="사업자가 측정한 핸드셰이크 느려짐, 브라우저·인증 기관의 일정, 초안의 크기 추정 절, 더 작은 서명 후보의 상태는 열지 못했습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              한 CDN 사업자가 발표한 인증서 사슬의 중앙값, 고장이 나기 시작하는 크기, 핸드셰이크가 느려지는 비율은 사업자 글에 있는 값이고 해당 글에서 이 숫자들을 찾지 못해 옮기지 않았습니다. 특정 타원곡선 인증 기관 키를 가진 사슬을 브라우저가 거부하는 시기의 보도도 루트 프로그램 원문을 확인하지 못해 쓰지 않았습니다.
            </p>
            <p className="leading-7">
              Merkle Tree Certificates 초안은 크기 추정 절(6.5절)을 읽지 못했고, FN-DSA와 추가 서명 후보의 크기·상태도 이번에 표준 문서에서 확인하지 못했습니다. 합성 서명 RFC 10073의 총 크기와 DNSSEC·JWT 헤더의 실제 상한도 확인하지 못했습니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            투명성 로그 증거가 없는 구성(서명 3개, 공개키 2개)을 ML-DSA-44로 만들면 합은 몇 바이트일까요? (답: 3 × 2,420 + 2 × 1,312 = 7,260 + 2,624 = 9,884바이트, 2절)
          </p>
          <p className="leading-7">
            ML-DSA-65로 바꾸면 14,724바이트는 얼마가 되고 TCP 초기 창 14,600을 얼마나 넘을까요? (답: 20,449바이트이고 5,849바이트 넘습니다, 2·3절)
          </p>
          <p className="leading-7">
            나무에 인증서가 2의 10제곱 개라면 포함 증명은 몇 바이트일까요? (답: 해시 10개 × 32 = 320바이트, 6절)
          </p>
          <p className="leading-7">
            QUIC 클라이언트가 첫 데이터그램을 1,500바이트로 보내면 서버의 첫 응답 한도는 얼마일까요? (답: 3 × 1,500 = 4,500바이트, 3절)
          </p>
          <p className="leading-7">
            서명에는 소급 공격이 없는데도 서명 전환을 미룰 수 없는 곳은 어디일까요? (답: 갱신할 수 없는 부트 롬·펌웨어 검증 키, 오래 쓰는 루트 인증서, 4·9절)
          </p>
        </div>
      </section>
    </>
  );
}
