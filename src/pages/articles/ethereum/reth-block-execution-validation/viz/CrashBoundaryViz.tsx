import SceneShell from "./SceneShell";

/**
 * 본문 대응: #experiment 07 · Crash·reorg — "Execution 전후와 publish 전 경계에서 process를 중지".
 * 경로 순서는 #ownership 표: 부모 state view → block executor(임시 state·receipt) → post-execution 판정 → canonical state.
 * 기각 조건(#decision)의 "partial state 노출"과 복구 조건(#recovery)의 parent view·canonical head·fixture 일치를 그대로 쓴다.
 */
const W = 360;
const H = 118;
const BOX_W = 72;
const BOX_H = 48;
const BOX_Y = 34;
const GAP = (W - 16 - 4 * BOX_W) / 3;
const boxX = (index: number) => 8 + index * (BOX_W + GAP);
/** 중지 지점 ①②③: 실행 전(0과 1 사이), 실행 후(1과 2 사이), publish 전(2와 3 사이) */
const stopX = (index: number) => boxX(index) + BOX_W + GAP / 2;

const ACCENT = "#2563eb";
const STOP = "#dc2626";
const MUTED = "#94a3b8";
const TEXT = "#64748b";

const STAGES = [
  { title: "부모 상태", writer: "snapshot" },
  { title: "실행", writer: "executor·revm" },
  { title: "사후 검증", writer: "consensus" },
  { title: "canonical", writer: "chain update" },
] as const;

const SCENES = [
  { label: "블록 처리 순서", summary: "부모 → 실행 → 검사 → 반영", note: "실행기가 고정한 부모 상태를 읽어 임시 상태와 영수증을 만든다. 실행 뒤 검사를 마치면 체인 갱신 코드가 검증을 통과한 결과를 기준 체인에 반영한다." },
  { label: "① 실행 전 중단", summary: "임시 결과 없음", note: "실행을 시작하기 전에 프로그램을 멈춘다. 이 블록의 임시 결과는 아직 없고 기준 체인에도 반영되지 않았다." },
  { label: "② 실행 뒤 중단", summary: "임시 결과 있음 · 판정 전", note: "실행을 마쳐 변경 묶음과 영수증이 생겼다. 검사하기 전에 멈췄으므로 아직 임시 결과다." },
  { label: "③ 공개 직전 중단", summary: "검사 통과 · 반영 전", note: "검사를 통과하고 기준 상태를 갱신하기 직전에 멈춘다. 세 경우 모두 이 블록은 기준 체인에 반영되기 전이다." },
  { label: "재시작 뒤 대조", summary: "재시작과 복구, 재실행 비교", note: "각 지점에서 다시 시작한 뒤 공통 조상으로 되돌리고 재실행한 결과를 대조한다. 부모 상태와 기준 체인의 끝, 모든 입력의 결과가 같아야 한다. 일부 상태만 노출되면 한 번이라도 기각한다." },
] as const;

const ROWS = [
  { label: "임시 결과", values: ["—", "아직 없음", "변경 묶음과 영수증", "검사 통과", "재실행 결과 대조"] },
  { label: "canonical", values: ["—", "이 블록 미반영", "이 블록 미반영", "이 블록 미반영", "부모와 체인 끝, 모든 결과가 같은가?"] },
] as const;

export default function CrashBoundaryViz() {
  return (
    <SceneShell
      eyebrow="07 · 중단과 체인 재구성"
      title="세 지점에서 멈춰 임시 결과가 기준 상태에 반영되지 않는지 본다"
      description="네 칸은 블록 하나가 거치는 과정이다. 빨간 점선 ①②③은 프로그램을 중단할 곳이다."
      note="중단할 지점의 순서만 표시했다. 대상 환경에서 중단 뒤 재시작한 결과는 아직 없다."
      ariaLabel="실행 전과 후, 결과 공개 직전에 각각 멈추고 재시작한 결과를 대조한다."
      scenes={SCENES}
      render={(active) => {
        const stop = active >= 1 && active <= 3 ? active - 1 : -1;
        return (
          <div className="min-w-0">
            <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
              {STAGES.map((stage, index) => {
                const reached = stop === -1 ? active === 0 || active === 4 : index <= stop;
                return (
                  <g key={stage.title}>
                    <rect x={boxX(index)} y={BOX_Y} width={BOX_W} height={BOX_H} rx={8} fill="none" stroke={reached ? ACCENT : MUTED} strokeWidth={reached ? 1.25 : 1} strokeDasharray={reached ? undefined : "3 3"} />
                    <text x={boxX(index) + BOX_W / 2} y={BOX_Y + 21} textAnchor="middle" fontSize={11} fontWeight={700} fill={reached ? ACCENT : TEXT}>{stage.title}</text>
                    <text x={boxX(index) + BOX_W / 2} y={BOX_Y + 36} textAnchor="middle" fontSize={10} fill={TEXT}>{stage.writer}</text>
                    {index < 3 && (
                      <path d={`M ${boxX(index) + BOX_W + 2} ${BOX_Y + BOX_H / 2} L ${boxX(index + 1) - 3} ${BOX_Y + BOX_H / 2}`} stroke={MUTED} strokeWidth={1} markerEnd="url(#crash-arrow)" />
                    )}
                  </g>
                );
              })}
              <defs>
                <marker id="crash-arrow" viewBox="0 0 6 6" refX={5} refY={3} markerWidth={6} markerHeight={6} orient="auto">
                  <path d="M0 0 L6 3 L0 6 z" fill={MUTED} />
                </marker>
              </defs>
              {[0, 1, 2].map((index) => {
                const on = stop === index || active === 4;
                return (
                  <g key={index} opacity={on ? 1 : 0.35}>
                    <line x1={stopX(index)} x2={stopX(index)} y1={18} y2={BOX_Y + BOX_H + 12} stroke={STOP} strokeWidth={1.25} strokeDasharray="3 2" />
                    <text x={stopX(index)} y={13} textAnchor="middle" fontSize={11} fontWeight={700} fill={STOP}>{["①", "②", "③"][index]}</text>
                  </g>
                );
              })}
              <text x={stopX(0)} y={H - 8} textAnchor="middle" fontSize={10} fill={TEXT}>실행 전</text>
              <text x={stopX(1)} y={H - 8} textAnchor="middle" fontSize={10} fill={TEXT}>실행 후</text>
              <text x={stopX(2)} y={H - 8} textAnchor="middle" fontSize={10} fill={TEXT}>공개 전</text>
            </svg>

            <div className="mt-3 grid grid-cols-[5rem_minmax(0,1fr)] gap-1 text-xs">
              {ROWS.map((row) => (
                <div key={row.label} className="contents">
                  <span className="self-center font-bold text-muted-foreground">{row.label}</span>
                  <span className={`min-h-9 rounded border px-2 py-2 leading-5 ${active === 0 ? "border-dashed border-border text-muted-foreground/50" : active === 4 ? "border-blue-600 font-bold" : "border-border font-bold"}`}>{row.values[active]}</span>
                </div>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
}
