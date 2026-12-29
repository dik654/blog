import SceneShell from "./SceneShell";

/**
 * 본문 #switch에서 Receive 호출과 다음 패킷 읽기가 같은 수신 루틴에 속한다는 점을 그린다.
 * 한 peer connection의 recvRoutine 하나가 packet read → 재조립 → Reactor.Receive를 차례로 수행한다.
 * Receive가 멈추면 같은 peer의 다음 packet(다른 channel 포함)도 읽히지 않고, 다른 peer는 별도 routine이라 계속 읽는다.
 */
type Step = "read" | "receive" | "next";

const SCENES = [
  {
    label: "정상 순서",
    summary: "read → Receive → 다음 read",
    stuck: false,
    focusB: false,
    note: "A와 맺은 연결에서 recvRoutine은 패킷을 읽고 메시지를 조립한다. 같은 루틴이 Mempool Reactor의 Receive를 호출한다. 이 호출에서 돌아와야 다음 패킷을 읽을 수 있다.",
  },
  {
    label: "Reactor 지연",
    summary: "Receive가 안 끝나면 다음 read도 대기",
    stuck: true,
    focusB: false,
    note: "Mempool Reactor의 처리가 오래 걸린다고 하자(가정). recvRoutine이 Receive에서 돌아오지 못한다. 같은 연결의 합의 채널로 뒤늦게 온 패킷도 이 루틴이 읽어야 하므로 함께 기다린다.",
  },
  {
    label: "다른 peer",
    summary: "peer B는 별도 routine",
    stuck: true,
    focusB: true,
    note: "B와 맺은 연결에는 MConnection과 recvRoutine이 따로 있다. A의 처리가 늦어져도 B 쪽에서 패킷을 계속 읽는다. 기다려야 하는 쪽은 A와 맺은 같은 연결에 속한 다른 채널들이다.",
  },
] as const;

function StepBox({ label, state }: { label: string; state: "done" | "active" | "wait" | "stuck" }) {
  const cls =
    state === "active"
      ? "border-primary text-primary"
      : state === "stuck"
        ? "border-dashed border-red-600 text-red-700 dark:text-red-400"
        : state === "wait"
          ? "border-dashed border-border text-muted-foreground"
          : "border-border";
  const tag = state === "stuck" ? "멈춤" : state === "wait" ? "대기" : state === "active" ? "진행" : "완료";
  return (
    <div className={`min-w-0 rounded-md border px-2 py-2 text-center text-[11px] leading-4 sm:text-xs ${cls}`}>
      <span className="block break-words font-semibold">{label}</span>
      <span className="mt-1 block font-mono text-[10px]">{tag}</span>
    </div>
  );
}

function Lane({ name, steps, dim }: { name: string; steps: { label: string; key: Step; state: "done" | "active" | "wait" | "stuck" }[]; dim: boolean }) {
  return (
    <div className={`rounded-lg border border-border p-3 transition-opacity motion-reduce:transition-none ${dim ? "opacity-60" : ""}`}>
      <p className="mb-2 text-xs font-bold">{name}</p>
      <div className="grid grid-cols-3 gap-2">
        {steps.map((s) => (
          <StepBox key={s.key} label={s.label} state={s.state} />
        ))}
      </div>
    </div>
  );
}

export default function RecvRoutineBlockingViz() {
  return (
    <SceneShell
      eyebrow="같은 recvRoutine"
      title="한 연결에서 거래 처리가 늦어지면 합의 채널도 기다린다"
      description="A와 B는 서로 다른 통신 상대다. 두 연결마다 MConnection이 하나씩 있다. 각 줄의 칸은 수신 루틴(recvRoutine)이 패킷을 읽은 뒤 하는 일을 순서대로 나타낸다."
      ariaLabel="같은 peer의 recvRoutine에서 Reactor.Receive가 멈출 때 다음 packet read와 다른 peer의 차이"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const aSteps = [
          { key: "read" as const, label: "0x30 packet 읽기·조립", state: "done" as const },
          { key: "receive" as const, label: "mempool Reactor.\u200BReceive", state: scene.stuck ? ("stuck" as const) : ("done" as const) },
          { key: "next" as const, label: "다음 packet (consensus)", state: scene.stuck ? ("wait" as const) : ("active" as const) },
        ];
        const bSteps = [
          { key: "read" as const, label: "packet 읽기·조립", state: "done" as const },
          { key: "receive" as const, label: "Reactor.\u200BReceive", state: "done" as const },
          { key: "next" as const, label: "다음 packet", state: "active" as const },
        ];
        return (
          <div className="space-y-3">
            <Lane name="Peer A · recvRoutine" steps={aSteps} dim={scene.focusB} />
            <Lane name="Peer B · 별도 recvRoutine" steps={bSteps} dim={!scene.focusB} />
          </div>
        );
      }}
    />
  );
}
