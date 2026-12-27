import TcpSceneShell from "./TcpSceneShell";

/**
 * 본문 대응: #socket-creation — PortUse::Reuse는 listener의 local port를 outbound dial에 재사용해 보라는 best-effort 요청.
 * 재사용하려던 local address가 사라져 AddrNotAvailable이 나면 socket을 버리고 새 port로 한 번 다시 dial한다.
 * 요청한 PortUse와 실제 local port, fallback 여부를 같은 trace에 남긴다.
 */
type StepState = "on" | "off" | "fail";

const SCENES = [
  {
    label: "PortUse::New",
    summary: "새 local port로 connect",
    note: "이번 연결에서 DialOpts::port_use가 New이면 수신 포트와 별개인 새 로컬 포트로 밥에게 연결한다.",
    steps: { reuse: "off", error: "off", retry: "off", fresh: "on" } as Record<string, StepState>,
    trace: { asked: "New", local: "새 port", fallback: "아니오" },
  },
  {
    label: "PortUse::Reuse · 재사용 성공",
    summary: "listener port로 connect",
    note: "Reuse는 연결을 받을 때 쓰는 로컬 포트를 나가는 연결에도 써 보라는 요청이다. 이번에는 그 주소에 소켓을 묶고 같은 포트로 연결하는 데 성공했다.",
    steps: { reuse: "on", error: "off", retry: "off", fresh: "off" } as Record<string, StepState>,
    trace: { asked: "Reuse", local: "listener port", fallback: "아니오" },
  },
  {
    label: "PortUse::Reuse · 주소가 사라짐",
    summary: "AddrNotAvailable → 새 port로 한 번 재시도",
    note: "재사용할 주소에 소켓을 묶은 뒤 connect에서 AddrNotAvailable이 나면 그 소켓을 버린다. PortUse::New로 한 번 더 시도한다. Reuse를 요청했지만 실제로는 새 포트를 썼다.",
    steps: { reuse: "on", error: "fail", retry: "on", fresh: "on" } as Record<string, StepState>,
    trace: { asked: "Reuse", local: "새 port", fallback: "예" },
  },
] as const;

const BOX: Record<StepState, { border: string; color: string; dash?: string; tag: string }> = {
  on: { border: "#2563eb", color: "#1d4ed8", tag: "지남" },
  off: { border: "#cbd5e1", color: "#94a3b8", dash: "dashed", tag: "안 지남" },
  fail: { border: "#dc2626", color: "#b91c1c", tag: "실패" },
};

function Step({ state, title, sub }: { state: StepState; title: string; sub: string }) {
  const style = BOX[state];
  return (
    <div
      className="rounded-lg border bg-background px-3 py-2 text-xs"
      style={{ borderColor: style.border, borderStyle: style.dash ?? "solid" }}
    >
      <span className="flex items-baseline justify-between gap-2">
        <span className="font-semibold" style={{ color: style.color }}>{title}</span>
        <span className="shrink-0 font-mono text-[11px]" style={{ color: style.color }}>{style.tag}</span>
      </span>
      <span className="block text-muted-foreground">{sub}</span>
    </div>
  );
}

export default function PortReuseFallbackViz() {
  return (
    <TcpSceneShell
      eyebrow="요청과 실제"
      title="포트 재사용을 요청해도 새 포트를 쓸 수 있다"
      description="앨리스가 밥(203.0.113.7:4001)에게 한 번 연결하는 과정이다. 파란 칸은 거친 단계, 빨간 칸은 실패한 단계, 점선은 거치지 않은 단계다. 아래 줄에는 연결을 추적할 때 기록할 값이 있다."
      ariaLabel="PortUse New, Reuse 성공, Reuse 실패 후 새 port 재시도 세 경우의 단계와 trace 값"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-4">
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="space-y-2">
                <p className="text-xs font-bold text-muted-foreground">Reuse 갈래</p>
                <Step state={scene.steps.reuse} title="listener의 local port에 bind" sub="같은 port로 connect 시도" />
                <Step state={scene.steps.error} title="AddrNotAvailable" sub="그 local address가 사라짐 → socket 버림" />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-bold text-muted-foreground">새 port 갈래</p>
                <Step state={scene.steps.retry} title="PortUse::New로 한 번 재시도" sub="Reuse 실패 뒤에만 지나감" />
                <Step state={scene.steps.fresh} title="새 local port로 connect" sub="→ 203.0.113.7:4001" />
              </div>
            </div>
            <dl className="grid grid-cols-3 gap-2 text-xs">
              {[
                ["요청한 PortUse", scene.trace.asked],
                ["실제 local port", scene.trace.local],
                ["fallback", scene.trace.fallback],
              ].map(([name, value]) => (
                <div key={name} className="rounded-md border border-border bg-muted/30 px-2 py-1.5">
                  <dt className="text-muted-foreground">{name}</dt>
                  <dd className="mt-0.5 font-mono font-bold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        );
      }}
    />
  );
}
