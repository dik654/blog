import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { HYBRID_TWO_SECRETS_SHORT } from "./viz/hybrid.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(why). 숫자는 ../hybrid-key-exchange-tls-ssh.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 새 키 교환을 켰더니 일부 접속만 끊기는 일이 생깁니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            웹 서버의 TLS 설정에 양자내성 하이브리드 그룹을 추가했다고 해 봅시다(설명용 가정 사례입니다). 대부분의 접속은 그대로인데 특정 사무실 망에서만 연결이 안 되고, 로그에는 서버가 받은 요청 자체가 없습니다.
          </p>
          <p className="leading-7">
            원인은 알고리즘의 보안이 아니라 바이트 수에 있는 경우가 많습니다. 하이브리드 키 교환은 클라이언트의 첫 메시지를 1,000바이트 넘게 키우고, 그 메시지가 한 패킷이라고 가정한 장비는 그 뒤의 일을 처리하지 못합니다.
          </p>
          <p className="leading-7">
            이 글은 그 바이트를 따라갑니다. TLS 1.3과 SSH에서 무엇이 몇 바이트로 오가는지, 두 비밀이 어떻게 하나의 키가 되는지, 어디서 막히는지, 켜진 것을 어떻게 확인하는지를 2026년 12월 기준의 표준 번호와 함께 봅니다.
          </p>
          <p className="leading-7">
            ML-KEM이 키를 만드는 원리는 <Link to="/cs/crypto/ml-kem-and-noisy-equations">ML-KEM 글</Link>이, TLS 핸드셰이크의 큰 흐름은 <Link to="/cs/p2p/tls-fundamentals">TLS 1.3 글</Link>이 맡습니다. 어떤 알고리즘이 표준이 됐는지의 지도는 <Link to="/cs/crypto/pqc-standards-map-and-families">양자내성암호 지도 글</Link>(같은 묶음에서 앞서 나올 글)에 있고, 이 글은 그 가운데 키 교환을 선로 위에서 봅니다.
          </p>
        </div>
        <ShortExplainer spec={HYBRID_TWO_SECRETS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 핵심은 둘입니다. 오가는 값이 32바이트에서 1,216바이트로 커지는 것, 그리고 두 비밀을 이어 붙여 한 키 유도에 넣어서 어느 한쪽이 깨져도 키가 남는 것입니다. 아래 절들이 이 둘을 바이트와 표준 문장으로 확인합니다.
          </p>
          <p className="leading-7">
            하이브리드가 지키는 것은 키 교환뿐입니다. 서버 인증서의 서명은 그대로 기존 알고리즘이라 인증 쪽의 전환은 <Link to="/cs/crypto/pq-certificates-and-signature-size">인증서와 서명 크기 글</Link>이 따로 다룹니다.
          </p>
        </div>
        <ContentBoundary article="hybrid-key-exchange-tls-ssh" />
      </section>

      <section id="why" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 둘을 겹쳐 쓰는 이유: 하나만 안전해도 키는 안전해야 합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            키 교환이 먼저 바뀌는 이유는 지금 녹음해 두었다가 나중에 푸는 공격 때문입니다. 미국 NIST의 전환 문서(IR 8547, 2026-10 최종)도 이 위협을 먼저 꼽고, 오래 보호해야 하는 데이터일수록 일찍 옮기라고 적습니다.
          </p>
          <p className="leading-7">
            그런데 ML-KEM은 2024년에 표준이 된 새 알고리즘이고 X25519는 오랫동안 검증된 알고리즘입니다. 새 것만 쓰면 아직 모르는 약점이 곧 전부의 약점이 되고, 옛 것만 쓰면 양자컴퓨터가 올 때 녹음된 통신이 풀립니다.
          </p>
          <p className="leading-7">
            하이브리드는 둘을 동시에 실행해 두 공유 비밀을 얻고 합쳐서 쓰는 방식입니다. 같은 문서는 하이브리드를 한쪽 알고리즘에 결함이 있을 때를 대비한 보험으로 설명하며, 두 구성 요소 가운데 적어도 하나가 안전하면 안전하도록 설계한다고 씁니다.
          </p>
          <p className="leading-7">
            값은 치러야 합니다. 두 키 교환을 모두 실행하니 계산이 늘고, 무엇보다 선로 위의 바이트가 늘어납니다. 다음 절은 그 바이트가 정확히 얼마인지를 표준 문서의 값으로 셉니다.
          </p>
        </div>
      </section>
    </>
  );
}
