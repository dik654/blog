import SceneShell from "./SceneShell";

/**
 * 본문 대응: #round-trip — 출력 C 32 MiB의 HBM 왕복 장부.
 * GEMM store 32 → bias load·store 64 → GELU load·store 64 = 160 MiB. Epilogue fusion은 store 한 번 32 MiB.
 * A·B 읽기는 공통이라 세지 않음.
 */
const SCENES = [
  { label: "행렬 곱셈", summary: "쓰기 32 = 누적 32MiB", note: "M, N, K가 모두 4,096이고 BF16 한 값이 2바이트다. 첫 커널이 출력 C를 HBM에 쓴다. 4,096 × 4,096 × 2바이트는 32MiB다." },
  { label: "편향 더하기", summary: "32 + 64 = 누적 96MiB", note: "다음 커널은 C를 읽고 편향을 더해 다시 쓴다. 읽기와 쓰기가 32MiB씩이다. 편향은 결과에 더하는 보정값이다." },
  { label: "GELU 적용", summary: "96 + 64 = 누적 160MiB", note: "활성화 함수인 GELU도 읽고 쓰므로 64MiB가 추가된다. 커널을 나눈 자리마다 결과가 한 번 왕복한다." },
  { label: "마무리할 때 합치면", summary: "한 번 쓰면 32MiB", note: "레지스터에 누산값이 남아 있을 때 편향을 더하고 GELU를 적용하면 한 번만 쓰면 된다. 3.35TB/s로 옮길 때 약 50.1µs가 약 10.0µs로 준다. GELU 계산과 실행 요청, 캐시 효과는 제외했다." },
] as const;

const KERNELS = [
  { name: "GEMM", read: false },
  { name: "편향", read: true },
  { name: "GELU", read: true },
] as const;

const BOX_W = 92;
const BOX_Y = 92;
const BOX_H = 44;
const HBM_BOTTOM = 26;
const boxX = (index: number) => 16 + index * (BOX_W + 16);

function Flow({ x, up, label, on }: { x: number; up: boolean; label: string; on: boolean }) {
  const tip = up ? HBM_BOTTOM + 2 : BOX_Y - 2;
  const tail = up ? BOX_Y - 2 : HBM_BOTTOM + 2;
  const base = up ? tip + 7 : tip - 7;
  const color = on ? "#2563eb" : "#94a3b8";
  return (
    <g>
      <line x1={x} x2={x} y1={tail} y2={base} stroke={color} strokeWidth={1.25} />
      <polygon points={`${x - 4},${base} ${x + 4},${base} ${x},${tip}`} fill={color} />
      <text x={x + 4} y={(tail + tip) / 2 + 4} fontSize={10} fontWeight={700} fill={on ? "#2563eb" : "#64748b"}>{label}</text>
    </g>
  );
}

export default function RoundTripLedgerViz() {
  return (
    <SceneShell
      eyebrow="출력이 오가는 횟수"
      title="커널을 나눌 때마다 같은 32MiB가 다시 오간다"
      description="위쪽은 HBM, 아래쪽은 GPU에 따로 실행을 요청하는 커널이다. 화살표 하나가 C의 32MiB를 읽거나 쓰는 일이다. 두 경우에 공통인 A와 B 읽기는 빼고 센다."
      ariaLabel="커널 세 개를 따로 실행할 때와 마무리 연산에 합칠 때 출력 전송량 비교"
      scenes={SCENES}
      render={(active) => {
        const fused = active === 3;
        const total = [32, 96, 160, 32][active] ?? 0;
        return (
          <div className="min-w-0">
            <svg viewBox="0 0 340 146" className="mx-auto h-auto w-full max-w-[520px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
              <rect x={16} y={4} width={308} height={22} rx={3} fill="#94a3b8" fillOpacity={0.15} stroke="#94a3b8" strokeWidth={1} />
              <text x={170} y={19} textAnchor="middle" fontSize={11} fontWeight={700} fill="currentColor">전역 메모리(HBM)</text>
              {fused ? (
                <g>
                  <rect x={16} y={BOX_Y} width={308} height={BOX_H} rx={3} fill="#2563eb" fillOpacity={0.12} stroke="#2563eb" strokeWidth={1} />
                  <text x={170} y={BOX_Y + 18} textAnchor="middle" fontSize={11} fontWeight={700} fill="currentColor">행렬 곱셈과 편향, GELU를 한 커널로</text>
                  <text x={170} y={BOX_Y + 34} textAnchor="middle" fontSize={10} fill="#64748b">누산값을 레지스터에 둔 채 넘긴다</text>
                  <Flow x={170} up label="쓰기 32" on />
                </g>
              ) : (
                KERNELS.map((kernel, index) => {
                  const ran = index <= active;
                  const now = index === active;
                  const x = boxX(index);
                  return (
                    <g key={kernel.name} opacity={ran ? 1 : 0.4}>
                      <rect x={x} y={BOX_Y} width={BOX_W} height={BOX_H} rx={3} fill={now ? "#2563eb" : "#94a3b8"} fillOpacity={now ? 0.12 : 0.08} stroke={now ? "#2563eb" : "#94a3b8"} strokeWidth={1} strokeDasharray={ran ? undefined : "4 3"} />
                      <text x={x + BOX_W / 2} y={BOX_Y + 26} textAnchor="middle" fontSize={12} fontWeight={700} fill="currentColor">{kernel.name}</text>
                      {ran && kernel.read && <Flow x={x + 16} up={false} label="읽기 32" on={now} />}
                      {ran && <Flow x={x + (kernel.read ? 62 : 30)} up label="쓰기 32" on={now} />}
                    </g>
                  );
                })
              )}
            </svg>
            <div className="mt-3 grid grid-cols-[6.25rem_minmax(0,1fr)_4.25rem] items-center gap-2 text-xs sm:text-sm">
              <span className="text-muted-foreground">누적 전송량</span>
              <div className="h-4 min-w-0 rounded-sm bg-muted/40">
                <div className="h-full rounded-sm transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${(total / 160) * 100}%`, backgroundColor: fused ? "#16a34a" : "#2563eb" }} />
              </div>
              <span className="text-right font-mono font-bold">{total} MiB</span>
            </div>
          </div>
        );
      }}
    />
  );
}
