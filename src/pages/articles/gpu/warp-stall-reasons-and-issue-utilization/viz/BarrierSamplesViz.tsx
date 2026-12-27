import SceneShell from "./SceneShell";

/**
 * 본문 대응: #scoreboard-barrier — block 256 thread = warp 8개, 한 warp 가 100 clock 예외 경로.
 * 7 × 100 = 700, 8 × 100 = 800. 넷째 장면의 512 thread → 256 thread 2개(warp 16 → 8 + 8)와
 * "한 warp 만 늦음"은 처방을 보이려는 가정.
 */
const LEFT = 30;
const SCALE = 2.8;
const TOP = 34;
const ROW = 20;
const WARPS = Array.from({ length: 8 }, (_, index) => index);
const BUSY = "#2563eb";
const BARRIER = "#64748b";
const FREE = "#16a34a";

const SCENES = [
  { label: "W0만 늦게 도착", summary: "스레드 256개, 워프 8개", note: "한 블록의 워프들은 같은 동기화 지점에서 만난다. W0이 예외 경로를 거치는 100클록 동안 나머지 7개는 이미 도착해 있다." },
  { label: "대기 시간 합계", summary: "7 × 100 = 700", note: "먼저 도착한 워프 7개가 각각 100클록을 기다린다. 한 워프가 한 클록을 보낸 양을 1워프·클록으로 센다." },
  { label: "대기 비율", summary: "700 / 800 = 87.5%", note: "워프 8개가 100클록을 보내면 800워프·클록이다. 이 중 700워프·클록이 동기화 대기다. 동기화 지점 앞에서 경로가 갈려 한 워프만 더 일한 결과다." },
  { label: "블록 나누기", summary: "대기 워프 15개 → 7개", note: "스레드가 512개인 블록을 둘로 나누면 함께 기다리는 워프가 줄어든다. 발행 후보가 늘 수 있지만 블록마다 쓰는 공유 메모리가 상주할 워프 수를 제한할 수도 있다." },
] as const;

function Grid({ x, y, cols, cells }: { x: number; y: number; cols: number; cells: readonly ("busy" | "bar" | "free")[] }) {
  const color = { busy: BUSY, bar: BARRIER, free: FREE };
  const mark = { busy: "일", bar: "B", free: "E" };
  return (
    <g>
      {cells.map((cell, index) => {
        const cx = x + (index % cols) * 26;
        const cy = y + Math.floor(index / cols) * 26;
        return (
          <g key={index}>
            <rect x={cx} y={cy} width={23} height={23} fill={color[cell]} fillOpacity={0.22} stroke={color[cell]} strokeWidth={1} strokeDasharray={cell === "bar" ? "3 2" : undefined} />
            <text x={cx + 11.5} y={cy + 16} textAnchor="middle" fontSize={11} fill="currentColor">{mark[cell]}</text>
          </g>
        );
      })}
    </g>
  );
}

const fill = (kind: "bar" | "free", count: number) => Array.from({ length: count }, () => kind);

export default function BarrierSamplesViz() {
  return (
    <SceneShell
      eyebrow="동기화 대기"
      title="한 워프가 100클록 늦으면 800워프·클록 중 700워프·클록을 기다린다"
      description="가로줄 하나가 워프 하나다. 막대 길이는 클록 수다. 스레드 256개와 100클록은 본문 예다. 마지막 장면에서는 스레드가 512개여도 한 워프만 늦는다고 가정한다."
      ariaLabel="한 워프가 늦을 때의 동기화 대기 시간과 블록을 둘로 나눈 결과"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox="0 0 360 214" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          {active < 3 ? (
            <g>
              <text x={LEFT} y={14} fontSize={11} fill="currentColor">0</text>
              <text x={LEFT + 100 * SCALE} y={14} textAnchor="end" fontSize={11} fill="currentColor">100 clock</text>
              <line x1={LEFT} x2={LEFT + 100 * SCALE} y1={22} y2={22} stroke="#94a3b8" strokeWidth={1} />
              {WARPS.map((warp) => {
                const y = TOP + warp * ROW;
                const isBusy = warp === 0;
                return (
                  <g key={warp}>
                    <text x={0} y={y + 12} fontSize={11} fill="currentColor">W{warp}</text>
                    {isBusy ? (
                      <rect x={LEFT} y={y} width={100 * SCALE} height={15} fill={BUSY} fillOpacity={0.3} stroke={BUSY} strokeWidth={1} />
                    ) : active === 0 ? (
                      <rect x={LEFT} y={y} width={100 * SCALE} height={15} fill="none" stroke="#94a3b8" strokeOpacity={0.5} strokeWidth={1} strokeDasharray="3 3" />
                    ) : (
                      <rect x={LEFT} y={y} width={100 * SCALE} height={15} fill={BARRIER} fillOpacity={0.35} stroke={BARRIER} strokeWidth={1} strokeDasharray="3 2" />
                    )}
                    <text x={LEFT + 6} y={y + 12} fontSize={11} fill="currentColor">
                      {isBusy ? "예외 경로" : active === 0 ? "도착 후 대기" : "대기 100클록"}
                    </text>
                  </g>
                );
              })}
              {active === 2 && (
                <g>
                  <path d={`M${LEFT + 100 * SCALE + 3},${TOP + ROW} h5 v${7 * ROW - 5} h-5`} fill="none" stroke="#2563eb" strokeWidth={1.25} />
                  <text x={LEFT + 100 * SCALE + 12} y={TOP + ROW * 4 + 8} fontSize={13} fontWeight={700} fill="currentColor">700</text>
                </g>
              )}
            </g>
          ) : (
            <g>
              <text x={0} y={16} fontSize={12} fontWeight={700} fill="currentColor">스레드 512개 한 블록</text>
              <text x={0} y={34} fontSize={11} fill="currentColor">워프 16개 중 15개 대기</text>
              <Grid x={0} y={46} cols={4} cells={["busy", ...fill("bar", 15)]} />
              <text x={136} y={100} fontSize={14} fill="currentColor">→</text>
              <text x={160} y={16} fontSize={12} fontWeight={700} fill="currentColor">256개씩 두 블록</text>
              <text x={160} y={34} fontSize={11} fill="currentColor">A에서 7개 대기</text>
              <Grid x={160} y={46} cols={4} cells={["busy", ...fill("bar", 7)]} />
              <text x={160} y={118} fontSize={11} fill="currentColor">B는 따로 동기화</text>
              <Grid x={160} y={130} cols={4} cells={fill("free", 8)} />
              <g fontSize={11} fill="currentColor">
                <text x={0} y={172}>일: 예외 경로</text>
                <text x={0} y={188}>B는 대기</text>
                <text x={0} y={204}>E는 발행 후보</text>
              </g>
            </g>
          )}
        </svg>
      )}
    />
  );
}
