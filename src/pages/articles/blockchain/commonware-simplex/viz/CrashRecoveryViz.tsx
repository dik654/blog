import SimplexSceneShell from "./SimplexSceneShell";

/**
 * 본문 대응: #journal·#failure — voter loop는 certification result와 vote를 sync_journal()로 기록한 뒤 notify()한다.
 * RecvError는 false로 바꾸지 않는다. Sync된 결과는 journal에서 replay하고, 기록되지 않은 결과는 restart 뒤 다시 요청한다.
 * 어느 지점에서 멈추는지는 설명용 가정이다.
 */
const STEPS = ["판정 요청", "결과 수신", "journal sync", "notify · 전파"] as const;

type StepState = "done" | "error" | "stopped" | "todo";

const SCENES = [
  {
    label: "정상 순서",
    summary: "결과 → sync → 전파",
    states: ["done", "done", "done", "done"],
    stopAfter: -1,
    journal: "결과 기록됨",
    outcome: "표와 보고 전파",
    note: "검증자는 애플리케이션이 승인하면 그 결과와 표를 저널에 먼저 기록한다. 기록을 마친 뒤 notify()를 호출해 전파한다. 저널에는 검증자 한 명의 결과가 남는다. 위원회 전체의 확정 여부는 확정 증서로 따로 확인한다.",
  },
  {
    label: "결과 채널 오류",
    summary: "RecvError ≠ false",
    states: ["done", "error", "todo", "todo"],
    stopAfter: -1,
    journal: "기록 없음",
    outcome: "판정 다시 요청",
    note: "결과를 받는 채널이 끊겨 RecvError가 발생해도 false로 바꾸지 않는다. 일시적인 통신 오류를 영구 거절로 기록하면 해당 뷰를 벗어날 수 없어 합의가 멈출 수 있다. 여기서는 처리를 계속했지만 결과가 오지 않았다. 저널에 판정이 남지 않아 재시작한 뒤 다시 요청한다.",
  },
  {
    label: "동기화 전에 멈춤 (가정)",
    summary: "기록 없음 → 다시 요청",
    states: ["done", "done", "stopped", "todo"],
    stopAfter: 1,
    journal: "기록 없음",
    outcome: "판정 다시 요청",
    note: "결과를 받았어도 저널에 기록하기 전에 멈췄다면 남은 기록이 없다. 검증자는 재시작한 뒤 기록하지 못한 판정을 다시 요청한다.",
  },
  {
    label: "동기화 뒤에 멈춤 (가정)",
    summary: "기록 있음 → replay",
    states: ["done", "done", "done", "stopped"],
    stopAfter: 2,
    journal: "결과 기록됨",
    outcome: "저널에서 복원",
    note: "저널에 기록을 마치고 표를 전파하기 전에 멈췄다면 판정 결과가 남아 있다. 검증자는 재시작한 뒤 그 기록을 다시 읽어 상태를 복원한다. 이 과정을 replay라고 한다.",
  },
] as const;

const STATE_STYLE: Record<StepState, { border: string; color: string; dashed: boolean; text: string }> = {
  done: { border: "#2563eb", color: "#2563eb", dashed: false, text: "완료" },
  error: { border: "#dc2626", color: "#dc2626", dashed: false, text: "RecvError" },
  stopped: { border: "#d97706", color: "#d97706", dashed: true, text: "도달 못 함" },
  todo: { border: "#94a3b8", color: "#64748b", dashed: true, text: "—" },
};

export default function CrashRecoveryViz() {
  return (
    <SimplexSceneShell
      eyebrow="멈춘 지점과 복구"
      title="재시작하면 저널에 판정 결과가 남았는지부터 확인한다"
      description="검증자 한 명이 투표 절차 네 단계 중 어디서 멈췄다고 가정하는지에 따라 저널을 다시 읽어 상태를 복원하거나 판정을 다시 요청한다."
      ariaLabel="판정 결과를 저널에 기록하기 전과 후에 중단됐을 때 재시작 후 복구 절차"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0">
            <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {STEPS.map((step, index) => {
                const style = STATE_STYLE[scene.states[index] as StepState];
                const stopHere = index === scene.stopAfter;
                return (
                  <li
                    key={step}
                    className={`relative min-w-0 rounded-lg border px-2 py-2 text-center ${style.dashed ? "border-dashed" : ""}`}
                    style={{ borderColor: style.border }}
                  >
                    <span className="block font-mono text-[10px] text-muted-foreground">{index + 1}</span>
                    <strong className="block break-keep text-xs">{step}</strong>
                    <span className="mt-1 block text-[11px] font-bold" style={{ color: style.color }}>{style.text}</span>
                    <span className={`mt-1 block text-[10px] font-bold ${stopHere ? "" : "invisible"}`} style={{ color: "#dc2626" }}>여기서 멈춤</span>
                  </li>
                );
              })}
            </ol>
            <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 text-center text-xs">
              <div className="rounded-lg border px-2 py-2" style={{ borderColor: scene.journal === "결과 기록됨" ? "#2563eb" : "#94a3b8" }}>
                <span className="block text-[10px] font-bold text-muted-foreground">JOURNAL</span>
                <strong className="break-keep">{scene.journal}</strong>
              </div>
              <span aria-hidden className="text-primary">→</span>
              <div className="rounded-lg border px-2 py-2" style={{ borderColor: "#2563eb" }}>
                <span className="block text-[10px] font-bold text-muted-foreground">{active === 0 ? "다음" : "RESTART 뒤"}</span>
                <strong className="break-keep">{scene.outcome}</strong>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
