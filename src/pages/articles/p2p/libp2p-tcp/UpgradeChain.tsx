import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ReadyTimelineViz from "./viz/ReadyTimelineViz";

export default function UpgradeChain() {
  return (
    <section id="upgrade-chain" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">TCP 연결 28.4ms와 사용 준비 49.4ms의 차이</h2>
      <ReadyTimelineViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          <code>TcpStream</code>에서 먼저 보안 프로토콜 ID에 합의한 뒤 <Link to="/cs/p2p/libp2p-noise">Noise</Link> 핸드셰이크를 진행한다. 성공하면 상대의 PeerId와 인증을 마친 암호화 통로가 생긴다. 그 위에서 Yamux처럼 양쪽이 지원하는 다중화 방식을 고른다. 마지막 결과만 <Link to="/cs/p2p/libp2p">Swarm</Link>의 연결 풀로 넘긴다.
        </p>
        <p>
          보안 협상을 마쳐야 다중화 협상을 진행할 수 있으므로 제한 시간과 오류를 단계별로 구분한다. 밥과의 소켓 연결에 28ms가 걸린 뒤 Noise에서 시간이 초과됐다면 네트워크로 밥의 주소에 도달했어도 상대 인증은 실패한 셈이다.
        </p>
        <p>
          전체 timeout 하나만 두면 어떤 protocol과 message에서 멈췄는지 알 수
          없습니다. Slowloris가 handshake slot을 오래 점유하는지도 놓치기 쉽습니다.
        </p>
        <h3>같은 조건에서 성능을 비교하려면</h3>
        <p>
          TCP에 Noise와 Yamux를 더한 경로를 QUIC과 비교할 때는 양 끝점과 주소 체계, 왕복 시간과 손실률, 인증 정책을 맞춘다. 새 세션인지 기존 세션인지, 애플리케이션 스트림 수와 보낼 데이터도 같아야 한다.
        </p>
        <p>
          연결과 인증을 마친 시각, 애플리케이션의 첫 바이트가 도착한 시각, CPU 사용량, 실제 전송량과 실패 뒤 정리까지 함께 잰다. TCP가 3단계이고 QUIC이 1단계라는 이유로 속도도 일정한 배수만큼 차이 난다고 할 수 없다.
        </p>
        <h3>실패했을 때 어떤 자원이 남는지 확인한다</h3>
        <ul>
          <li>양쪽이 함께 쓸 보안 또는 다중화 프로토콜이 없으면 기본 소켓이 즉시 닫히는지 확인한다.</li>
          <li>Noise가 확인한 PeerId가 기대한 값과 다르면 연결 풀이 다중화 통로를 닫고 사용 가능한 연결로 등록하지 않는지 확인한다.</li>
          <li>협상 시간이 초과되거나 취소되면 소켓, 비동기 작업, 버퍼와 측정에 쓴 이름표까지 정리되는지 확인한다.</li>
          <li>과부하에서는 들어와 대기 중인 연결, 성립한 연결, 하위 스트림의 한도를 따로 확인한다.</li>
        </ul>
      </div>


      <CalculationWalkthrough
        title="앨리스가 밥과의 연결을 Swarm에 넘기기까지"
        question="TCP 연결에 28ms가 걸렸는데 Swarm에서 이 연결을 쓰기까지 왜 약 49ms가 걸릴까?"
        scope="예시에서 주소 해석과 소켓 준비 0.4ms, TCP 연결 28ms, Noise 17ms, Yamux 4ms가 차례로 걸린다고 가정한다. 실제 성능 측정값은 아니다."
        steps={[
          {
            label: "소켓 준비",
            expression: "주소 해석 + 설정 적용",
            result: "0.4ms",
            reason: "아직 SYN을 보내 연결을 확정하기 전이다.",
          },
          {
            label: "Raw TCP stream",
            expression: "0.4ms + 28ms connect",
            result: "28.4ms",
            reason: "바이트를 순서대로 전할 통로는 생겼지만 밥의 PeerId는 확인하지 못했다.",
          },
          {
            label: "Authenticated secure I/O",
            expression: "28.4ms + 17ms Noise",
            result: "45.4ms",
            reason: "Noise가 서명을 확인해 실제 상대의 PeerId를 얻는다. 밥의 ID와 대조하는 일은 연결 풀에 남아 있다.",
          },
          {
            label: "Swarm-ready output",
            expression: "45.4ms + 4ms Yamux",
            result: "총 49.4ms",
            reason: "PeerId와 StreamMuxer를 연결 풀로 넘길 수 있다. 연결 풀은 기대한 밥의 PeerId와 맞는지 확인한다.",
          },
        ]}
        conclusion="TCP 연결은 시작 후 28.4ms에 끝나고 응용 프로토콜을 열 준비는 49.4ms에 끝난다. 두 완료 시점을 구분해야 어느 단계에서 시간이 더 걸렸는지 찾을 수 있다."
        caveats={[
          "기존 연결에서는 TCP, Noise, Yamux를 생략할 수 있다. 첫 연결과 연결을 재사용한 하위 스트림 열기를 따로 측정한다.",
          "DNS 주소라면 이름을 IP로 바꾸는 시간도 따로 잰다. 여러 IP로 동시에 시도했다면 겹친 시간을 중복해서 더하지 않는다.",
          "전체 표본에서 p95와 p99를 직접 구한다. 단계별 p95를 더해도 전체 p95가 되지는 않는다.",
        ]}
      />
    </section>
  );
}
