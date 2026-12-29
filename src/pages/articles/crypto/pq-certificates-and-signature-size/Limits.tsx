import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_8, SECTION_9 } from "./viz/sectionHeads.shorts";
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
        <h2 className="mb-6 text-2xl font-bold">8. 인증서 형식과 TLS 사용 규격의 상태를 구분한다</h2>
        <ShortExplainer spec={SECTION_8} />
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
            표에 든 문서는 인증서에 알고리즘을 표시하거나 TLS에서 사용하는 방법을 다룬다. 인증 기관이 실제로 언제 발급을 시작하고 브라우저가 언제부터 신뢰할지는 별도 문제다. 이 일정은 확인하지 못했다.
          </p>
          <p className="leading-7">
            NIST IR 8547은 새 알고리즘을 지원하려면 인증서 발급, 검증, 폐지 절차도 바꿔야 한다고 설명한다. 발급할 수 있는지 확인한 뒤에는 받은 인증서를 확인하고 필요할 때 폐지할 수 있는지도 살핀다.
          </p>
        </div>
      </section>

      <section id="order" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 함께 갱신할 곳과 교체 일정을 잡을 곳을 나눈다</h2>
        <ShortExplainer spec={SECTION_9} />
        <div className={PROSE}>
          <p className="leading-7">
            먼저 클라이언트와 서버를 함께 갱신할 수 있는지 묻는다. 사설 인증 기관을 쓰는 내부 서비스는 양쪽을 함께 바꾸기 쉬워 시범 적용에 알맞다. 이때 14,724바이트라는 하한을 실제 전송량과 비교하고 어느 구간에서 대기 시간이 늘어나는지 잰다.
          </p>
          <p className="leading-7">
            공개 웹에서는 인증 기관과 브라우저의 일정을 함께 봐야 한다. 운영자는 지원되는 키 교환 방식부터 적용하고 인증서 갱신을 자동화할 수 있다. 새 서명을 받기에 부족한 저장 공간이나 전송량 상한도 미리 확인한다.
          </p>
          <p className="leading-7">
            현장에서 갱신하기 어려운 부트 롬과 펌웨어 검증 키, 오래 쓰는 루트 인증서는 일찍 교체 일정을 잡는다. 어디에 어떤 키가 있는지 정리하는 방법은 <Link to="/cs/crypto/pqc-migration-timelines-and-inventory">전환 일정과 암호 자산 목록 조사</Link>에서 다룬다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 표준에서 확인한 내용과 계산의 한계</h2>
        <div className={PROSE}>
          <p className="leading-7">
            표준 번호와 크기는 2026-12-24에 아래 자료에서 확인했다. 14,724바이트와 640바이트, 4,372바이트는 본문에서 가정한 구성을 계산한 값이다. 실제 서버에서 전송량을 측정한 결과는 따로 제시하지 않는다.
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
          preview="사업자가 측정한 지연과 브라우저·인증 기관의 일정, 초안의 크기 추정 부분, 작은 서명 후보의 상태는 확인하지 못했다."
        >
          <div className={PROSE}>
            <p className="leading-7">
            한 CDN 사업자의 원문에서 인증서 사슬 크기의 중앙값과 문제가 생기는 크기, 핸드셰이크가 느려지는 비율을 확인하지 못해 인용하지 않았다. 특정 타원곡선 인증 기관 키를 쓴 사슬을 브라우저가 언제부터 거부할지도 루트 프로그램 원문을 확인하지 못했다.
          </p>
            <p className="leading-7">
            Merkle Tree Certificates 초안의 크기 추정 부분(6.5절), FN-DSA와 추가 서명 후보의 크기·상태도 확인하지 못했다. 합성 서명 RFC 10073의 총 크기와 DNSSEC·JWT 헤더의 실제 상한도 여기서는 따로 제시하지 않는다.
          </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 전송량은 어떻게 달라질까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            투명성 로그의 서명을 빼면 ML-DSA-44의 합은 몇 바이트일까? 2절에서 서명 3개, 공개키 2개만 세면 3 × 2,420 + 2 × 1,312 = 7,260 + 2,624 = 9,884바이트다.
          </p>
          <p className="leading-7">
            ML-DSA-65로 바꾸면 14,724바이트는 얼마가 될까? 2절의 계산을 따르면 20,449바이트다. 3절의 TCP 초기 창 14,600바이트보다 5,849바이트 크다.
          </p>
          <p className="leading-7">
            인증서가 2의 10제곱 개라면 포함 증명은 몇 바이트일까? 6절의 가정대로 해시 10개 × 32 = 320바이트다.
          </p>
          <p className="leading-7">
            QUIC 클라이언트가 첫 데이터그램으로 1,500바이트를 보냈다면 한도는 얼마일까? 3절과 같은 조건에서 서버는 주소를 확인하기 전까지 3 × 1,500 = 4,500바이트를 보낼 수 있다.
          </p>
          <p className="leading-7">
            이미 검증을 마친 서명에 과거 통신의 기밀 문제가 없더라도 어디부터 교체 일정을 잡아야 할까? 4절과 9절에서 본 부트 롬과 펌웨어의 갱신할 수 없는 검증 키, 오래 쓰는 루트 인증서다.
          </p>
        </div>
      </section>
    </>
  );
}
