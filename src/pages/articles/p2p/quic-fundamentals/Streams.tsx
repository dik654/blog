import ExplainedFormula from "@/components/ui/explained-formula";
import StreamMuxViz from "./viz/StreamMuxViz";
import FlowCreditViz from "./viz/FlowCreditViz";

export default function Streams() {
  return (
    <section id="streams" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        스트림 0에 빈 구간이 생기면 어떻게 될까?
      </h2>
      <div className="not-prose my-8">
        <StreamMuxViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          QUIC 스트림 안의 바이트는 위치에 따라 순서가 정해진다. 패킷 하나에 여러 STREAM 프레임을 실을 수 있고 한 스트림의 바이트를 여러 패킷에 나눠 담을 수도 있다.
        </p>
        <p>
          패킷 18이 사라져 스트림 0의 100~199번 구간이 비었다. 수신자는 이 구간을 기다리는 동안 스트림 4에 순서대로 도착한 미리보기를 먼저 전달한다. 패킷 25가 빈 구간을 채우면 스트림 0도 다시 이어진다.
        </p>
      </div>
      <FlowCreditViz />
      <ExplainedFormula
        question="받는 쪽의 메모리 한도를 지키려면 얼마나 보낼 수 있을까?"
        idea={
          <>
            수신자는 스트림별로 허용할 마지막 위치와 연결 전체의 누적 바이트 한도를 알린다. 새로 보내는 바이트는 두 한도를 동시에 지켜야 한다.
          </>
        }
        formula={String.raw`\begin{aligned}
o_s + \ell_s &\le M_s,\\
\sum_s \Delta_s &\le M_{conn},\\
\text{sendable}_s &= \min(M_s-o_s,\;M_{conn}-D_{conn}).
\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}o_s+\ell_s\le M_s\\ \sum_s\Delta_s\le M_{conn}\\ \text{sendable}_s\\=\min\!\begin{cases}M_s-o_s\\M_{conn}-D_{conn}\end{cases}\end{gathered}`}
        annotatedFormula={String.raw`\begin{aligned}
\underbrace{o_s + \ell_s}_{\text{frame 끝 offset}} &\le \underbrace{M_s}_{\text{MAX\_STREAM\_DATA}},\\
\underbrace{\sum_s \Delta_s}_{\text{모든 stream의 새 byte}} &\le \underbrace{M_{conn}}_{\text{MAX\_DATA}},\\
\text{sendable}_s &= \min(\underbrace{M_s-o_s}_{\text{stream credit}},\;\underbrace{M_{conn}-D_{conn}}_{\text{connection credit}}).
\end{aligned}`}
        operations={[
          {
            expression: String.raw`o_s + \ell_s`,
            annotation: [
              "프레임이 시작하는 위치에 길이를 더한다",
              "그 끝 위치를 스트림 s에 허용된 한도와 비교한다",
              "허용된 최대 위치를 넘을 수 없다",
            ],
          },
          {
            expression: String.raw`\sum_s \Delta_s`,
            annotation: [
              "모든 스트림에서 새로 보낸 바이트를 합한다",
              "연결 전체의 허용량을 지켜야 한다",
              "이전에 보낸 위치는 다시 세지 않는다",
            ],
          },
          {
            expression: String.raw`\min(M_s-o_s,\;M_{conn}-D_{conn})`,
            annotation: [
              "남은 두 한도 중 작은 쪽을 택한다",
              "스트림에 1,000바이트, 연결에 300바이트가 남았다고 하자",
              "새로 보낼 수 있는 양은 최대 300바이트다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "o_s",
            name: "stream offset",
            description: "스트림 s에서 보낼 프레임의 시작 위치다.",
          },
          {
            symbol: "ℓ_s",
            name: "frame data length",
            description: "이번 STREAM 프레임에 담을 새 바이트 수다.",
          },
          {
            symbol: "M_s",
            name: "MAX_STREAM_DATA",
            description: "수신자가 스트림 s에 허용한 최대 위치다.",
          },
          {
            symbol: "M_conn",
            name: "MAX_DATA",
            description:
              "연결 전체에서 새로 전송할 수 있는 스트림 바이트의 총량이다.",
          },
          {
            symbol: "D_conn",
            name: "connection data used",
            description:
              "이미 흐름 제어 한도에 반영한 새 바이트의 합이다.",
          },
        ]}
        assumptions={[
          "수신 흐름 제어를 단순화한 식이다. 혼잡 윈도와 패킷을 보내는 간격은 별도의 제약이다.",
          "같은 위치의 재전송은 새 바이트로 다시 세지 않는다. 구현에서는 겹치는 구간과 최종 크기를 검사해야 한다.",
          "MAX_STREAMS는 상대가 열 수 있는 스트림 수를 별도로 제한한다.",
        ]}
        interpretation="스트림에 1,000바이트, 연결에 300바이트만 남았다면 새로 보낼 수 있는 양은 최대 300바이트다. 허용량을 늘리면 처리량에는 유리하지만 느린 수신자가 많은 메모리를 쓸 수 있다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>한 스트림이 기다리는 동안 함께 쓰는 자원</h3>
        <p>
          스트림 0에서 100~199번이 빠져도 스트림 4의 연속된 바이트는 전달할 수 있다. 두 스트림은 혼잡 제어와 연결 단위의 MAX_DATA, CPU와 소켓 버퍼를 공유한다. 스트림별 우선순위와 할당량은 응용 프로토콜이나 구현의 스케줄러가 별도로 정해야 한다.
        </p>
      </div>
    </section>
  );
}
