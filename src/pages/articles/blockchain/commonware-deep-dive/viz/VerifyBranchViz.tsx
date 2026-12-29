import SceneShell from "./SceneShell";

/**
 * 본문 대응: #verification — 다른 validator의 proposal에는 digest만 있다.
 * verify는 GetBlock(digest)로 원문을 되찾고, 없으면 false, Random이면 true,
 * Bridge 블록이면 안에 든 다른 network의 finalization certificate를 그 network의 scheme으로 검증한 결과를 반환한다.
 */
const SCENES = [
  { label: "요약값만 도착", summary: "GetBlock(digest) → indexer", branch: -1, note: "다른 검증자가 받은 제안에는 블록 원문이 빠져 있고 요약값만 있다. 애플리케이션은 검증(verify) 단계에서 먼저 요약값으로 인덱서에 원문을 요청한다." },
  { label: "원문 없음", summary: "verify = false", branch: 0, note: "인덱서가 요약값에 해당하는 블록을 돌려주지 못하면 verify가 false를 반환한다." },
  { label: "Random 블록", summary: "verify = true", branch: 1, note: "되찾은 원문이 Random 블록이면 verify가 true를 반환한다." },
  { label: "Bridge 블록", summary: "인증서 검증 결과 반환", branch: 2, note: "Bridge 블록에는 다른 네트워크의 최종 확정 인증서가 들어 있다. 원문을 찾았어도 다른 네트워크의 방식으로 인증서를 검증한 결과가 verify의 답이 된다. 조회와 유효성 판정을 따로 하는 이유다." },
] as const;

const BRANCHES = [
  { when: "원문 없음", step: null, result: "false" },
  { when: "Random 블록", step: null, result: "true" },
  { when: "Bridge 블록", step: "다른 네트워크 방식으로 인증서 검증", result: "검증 결과" },
] as const;

export default function VerifyBranchViz() {
  return (
    <SceneShell
      eyebrow="검증 결과의 세 갈래"
      title="블록을 찾은 뒤에도 유효한지 확인한다"
      description="한 검증자가 다른 검증자의 제안을 검증하는 과정이다. 위에서 아래로 읽으며 장면마다 한 갈래만 따라간다."
      ariaLabel="요약값으로 원문을 조회한 뒤 원문 없음과 Random 블록, Bridge 블록으로 나뉘는 검증 경로"
      scenes={SCENES}
      render={(active) => {
        const branch = SCENES[active].branch;
        return (
          <div className="min-w-0">
            <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1.5 sm:gap-3">
              <div className="min-w-0 rounded-lg border border-primary bg-background px-2 py-2 text-center">
                <span className="block text-[10px] font-bold text-muted-foreground">받은 제안</span>
                <strong className="block break-keep font-mono text-xs sm:text-sm">요약값만</strong>
              </div>
              <span className="text-primary" aria-hidden="true">→</span>
              <div className="min-w-0 rounded-lg border border-primary bg-background px-2 py-2 text-center">
                <span className="block text-[10px] font-bold text-muted-foreground">인덱서에 요청</span>
                <strong className="block break-keep font-mono text-[11px] sm:text-sm">GetBlock(<wbr />digest)</strong>
              </div>
            </div>
            <svg viewBox="0 0 300 26" preserveAspectRatio="none" className="block h-6 w-full" aria-hidden="true">
              {[50, 150, 250].map((x, i) => (
                <line key={x} x1={225} y1={0} x2={x} y2={26} stroke={branch === i ? "#2563eb" : "#94a3b8"} strokeWidth={branch === i ? 1.25 : 1} vectorEffect="non-scaling-stroke" opacity={branch === -1 || branch === i ? 1 : 0.35} />
              ))}
            </svg>
            <div className="grid min-w-0 grid-cols-3 gap-1.5 sm:gap-3">
              {BRANCHES.map((b, i) => {
                const on = branch === i;
                const dim = branch !== -1 && !on;
                return (
                  <div key={b.when} className={`flex min-w-0 flex-col gap-1.5 transition-opacity duration-300 motion-reduce:transition-none ${dim ? "opacity-35" : ""}`}>
                    <div className={`rounded-lg border px-1.5 py-2 text-center ${on ? "border-primary" : "border-border"} bg-background`}>
                      <span className="block text-[10px] font-bold text-muted-foreground">조회 결과</span>
                      <strong className="block break-keep text-xs sm:text-sm">{b.when}</strong>
                    </div>
                    <div className={`min-h-[4.5rem] rounded-lg border px-1.5 py-2 text-center ${b.step ? (on ? "border-amber-600" : "border-border") : "border-dashed border-border/50"} bg-background`}>
                      {b.step ? (
                        <span className="block break-keep text-[11px] leading-4 sm:text-xs sm:leading-5">{b.step}</span>
                      ) : (
                        <span className="block text-[11px] text-muted-foreground">바로 반환</span>
                      )}
                    </div>
                    <div className={`rounded-lg border px-1.5 py-2 text-center ${on ? "border-primary bg-primary/5" : "border-border bg-background"}`}>
                      <span className="block text-[10px] font-bold text-muted-foreground">verify</span>
                      <strong className={`block break-keep font-mono text-xs sm:text-sm ${b.result === "false" ? "text-red-700 dark:text-red-400" : ""}`}>{b.result}</strong>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }}
    />
  );
}
