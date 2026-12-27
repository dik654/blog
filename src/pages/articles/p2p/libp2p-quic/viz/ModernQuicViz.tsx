import StepViz from "@/components/ui/step-viz";
import VizFrame from "@/components/viz/VizFrame";

const BLUE = "#2563eb";
const GREEN = "#059669";
const MUTED = "var(--muted-foreground)";

const DIAL_STEPS = [
  { short: "주소", label: "밥의 QUIC 주소를 읽는다.", detail: "IP와 UDP 포트, quic-v1, 기대한 PeerId를 구분한다.", input: "Multiaddr", output: "주소와 상대 ID" },
  { short: "소켓", label: "UDP 통신 지점을 고른다.", detail: "PortUse와 주소 체계에 맞춰 소켓을 다시 쓰거나 새로 만든다.", input: "SocketAddr", output: "UDP 통신 지점" },
  { short: "TLS", label: "TLS로 실제 상대의 PeerId를 확인한다.", detail: "인증서에서 응답한 상대의 ID를 얻는다.", input: "UDP 통신 지점", output: "PeerId와 연결" },
  { short: "확인", label: "상위 계층에서 밥의 ID와 대조한다.", detail: "주소에 적힌 ID와 인증 결과가 일치하는지 본다.", input: "기대값과 실제 ID", output: "확인한 상대" },
  { short: "스트림", label: "양방향 QUIC 스트림을 연다.", detail: "Noise나 Yamux를 따로 더하지 않는다.", input: "QUIC 연결", output: "바이트 스트림" },
  { short: "검증", label: "보고서 블록의 바이트를 CID A와 대조한다.", detail: "전송에 성공한 다음 받은 내용을 따로 확인한다.", input: "블록 바이트", output: "CID A 일치" },
] as const;

function DialScene({ step }: { step: number }) {
  const xs = [8, 66, 124, 182, 240, 298];
  const active = DIAL_STEPS[step];
  const markerId = "quic-dial-arrow";

  return (
    <svg viewBox="0 0 360 260" role="img" aria-label={active.label}>
      <defs>
        <marker id={markerId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L10 5 L0 10z" fill={BLUE} />
        </marker>
      </defs>
      <text x="180" y="27" textAnchor="middle" fontSize="9.5" fill={MUTED}>
        주소 기대값 → 인증된 실제 peer → content 검증
      </text>
      {DIAL_STEPS.map((item, index) => {
        const done = index < step;
        const current = index === step;
        const color = current ? BLUE : done ? GREEN : "var(--border)";
        return (
          <g key={item.short}>
            {index < DIAL_STEPS.length - 1 && (
              <line
                x1={xs[index] + 48}
                y1="69"
                x2={xs[index + 1] - 5}
                y2="69"
                stroke={index < step ? GREEN : current ? BLUE : "var(--border)"}
                strokeWidth="1.15"
                markerEnd={current ? `url(#${markerId})` : undefined}
              />
            )}
            <rect
              x={xs[index]}
              y="48"
              width="48"
              height="42"
              rx="8"
              fill={current ? `${BLUE}12` : done ? `${GREEN}0d` : "var(--card)"}
              stroke={color}
              strokeWidth={current ? 1.25 : 1}
            />
            <text x={xs[index] + 24} y="66" textAnchor="middle" fontSize="7.3" fontWeight="700" fill={current ? BLUE : done ? GREEN : MUTED}>
              {item.short}
            </text>
            <text x={xs[index] + 24} y="80" textAnchor="middle" fontSize="6.8" fill={current ? BLUE : MUTED}>
              {done ? "완료" : current ? "현재" : "대기"}
            </text>
          </g>
        );
      })}
      <rect x="24" y="146" width="312" height="84" rx="12" fill="var(--card)" stroke={BLUE} strokeWidth="1.1" />
      <text x="180" y="168" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--foreground)">
        {active.short} · {active.detail}
      </text>
      <text x="88" y="199" textAnchor="middle" fontSize="8.3" fontWeight="700" fill={MUTED}>입력</text>
      <text x="88" y="216" textAnchor="middle" fontSize="9.1" fill="var(--foreground)">{active.input}</text>
      <line x1="136" y1="207" x2="217" y2="207" stroke={BLUE} strokeWidth="1.2" markerEnd={`url(#${markerId})`} />
      <text x="275" y="199" textAnchor="middle" fontSize="8.3" fontWeight="700" fill={MUTED}>출력</text>
      <text x="275" y="216" textAnchor="middle" fontSize="9.1" fill="var(--foreground)">{active.output}</text>
    </svg>
  );
}

export function QuicStackViz() {
  const steps = DIAL_STEPS.map((step) => ({
    label: step.label,
    body: `입력은 ${step.input}, 결과는 ${step.output}. ${step.detail}`,
  }));
  return (
    <VizFrame
      eyebrow="한 요청의 전체 경로"
      title="Bob의 QUIC 주소가 검증된 payroll block이 되기까지"
      description="전송 연결, 요청한 상대 확인, 응용 프로토콜 협상, CID 검증을 차례로 살펴본다."
      note="QUIC 안에 TLS와 스트림 다중화가 있어도 마지막 내용 확인은 애플리케이션이 맡는다."
      canvasClassName="overflow-visible border-0 bg-transparent p-0 sm:p-0"
    >
      <StepViz steps={steps}>{(step) => <DialScene step={step} />}</StepViz>
    </VizFrame>
  );
}

const Cell = ({ label, title, body }: { label: string; title: string; body: string }) => (
  <div className="min-w-0 rounded-lg border border-border bg-background p-4">
    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
    <p className="mt-2 break-words font-semibold">{title}</p>
    <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
  </div>
);

export function QuicFlowViz() {
  return (
    <figure data-viz="quic-flow" className="my-8 min-w-0 rounded-xl border border-border/70 bg-muted/15 p-4 sm:p-6">
      <figcaption className="mb-5 text-sm font-semibold">급여 보고서 블록을 지금 더 보낼 수 있는 양</figcaption>
      <div data-viz-canvas className="grid min-w-0 gap-3 sm:grid-cols-3">
        <Cell label="스트림" title="64 KiB" body="수신자가 이 스트림에 허용한 양이다." />
        <Cell label="연결" title="256 KiB" body="모든 스트림이 공유하는 연결 한도다." />
        <Cell label="네트워크" title="96 KiB" body="혼잡 제어에 따라 더 보낼 수 있는 양이다." />
      </div>
      <div className="mt-4 rounded-lg border border-emerald-500/40 bg-background p-4 text-sm">
        <strong>현재 한도</strong> min(64, 256, 96) = 64 KiB
      </div>
    </figure>
  );
}
