import SceneShell from "./SceneShell";

/**
 * 본문 대응: #stall-taxonomy — 표본 100개 = long 60·short 15·barrier 10·not selected 10·selected 5.
 * selected 5개이므로 issue 한 번 사이 100÷5=20개, 그중 long 60÷5=12개. 셋째 장면의 겹침 그림은 가정.
 */
type Kind = "long" | "short" | "bar" | "not" | "sel";

const META: Record<Kind, { name: string; mark: string; color: string; total: number; perIssue: number }> = {
  long: { name: "long scoreboard", mark: "L", color: "#d97706", total: 60, perIssue: 12 },
  short: { name: "short scoreboard", mark: "S", color: "#0284c7", total: 15, perIssue: 3 },
  bar: { name: "barrier", mark: "B", color: "#64748b", total: 10, perIssue: 2 },
  not: { name: "not selected", mark: "N", color: "#16a34a", total: 10, perIssue: 2 },
  sel: { name: "selected", mark: "●", color: "#2563eb", total: 5, perIssue: 1 },
};
const ORDER: readonly Kind[] = ["long", "short", "bar", "not", "sel"];
const ROW_ORDER: readonly Kind[] = ["sel", "long", "short", "bar", "not"];

const ALL = ORDER.flatMap((kind) => Array.from({ length: META[kind].total }, () => kind));
const ONE_ROW = ROW_ORDER.flatMap((kind) => Array.from({ length: META[kind].perIssue }, () => kind));
const BY_ISSUE = Array.from({ length: 5 }, () => ONE_ROW).flat();

const X0 = 10;
const Y0 = 26;
const CELL = 17;

const SCENES = [
  { label: "표본 100개", summary: "60 + 15 + 10 + 10 + 5 = 100", note: "한 칸이 워프 상태 표본 하나다. 같은 상태끼리 모으면 long scoreboard가 60칸으로 가장 많다. 명령을 낸 selected는 5칸이다." },
  { label: "다섯 줄로 나누기", summary: "100 ÷ 5 = 20 · 60 ÷ 5 = 12", note: "selected 5칸을 한 줄에 하나씩 놓고 나머지를 고르게 나눈다. 한 줄의 20칸 중 12칸은 전역·로컬·표면·텍스처 메모리의 결과를 기다린 표본이다." },
  { label: "대기가 겹칠 때", summary: "발행률 먼저 확인", note: "여러 워프가 한 클록에 함께 기다릴 수 있다. 60칸만 보고 HBM에서 60클록을 기다렸다고 할 수는 없다. Scheduler Statistics에서 발행률이 낮을 때 이 분포를 살핀다." },
] as const;

const OVERLAP_ROWS = ["W0", "W1", "W2"] as const;

export default function SampleSplitViz() {
  return (
    <SceneShell
      eyebrow="표본 분포 읽기"
      title="표본 100개를 다섯 줄로 나누면 한 줄에 20개, 그중 읽기 대기는 12개다"
      description="워프 표본 100개의 분포와 마지막 장면의 워프 3개, 6클록은 대기가 겹치는 상황을 보이기 위해 정한 값이다."
      ariaLabel="표본 100개를 발행 표본 하나당 20개씩 다섯 줄로 나눈 결과"
      scenes={SCENES}
      render={(active) => {
        const cells = active === 1 ? BY_ISSUE : ALL;
        return (
          <svg viewBox="0 0 360 232" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={X0} y={15} fontSize={12} fill="currentColor">{active === 1 ? "한 줄에 발행 표본 한 개" : "한 칸에 상태 표본 한 개"}</text>
            {cells.map((kind, index) => {
              const col = index % 20;
              const row = Math.floor(index / 20);
              const x = X0 + col * CELL;
              const y = Y0 + row * CELL;
              return (
                <g key={index} opacity={active === 2 ? 0.35 : 1}>
                  <rect x={x} y={y} width={CELL - 2} height={CELL - 2} fill={META[kind].color} fillOpacity={0.25} stroke={META[kind].color} strokeWidth={1} />
                  <text x={x + (CELL - 2) / 2} y={y + 11.5} textAnchor="middle" fontSize={10} fill="currentColor">{META[kind].mark}</text>
                </g>
              );
            })}
            {active < 2 && ORDER.map((kind, index) => (
              <g key={kind}>
                <rect x={X0} y={124 + index * 20} width={12} height={12} fill={META[kind].color} fillOpacity={0.25} stroke={META[kind].color} strokeWidth={1} />
                <text x={X0 + 20} y={134 + index * 20} fontSize={12} fill="currentColor">{META[kind].mark} {META[kind].name}</text>
                <text x={340} y={134 + index * 20} textAnchor="end" fontSize={12} fontWeight={700} fill="currentColor">
                  {active === 0 ? `${META[kind].total}개` : `줄마다 ${META[kind].perIssue}개`}
                </text>
              </g>
            ))}
            {active === 2 && (
              <g>
                <text x={X0} y={128} fontSize={12} fill="currentColor">한 클록에 셋이 함께 기다리는 경우</text>
                {OVERLAP_ROWS.map((name, row) => (
                  <g key={name}>
                    <text x={X0} y={152 + row * 20} fontSize={11} fill="currentColor">{name}</text>
                    {Array.from({ length: 6 }, (_, clock) => {
                      const waiting = clock === 2 || (row === 0 && clock === 3) || (row === 1 && clock === 1);
                      return (
                        <rect key={clock} x={40 + clock * 34} y={140 + row * 20} width={32} height={16} fill={waiting ? "#d97706" : "none"} fillOpacity={0.3} stroke={waiting ? "#d97706" : "#94a3b8"} strokeOpacity={waiting ? 1 : 0.45} strokeWidth={1} />
                      );
                    })}
                  </g>
                ))}
                <rect x={40 + 2 * 34 - 2} y={136} width={36} height={64} fill="none" stroke="#2563eb" strokeWidth={1.25} />
                <text x={X0} y={218} fontSize={12} fontWeight={700} fill="currentColor">한 클록에 대기 중인 워프는 세 개</text>
              </g>
            )}
          </svg>
        );
      }}
    />
  );
}
