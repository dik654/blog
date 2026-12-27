import ShortExplainer from "@/components/viz/ShortExplainer";
import { QUIC_PEER } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import { QuicFlowViz, QuicStackViz } from "./viz/ModernQuicViz";
import HolePunchRaceViz from "./viz/HolePunchRaceViz";

export default function ModernLibp2pQuicArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">
            rust-libp2p v0.57.1 · libp2p-quic 0.14.0
          </p>
          <h2 className="text-3xl font-bold tracking-tight">
            UDP 주소 하나로 어떻게 밥과 여러 통신을 주고받을까?
          </h2>
          <QuicStackViz />
        </header>
        <p className="text-lg leading-8">
          rust-libp2p의 QUIC은 밥(Bob)의 UDP 주소로 연결해 TLS로 확인한 실제 PeerId와 QUIC 연결을 돌려준다. 그 연결 안에 양방향 스트림을 여러 개 열 수 있다. TCP 경로처럼 Noise나 Yamux를 따로 더할 필요가 없다. 그래도 응용 프로토콜에 합의하고 받은 내용이 요청한 CID와 맞는지 확인하는 일은 남는다.
        </p>
        <p>
          앨리스(Alice)가 제공자 기록에서 <code>/ip4/203.0.113.7/udp/4001/quic-v1/p2p/12D3KooWBob</code>을 얻었다고 하자. 밥의 ID는 예시로 줄여 썼다. 주소를 해석해 UDP 통신 지점을 고르고 TLS 인증서에서 신원을 확인한다. 이어서 QUIC 연결의 스트림으로 급여 보고서를 요청하고 받은 블록을 CID A와 대조한다. UDP는 주소와 포트 사이에 데이터그램을 나르고 QUIC이 그 위에 신뢰성 있는 전송과 TLS, 스트림을 더한다.
        </p>
        <p>
          앞서 살펴본 TCP의 <a className="text-primary hover:underline" href="/cs/p2p/libp2p-tcp#overview">소켓 관리</a>, Noise의 <a className="text-primary hover:underline" href="/cs/p2p/libp2p-noise#overview">신원 확인</a>, Yamux의 <a className="text-primary hover:underline" href="/cs/p2p/libp2p-yamux#overview">하위 스트림</a>과 비교해 보자. 확인 응답(ACK), 손실과 연결 ID의 원리는 <a className="text-primary hover:underline" href="/cs/p2p/quic-fundamentals#overview">QUIC 기초</a>에서 다룬다.
        </p>
      </section>

      <section id="identity-stream" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">01 · 연결을 맺고 스트림을 열 때</p>
          <h2 className="mt-2 text-2xl font-bold">
            인증서로 확인한 PeerId는 밥의 ID와 같을까?
          </h2>
          <ShortExplainer spec={QUIC_PEER} />
        </header>
        <p>
          전송 계층은 IP와 UDP 포트, <code>quic-v1</code>과 선택 항목인 <code>/p2p/PeerId</code>를 읽는다. TLS 핸드셰이크를 마치면 인증서에서 실제 상대의 PeerId를 얻고 QUIC 연결과 함께 반환한다.
        </p>
        <p>
          이 버전의 일반 연결 경로에서는 주소 끝에 쓴 ID와 실제 ID가 다른 경우를 이 단계에서 바로 거절하지 않는다. 상위 계층의 Swarm과 연결 관리자가 요청한 밥의 ID와 확인한 PeerId를 대조한 뒤에야 연결을 받아들일 수 있다.
        </p>
        <p>
          Quinn에서 나가는 양방향 스트림은 <code>open_bi()</code>로 열고 들어오는 스트림은 <code>accept_bi()</code>로 받는다. 스트림이 열려도 밥이 급여 보고서 요청을 수락했거나 블록을 보냈는지는 알 수 없다. 양쪽이 쓸 프로토콜에 합의하고 요청과 응답에 제한 시간을 둔다. 받은 바이트가 CID A와 맞는지도 검증해야 한다.
        </p>
        <p>
          이 구현에서는 양방향 스트림만 쓴다. QUIC 데이터그램과 단방향 스트림, 연결 이동은 꺼져 있다. QUIC 표준이 지원하는 기능도 쓰려는 어댑터의 설정을 확인해야 한다.
        </p>

        <div id="paper-rust-libp2p-quic-transport-0571">
          <CitationBlock
            source="rust-libp2p v0.57.1 — quic transport.rs · connection/connecting.rs"
            citeKey={1}
            type="code"
            href="https://github.com/libp2p/rust-libp2p/tree/2fed78f/transports/quic/src"
          >
            <p><strong>문제</strong> QUIC 주소를 어떻게 상대 인증을 마친 libp2p 연결로 바꿀까?</p>
            <p><strong>기여</strong> 주소 해석과 통신 지점 선택, TLS 인증서에서 PeerId를 얻어 연결과 함께 넘기는 과정을 구현한다.</p>
            <p><strong>전제</strong> v0.57.1의 설정과 호환되는 libp2p TLS 인증서, 상위 계층의 ID 대조를 전제로 한다.</p>
            <p><strong>근거 범위</strong> 연결 시도와 수신 대기, 실제 상대 확인과 연결 성립까지 다룬다.</p>
            <p><strong>말하지 않는 것</strong> 서비스 이용 권한이나 콘텐츠 제공 가능 여부, 내용의 무결성까지 보장하지 않는다.</p>
          </CitationBlock>
        </div>
        <div id="paper-rust-libp2p-quic-stream-0571">
          <CitationBlock
            source="rust-libp2p v0.57.1 — quic connection.rs · stream.rs"
            citeKey={2}
            type="code"
            href="https://github.com/libp2p/rust-libp2p/tree/2fed78f/transports/quic/src/connection"
          >
            <p><strong>문제</strong> QUIC 연결 하나에서 독립적인 여러 libp2p 바이트 스트림을 제공한다.</p>
            <p><strong>기여</strong> 양방향 스트림을 열고 받는 절차와 읽기, 쓰기, 종료, 연결 전체가 닫힐 때의 처리를 구현한다.</p>
            <p><strong>전제</strong> 핸드셰이크를 마친 뒤 스트림과 연결에 전송 여유가 남았다고 가정한다.</p>
            <p><strong>근거 범위</strong> 내 쪽의 StreamMuxer API와 Quinn 스트림을 이어 주는 어댑터를 다룬다.</p>
            <p><strong>말하지 않는 것</strong> 상대의 요청 처리와 정확히 한 번의 실행, 영구 저장 확인을 보장하지 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="hole-punching" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">02 · 기존 소켓으로 직접 연결을 시도할 때</p>
          <h2 className="mt-2 text-2xl font-bold">
            직접 연결과 중계 중 어느 경로를 쓸까?
          </h2>
          <HolePunchRaceViz />
        </header>
        <p>
          일반 연결에서는 수신에 쓰던 통신 지점을 재사용하거나 주소 체계에 맞는 송신 지점을 새로 만든다. 양쪽이 주소를 맞추고 수신자(Listener) 역할로 홀 펀칭을 시도하려면 주소에 PeerId가 있고 재사용할 수신 소켓도 열려 있어야 한다. 같은 상대 주소로 이미 시도 중이라면 두 번째 요청은 거절한다.
        </p>
        <p>
          구현은 약속한 상대에게 임의의 64바이트를 UDP로 보내고 10~200ms 중 임의의 시간을 기다린 뒤 다시 보낸다. 이 반복에도 핸드셰이크의 기본 제한 시간인 5초를 쓴다. 그 안에 상대 주소가 맞는 QUIC 연결이 들어오면 대기하던 쪽으로 넘긴다. 시간 초과가 먼저면 직접 연결은 실패한다. NAT가 주소를 대응시킬 기회를 만들더라도 연결 성공을 보장하지는 않는다.
        </p>

        <AlgorithmBlock
          title="QUIC 직접 연결 시도 한 건을 마치는 순서"
          input={[
            "role = Listener, remote = 203.0.113.7:4001",
            "multiaddr expected peer = Bob",
            "수신 중인 UDP 소켓과 핸드셰이크 제한 시간 5초",
          ]}
          steps={[
            {
              code: "require /p2p/PeerId and choose eligible listener",
              note: "주소 끝에 기대한 PeerId가 없거나 재사용할 리스너가 없으면 이 방식으로 연결하지 않는다.",
            },
            {
              code: "clone UDP socket; register attempt by remote SocketAddr",
              note: "같은 상대에게 연결을 시도하고 있으면 두 번째 요청은 HolePunchInProgress로 거절한다.",
            },
            {
              code: "loop: send 64 random bytes; sleep random 10..200ms",
              note: "양쪽 NAT에 주소 대응을 만들기 위한 패킷이다. 이 단계에서는 QUIC 연결 결과를 알 수 없다.",
            },
            {
              code: "race matching inbound connection vs handshake timeout 5s",
              note: "전송 계층을 poll하다 같은 상대 주소에서 시작한 수신 연결을 발견하면 대기하던 쪽에 넘긴다.",
            },
            {
              code: "return observed PeerId + Connection; upper layer checks target",
              note: "이 경로에서는 기대한 ID와 다르면 경고를 기록하고 실제 ID를 돌려준다. 상위 계층에서 대조해야 한다.",
            },
          ]}
          output="직접 QUIC 연결 또는 중복 시도, 리스너, 입출력, 핸드셰이크 시간 초과 오류"
        />

        <p>
          내 주소와 상대 주소, 소켓 재사용 여부, 기대한 ID와 실제 PeerId, 시간 초과와 중계로 전환한 이유를 기록한다. 대칭형 NAT나 UDP를 차단한 환경에서는 직접 연결이 안 될 수 있다. 대기와 재시도에 한도를 두고 중계나 다른 전송 방식으로 넘어간다.
        </p>
        <div id="paper-rust-libp2p-quic-holepunch-0571">
          <CitationBlock
            source="rust-libp2p v0.57.1 — quic transport.rs · hole_punching.rs"
            citeKey={3}
            type="code"
            href="https://github.com/libp2p/rust-libp2p/tree/2fed78f/transports/quic/src"
          >
            <p><strong>문제</strong> NAT 뒤에 있는 두 기기가 기존 UDP 주소 대응을 이용해 직접 QUIC 연결을 시도한다.</p>
            <p><strong>기여</strong> 재사용할 소켓을 고르고 중복 요청을 거절한다. UDP로 연결을 시도하는 동안 수신과 시간 초과 중 어느 쪽이 먼저인지 확인한다.</p>
            <p><strong>전제</strong> 양쪽이 주소를 맞췄고 요청한 PeerId와 재사용할 수신 지점이 있어야 한다.</p>
            <p><strong>근거 범위</strong> 한 노드에서 양쪽의 동시 연결 시도를 관리하고 들어온 연결을 맞추는 과정이다.</p>
            <p><strong>말하지 않는 것</strong> 모든 NAT에서 직접 도달하거나 중계 없이 계속 연결된다는 보장은 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="release" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">03 · 전송 한도와 완료 확인</p>
          <h2 className="mt-2 text-2xl font-bold">
            지금 더 보낼 수 있는 양은 세 한도 중 가장 작다
          </h2>
          <QuicFlowViz />
        </header>
        <p>
          스트림의 허용량이 남았어도 연결 전체의 한도를 다 썼거나 혼잡 때문에 보낼 여유가 없다면 쓰기가 멈춘다. 밥의 애플리케이션이 읽지 않는데도 버퍼만 키우면 메모리와 대기 시간이 늘 수 있다.
        </p>
        <ExplainedFormula
          question="보고서 스트림에서 지금 추가로 전송할 수 있는 바이트의 상한은 얼마일까?"
          idea={<>수신자가 허용한 스트림별 한도와 연결 전체의 한도, 네트워크에서 더 보낼 수 있는 양을 함께 지켜야 한다. 셋 중 가장 작은 값이 상한이다.</>}
          formula={String.raw`W_{eff}=\min(S,C,N)`}
          mobileFormula={String.raw`W_{eff}=\min(S,C,N)`}
          annotatedFormula={String.raw`W_{eff}=\min(\underbrace{S}_{\text{stream}},\underbrace{C}_{\text{connection}},\underbrace{N}_{\text{network}})`}
          operations={[
            {
              expression: String.raw`\min(S,C,N)`,
              annotation: [
                "수신 쪽의 스트림 한도와 연결 한도,",
                "네트워크 여유 중 가장 작은 값을 선택",
                "64·256·96 KiB이면 스트림 한도인 64 KiB",
              ],
            },
          ]}
          terms={[
            { symbol: "S", name: "stream credit", description: "이 스트림에서 수신자가 허용한 양 중 아직 쓰지 않은 바이트 수다." },
            { symbol: "C", name: "connection credit", description: "모든 스트림이 공유하는 연결 한도에서 남은 양이다." },
            { symbol: "N", name: "network budget", description: "확인 응답과 손실을 바탕으로 지금 네트워크에 더 보낼 수 있다고 판단한 양이다." },
          ]}
          assumptions={[
            "같은 시점의 남은 양을 같은 바이트 단위로 비교한다.",
            "64, 256, 96 KiB는 계산 예시다. 라이브러리의 기본값은 아니다.",
            "애플리케이션이 계속 읽고 연결은 종료 중이 아니라고 가정한다.",
          ]}
          interpretation="64 KiB, 256 KiB, 96 KiB 중 최솟값은 64 KiB다. 이 순간에는 스트림 한도가 가장 작다. 실제 처리량이나 완료 시간은 이 값만으로 알 수 없다."
        />
        <p>
          이 버전의 기본값은 핸드셰이크 제한 시간 5초, 유휴 제한 시간 10초, 연결 유지 신호 간격 5초다. 들어오는 양방향 스트림은 최대 256개다. 수신 창은 스트림 하나에 10,000,000바이트, 연결 전체에 15,000,000바이트다.
        </p>
        <p>
          이 수치는 특정 구현의 기본값이다. 실제 부하에서 메모리와 p95, p99를 함께 측정해야 한다.
        </p>
        <p>
          통신 지점 선택과 핸드셰이크 완료, 실제 PeerId 확인, 스트림 열기, 프로토콜 협상, 첫 바이트와 CID 검증 시각을 같은 요청 ID로 기록한다. 새 연결과 기존 연결의 새 스트림을 구분한다. 단계별 백분위수와 전체 백분위수도 각각 원래 표본에서 구한다.
        </p>
        <p>
          배포 전에는 상대 ID 불일치와 프로토콜 협상 실패, 스트림 초기화, 연결 종료, 전송 중단, 직접 연결 시간 초과와 중계 전환을 따로 확인한다. 검증하지 못한 불완전한 블록은 공개하지 않는다. 여러 번 보내도 효과가 같은 CID 요청만 횟수를 제한해 재시도한다.
        </p>
      </section>
    </article>
  );
}
