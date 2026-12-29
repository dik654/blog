import { SECTION_4 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PQ_CERT_BYTES_SHORT } from "./viz/bytes.shorts";
import CertStackViz from "./viz/CertStackViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(bytes) → 4(why-slow). 숫자는 ../pq-certificates-and-signature-size.tsx 머리 주석. */
export default function Bytes() {
  return (
    <>
      <section id="bytes" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 첫 전송 한도와 14,724바이트를 비교한다</h2>
        <CertStackViz />
        <div className={PROSE}>
          <p className="leading-7">
            연결을 막 시작한 TCP에는 상대의 확인을 기다리지 않고 보낼 수 있는 양이 정해져 있다. 이를 초기 창이라고 한다. 이 한도를 채웠다면 상대가 받은 양을 확인해 준 뒤에 나머지를 보낸다.
          </p>
          <p className="leading-7">
            실험적 문서인 RFC 6928에 나온 초기 창 상한은 min(10 × MSS, max(2 × MSS, 14,600))이다. 한 세그먼트에 실을 수 있는 최대 데이터 크기인 MSS가 1,460바이트라면 상한은 14,600바이트다. 서버가 그보다 많이 보내야 하면 왕복이 한 번 늘 수 있다.
          </p>
          <p className="leading-7">
            RFC 9000 8.1절에 따르면 QUIC 서버는 상대 주소를 확인하기 전까지 받은 바이트 수의 세 배까지만 보낼 수 있다. 클라이언트가 처음 보내는 데이터그램은 1,200바이트 이상이다. 서버가 1,200바이트만 받은 경우 첫 응답 한도는 3 × 1,200 = 3,600바이트다.
          </p>
        </div>

        <ShortExplainer spec={PQ_CERT_BYTES_SHORT} />
        <CalculationWalkthrough
          title="서명과 공개키가 첫 전송 한도를 넘는 양"
          question="서명과 공개키만 센 14,724바이트는 TCP 초기 창과 QUIC 첫 응답 한도를 각각 얼마나 넘을까?"
          scope="MSS 1,460바이트(옵션 없는 IPv4, MTU 1,500 가정). 초기 창은 10 × 1,460. QUIC은 클라이언트 첫 데이터그램을 최솟값인 1,200바이트로 두고 주소 확인 전이라고 가정한다. TLS 레코드 헤더와 다른 메시지는 제외한다."
          steps={[
            {
              label: "TCP 초기 창",
              expression: "10 × 1,460",
              result: "14,600바이트",
              reason: "응답을 기다리지 않고 보낼 수 있는 양이다.",
            },
            {
              label: "초과분",
              expression: "14,724 − 14,600",
              result: "124바이트",
              reason: "서명과 공개키만으로 이미 상한을 넘는다. 다른 바이트까지 더하면 초과분은 더 커지고 왕복이 한 번 늘 수 있다.",
            },
            {
              label: "QUIC 첫 응답 한도",
              expression: "3 × 1,200",
              result: "3,600바이트",
              reason: "서버가 주소 확인 전에 보낼 수 있는 상한이다.",
            },
            {
              label: "한도 밖",
              expression: "14,724 − 3,600",
              result: "11,124바이트",
              reason: "나머지를 보내려면 주소를 확인하거나 데이터를 더 받아 한도가 늘어야 한다.",
            },
          ]}
          conclusion="이 예에서 ML-DSA-44의 합계는 TCP 초기 창을 넘고 QUIC의 첫 응답 한도보다 4배 이상 크다."
          caveats={["Ed25519의 합계 384바이트는 두 한도보다 작다.", "실제 서버는 인증서를 압축하기도 한다. 서명 자체는 압축해도 크기가 거의 줄지 않으므로 이 계산에서는 압축 효과를 제외한다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            앞에서 구한 값은 서버가 보내는 양의 하한이다. ML-DSA-65로 바꾸면 합계가 20,449바이트다. FIPS 205의 SLH-DSA-128s는 서명이 하나에 7,856바이트이므로 다섯 개면 정확히 39,280바이트다. 다른 크기는 <Link to="/cs/crypto/post-quantum-signatures#comparison">서명 글의 9절</Link>에서 비교한다.
          </p>
          <p className="leading-7">
            확인을 한 번 더 기다리면 그만큼 연결이 늦어질 수 있다. 왕복 시간이 긴 모바일 망에서는 이 차이가 더 크게 느껴진다. 여기서는 지연을 실측하지 않았다. 사업자가 발표한 지연 비율도 원문에서 확인하지 못해 싣지 않았다.
          </p>
        </div>
      </section>

      <section id="why-slow" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 인증서는 발급 기관과 브라우저도 함께 바꿔야 한다</h2>
        <ShortExplainer spec={SECTION_4} />
        <div className={PROSE}>
          <p className="leading-7">
            먼저 교체 시기를 정하는 기준이 다르다. 오랫동안 비밀을 지켜야 하는 통신은 지금부터 보호해야 한다. OpenSSH 안내에 따르면 접속할 때 이미 확인을 마친 서명에는 과거 통신의 기밀을 계속 지켜야 하는 문제가 그대로 생기지 않는다.
          </p>
          <p className="leading-7">
            다만 앞으로 오랫동안 서명을 확인할 장치는 검증 키를 제때 갱신할 수 있어야 한다. 부트 롬의 키, 펌웨어 검증 키, 오래 쓰는 루트 인증서처럼 바꾸는 데 시간이 걸리는 항목은 미리 교체 일정을 잡아야 한다.
          </p>
          <p className="leading-7">
            참여하는 곳도 많다. 키 교환은 클라이언트와 서버가 맞추면 된다. 인증서는 인증 기관, 브라우저와 운영체제의 신뢰 목록 관리자, 투명성 로그 운영자, 사이트 운영자가 함께 바꿔야 한다.
          </p>
          <p className="leading-7">
            서명 크기도 걸림돌이다. NIST IR 8547에 나오는 표준 양자내성 서명에는 ML-DSA와 SLH-DSA, 상태를 관리하는 해시 기반 서명이 있다. 모두 여기서 비교한 기존 서명보다 크다. 더 작은 서명 후보의 상태는 확인하지 못했다.
          </p>
          <p className="leading-7">
            전송량을 줄이려면 큰 서명을 주고받는 비용을 낮추거나, 인증서 구조를 바꿔 보내는 서명 수를 줄여야 한다. 전환을 기다리는 선택까지 포함해 세 가지 대응을 비교해 보자.
          </p>
        </div>
      </section>
    </>
  );
}
