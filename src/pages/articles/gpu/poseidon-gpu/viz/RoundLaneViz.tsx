import SceneShell from "./SceneShell";

/**
 * 본문 대응: #round-kernel — full/partial round의 S-box 범위와,
 * state를 thread 하나가 가질 때와 여러 lane이 칸을 나눌 때 mix 앞 barrier가 생기는지.
 * width 3은 위 F17 예와 같은 폭이며, partial round에서 S-box를 받는 칸(x₀)은 가정이다.
 */
const SCENES = [
  {
    label: "전체 라운드",
    summary: "세 칸 모두 거듭제곱",
    note: "상수를 더하고 S박스를 거쳐 행렬로 섞는다. 전체 라운드에서는 S박스를 모든 칸에 적용하고 각 출력에 세 칸의 결과를 반영한다.",
  },
  {
    label: "부분 라운드",
    summary: "정한 칸만 거듭제곱",
    note: "부분 라운드에서는 지정한 칸에만 S박스를 적용한다. 예로 0번 칸을 골랐다. 다른 칸은 상수만 더한다. 섞을 때는 세 칸을 모두 쓴다.",
  },
  {
    label: "스레드 하나에 상태 하나",
    summary: "한 스레드에 세 값이 모두 있다",
    note: "한 스레드가 세 칸을 모두 맡으면 섞을 때 필요한 값을 이미 갖고 있다. 다른 스레드가 계산을 마칠 때까지 기다리는 과정은 생략할 수 있다.",
  },
  {
    label: "스레드 세 개가 분담",
    summary: "섞기 전에 대기",
    note: "주황색 선은 다른 스레드의 값을 받는 경로다. 0번 스레드가 다음 상태의 0번 값을 구하려면 1번과 2번의 값도 필요하다. 필요한 계산을 마칠 때까지 기다린다. 묶음 크기와 폭, 레지스터 사용량, 행렬 전송량을 측정해 처리 방식을 고른다.",
  },
] as const;

const COLS = [118, 208, 298] as const;
const BOX_W = 62;
const BOX_H = 26;
const ROW = { input: 34, ark: 84, sbox: 134, mix: 222 } as const;
const BARRIER_Y = 180;
const PARTIAL_SBOX = 0;

const INK = "#334155";
const MUTED = "#64748b";
const LINE = "#94a3b8";
const ACCENT = "#2563eb";
const CROSS = "#d97706";

function Box({ cx, cy, label, sub, prime = false, strong = false, dashed = false }: { cx: number; cy: number; label: string; sub?: number; prime?: boolean; strong?: boolean; dashed?: boolean }) {
  return (
    <g>
      <rect
        x={cx - BOX_W / 2}
        y={cy - BOX_H / 2}
        width={BOX_W}
        height={BOX_H}
        rx={6}
        fill={strong ? "#dbeafe" : "#f8fafc"}
        stroke={strong ? ACCENT : LINE}
        strokeWidth={1}
        strokeDasharray={dashed ? "3 3" : undefined}
      />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize={13} fontWeight={strong ? 700 : 500} fill={strong ? "#1e3a8a" : INK}>
        {label}
        {sub === undefined ? null : <tspan fontSize={10} dy={3}>{sub}</tspan>}
        {prime ? <tspan dy={sub === undefined ? 0 : -3}>′</tspan> : null}
      </text>
    </g>
  );
}

export default function RoundLaneViz() {
  return (
    <SceneShell
      eyebrow="02 · 라운드와 배정"
      title="어느 칸에 S박스를 적용하고 언제 기다릴까"
      description="세로줄은 상태를 이루는 한 칸이다. 유한체 F₁₇의 예처럼 폭이 3인 상태를 위에서 아래로 읽는다. 워프에서 스레드 하나가 맡은 위치를 레인이라고 한다."
      ariaLabel="전체와 부분 라운드에서 S박스를 적용하는 칸과 스레드 수에 따른 대기 지점"
      scenes={SCENES}
      render={(active) => {
        const partial = active === 1;
        const lanes = active === 3;
        const oneThread = active === 2;
        const showMapping = active >= 2;
        return (
          <svg viewBox="0 0 360 270" className="mx-auto h-auto w-full max-w-[460px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {oneThread && (
              <g>
                <rect x={80} y={12} width={256} height={234} rx={10} fill="none" stroke={ACCENT} strokeWidth={1.25} />
                <text x={208} y={262} textAnchor="middle" fontSize={13} fontWeight={700} fill={ACCENT}>스레드 0 · 세 칸 모두 담당</text>
              </g>
            )}
            {lanes &&
              COLS.map((cx, i) => (
                <g key={`lane-${cx}`}>
                  <rect x={cx - 40} y={12} width={80} height={234} rx={8} fill="none" stroke={ACCENT} strokeWidth={1} strokeDasharray="4 3" />
                  <text x={cx} y={262} textAnchor="middle" fontSize={13} fontWeight={700} fill={ACCENT}>레인 {i}</text>
                </g>
              ))}

            {[
              ["입력", ROW.input],
              ["1 상수", ROW.ark],
              ["2 S박스", ROW.sbox],
              ["3 혼합", ROW.mix],
            ].map(([label, y]) => (
              <text key={label} x={8} y={Number(y) + 4} fontSize={13} fontWeight={700} fill={MUTED}>{label}</text>
            ))}

            {COLS.map((cx) => (
              <line key={`v1-${cx}`} x1={cx} x2={cx} y1={ROW.input + BOX_H / 2} y2={ROW.ark - BOX_H / 2} stroke={LINE} strokeWidth={1} />
            ))}
            {COLS.map((cx) => (
              <line key={`v2-${cx}`} x1={cx} x2={cx} y1={ROW.ark + BOX_H / 2} y2={ROW.sbox - BOX_H / 2} stroke={LINE} strokeWidth={1} />
            ))}

            {COLS.map((from, j) =>
              COLS.map((to, i) => {
                const cross = i !== j;
                const highlight = lanes && cross;
                const dim = oneThread || (showMapping && !lanes);
                return (
                  <line
                    key={`m-${j}-${i}`}
                    x1={from}
                    y1={ROW.sbox + BOX_H / 2}
                    x2={to}
                    y2={ROW.mix - BOX_H / 2}
                    stroke={highlight ? CROSS : dim ? LINE : MUTED}
                    strokeWidth={highlight ? 1.25 : 1}
                    opacity={highlight ? 1 : 0.7}
                  />
                );
              }),
            )}

            {lanes && (
              <g>
                <line x1={80} x2={336} y1={BARRIER_Y} y2={BARRIER_Y} stroke={CROSS} strokeWidth={1.25} strokeDasharray="6 3" />
                <rect x={160} y={BARRIER_Y - 9} width={96} height={18} rx={4} fill="#fff7ed" stroke={CROSS} strokeWidth={1} />
                <text x={208} y={BARRIER_Y + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill="#9a3412">셋 다 준비</text>
              </g>
            )}

            {COLS.map((cx, i) => (
              <Box key={`in-${cx}`} cx={cx} cy={ROW.input} label="x" sub={i} />
            ))}
            {COLS.map((cx, i) => (
              <Box key={`ark-${cx}`} cx={cx} cy={ROW.ark} label="+C" sub={i} />
            ))}
            {COLS.map((cx, i) => {
              const applies = !partial || i === PARTIAL_SBOX;
              return <Box key={`sb-${cx}`} cx={cx} cy={ROW.sbox} label={applies ? "S박스" : "그대로"} strong={applies && active < 2} dashed={!applies} />;
            })}
            {COLS.map((cx, i) => (
              <Box key={`mix-${cx}`} cx={cx} cy={ROW.mix} label="x" sub={i} prime strong={lanes && i === 0} />
            ))}
          </svg>
        );
      }}
    />
  );
}
