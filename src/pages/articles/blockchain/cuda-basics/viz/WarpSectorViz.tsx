import SceneShell from "./SceneShell";

/**
 * 본문 대응: #mechanism — block 1개 × 64 threads가 warp 2개로 나뉘고, 37번은 두 번째 warp의 lane 5.
 * 37 × 4 = 148바이트. 시작 주소가 128바이트 경계에 맞는다는 전제에서 warp 하나의 입력 128B = 32B sector 4개.
 * 입력 A·B: 8 + 8 = 16 sectors, 출력 C: 8 sectors → 24 × 32B = 768B (주소 범위 계산, HBM 실측 아님).
 */
const THREADS = 64;
const WARP = 32;
const TARGET = 37;
const ELEM_BYTES = 4;
const SECTOR_BYTES = 32;
const ARRAY_BYTES = THREADS * ELEM_BYTES; // 256
const SECTORS_PER_ARRAY = ARRAY_BYTES / SECTOR_BYTES; // 8
const TARGET_BYTE = TARGET * ELEM_BYTES; // 148
const TARGET_SECTOR = Math.floor(TARGET_BYTE / SECTOR_BYTES); // 4 (다섯 번째)

const X0 = 40;
const SPAN = 300;
const CELL = SPAN / WARP; // thread 칸
const BYTE_PX = SPAN / ARRAY_BYTES; // 바이트당 px
const SECTOR_PX = SECTOR_BYTES * BYTE_PX;
const ROW_Y = [22, 56] as const;
const ROW_H = 16;
const STRIPS = [
  { name: "A", role: "입력", y: 106 },
  { name: "B", role: "입력", y: 140 },
  { name: "C", role: "출력", y: 174 },
] as const;
const STRIP_H = 18;

const BLUE = "#2563eb";
const TEAL = "#0f766e";
const AMBER = "#d97706";
const INK = "#334155";
const MUTED = "#64748b";
const LINE = "#cbd5e1";
const FAINT = "#f1f5f9";

const SCENES = [
  { label: "스레드 64개를 두 워프로 나눈다", summary: "37번은 두 번째 워프의 5번 레인", note: "워프는 명령을 함께 실행하는 스레드 32개다. 워프 안의 위치인 레인 번호는 0부터 31까지다. 37번은 두 번째 워프의 37 − 32 = 5번 레인이다. 0부터 세므로 여섯 번째 칸이다." },
  { label: "세 배열에서 모두 37번 칸을 쓴다", summary: "A+148 B, B+148 B → C+148 B", note: "원소마다 4바이트라서 각 배열 시작점에서 37 × 4 = 148바이트 떨어진 위치를 읽고 쓴다. 아래 세 줄은 각 배열의 256바이트를 같은 축척으로 그렸다." },
  { label: "한 워프가 한 입력에서 섹터 4개를 읽는다", summary: "32 × 4 B = 128 B = 32 B × 4", note: "연산 능력 6.0 이상인 장치에서 32바이트 섹터 단위로 센다. 배열을 128바이트 경계에 맞추면 첫 워프는 A의 0~127바이트에 걸친 섹터 4개를 읽는다. 두 번째 워프는 128~255바이트에 걸친 4개를 읽는다. 37번의 시작 위치 148은 그중 첫 섹터인 128~159에 있다." },
  { label: "전체 요청은 섹터 24개에 걸친다", summary: "16 + 8 = 24개, 24 × 32 B = 768 B", note: "두 워프가 두 입력에서 16개를 읽고 출력 C에서 8개에 쓴다. 768바이트는 요청이 걸치는 주소 범위에서 센 값이다. 캐시 적중과 쓰기 정책에 따라 HBM에서 오가는 양은 달라질 수 있다." },
] as const;

export default function WarpSectorViz() {
  return (
    <SceneShell
      eyebrow="번호와 섹터"
      title="37번 스레드의 위치와 64개 작업이 접근하는 범위"
      description="3절처럼 원소 하나를 4바이트로 놓는다. 위의 두 줄은 스레드 64개를 32개씩 나눈 모습이다. 아래의 세 줄은 A와 B, C의 256바이트를 같은 축척으로 그린 것이다."
      ariaLabel="스레드 64개를 워프 둘로 나눈 뒤 37번이 읽는 148바이트 위치와 전체 요청이 걸치는 32바이트 섹터 24개를 확인한다."
      scenes={SCENES}
      render={(active) => {
        const tx = X0 + (TARGET % WARP) * CELL + CELL / 2;
        const ex = X0 + TARGET_BYTE * BYTE_PX + (ELEM_BYTES * BYTE_PX) / 2;
        const showSectors = active >= 2;
        return (
          <svg viewBox="0 0 360 226" className="mx-auto h-auto w-full max-w-[540px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {ROW_Y.map((y, warp) => (
              <g key={warp}>
                <text x={X0} y={y - 5} fontSize={10.5} fill={warp === 1 && active <= 2 ? BLUE : INK} fontWeight={700}>
                  {warp === 0 ? "첫 워프" : "두 번째 워프"} · 스레드 {warp * WARP}–{warp * WARP + WARP - 1}
                </text>
                {Array.from({ length: WARP }, (_, lane) => {
                  const id = warp * WARP + lane;
                  const isTarget = id === TARGET;
                  return (
                    <rect
                      key={lane}
                      x={X0 + lane * CELL + 0.6}
                      y={y}
                      width={CELL - 1.2}
                      height={ROW_H}
                      rx={1.5}
                      fill={isTarget ? BLUE : warp === 0 ? "#e2e8f0" : "#dbeafe"}
                      stroke={isTarget ? BLUE : LINE}
                      strokeWidth={1}
                    />
                  );
                })}
                <text x={X0 - 6} y={y + 12} textAnchor="end" fontSize={9} fill={MUTED}>레인</text>
              </g>
            ))}
            <text x={X0 + 0.5 * CELL} y={ROW_Y[1] + ROW_H + 10} textAnchor="middle" fontSize={9} fill={MUTED}>0</text>
            <text x={tx} y={ROW_Y[1] + ROW_H + 10} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={BLUE}>5</text>
            <text x={X0 + 31.5 * CELL} y={ROW_Y[1] + ROW_H + 10} textAnchor="middle" fontSize={9} fill={MUTED}>31</text>

            {active === 1 && (
              <path d={`M${tx} ${ROW_Y[1] + ROW_H + 13} L${tx} 96 L${ex} 100`} fill="none" stroke={BLUE} strokeWidth={1} strokeDasharray="3 2" />
            )}

            {STRIPS.map((strip) => {
              const isOutput = strip.name === "C";
              const color = isOutput ? AMBER : TEAL;
              const stripActive = active === 3 || (active === 2 && strip.name === "A");
              return (
                <g key={strip.name}>
                  <text x={X0 - 6} y={strip.y + 9} textAnchor="end" fontSize={11} fontWeight={700} fill={INK}>{strip.name}</text>
                  <text x={X0 - 6} y={strip.y + 18} textAnchor="end" fontSize={9} fill={MUTED}>{strip.role}</text>
                  <rect x={X0} y={strip.y} width={SPAN} height={STRIP_H} fill={FAINT} stroke={LINE} strokeWidth={1} />
                  {showSectors && stripActive &&
                    Array.from({ length: SECTORS_PER_ARRAY }, (_, s) => {
                      const firstWarp = s < SECTORS_PER_ARRAY / 2;
                      // 장면 3: 37번이 속한 두 번째 warp의 sector 4개를 강조하고 첫 warp 쪽은 흐리게 둔다
                      const dim = active === 2 && firstWarp;
                      return (
                        <rect
                          key={s}
                          x={X0 + s * SECTOR_PX + 1}
                          y={strip.y + 1}
                          width={SECTOR_PX - 2}
                          height={STRIP_H - 2}
                          rx={2}
                          fill={dim ? FAINT : `${color}22`}
                          stroke={active === 2 && s === TARGET_SECTOR ? BLUE : dim ? LINE : color}
                          strokeWidth={1}
                        />
                      );
                    })}
                  {active >= 1 && (
                    <rect x={X0 + TARGET_BYTE * BYTE_PX} y={strip.y} width={ELEM_BYTES * BYTE_PX} height={STRIP_H} fill={BLUE} />
                  )}
                  {active === 3 && (
                    <text x={X0 + SPAN + 4} y={strip.y + 12} fontSize={9} fill={color} fontWeight={700} textAnchor="start">8</text>
                  )}
                </g>
              );
            })}
            {[0, 128, 256].map((b) => (
              <text key={b} x={X0 + b * BYTE_PX} y={STRIPS[2].y + STRIP_H + 11} textAnchor={b === 0 ? "start" : b === 256 ? "end" : "middle"} fontSize={9} fill={MUTED}>{b}B</text>
            ))}
            {active === 1 && (
              <text x={ex + 6} y={STRIPS[0].y - 3} fontSize={10} fontWeight={700} fill={BLUE}>+148B</text>
            )}
            {active === 2 && (
              <>
                <path d={`M${X0 + 4 * SECTOR_PX} ${STRIPS[0].y - 4} L${X0 + 4 * SECTOR_PX} ${STRIPS[0].y - 8} L${X0 + 8 * SECTOR_PX} ${STRIPS[0].y - 8} L${X0 + 8 * SECTOR_PX} ${STRIPS[0].y - 4}`} fill="none" stroke={TEAL} strokeWidth={1} />
                <text x={X0 + 6 * SECTOR_PX} y={STRIPS[0].y - 11} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TEAL}>두 번째 워프 128 B = 섹터 4개</text>
              </>
            )}
            <text x={180} y={220} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={active === 3 ? INK : MUTED}>
              {active === 0 && "스레드 64개 = 32개 × 워프 2개"}
              {active === 1 && "번호 37 × 원소 4바이트 = 148바이트"}
              {active === 2 && "칸 하나 = 32바이트 섹터 · 128 B 경계에 정렬"}
              {active === 3 && "입력 8+8 + 출력 8 = 섹터 24개 · 주소 범위 계산"}
            </text>
          </svg>
        );
      }}
    />
  );
}
