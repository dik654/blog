import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "RFC 10024 · PQ/T Hybrid Key Agreement Mechanisms for TLS 1.3(2026-08, 표준 트랙)",
    href: "https://www.rfc-editor.org/rfc/rfc10024.txt",
    note: "2026-12-24 확인. 세 그룹의 번호, 클라이언트·서버 값 크기, 비밀을 잇는 순서, 권장 표시",
  },
  {
    label: "RFC 9954 · Hybrid Key Exchange in TLS 1.3(2026-07, 정보 제공용)",
    href: "https://www.rfc-editor.org/rfc/rfc9954.txt",
    note: "2026-12-24 확인. 이어 붙이기와 고정 길이 조건, 하이브리드와 기존 그룹의 병행 제안, ClientHello가 한 패킷보다 커질 수 있다는 문장",
  },
  {
    label: "RFC 10042 · ML-KEM Hybrid Key Exchange for SSH(2026-08, 정보 제공용)",
    href: "https://www.rfc-editor.org/rfc/rfc10042.txt",
    note: "2026-12-24 확인. 방식 이름 셋, K = HASH(K_PQ || K_CL), 메시지 구조. 바이트 수는 문서에 없어 ML-KEM-768 크기로 계산함",
  },
  {
    label: "OpenSSH · Post-Quantum Cryptography 안내",
    href: "https://www.openssh.org/pq.html",
    note: "2026-12-24 확인. 9.0 sntrup761x25519 기본, 9.9 mlkem768x25519 추가, 10.0 기본, 10.1 경고와 WarnWeakCrypto, 서명은 나중에. 릴리스 날짜는 9.0과 10.0만 적혀 있음",
  },
  {
    label: "NIST IR 8547 · Transition to Post-Quantum Cryptography Standards(2026-10 최종)",
    href: "https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf",
    note: "2026-12-24 PDF 본문 확인. 지금 녹음해 나중에 푸는 위협, 하이브리드의 정의와 허용, ML-KEM-768 기본 권고",
  },
];

/** 본문 대응: 8(check) → 9(sources) → review(prediction-questions). 숫자는 ../hybrid-key-exchange-tls-ssh.tsx 머리 주석. */
export default function Limits() {
  return (
    <>
      <section id="check" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 켜진 것은 이름과 바이트로 확인하고, 하이브리드가 지키지 못하는 것도 적어 둡니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            SSH는 확인이 쉽습니다. <code>ssh -Q kex</code>가 클라이언트가 아는 키 교환 이름을 나열하고, <code>ssh -v</code>로 접속하면 실제로 협상된 알고리즘이 로그에 찍힙니다. 목록에 mlkem768x25519-sha256이 없으면 클라이언트나 서버가 10.0보다 오래된 것입니다.
          </p>
          <p className="leading-7">
            TLS는 두 곳을 봅니다. 서버 설정에서 지원 그룹 목록에 X25519MLKEM768이 있는지, 그리고 패킷 캡처에서 ClientHello의 key_share가 1,216바이트 크기로 나가고 서버 쪽에도 같은 크기로 도착하는지입니다. 나가는데 도착하지 않으면 그 사이의 장비를 의심합니다.
          </p>
          <p className="leading-7">
            OpenSSL 명령행으로 특정 그룹만 제안해 시험하는 방법이 흔히 쓰이지만, 이 글은 그 옵션 이름과 지원 버전을 이번에 문서에서 열어 확인하지 못했습니다. 쓰기 전에 자기 환경의 도움말로 확인하세요.
          </p>
          <p className="leading-7">
            하이브리드가 지키지 못하는 것도 분명합니다. 첫째, 인증서의 서명은 기존 알고리즘이라 서버를 사칭하는 공격은 막지 못합니다. 둘째, 협상 과정을 조작해 기존 그룹만 남기는 하향 공격은 서명이 양자 공격에 무너지는 동안 이론상 열려 있습니다.
          </p>
          <p className="leading-7">
            셋째, 하이브리드는 두 구현이 모두 올바를 때만 보험입니다. 이어 붙이는 순서를 틀리거나 한쪽 값을 검사하지 않으면 보험이 사라집니다. 구현의 흔한 함정은 이 묶음의 다른 글에서 다룰 예정이고, 전환 계획에서 어디에 먼저 켜는지는 <Link to="/cs/crypto/pqc-migration-timelines-and-inventory">전환 일정 글</Link>이 맡습니다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 모두 2026-12-24에 열어 확인한 것입니다. 1,466과 1,498의 계산은 250바이트와 MSS 1,460을 가정한 설명용 값이며 측정값이 아닙니다.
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
          preview="배포 비율, 브라우저·라이브러리 기본값의 날짜, IPsec, 순수 ML-KEM 그룹, 첫 패킷 분할로 깨지는 접속의 비율은 원문을 열지 못했습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              한 CDN 사업자가 집계해 발표한 양자내성 키 교환 비율, 브라우저와 서버 라이브러리가 하이브리드를 기본으로 켠 시점, 첫 메시지 분할로 연결이 깨지는 비율과 핸드셰이크 지연 측정은 사업자 글에 있는 값이라 이 글에 옮기지 않았습니다.
            </p>
            <p className="leading-7">
              IPsec의 하이브리드 키 교환 문서의 번호와 상태, 순수 ML-KEM을 TLS에 쓰는 문서의 상태, OpenSSL의 그룹 지정 옵션도 이번에 열지 못했습니다. TLS 1.3의 재요청(HelloRetryRequest) 규칙은 RFC 8446을 다시 읽지 않고 기존 이해로 적었습니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            SecP256r1MLKEM768의 클라이언트 값은 몇 바이트일까요? (답: 65 + 1,184 = 1,249바이트이고 비밀 순서는 타원곡선이 앞입니다, 3·4절)
          </p>
          <p className="leading-7">
            ClientHello의 나머지 필드가 200바이트라면 하이브리드 값만 보낼 때 MSS 1,460에 들어가나요? (답: 200 + 1,216 = 1,416으로 들어갑니다. 경계는 나머지 필드 크기가 정합니다, 5절)
          </p>
          <p className="leading-7">
            ML-KEM 비밀을 X25519 비밀 뒤에 붙이면 어떻게 될까요? (답: X25519MLKEM768에서는 정의와 달라 두 쪽이 다른 키를 얻어 연결이 실패합니다, 4절)
          </p>
          <p className="leading-7">
            X25519MLKEM768에서 오가는 공개 값의 합은 X25519만 쓸 때의 몇 배일까요? (답: 2,336 ÷ 64 = 36.5배, 3절)
          </p>
          <p className="leading-7">
            OpenSSH 10.1이 경고를 띄웠다면 무엇을 확인해야 할까요? (답: 접속이 양자내성이 아닌 키 교환으로 맺어졌으므로 상대 서버의 버전과 키 교환 목록, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
