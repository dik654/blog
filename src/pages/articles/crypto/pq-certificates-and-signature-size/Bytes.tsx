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
        <h2 className="mb-6 text-2xl font-bold">3. 14,724바이트는 TCP의 첫 전송량과 QUIC의 3배 한도에 걸립니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            바이트가 늘면 무엇이 곤란해지는지는 전송의 시작 규칙에서 나옵니다. 연결 직후의 TCP는 응답을 기다리지 않고 보낼 수 있는 양(초기 창)이 정해져 있고, 그 양을 넘는 부분은 상대의 확인을 받은 뒤에 갑니다.
          </p>
          <p className="leading-7">
            RFC 6928(실험적 문서)의 식은 min(10 × MSS, max(2 × MSS, 14,600))이라 MSS가 1,460바이트면 14,600바이트입니다. 서버가 핸드셰이크에서 보내는 인증서 사슬이 이보다 크면 왕복이 하나 늘 수 있습니다.
          </p>
          <p className="leading-7">
            QUIC은 더 엄격합니다. RFC 9000 8.1절에 따르면 서버는 주소가 확인되기 전에 받은 바이트의 세 배를 넘겨 보낼 수 없고, 클라이언트의 첫 데이터그램은 1,200바이트 이상이어야 합니다. 그래서 첫 응답의 한도는 3 × 1,200 = 3,600바이트입니다.
          </p>
        </div>
        <CertStackViz />
        <ShortExplainer spec={PQ_CERT_BYTES_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 인증서 사슬이 시작 규칙에 부딪히는 곳"
          question="서명과 공개키만 센 14,724바이트는 TCP 초기 창과 QUIC 첫 응답 한도를 얼마나 넘나요?"
          scope="MSS 1,460바이트(옵션 없는 IPv4, MTU 1,500 가정). 초기 창은 10 × 1,460. QUIC은 클라이언트 첫 데이터그램을 최소값 1,200바이트로 둡니다. TLS 기록 헤더와 나머지 메시지는 세지 않습니다."
          steps={[
            {
              label: "TCP 초기 창",
              expression: "10 × 1,460",
              result: "14,600바이트",
              reason: "응답을 기다리지 않고 보낼 수 있는 양입니다.",
            },
            {
              label: "초과분",
              expression: "14,724 − 14,600",
              result: "124바이트",
              reason: "서명과 공개키만으로 이미 넘고, 나머지 바이트까지 더하면 더 넘으므로 왕복이 한 번 느는 쪽이 기본입니다.",
            },
            {
              label: "QUIC 첫 응답 한도",
              expression: "3 × 1,200",
              result: "3,600바이트",
              reason: "서버가 주소 확인 전에 보낼 수 있는 상한입니다.",
            },
            {
              label: "한도 밖",
              expression: "14,724 − 3,600",
              result: "11,124바이트",
              reason: "이 양은 클라이언트의 응답을 받은 뒤에야 보낼 수 있습니다.",
            },
          ]}
          conclusion="ML-DSA-44만 써도 인증서 사슬이 첫 전송량을 넘고, QUIC에서는 한도의 4배 넘게 커서 여러 번에 나뉩니다."
          caveats={["기존 알고리즘의 384바이트는 두 한도 모두 안에 한참 들어갑니다.", "실제 서버는 인증서 압축을 쓰기도 하지만 서명은 압축되지 않아 이 글은 압축 효과를 계산에 넣지 않았습니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 계산은 한 방향의 하한입니다. 한 등급 높은 ML-DSA-65는 20,449바이트이고 가장 작은 서명 가운데 하나인 SLH-DSA-128s는 서명이 7,856바이트라서 다섯 개면 39,280바이트가 넘습니다(FIPS 205의 값, <Link to="/cs/crypto/post-quantum-signatures#comparison">서명 글의 9절</Link>).
          </p>
          <p className="leading-7">
            바이트가 곧 시간입니다. 응답 한 번을 더 기다리는 값은 왕복 시간만큼이라 지연이 큰 모바일 망일수록 비쌉니다. 이 글은 지연의 실측값을 싣지 않았고, 사업자가 측정한 느려짐 비율도 원문을 열지 못해 쓰지 않았습니다.
          </p>
        </div>
      </section>

      <section id="why-slow" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 인증이 늦은 이유는 크기만이 아니라 급하지 않고 바꿀 사람이 많아서입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            첫째 이유는 시급성의 차이입니다. 키 교환은 지금 녹음해 나중에 풀 수 있어서 오늘 바꿔야 합니다. 서명은 위조하려면 공격자가 실시간으로 개인키를 구해야 하므로, OpenSSH 안내 문서도 서명에는 이런 소급 위험이 없다고 적습니다.
          </p>
          <p className="leading-7">
            그렇다고 서명이 영영 안전한 것은 아닙니다. 양자컴퓨터가 생기는 날 이후에 유효한 서명은 위조될 수 있고, 장기간 바뀌지 않는 키(부트 롬, 펌웨어 검증 키, 루트 인증서)는 그날 전에 교체되어야 합니다. 급한 순서가 다를 뿐 기한이 없는 것은 아닙니다.
          </p>
          <p className="leading-7">
            둘째 이유는 바꿀 사람의 수입니다. 키 교환은 클라이언트와 서버 소프트웨어만 맞으면 되지만, 서명은 인증 기관, 브라우저와 운영체제의 신뢰 목록을 관리하는 곳, 투명성 로그 운영자, 사이트 운영자가 함께 움직여야 바뀝니다.
          </p>
          <p className="leading-7">
            셋째 이유는 대안이 아직 없다는 것입니다. 표준이 된 양자내성 서명은 ML-DSA, SLH-DSA, 상태를 가진 해시 서명 셋이라고 IR 8547은 정리하고, 이들은 모두 기존 서명보다 큽니다. 더 작은 서명 후보의 상태는 이 글이 확인하지 못했습니다.
          </p>
          <p className="leading-7">
            그러니 남는 길은 둘입니다. 큰 서명을 그대로 받아들이고 그 비용을 줄이거나, 서명을 덜 보내도록 인증서의 구조를 바꾸거나. 다음 절이 이 선택지를 놓고 견줍니다.
          </p>
        </div>
      </section>
    </>
  );
}
