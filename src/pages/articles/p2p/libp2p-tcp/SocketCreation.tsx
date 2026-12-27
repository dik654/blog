import PortReuseFallbackViz from "./viz/PortReuseFallbackViz";

export default function SocketCreation() {
  return (
    <section id="socket-creation" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">소켓 설정에 따라 대기 시간과 자원 사용이 달라진다</h2>
      <PortReuseFallbackViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          밥의 IPv4 주소를 받은 <code>create_socket</code>은 IPv4 TCP 소켓을 만들고 설정을 적용한 뒤 비차단 방식으로 바꾼다. <code>TCP_NODELAY</code>를 켜면 작은 쓰기를 모아 보내는 네이글(Nagle) 알고리즘이 꺼진다. 요청 지연을 줄일 수 있지만 패킷 수와 헤더를 보내는 비용이 늘 수 있다. 항상 200ms를 줄이거나 처리량까지 늘린다고 볼 수는 없다.
        </p>
        <p>
          수신 대기열 1024는 애플리케이션이 아직 accept하지 않은 연결을 위해 운영체제에 요청한 대기열 크기다. 실제 길이는 운영체제가 제한할 수 있다. 연결을 수락한 뒤에도 애플리케이션이 유지할 연결 수, 핸드셰이크 동시 처리 수와 메모리, 상대별 수락 한도를 따로 관리해야 한다. TTL은 IP 패킷이 거칠 수 있는 홉 수를 제한한다. 상대와의 연결 수명을 정하는 값은 아니다.
        </p>
        <p>
          <code>PortUse::Reuse</code>는 NAT를 거쳐 연결할 때 수신 대기에 쓴 로컬 포트를 나가는 연결에서도 써 보라는 요청이다. v0.57.1에서는 전역 설정 <code>Config::port_reuse(true)</code>에 효과가 없으므로 밥에게 연결할 때 <code>DialOpts::port_use</code>를 지정한다.
        </p>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          재사용할 주소에 소켓을 묶은 뒤 그 주소를 더 이상 쓸 수 없어 <code>connect</code>가 <code>AddrNotAvailable</code>을 돌려줄 수 있다. 이때는 소켓을 버리고 새 포트로 한 번 더 시도한다. 재사용을 요청해도 실제로 어떤 포트를 썼는지는 따로 확인해야 한다. 내 소켓과 상대 소켓의 주소, 새 포트로 다시 시도했는지를 함께 기록한다.
        </p>
      </div>
    </section>
  );
}
