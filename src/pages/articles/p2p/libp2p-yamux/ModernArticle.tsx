import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { YamuxBackpressureViz, YamuxStackViz } from "./viz/ModernYamuxViz";
import FailureScopeViz from "./viz/FailureScopeViz";
import FrameWireViz from "./viz/FrameWireViz";
import StreamOpenViz from "./viz/StreamOpenViz";
import WindowLedgerViz from "./viz/WindowLedgerViz";

export default function ModernYamuxArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">
            rust-libp2p v0.57.1 · libp2p-yamux 0.48.0 · rust-yamux 0.14.0
          </p>
          <h2 className="text-3xl font-bold tracking-tight">
            보고서와 확인 응답을 한 연결로 주고받는 방법
          </h2>
          <YamuxStackViz />
        </header>
        <p className="text-lg leading-8">
          큰 보고서를 옮기는 동안 작은 확인 응답도 보낼 수 있을까? Yamux는 Noise로 보호한 TCP 연결 하나에 번호가 다른 바이트 스트림을 여러 개 여는 다중화 방식이다. 한 스트림이 더 보낼 수 없어도 다른 스트림에는 여유가 남을 수 있다. 다만 같은 TCP 소켓과 처리 루프를 쓰므로 연결 자체가 막히면 함께 기다린다.
        </p>
        <p>
          앨리스(Alice)가 밥(Bob)에게 <code>payroll-report-v1</code> 처리를 요청한다고 하자. 밥은 스트림 1로 200 KiB 블록을 받고 둘은 스트림 3으로 작은 확인 응답을 주고받는다. 스트림을 여는 순간부터 16 KiB DATA 프레임, 애플리케이션의 읽기, WINDOW_UPDATE, FIN 또는 RST까지 따라가 보자.
        </p>
        <p>
          TCP는 바이트를 순서대로 보내고 Noise는 상대의 PeerId를 확인하고 내용을 암호화한다. Yamux는 그 위에서 스트림을 나눈다. 각 스트림의 응용 프로토콜은 따로 합의해야 한다. 받은 보고서가 맞는지도 내용 식별자(CID)와 요약값으로 검증한다.
        </p>
      </section>

      <section id="stream-open" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">01 · 스트림을 열 때</p>
          <h2 className="mt-2 text-2xl font-bold">
            SYN으로 스트림을 열고 ACK로 수락을 알린다
          </h2>
          <StreamOpenViz />
        </header>
        <p>
          클라이언트인 앨리스는 홀수, 서버인 밥은 짝수 번호로 스트림을 연다. 앨리스가 스트림 1의 첫 DATA나 WINDOW_UPDATE에 SYN을 붙이면 밥은 ACK나 RST로 답한다.
        </p>
        <p>
          아래 연결이 신뢰성 있는 전송을 제공하므로 앨리스는 ACK를 기다리지 않고 첫 요청 데이터도 함께 보낼 수 있다. 그만큼 일찍 보낼 수 있지만 요청이 떠난 뒤에도 RST로 거절당할 수 있다. 이때는 애플리케이션이 거절을 처리해야 한다.
        </p>
        <p>
          이 버전의 rust-yamux는 나가는 스트림 중 아직 ACK를 받지 못한 것이 256개면 새로 열려는 스트림을 <code>Pending</code> 상태로 둔다. 한 연결에 동시에 열어 둘 수 있는 전체 스트림의 기본 상한은 512개다. 첫 한도는 답을 기다리는 요청에, 둘째 한도는 연결이 관리하는 모든 스트림에 적용된다.
        </p>
        <div id="paper-yamux-spec">
          <CitationBlock
            source="Yamux specification — commit 98ba9c9"
            citeKey={1}
            type="code"
            href="https://github.com/hashicorp/yamux/blob/98ba9c9ac60f4c45b2331377b50305798b41f611/spec.md"
          >
            <p><strong>문제</strong> 순서와 신뢰성을 보장하는 연결 하나에서 여러 스트림을 어떻게 구분할까?</p>
            <p><strong>기여</strong> 12바이트 헤더와 스트림 ID, DATA, WINDOW_UPDATE, PING, GO_AWAY와 SYN, ACK, FIN, RST의 뜻을 정한다.</p>
            <p><strong>전제</strong> 아래 전송 계층이 순서와 신뢰성을 보장하고 양쪽이 <code>/yamux/1.0.0</code>에 합의해야 한다.</p>
            <p><strong>근거 범위</strong> 프레임 형식과 256 KiB 초기 수신 창, 스트림과 세션을 제어하는 방식을 다룬다.</p>
            <p><strong>말하지 않는 것</strong> 상대 인증과 응용 프로그램의 권한, 데이터 요약값, 영구 저장 확인은 따로 필요하다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="stream-credit" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">02 · 수신 창을 다시 열 때</p>
          <h2 className="mt-2 text-2xl font-bold">
            밥이 얼마나 읽어야 앨리스가 더 보낼 수 있을까?
          </h2>
          <YamuxBackpressureViz />
        </header>
        <p>
          수신 창은 상대가 더 보낼 수 있는 바이트 수다. 처음에는 스트림마다 256 KiB가 있다. DATA가 200 KiB 도착하면 남은 창은 56 KiB다. 도착한 200 KiB가 전부 애플리케이션 버퍼에 남아 있다면 바로 한도를 늘려 주지는 않는다.
        </p>
        <p>
          밥의 애플리케이션이 실제로 읽어 버퍼를 비워야 WINDOW_UPDATE로 알릴 분량이 생긴다. 밥이 느리게 읽으면 앨리스도 그 스트림에서 전송 속도를 늦추게 된다. 이를 배압(backpressure)이라고 한다.
        </p>
        <WindowLedgerViz />
        <ExplainedFormula
          question="지금 WINDOW_UPDATE로 몇 바이트를 더 허용할 수 있을까?"
          idea={<>받은 양에서 아직 버퍼에 남은 양을 빼면 실제로 읽은 양이 나온다. 최대 창의 절반에 못 미치면 작은 프레임이 너무 자주 오가지 않도록 더 기다린다.</>}
          formula={String.raw`U=(M-R)-B,\qquad U\ge M/2`}
          mobileFormula={String.raw`\begin{gathered} U=(M-R)-B \\ U\ge M/2 \end{gathered}`}
          annotatedFormula={String.raw`\begin{gathered}
\underbrace{U}_{\text{돌려줄 credit}}=(\underbrace{M}_{\text{최대 창}}-\underbrace{R}_{\text{남은 창}})-\underbrace{B}_{\text{아직 안 읽은 buffer}}\\
U\ge M/2
\end{gathered}`}
          operations={[
            {
              expression: String.raw`(M-R)-B`,
              annotation: ["받은 바이트에서 아직 읽지 않은 양을 빼야", "실제로 읽은 양이 나온다."],
            },
            {
              expression: String.raw`U\ge M/2`,
              annotation: ["최대 창의 절반 이상을 돌려줄 때만", "WINDOW_UPDATE를 보낸다."],
            },
          ]}
          terms={[
            { symbol: "U", name: "window update", description: "상대가 추가로 보낼 수 있도록 돌려줄 바이트 수다." },
            { symbol: "M", name: "max receive window", description: "이 스트림이 지금 허용하는 최대 수신 창이다." },
            { symbol: "R", name: "receive window", description: "상대가 아직 쓰지 않은 수신 창의 남은 양이다." },
            { symbol: "B", name: "buffered bytes", description: "도착한 뒤 애플리케이션이 아직 읽지 않은 바이트 수다." },
          ]}
          assumptions={[
            "같은 스트림의 같은 시점에 기록한 바이트 수를 쓴다.",
            "아래 계산에서는 왕복 시간(RTT)에 따라 창을 자동으로 늘리는 조건이 충족되지 않았다고 가정한다.",
            "창은 전송 허용량을 나타낸다. 디스크 저장이나 애플리케이션의 처리 완료 여부는 따로 확인한다.",
          ]}
          interpretation="200 KiB를 받고 72 KiB만 읽었다면 돌려줄 후보는 72 KiB다. 최대 창의 절반인 128 KiB보다 작아 기다린다. 64 KiB를 더 읽으면 후보가 136 KiB가 돼 그만큼 더 보내도 된다고 알린다."
        />
        <CalculationWalkthrough
          title="스트림 1에서 남은 수신 창 계산"
          question="200 KiB가 도착한 뒤 두 번에 나누어 읽으면 왜 두 번째에만 한도를 늘릴까?"
          scope="최대 창은 256 KiB, 남은 창은 56 KiB이고 처음에 버퍼에는 200 KiB가 있다. 창을 자동으로 키우는 경우는 제외한다."
          steps={[
            {
              label: "처음 72 KiB를 읽는다",
              expression: "buffer = 200 - 72",
              result: "128 KiB",
              reason: "도착한 내용 중 아직 읽지 않은 양이다.",
            },
            {
              label: "돌려줄 후보를 계산한다",
              expression: "(256 - 56) - 128",
              result: "72 KiB",
              reason: "받은 200 KiB에서 버퍼에 남은 128 KiB를 뺀다.",
            },
            {
              label: "최대 창의 절반과 비교한다",
              expression: "72 < 256 / 2",
              result: "보내지 않음",
              reason: "작은 갱신 프레임을 자주 보내지 않도록 기다린다.",
            },
            {
              label: "64 KiB를 더 읽는다",
              expression: "buffer = 128 - 64",
              result: "64 KiB",
              reason: "지금까지 모두 136 KiB를 읽었다.",
            },
            {
              label: "다시 최대 창의 절반과 비교한다",
              expression: "(256 - 56) - 64 = 136 ≥ 128",
              result: "UPDATE 136 KiB",
              reason: "후보가 최대 창의 절반을 넘었으므로 상대가 더 보낼 수 있게 한다.",
            },
          ]}
          conclusion="밥은 스트림 1에서 실제로 읽은 136 KiB만큼 앨리스가 더 보낼 수 있다고 알린다. 남은 창은 56 KiB에서 192 KiB가 된다."
          caveats={[
            "왕복 시간에 비해 빨리 읽으면 구현에 따라 스트림의 최대 창을 두 배로 키울 수 있다.",
            "한 연결의 최대 수신 창 합계는 기본 1 GiB다. Yamux가 전송 규칙에 별도 세션 창을 두는 것은 아니다.",
          ]}
        />
        <p>
          이 구현은 최대 창의 절반을 두 번의 왕복 시간(2 RTT)보다 짧은 시간에 소비하면 최대 창을 두 배로 키우려 한다. 단, 모든 스트림의 최대 수신 창을 합한 값은 기본 1 GiB로 제한한다. 수신 쪽의 메모리를 보호할 설정이다. 연결 전체에서 사용할 전송 허용량을 상대에게 알리는 규칙과는 다르다.
        </p>
        <div id="paper-rust-yamux-014-flow">
          <CitationBlock
            source="rust-yamux 0.14.0 — flow_control.rs · commit 4a53e4a"
            citeKey={2}
            type="code"
            href="https://github.com/libp2p/rust-yamux/blob/4a53e4af660e422a4852d24ceb8f512afeab9140/yamux/src/connection/stream/flow_control.rs"
          >
            <p><strong>문제</strong> 읽는 쪽이 느리면 보내는 양을 줄이되 대역폭과 지연의 곱(BDP)이 큰 연결에서는 스트림 하나도 대역폭을 충분히 쓸 수 있어야 한다.</p>
            <p><strong>기여</strong> 읽은 양을 기준으로 버퍼를 뺀 갱신량, 최대 창의 절반이라는 기준, RTT에 따른 자동 조절과 연결 전체의 메모리 한도를 구현한다.</p>
            <p><strong>전제</strong> rust-yamux 0.14.0 기본 설정에서 연결을 계속 poll한다고 가정한다.</p>
            <p><strong>근거 범위</strong> 송수신 허용량과 최대 수신 창 합계를 계산하는 방식이다.</p>
            <p><strong>말하지 않는 것</strong> 특정 처리량이나 공정한 실행, 상대 애플리케이션의 처리 완료를 보장하지 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="connection-poll" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">03 · 여럿이 함께 쓰는 연결</p>
          <h2 className="mt-2 text-2xl font-bold">
            스트림 1이 멈춰도 스트림 3은 언제 계속 갈 수 있을까?
          </h2>
          <FrameWireViz />
        </header>
        <p>
          스트림 1의 송신 창이 0이어도 스트림 3에 여유가 있으면 스트림 3의 프레임을 보낼 수 있다. 이 구현은 DATA 프레임 하나에 기본 최대 16 KiB를 담는다. 그래서 한 번에 40 KiB를 쓰면 여러 차례 poll하며 16+16+8 KiB로 나눠 보낸다. 큰 쓰기 하나가 거대한 프레임 한 개로 소켓을 독점하지 않는다.
        </p>
        <p>
          두 스트림의 프레임은 결국 TCP 연결 하나에 차례로 실린다. TCP 송신 버퍼가 막히거나 연결의 <code>poll()</code>을 호출하지 않거나 연결에서 입출력 오류가 나면 스트림 3도 멈춘다. 스트림마다 전송량을 따로 조절해도 같은 소켓을 쓰기 때문이다.
        </p>
        <AlgorithmBlock
          title="rust-libp2p가 연결을 한 번 poll하는 순서"
          input={[
            "스트림 1의 보고서 DATA와 읽은 양",
            "스트림 3의 확인 응답 DATA",
            "함께 쓰는 Noise와 TCP 소켓, 수신 대기열",
          ]}
          steps={[
            {
              code: "poll_inner() → rust-yamux Connection::poll_next_inbound()",
              note: "수신 스트림을 새로 찾는 동안 기존 스트림의 프레임과 소켓 처리도 진행한다.",
            },
            {
              code: "privilege pending PONG / GO_AWAY, then pending stream frame",
              note: "제어 프레임과 이미 기다리던 프레임을 공유 소켓에 기록한다.",
            },
            {
              code: "poll one StreamCommand from all live streams",
              note: "여유가 있는 다른 스트림은 자기 DATA나 FIN을 연결에 넘길 수 있다.",
            },
            {
              code: "read and dispatch one inbound frame by stream_id",
              note: "DATA, WINDOW_UPDATE, RST를 해당 스트림에 반영하고 읽거나 쓰려는 쪽을 깨운다.",
            },
            {
              code: "if a new inbound stream appears: queue it, or drop when queue ≥ 256",
              note: "새 스트림을 기다리는 쪽의 임시 대기열에 한도를 두고 호출자를 다시 깨운다.",
            },
          ]}
          output="기존 스트림을 한 단계 진행하고 새 수신 스트림이 있으면 돌려준다. 연결 오류가 날 수도 있다."
          repeatUntil="Pending이면 등록해 둔 waker가 깨울 때 다시 poll한다. 연결을 닫으면 그 연결의 모든 스트림에 미친 영향을 정리한다."
        />
        <div id="paper-rust-libp2p-yamux-048">
          <CitationBlock
            source="libp2p-yamux 0.48.0 — commit 2fed78f"
            citeKey={3}
            type="code"
            href="https://github.com/libp2p/rust-libp2p/blob/2fed78f/muxers/yamux/src/lib.rs"
          >
            <p><strong>문제</strong> rust-yamux 연결을 libp2p의 StreamMuxer 규칙에 맞추고 처리 속도가 느린 수신 쪽 대기열에 한도를 둔다.</p>
            <p><strong>기여</strong> <code>/yamux/1.0.0</code> 협상과 수신, 송신, 종료를 연결하는 어댑터 및 256개짜리 수신 대기열을 구현한다.</p>
            <p><strong>전제</strong> rust-libp2p v0.57.1과 libp2p-yamux 0.48.0, rust-yamux 0.14.0을 기준으로 한다.</p>
            <p><strong>근거 범위</strong> 어댑터의 poll, 내부 버퍼, 설정과 오류 변환을 다룬다.</p>
            <p><strong>말하지 않는 것</strong> 상대가 256개를 처리한다거나 스트림마다 기회가 고르게 돌아간다거나 최종 응답을 받는다는 보장은 없다.</p>
          </CitationBlock>
        </div>
        <div id="paper-libp2p-streammuxer">
          <CitationBlock
            source="rust-libp2p v0.57.1 — StreamMuxer contract · commit 2fed78f"
            citeKey={4}
            type="code"
            href="https://github.com/libp2p/rust-libp2p/blob/2fed78f/core/src/muxing.rs"
          >
            <p><strong>문제</strong> 서로 다른 다중화 구현에서 스트림의 수신과 송신, 연결 처리를 같은 API로 다룬다.</p>
            <p><strong>기여</strong> <code>poll_inbound</code>와 <code>poll_outbound</code>, 항상 호출하는 <code>poll</code>, 진행 중인 일을 마치고 닫는 <code>poll_close</code> 규칙을 정한다.</p>
            <p><strong>전제</strong> 호출자가 연결의 <code>poll</code>을 계속 부르고 스트림마다 프로토콜을 따로 협상해야 한다.</p>
            <p><strong>근거 범위</strong> 한 연결에서 하위 스트림이 유지되는 동안 호출자와 다중화 계층이 각각 맡은 일을 다룬다.</p>
            <p><strong>말하지 않는 것</strong> 상대의 처리 성공이나 정확히 한 번의 처리, 파일 내용의 정확성을 보장하지 않는다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="release" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">04 · 실패 범위와 완료 확인</p>
          <h2 className="mt-2 text-2xl font-bold">
            RST가 닫는 범위와 연결 전체가 닫히는 경우
          </h2>
          <FailureScopeViz />
        </header>
        <p>
          스트림 1의 RST는 그 요청과 받다 만 보고서 버퍼에만 영향을 준다. 스트림 3은 연결이 정상이고 전송할 여유가 있으면 계속 진행한다. GO_AWAY나 TCP 또는 Noise의 입출력 오류는 그 연결의 모든 스트림을 깨운다. 같은 PeerId로 이 연결에서 처리 중인 요청을 모두 다시 살펴야 한다.
        </p>
        <p>
          FIN은 보내는 방향만 닫는다. 양쪽이 모두 FIN을 보내야 스트림이 완전히 닫힌다. <code>poll_flush</code> 성공은 내 쪽에서 대기하던 명령을 밀어낸 단계다. 밥이 보고서를 저장했는지는 확인 응답을 받아야 알 수 있다.
        </p>
        <p>
          최종 완료를 판단할 때는 기대한 PeerId와 응용 프로토콜, 요청한 구간과 바이트 수, CID와 요약값, 애플리케이션의 확인 응답을 함께 본다.
        </p>
        <div>
          <p>배포 전에 다음 경우를 따로 점검한다.</p>
          <ul className="mt-3 space-y-2 pl-5 text-sm leading-6">
            <li>스트림 1에서 느리게 읽을 때 스트림 3은 계속 진행하는가?</li>
            <li>공유 소켓이 막히면 두 스트림이 함께 멈추는가?</li>
            <li>수신 대기열의 256개 한도와 ACK 대기의 256개 한도를 각각 넘기면 어떻게 되는가?</li>
            <li>전체 스트림 512개 한도와 RST, FIN, GO_AWAY, 입출력 오류를 따로 확인한다.</li>
          </ul>
          <p className="mt-3">스트림 ID와 프로토콜, 읽은 바이트 수, 창 갱신, 종료 사유, 요약값과 재시도 횟수를 남긴다.</p>
        </div>
        <h3 className="text-xl font-semibold">보고서 요청을 다시 살펴보자</h3>
        <p>
          한 스트림이 느려도 다른 스트림이 진행할 수 있는 이유는 무엇일까? TCP 소켓이 막히면 왜 함께 멈출까? 256 KiB, 256개, 512개, 1 GiB는 각각 무엇의 한도일까? 내 쪽에서 전송을 마친 일과 상대가 저장했다고 알린 일은 어떻게 구분할까?
        </p>
      </section>
    </article>
  );
}
