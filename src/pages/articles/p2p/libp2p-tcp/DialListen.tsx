import AlgorithmBlock from "@/components/ui/algorithm-block";
import InboundAdmissionViz from "./viz/InboundAdmissionViz";

export default function DialListen() {
  return (
    <section id="dial-listen" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">포트 0은 왜 수신할 때만 쓸 수 있을까?</h2>
      <InboundAdmissionViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          밥에게 연결하려면 TCP 전송 계층이 주소에서 <code>ip4</code>와 <code>tcp/4001</code>을 읽어 <code>203.0.113.7:4001</code>로 바꾼다. 목적지 포트가 0이거나 IP가 지정되지 않았거나 주소 형식을 지원하지 않으면 통신을 시작하기 전에 <code>MultiaddrNotSupported</code>로 거부한다.
        </p>
        <p>
          <code>/dns4/bob.example/tcp/4001</code>이면 DNS를 처리하는 전송 계층이 먼저 이름을 IP 주소 후보로 바꾼다. TCP는 변환이 끝난 주소를 받는다. 여러 주소에 동시에 연결해 보고 선택하지 않은 작업을 취소하는 일도 상위 계층에서 맡는다.
        </p>
        <p>
          <code>dial()</code>은 소켓을 준비한다. 실제 <code>connect</code>는 반환된 작업(future)을 처음 poll할 때 시작한다. <code>EINPROGRESS</code>와 <code>WouldBlock</code>은 실행 환경이 준비를 알릴 때까지 기다린다는 뜻이다. 시간 초과와 연결 거절, 도달 불가, 취소를 각각 기록한다. 작업을 버렸을 때 소켓과 타이머도 정리되는지 확인한다.
        </p>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          수신할 때는 로컬 주소에 소켓을 묶고 운영체제가 정한 실제 주소를 <code>NewAddress</code>로 알린다. 포트 0을 요청했다면 바인딩을 마친 뒤에야 실제 포트를 알 수 있다. accept로 받은 스트림은 아직 상대의 PeerId를 모르는 연결 후보다. 수락 한도와 핸드셰이크 제한 시간을 적용하고 상대를 확인한 뒤에야 연결된 상대로 센다.
        </p>
      </div>

      <AlgorithmBlock
        title="밥에게 TCP 연결을 시도할 때 갈리는 경로"
        input={[
          "addr = /ip4/203.0.113.7/tcp/4001",
          "DialOpts.port_use는 New 또는 Reuse",
          "Config = nodelay true, backlog 1024, OS TTL",
        ]}
        steps={[
          {
            code: "socket_addr = multiaddr_to_socketaddr(addr)",
            note: "IP와 TCP 포트 조합을 지원하지 않거나 목적지 포트가 0이거나 IP가 지정되지 않았으면 통신 전에 거부한다.",
          },
          {
            code: "socket = create_socket(socket_addr, port_use)",
            note: "주소 체계와 설정에 맞춰 비차단 소켓을 만든다.",
          },
          {
            code: "return lazy future; on first poll: optional bind, then connect",
            note: "dial을 부른 시각과 실제 connect를 시작한 시각을 구분한다.",
          },
          {
            code: "if Reuse bind succeeded and connect returned AddrNotAvailable, retry once with PortUse::New",
            note: "재사용할 주소에 소켓을 묶었어도 실제 연결에서는 새 포트를 쓸 수 있다.",
          },
          {
            code: "await runtime stream readiness; return TcpStream or io::Error",
            note: "바이트를 순서대로 전달할 스트림을 얻는다. 밥의 PeerId는 다음 Noise 단계에서 확인한다.",
          },
        ]}
        output="TcpStream 또는 주소 해석, 바인딩, 연결, 실행 환경의 입출력 단계에서 발생한 구체적인 오류"
      />
    </section>
  );
}
