import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { HYBRID_FIRST_PACKET_SHORT } from "./viz/hybrid.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 5(packet) → 6(ssh) → 7(standards). 숫자는 ../hybrid-key-exchange-tls-ssh.tsx 머리 주석. */
export default function Field() {
  return (
    <>
      <section id="packet" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 첫 메시지가 한 패킷을 넘으면 중간 장비가 먼저 시험받습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            RFC 9954는 이 문제를 직접 적습니다. 키 값 하나는 65,535바이트까지 담을 수 있어 ML-KEM의 모든 매개변수가 담기지만, 결과적으로 ClientHello가 한 패킷보다 커질 수 있다고 쓰고 있습니다.
          </p>
          <p className="leading-7">
            한 패킷의 용량은 이더넷의 MTU 1,500바이트에서 IP와 TCP 헤더 40바이트를 뺀 값, 곧 MSS 1,460바이트가 흔한 기준입니다(가정: 옵션 없는 IPv4). 첫 메시지가 이보다 크면 TCP가 두 조각으로 나눠 보냅니다.
          </p>
        </div>
        <ShortExplainer spec={HYBRID_FIRST_PACKET_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 첫 메시지는 어느 크기에서 넘치나"
          question="ClientHello에서 키 값을 뺀 나머지가 250바이트라면 X25519만 쓸 때와 하이브리드를 쓸 때 첫 메시지는 몇 바이트이고 MSS 1,460에 들어가나요?"
          scope="250바이트는 설명용 가정입니다(확장과 암호 목록의 길이에 따라 달라집니다). MSS 1,460은 옵션 없는 IPv4에서 MTU 1,500을 가정한 값입니다."
          steps={[
            {
              label: "X25519만",
              expression: "250 + 32",
              result: "282바이트",
              reason: "MSS 1,460 안에 한참 들어갑니다.",
            },
            {
              label: "하이브리드만",
              expression: "250 + 1,216",
              result: "1,466바이트",
              reason: "MSS보다 1,466 − 1,460 = 6바이트 많아 두 패킷이 됩니다.",
            },
            {
              label: "하이브리드와 X25519를 함께 제안",
              expression: "250 + 1,216 + 32",
              result: "1,498바이트",
              reason: "RFC 9954는 이렇게 둘을 나란히 제안하는 구성을 허용하고, 같은 알고리즘의 값을 두 번 보내지 않도록 재사용하게 합니다.",
            },
          ]}
          conclusion="나머지 필드가 조금만 달라져도 경계가 움직입니다. 그래서 환경에서 직접 보내 보는 시험이 숫자 계산보다 믿을 만합니다."
          caveats={["두 패킷이 되어도 TCP 자체는 정상입니다. 문제는 첫 패킷만 보고 분류하거나 차단하도록 만든 장비가 있을 때입니다.", "QUIC 위의 TLS는 첫 데이터그램을 1,200바이트 이상으로 채우고 그 안에서 조각을 나누므로 같은 계산이 다르게 적용됩니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            함께 제안하는 구성에는 이유가 있습니다. 하이브리드를 모르는 서버는 목록에서 X25519를 골라 답하고, 문서가 말하는 호환 목표대로 추가 왕복 없이 기존 방식으로 이어집니다. 하이브리드 값만 보냈는데 서버가 모르면 TLS 1.3의 일반 규칙상 재요청으로 왕복이 한 번 늘 수 있습니다(이번에 RFC 8446을 다시 열어 확인하지는 않았습니다).
          </p>
          <p className="leading-7">
            실제로 얼마나 많은 접속이 깨지는지는 이 글이 열어 확인한 자료로는 말할 수 없습니다. 한 사업자가 자기 망에서 측정한 비율이 있다고 알려져 있지만 원문을 확인하지 못했으므로 옮기지 않습니다. 환경마다 달라서 자기 경로에서 재는 것이 맞습니다.
          </p>
        </div>
      </section>

      <section id="ssh" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. SSH는 이미 기본값이 바뀌었고 이제 경고까지 합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            OpenSSH는 TLS보다 먼저 움직였습니다. OpenSSH 안내 문서(2026-12 확인)에 따르면 9.0(2022-04)부터 sntrup761x25519-sha512가 기본으로 제안됐고, 9.9에서 mlkem768x25519-sha256이 추가됐으며, 10.0(2025-04)부터 이 방식이 기본입니다.
          </p>
          <p className="leading-7">
            10.1부터는 양자내성이 아닌 키 교환으로 연결이 맺어지면 경고를 띄웁니다. 끄는 설정은 WarnWeakCrypto입니다. 접속 대상이 오래된 장비라서 경고가 뜨는 것이 바로 점검해야 할 목록이 됩니다.
          </p>
          <p className="leading-7">
            선로의 모양은 TLS와 비슷합니다. RFC 10042는 클라이언트가 ML-KEM 공개키와 X25519 키를 이어 붙인 값을, 서버가 ML-KEM 암호문과 X25519 키를 이어 붙인 값을 보내는 구조를 정합니다. 크기는 문서에 적혀 있지 않고 ML-KEM-768의 크기(1,184, 1,088)와 32바이트로 계산하면 각각 1,216과 1,120입니다.
          </p>
          <p className="leading-7">
            다른 점은 서버의 답이 호스트 키와 서명도 함께 싣는다는 것입니다. 문서는 큰 양자내성 메시지가 RFC 4253이 정한 최소 패킷 크기를 넘을 수 있다고 적지만 그 경우의 동작은 정의하지 않습니다. 구현 쪽 한도를 확인해야 합니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">방식 이름</th>
                <th className="py-2 pr-3">고전 쪽</th>
                <th className="py-2">문서</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">mlkem768x25519-sha256</td>
                <td className="py-2 pr-3">X25519</td>
                <td className="py-2">RFC 10042</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">mlkem768nistp256-sha256</td>
                <td className="py-2 pr-3">P-256</td>
                <td className="py-2">RFC 10042</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">mlkem1024nistp384-sha384</td>
                <td className="py-2 pr-3">P-384</td>
                <td className="py-2">RFC 10042</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">sntrup761x25519-sha512</td>
                <td className="py-2 pr-3">X25519</td>
                <td className="py-2">RFC 9941(ML-KEM이 아닌 다른 KEM)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            호스트 키와 사용자 키의 서명은 아직 그대로입니다. OpenSSH 문서는 서명에는 지금 녹음해 두었다가 나중에 푸는 위험이 없어 시급성이 다르다고 설명하고, 양자내성 서명은 앞으로 추가할 것이라고만 적습니다. 서명의 크기 문제는 <Link to="/cs/crypto/pq-certificates-and-signature-size">다음 글</Link>이 이어 받습니다.
          </p>
        </div>
      </section>

      <section id="standards" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 문서 번호와 상태는 2026년 12월 기준으로 이렇게 갈립니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            번호가 여럿이라 헷갈리기 쉬우므로 문서가 하는 일을 기준으로 정리합니다. 상태는 IETF 데이터 트래커와 RFC 본문 머리에서 2026-12-24에 확인했고, 표준 트랙 여부가 곧 널리 쓰인다는 뜻은 아닙니다.
          </p>
        </div>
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
                <td className="py-2 pr-3">RFC 9954</td>
                <td className="py-2 pr-3">TLS 1.3 하이브리드 키 교환의 설계 원칙</td>
                <td className="py-2">정보 제공용, 2026-07</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">RFC 10024</td>
                <td className="py-2 pr-3">세 하이브리드 그룹과 크기, 번호</td>
                <td className="py-2">표준 트랙, 2026-08</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">RFC 10042</td>
                <td className="py-2 pr-3">SSH용 ML-KEM 하이브리드 방식 이름 셋</td>
                <td className="py-2">정보 제공용, 2026-08</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">RFC 9958</td>
                <td className="py-2 pr-3">엔지니어를 위한 양자내성암호 개관</td>
                <td className="py-2">정보 제공용, 2026-06</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">NIST IR 8547</td>
                <td className="py-2 pr-3">전환 일정, ML-KEM-768 기본 권고, 하이브리드 허용</td>
                <td className="py-2">최종, 2026-10</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그룹 이름은 번호와 함께 외워 두면 캡처를 읽을 때 쓸모가 있습니다. 0x11EC가 보이면 X25519MLKEM768입니다. 이 그룹만 RFC 10024가 권장으로 표시하고, 나머지 둘은 권장하지 않음으로 둡니다.
          </p>
          <p className="leading-7">
            순수 ML-KEM만 쓰는 TLS 그룹은 이 글이 상태를 열어 확인하지 못했습니다. 하이브리드는 두 알고리즘을 모두 실행하는 비용 때문에 영구한 답이 아니라 전환기의 답이라는 시각도 있지만, 어느 쪽으로 정리될지는 문서가 정하지 않았습니다.
          </p>
        </div>
      </section>
    </>
  );
}
