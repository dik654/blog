import ShortExplainer from "@/components/viz/ShortExplainer";
import { IROH_ENDPOINT } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import { IrohBoundaryViz, IrohPathViz } from "./viz/ModernIrohViz";
import FailureBoundaryViz from "./viz/FailureBoundaryViz";

export default function ModernIrohArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">Iroh v1.4.1의 연결 과정</p>
          <h2 className="text-3xl font-bold tracking-tight">
            밥과 연결했다면 보고서도 맞게 받았을까?
          </h2>
          <IrohBoundaryViz />
        </header>
        <p className="text-lg leading-8">
          Iroh는 상대의 공개키와 주소 후보를 받아 직접 연결하거나 중계를 거쳐 QUIC 연결을 만든다. 양쪽은 ALPN으로 어떤 응용 프로토콜을 쓸지 합의한다. 어떤 파일을 누구에게 요청할지 정하고 받은 바이트를 확인하는 일은 응용 프로그램이 맡는다.
        </p>
        <p>
          앨리스(Alice)가 밥(Bob)에게 급여 보고서를 요청한다고 하자. 앨리스의 응용 프로그램은 보고서의 예상 해시 <code>H</code>와 밥의 <code>EndpointId</code>를 안다. Iroh는 밥의 주소 후보로 연결을 시도하고 ALPN으로 <code>/payroll/cid-fetch/1</code>을 합의한다. 밥 쪽 처리기는 앨리스의 권한을 확인하고 바이트를 보낸다. 앨리스는 <code>hash(received) = H</code>인지 대조한 뒤에야 보고서를 공개한다.
        </p>
        <p>
          연결에 성공했다는 기록으로는 <strong>밥의 키를 확인하고 합의한 프로토콜로 통신했다</strong>는 사실을 알 수 있다. 보고서를 올바르게 주고받았는지 알려면 권한과 해시 검사 기록도 필요하다.
        </p>
        <aside className="border-l-2 border-primary bg-primary/5 px-5 py-4 text-sm leading-6">
          <strong>누가 무엇을 확인할까?</strong> 응용 프로그램은 해시와 제공자를 찾고 EndpointAddr를 준비한다. Iroh는 이 정보로 상대를 인증하고 QUIC 연결과 ALPN 합의를 마친다. 요청 권한과 받은 바이트는 다시 응용 프로그램이 확인한다.
        </aside>
      </section>

      <section id="endpoint-alpn" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">01 · 상대와 주소, 통신 규칙</p>
          <h2 className="mt-2 text-2xl font-bold">
            밥의 ID와 주소, ALPN은 각각 어디에 쓸까?
          </h2>
          <ShortExplainer spec={IROH_ENDPOINT} />
        </header>
        <p>
          <code>EndpointAddr</code>에서 <code>id</code>는 밥을 식별하는 공개키이고 <code>addrs</code>는 중계와 IP, 사용자 정의 전송 방식의 주소를 모은 집합이다. 주소가 비었어도 미리 설정한 <code>AddressLookup</code>이 ID로 주소를 찾을 수 있다. 주소가 없고 조회에서도 찾지 못하면 연결은 실패한다. 주소만으로는 상대의 신원을 확인할 수 없고 ID만으로는 네트워크 경로를 알 수 없다.
        </p>
        <p>
          <code>connect_with_opts</code>는 자기 자신에게 연결하는 요청과 빈 ALPN을 거절한다. 원격 주소를 찾아 대응표에 반영하고 상대의 ID를 TLS 서버 이름으로 넣어 QUIC 연결을 시도한다. 이때 받는 <code>Connecting</code>은 연결이 진행 중이라는 뜻이다. 핸드셰이크가 끝날 때까지 기다려야 인증을 마친 <code>Connection</code>을 얻는다. 일반 <code>connect</code> 호출은 두 단계를 이어서 처리한다.
        </p>
        <p>
          서버의 <code>Router</code>는 합의한 ALPN에 맞춰 등록한 <code>ProtocolHandler</code>를 고른다. 어떤 형식으로 요청할지 정했더라도 급여 보고서 처리기는 요청자와 허용할 해시, 응답 크기를 따로 검사해야 한다. 0-RTT 데이터는 다시 전달될 수 있다. 급여 공개처럼 반복할 때 결과가 달라지는 비멱등 동작은 여기에 그대로 넣지 않는다.
        </p>
        <AlgorithmBlock
          title="해시 H에 해당하는 급여 보고서를 받는 순서"
          input={[
            "expected_hash = H, remote_id = 밥의 EndpointId",
            "endpoint_addr = { id: remote_id, addrs: 직접 연결과 중계 주소 후보 }",
            "alpn = /payroll/cid-fetch/1",
          ]}
          steps={[
            { code: "if alpn is empty or remote_id == local_id: reject", note: "Iroh는 연결을 시도하기 전에 입력을 확인한다." },
            { code: "resolve_remote(endpoint_addr); if no usable path, ask configured AddressLookup", note: "주소 조회로 경로 후보를 더 얻는다. 상대가 보고서를 가졌는지는 알 수 없다." },
            { code: "connecting ← QUIC_CONNECT(path, tls_name=remote_id, alpn)", note: "여기서는 연결 시도를 시작한다." },
            { code: "connection ← await connecting", note: "TLS로 상대를 확인하고 ALPN 합의를 마칠 때까지 기다린다." },
            { code: "handler ← router.handler(connection.alpn); authorize(requester, H)", note: "등록하지 않은 ALPN이거나 권한이 없는 요청이면 거절한다." },
            { code: "bytes ← handler.fetch(H); if hash(bytes) != H: reject", note: "통신한 상대를 확인한 뒤에도 받은 내용이 맞는지 해시로 검사한다." },
            { code: "publish(bytes); record path, endpoint_id, alpn, payload_hash", note: "연결과 권한, 내용 검사 결과를 한 기록에 구분해 남긴다." },
          ]}
          output="밥을 인증한 연결과 권한 검사와 해시 대조를 통과한 보고서 바이트"
        />
        <div id="paper-iroh-endpoint-v141">
          <CitationBlock
            source="iroh v1.4.1 · endpoint.rs · endpoint_addr.rs · protocol.rs · d6c6963"
            citeKey={1}
            type="code"
            href="https://github.com/n0-computer/iroh/tree/v1.4.1/iroh/src"
          >
            <p><strong>문제</strong> 상대의 공개키와 여러 전송 주소, 응용 프로토콜을 한 번의 연결 시도에 함께 쓴다.</p>
            <p><strong>기여</strong> EndpointAddr와 AddressLookup을 제공하고 연결 중과 완료를 구분한다. TLS로 상대를 확인하고 ALPN으로 처리기를 고른다.</p>
            <p><strong>전제</strong> 2026-10-21의 v1.4.1 태그와 기본 실행 환경을 기준으로 한다.</p>
            <p><strong>근거 범위</strong> 주소를 찾고 상대를 인증해 QUIC 연결을 만든 뒤 프로토콜에 맞는 처리기를 부르는 과정까지 다룬다.</p>
            <p><strong>별도 확인</strong> 내용 제공자 탐색과 요청 권한, 받은 바이트의 해시와 영구 저장까지 보장하지 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="path-selection" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">02 · 경로를 고르는 기준</p>
          <h2 className="mt-2 text-2xl font-bold">
            왜 12 ms 걸리는 중계에서 20 ms 걸리는 직접 연결로 바꿀까?
          </h2>
          <IrohPathViz />
        </header>
        <p>
          기본 경로 선택기 <code>BiasedRttPathSelector</code>는 IPv4와 IPv6, 사용자 정의 전송 방식을 우선 경로로 두고 중계는 예비 경로로 둔다. 왕복 시간(RTT)보다 경로의 우선순위를 먼저 비교한다. 직접 연결이 하나라도 가능해지면 중계 쪽 왕복 시간이 더 짧아도 직접 연결을 택한다. 중계는 직접 연결이 어려울 때도 통신을 이어 갈 수 있게 한다.
        </p>
        <p>
          우선순위가 같으면 측정한 왕복 시간을 비교한다. IPv6는 3 ms를 빼고 비교하며, 후보가 지금 쓰는 경로보다 5 ms 이상 짧아야 전환한다. 왕복 시간이 1~2 ms씩 오르내릴 때마다 경로가 바뀌는 현상을 줄이기 위해서다. 이 수치는 v1.4.1의 기본값이다. 모든 네트워크에서 가장 좋다고 볼 수는 없다.
        </p>
        <ExplainedFormula
          question="지금 쓰는 경로에서 다른 경로로 언제 바꿀까?"
          idea="먼저 전송 방식의 우선순위를 비교한다. 순위가 같을 때만 보정한 왕복 시간이 5 ms 이상 줄어드는지 본다."
          formula={String.raw`K(x)=(T_x,r_x+b_x),\quad \mathrm{switch}\iff T_c<T_o\;\lor\;(T_c=T_o\land r_c+b_c+5\mathrm{ms}\le r_o+b_o)`}
          mobileFormula={String.raw`\begin{aligned}K(x)&=(T_x,r_x+b_x)\\\mathrm{switch}&\iff T_c<T_o\\&\lor(T_c=T_o\\&\land r_c+b_c+5\,\mathrm{ms}\\&\le r_o+b_o)\end{aligned}`}
          annotatedFormula={String.raw`\begin{gathered}
K(x)=(\underbrace{T_x}_{\text{transport tier}},\underbrace{r_x+b_x}_{\text{bias 보정 RTT}})\\
\mathrm{switch}\iff \underbrace{T_c<T_o}_{\text{더 우선인 tier}}\\
\lor\;\underbrace{(T_c=T_o\land r_c+b_c+5\mathrm{ms}\le r_o+b_o)}_{\text{같은 tier에서 5 ms 이상 이득}}
\end{gathered}`}
          operations={[
            { expression: String.raw`r_x+b_x`, annotation: ["측정한 왕복 시간에 전송 방식별 보정값을 더한다.", "IPv6에서 측정한 21 ms는 3 ms를 빼면 18 ms다."] },
            { expression: String.raw`T_c<T_o`, annotation: ["현재 예비 경로를 쓰다가 우선 경로가 생기면", "왕복 시간과 관계없이 우선 경로로 바꾼다."] },
            { expression: String.raw`r_c+b_c+5\mathrm{ms}\le r_o+b_o`, annotation: ["순위가 같으면 5 ms 이상 짧아져야 바꾼다.", "18+5≤20은 거짓이고 11+5≤20은 참이다."] },
          ]}
          terms={[
            { symbol: "T_x", name: "transport tier", description: "우선 경로(primary)가 예비 경로(backup)보다 앞선다." },
            { symbol: "r_x", name: "측정 RTT", description: "경로 x에서 측정한 왕복 시간이다." },
            { symbol: "b_x", name: "RTT bias", description: "기본값은 IPv6에서 −3 ms, IPv4와 중계에서 0이다." },
            { symbol: "5\\mathrm{ms}", name: "전환 문턱", description: "순위가 같을 때 작은 시간 차이로 경로가 자꾸 바뀌는 일을 막는다." },
          ]}
          assumptions={[
            "Iroh v1.4.1의 기본 BiasedRttPathSelector가 적용하는 순서와 상수를 쓴다.",
            "선택기가 사용 가능한 경로의 통계를 읽을 수 있다고 가정한다.",
            "사용자가 만든 선택기나 이후 버전에는 다른 값이 적용될 수 있다.",
          ]}
          interpretation="처음에는 유일한 경로인 12 ms 중계를 쓴다. IPv4로 직접 연결할 수 있으면 20 ms라도 우선 경로로 바꾼다. IPv6가 21 ms라면 보정 후 18 ms로 2 ms만 줄어 IPv4를 유지한다. 14 ms가 되면 보정 후 11 ms여서 IPv6로 바꾼다."
        />
        <CalculationWalkthrough
          title="중계에서 IPv4를 거쳐 IPv6로 바꾸는 과정"
          question="중계보다 느린 IPv4를 고르고도 왜 더 빠른 18 ms 후보는 보류할까?"
          scope="v1.4.1 기본 선택기는 중계를 예비 경로로, IP를 우선 경로로 둔다. IPv6에는 −3 ms를 적용한다. 순위가 같을 때의 전환 기준은 5 ms다."
          steps={[
            { label: "처음에는 중계만 쓸 수 있다", expression: "usable = {relay 12 ms}", result: "중계 선택", reason: "우선 경로가 없어 예비 경로로 통신을 이어 간다." },
            { label: "IPv4로 직접 연결할 수 있다", expression: "primary IPv4 vs backup relay", result: "IPv4 20 ms 선택", reason: "우선순위가 다르므로 12 ms와 20 ms를 대조할 필요 없이 IPv4로 바꾼다." },
            { label: "IPv6의 21 ms를 보정한다", expression: "21 − 3 = 18 ms", result: "후보 18 ms", reason: "IPv6의 기본값을 적용해 측정한 왕복 시간에서 3 ms를 뺀다." },
            { label: "순위가 같아 5 ms 기준을 적용한다", expression: "18 + 5 ≤ 20 → 거짓", result: "IPv4 유지", reason: "2 ms 차이는 일시적인 변동일 수 있어 현재 경로를 유지한다." },
            { label: "IPv6가 14 ms로 줄었을 때 다시 계산한다", expression: "(14 − 3) + 5 ≤ 20 → 16 ≤ 20", result: "IPv6로 전환", reason: "보정 뒤 9 ms가 줄어 전환 기준을 충족한다." },
          ]}
          conclusion="기본 선택기는 직접 연결을 우선한다. 순위가 같으면 왕복 시간 차이가 충분할 때만 경로를 바꾼다."
          caveats={[
            "이 식에는 중계 비용이나 프라이버시, 할당량과 응용 프로그램의 완료 시간이 직접 들어가지 않는다.",
            "실제로는 경로가 사라지거나 통계를 읽을 수 없어 남은 후보 중 가장 나은 경로를 다시 고를 수 있다.",
          ]}
        />
        <div id="paper-iroh-path-v141">
          <CitationBlock
            source="iroh v1.4.1 · biased_rtt_path_selector.rs · d6c6963"
            citeKey={2}
            type="code"
            href="https://github.com/n0-computer/iroh/blob/v1.4.1/iroh/src/socket/biased_rtt_path_selector.rs"
          >
            <p><strong>문제</strong> 직접 연결과 사용자 정의 전송, 중계 후보 중에서 안정적인 경로를 고른다.</p>
            <p><strong>기여</strong> 우선 경로와 예비 경로를 구분하고 IPv6에 −3 ms를 적용한다. 순위가 같을 때 5 ms 이상 줄어야 전환하도록 구현한다.</p>
            <p><strong>전제</strong> v1.4.1 기본 선택기를 쓰고 경로별 왕복 시간 통계를 읽을 수 있다고 가정한다.</p>
            <p><strong>근거 범위</strong> 내 노드에서 상대 한 곳으로 가는 경로들의 순위를 정하고 전환할지 판단하는 과정까지 다룬다.</p>
            <p><strong>별도 확인</strong> 응용 프로그램의 완료 시간이나 중계 비용이 가장 작아진다는 보장은 없다. 모든 NAT 환경에서 직접 연결에 성공하는 것도 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="release" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">03 · 실패 원인 기록</p>
          <h2 className="mt-2 text-2xl font-bold">
            보고서를 받지 못했다면 어느 단계에서 멈췄을까?
          </h2>
          <FailureBoundaryViz />
        </header>
        <p>
          v1.4.1에서 내 노드가 경로에 붙이는 상태는 <code>Open</code>, <code>Inactive</code>, <code>Unusable</code>, <code>Unknown</code> 네 가지다. 새 주소는 양쪽이 서로의 공인 주소로 UDP 패킷을 보내 NAT를 거쳐 직접 연결하는 홀 펀칭을 아직 시도하지 않았거나 시도하는 중이라 Unknown에서 시작한다. 사용할 수 있으면 Open이다. 열렸던 경로가 사라지면 Inactive, 시도했지만 한 번도 쓰지 못했다면 Unusable이다. 중계가 아닌 경로 중 Inactive나 Unusable로 오래 남은 항목은 목록이 커지지 않게 정리할 수 있다.
        </p>
        <p>
          상대 ID가 다르거나 지원하지 않는 ALPN이면 요청을 거절한다. 다른 IP로 시도해도 상대의 신원이나 프로토콜 약속이 달라지지 않기 때문이다. 스트림이 재설정되면 연결과 응용 프로그램 중 어디서 일어났는지 보고 다시 시도할지 정한다. 받은 바이트의 해시가 다르면 내용 검사에 실패했다고 남기고 파일을 공개하지 않는다.
        </p>
        <p>
          배포 전 시험에서는 직접 연결 성공과 중계 전환, 같은 순위에서 잦은 경로 전환, 주소 조회 실패를 나눠 살핀다. 상대 ID 불일치와 미등록 ALPN, 스트림 재설정과 해시 불일치도 따로 확인한다. 기록마다 선택한 경로와 우선순위, 상대 ID, 합의한 ALPN, 마지막 오류와 내용 해시 판정을 남기면 어느 단계에서 멈췄는지 찾을 수 있다.
        </p>
        <div id="paper-iroh-path-state-v141">
          <CitationBlock
            source="iroh v1.4.1 · path_state.rs · protocol.rs · d6c6963"
            citeKey={3}
            type="code"
            href="https://github.com/n0-computer/iroh/blob/v1.4.1/iroh/src/socket/remote_map/remote_state/path_state.rs"
          >
            <p><strong>문제</strong> 바뀌는 네트워크 경로와 프로토콜 처리기의 수명 주기를 한정된 상태로 관리한다.</p>
            <p><strong>기여</strong> 경로의 네 가지 상태와 오래된 경로 정리, ALPN 처리기의 등록과 종료를 구현한다.</p>
            <p><strong>전제</strong> v1.4.1 실행 환경이 경로 변화와 연결 상태를 계속 처리한다고 가정한다.</p>
            <p><strong>근거 범위</strong> 내 노드의 경로 실패와 교체, 처리기 호출과 정리까지 다룬다.</p>
            <p><strong>별도 확인</strong> 상대가 실제로 내용을 가졌는지, 해시가 업무상 어떤 의미인지, 응용 프로그램에서 트랜잭션을 확정했는지는 알 수 없다.</p>
          </CitationBlock>
        </div>
        <h3 className="text-xl font-semibold">앨리스와 밥의 통신을 다시 살펴보자</h3>
        <p>
          주소가 비었을 때 누가 후보를 보탤까? <code>Connecting</code>과 <code>Connection</code>은 어떤 차이가 있을까? ALPN이 같아도 왜 권한을 확인해야 할까? 왜 12 ms 중계에서 20 ms 직접 연결로 바꾸고, IPv6가 21 ms일 때는 유지하다가 14 ms일 때 바꿀까? 제공자를 찾는 원리는 <Link to="/cs/p2p/kademlia">Kademlia</Link>에서, 해시로 바이트를 식별하는 원리는 <Link to="/cs/p2p/content-addressing">콘텐츠 주소화</Link>에서 다룬다.
        </p>
      </section>
    </article>
  );
}
