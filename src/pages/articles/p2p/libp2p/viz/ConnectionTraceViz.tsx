import StepViz from "@/components/ui/step-viz";
import VizFrame from "@/components/viz/VizFrame";

type TraceKind = "stack" | "swarm" | "noise" | "tcp";

type TraceStep = {
  label: string;
  short: string;
  detail: string;
  input: string;
  output: string;
};

const TRACES: Record<
  TraceKind,
  {
    eyebrow: string;
    title: string;
    description: string;
    steps: readonly TraceStep[];
    note: string;
    loop?: boolean;
  }
> = {
  stack: {
    eyebrow: "연결 한 건의 전체 경로",
    title: "밥의 주소에서 핑을 보낼 스트림까지",
    description:
      "TCP가 만든 연결에 Noise, Yamux를 차례로 더한다. 이어서 Swarm에 등록하면 Ping Behaviour가 이 연결을 쓸 수 있다.",
    steps: [
      { label: "Transport가 주소로 연결 작업을 만든다.", short: "Transport", detail: "밥의 /ip4/…/tcp/4001 주소에 연결을 시도한다.", input: "Multiaddr", output: "TcpStream" },
      { label: "Noise가 상대의 PeerId를 인증한다.", short: "Security", detail: "서명으로 확인한 상대의 PeerId를 얻는다.", input: "TcpStream", output: "PeerId + secure I/O" },
      { label: "Yamux가 하위 스트림을 연다.", short: "Muxer", detail: "보호된 바이트 통로 하나에 여러 스트림을 만든다.", input: "secure I/O", output: "StreamMuxer" },
      { label: "Swarm이 연결 42를 등록한다.", short: "Swarm", detail: "연결 풀이 기대한 PeerId를 대조한 뒤 다중화 통로를 관리한다.", input: "PeerId + muxer", output: "Connection 42" },
      { label: "핑을 보낸 뒤 응답을 확인한다.", short: "Behaviour", detail: "Behaviour와 Handler가 /ipfs/ping/1.0.0으로 논스 7의 핑을 보내고 응답을 애플리케이션에 알린다.", input: "Connection 42", output: "Ping event" },
    ],
    note:
      "상대에게서 받은 데이터는 그 내용이 CID와 맞는지 따로 확인한다. 연결과 PeerId 인증, 애플리케이션의 처리 완료는 서로 다른 단계다.",
  },
  swarm: {
    eyebrow: "명령과 응답",
    title: "핑 명령이 Handler를 거쳐 응답으로 돌아오는 길",
    description:
      "Swarm이 전체 프로토콜 상태와 개별 연결 상태 사이에서 명령과 이벤트를 전달한다. 마지막 화살표는 결과가 다음 판단의 근거로 돌아오는 길이다.",
    steps: [
      { label: "Behaviour가 밥에게 핑을 보내기로 한다.", short: "Behaviour", detail: "논스 7을 응답을 기다리는 요청으로 기록한다.", input: "send_ping(Bob, 7)", output: "ToSwarm" },
      { label: "Swarm이 밥과의 연결 42를 찾는다.", short: "Swarm", detail: "해당 연결의 대기열로 NotifyHandler를 보낸다.", input: "ToSwarm", output: "handler command" },
      { label: "ConnectionHandler가 하위 스트림을 요청한다.", short: "Handler", detail: "핑 협상 정보와 제한 시간을 함께 제출한다.", input: "SendPing(7)", output: "open request" },
      { label: "스트림을 열고 프로토콜을 고른다.", short: "Muxer", detail: "Muxer가 연 스트림에서 multistream-select로 /ipfs/ping/1.0.0에 합의한다.", input: "open request", output: "negotiated stream" },
      { label: "퐁이 Handler와 Swarm을 거쳐 Behaviour에 돌아온다.", short: "Return", detail: "논스 7과 왕복 시간을 대기 중인 요청에 연결한다.", input: "Pong(7)", output: "Ping event" },
    ],
    note:
      "연결이 사라지면 별도 통지 없이 NotifyHandler를 버릴 수 있다. 대기열에 넣은 뒤 하위 스트림 입출력과 애플리케이션의 확인 응답까지 받아야 상대의 처리 결과를 알 수 있다.",
    loop: true,
  },
  noise: {
    eyebrow: "Noise XX의 메시지",
    title: "임시 공개 키 교환부터 밥의 신원 확인까지",
    description:
      "Noise XX의 키 교환 상태와 libp2p 신원은 따로 검증한다. 세 번째 메시지를 보냈어도 상대의 PeerId가 일치하는지 확인하는 과정이 남아 있다.",
    steps: [
      { label: "연결을 요청한 쪽이 임시 공개 키 e를 보낸다.", short: "→ e", detail: "아직 상대의 신원을 알 수 없다.", input: "local e", output: "remote에 e" },
      { label: "받는 쪽이 e와 보호된 s, 신원 정보를 보낸다.", short: "← e,s", detail: "ee와 es 키 교환 뒤 받은 정보를 확인한다.", input: "remote msg 2", output: "binding 후보" },
      { label: "요청한 쪽도 보호된 고정 키와 신원 정보를 보낸다.", short: "→ s", detail: "se 교환으로 양쪽이 핸드셰이크를 마친다.", input: "local s", output: "DH state" },
      { label: "서명으로 상대의 신원을 확인한다.", short: "Verify", detail: "Noise 고정 키와 libp2p 신원의 관계를 검증해 PeerId와 보호된 입출력 통로를 얻는다.", input: "identity payload", output: "PeerId + secure I/O" },
      { label: "상위 단계에서 확인한 PeerId를 밥의 ID와 대조한다.", short: "Target", detail: "채널을 인증한 뒤 요청했던 상대인지도 확인한다.", input: "observed / target", output: "accepted connection" },
    ],
    note:
      "서명 검증이나 데이터 해석에 실패하면 Noise가 연결을 끝낸다. 확인한 PeerId가 다르면 상위 연결 관리자는 그 채널을 요청한 밥의 연결로 넘기지 않는다.",
  },
  tcp: {
    eyebrow: "TCP 연결 과정",
    title: "주소에서 Swarm에 넘길 연결까지",
    description:
      "TCP는 바이트를 순서대로 전달한다. libp2p가 이 연결을 쓰려면 주소 변환과 연결, 보안과 다중화 협상을 모두 마쳐야 한다.",
    steps: [
      { label: "TCP 주소를 SocketAddr로 바꾼다.", short: "Parse", detail: "/ip4/…/tcp/…를 연결할 소켓 주소로 옮긴다.", input: "Multiaddr", output: "SocketAddr" },
      { label: "실행 환경이 비동기 연결 작업을 poll한다.", short: "Connect", detail: "첫 poll부터 실제 연결이 진행된다.", input: "SocketAddr", output: "TcpStream" },
      { label: "Noise로 PeerId와 보안 채널을 확인한다.", short: "Secure", detail: "신원 서명을 확인해 실제 PeerId를 얻는다.", input: "TcpStream", output: "secure I/O" },
      { label: "양쪽이 지원하는 다중화 방식을 고른다.", short: "Mux", detail: "Yamux 등으로 연결 하나에서 여러 하위 스트림을 쓸 수 있다.", input: "secure I/O", output: "StreamMuxer" },
      { label: "Swarm의 연결 풀에 등록한다.", short: "Register", detail: "기대한 PeerId와 대조한 뒤 연결 번호와 상태를 알린다.", input: "PeerId + muxer", output: "SwarmEvent" },
    ],
    note:
      "QUIC은 전송 계층에 TLS와 스트림 다중화가 들어 있다. 계층 수만으로 어느 쪽이 늘 더 빠를지 알 수는 없다.",
  },
};

const BLUE = "#2563eb";
const GREEN = "#059669";
const MUTED = "var(--muted-foreground)";

function TraceScene({ kind, step }: { kind: TraceKind; step: number }) {
  const trace = TRACES[kind];
  const xs = [18, 86, 154, 222, 290];
  const markerId = `trace-${kind}-arrow`;
  const active = trace.steps[step];

  return (
    <svg viewBox="0 0 360 255" role="img" aria-label={active.label}>
      <defs>
        <marker id={markerId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={BLUE} />
        </marker>
      </defs>

      <text x={180} y={27} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        연결 하나에서 책임이 더해지는 순서
      </text>
      {trace.steps.map((item, index) => {
        const done = index < step;
        const current = index === step;
        const color = current ? BLUE : done ? GREEN : "var(--border)";
        return (
          <g key={item.short}>
            {index < trace.steps.length - 1 && (
              <line
                x1={xs[index] + 54}
                y1={69}
                x2={xs[index + 1] - 5}
                y2={69}
                stroke={index < step ? GREEN : current ? BLUE : "var(--border)"}
                strokeWidth={1.15}
                markerEnd={current ? `url(#${markerId})` : undefined}
              />
            )}
            <rect
              x={xs[index]}
              y={48}
              width={54}
              height={42}
              rx={8}
              fill={current ? `${BLUE}12` : done ? `${GREEN}0d` : "var(--card)"}
              stroke={color}
              strokeWidth={current ? 1.25 : 1}
            />
            <text x={xs[index] + 27} y={66} textAnchor="middle" fontSize={7.7} fontWeight={700} fill={current ? BLUE : done ? GREEN : MUTED}>
              {item.short}
            </text>
            <text x={xs[index] + 27} y={80} textAnchor="middle" fontSize={7.2} fill={current ? BLUE : MUTED}>
              {index < step ? "완료" : index === step ? "현재" : "대기"}
            </text>
          </g>
        );
      })}

      {trace.loop && (
        <path
          d="M317 94 C317 122 288 128 258 128 L102 128 C72 128 45 120 45 95"
          fill="none"
          stroke={step === 4 ? BLUE : "var(--border)"}
          strokeWidth={1.1}
          strokeDasharray="4 4"
          markerEnd={step === 4 ? `url(#${markerId})` : undefined}
        />
      )}

      <rect x={27} y={148} width={306} height={79} rx={12} fill="var(--card)" stroke={BLUE} strokeWidth={1.1} />
      <text x={180} y={168} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="var(--foreground)">
        {active.short} · {active.detail}
      </text>
      <text x={91} y={197} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={MUTED}>입력</text>
      <text x={91} y={214} textAnchor="middle" fontSize={9.5} fill="var(--foreground)">{active.input}</text>
      <line x1={142} y1={205} x2={213} y2={205} stroke={BLUE} strokeWidth={1.2} markerEnd={`url(#${markerId})`} />
      <text x={272} y={197} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={MUTED}>출력</text>
      <text x={272} y={214} textAnchor="middle" fontSize={9.5} fill="var(--foreground)">{active.output}</text>
    </svg>
  );
}

export default function ConnectionTraceViz({ kind }: { kind: TraceKind }) {
  const trace = TRACES[kind];
  const steps = trace.steps.map((step) => ({
    label: step.label,
    body: `입력은 ${step.input}, 결과는 ${step.output}. ${step.detail}`,
  }));

  return (
    <VizFrame
      eyebrow={trace.eyebrow}
      title={trace.title}
      description={trace.description}
      note={trace.note}
      canvasClassName="overflow-visible border-0 bg-transparent p-0 sm:p-0"
    >
      <StepViz steps={steps}>{(step) => <TraceScene kind={kind} step={step} />}</StepViz>
    </VizFrame>
  );
}
