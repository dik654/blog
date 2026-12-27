import SceneShell from "./SceneShell";

/**
 * 본문 대응: #sm-structure — 256 thread ÷ 32 = warp 8개, scheduler 4개 × 1개/클록 = SM당 최대 4개,
 * H100 SXM5 132 SM × 4 = 528개/클록(모형 상한). 어떤 warp가 어느 scheduler로 가는지는 그리지 않는다.
 */
const SCENES = [
  { label: "스레드 256개", summary: "256 ÷ 32 = 워프 8개", note: "칸 하나가 스레드 하나다. 블록의 스레드 256개를 32개씩 묶으면 워프 8개가 된다." },
  { label: "GPU가 배정한다", summary: "실행 순서는 미정", note: "블록은 한 SM에서 실행된다. GPU가 워프를 스케줄러에 배정한다. 특정 구역의 순서나 동시 진행이 보장되지 않아 화살표로 한 곳을 지정하지 않았다." },
  { label: "SM 하나의 상한", summary: "1 × 4 = SM당 최대 4개", note: "스케줄러 하나가 클록마다 워프 명령 하나를 낸다고 하자. A, B, C, D를 맡은 스케줄러를 그림의 첫 칸으로 정했다. 네 구역에서 모두 하나씩 발행할 때만 클록당 네 개에 닿는다." },
  { label: "H100 SXM5 구성", summary: "132 × 4 = 클록당 528개", note: "칸 하나가 SM이고 점 하나가 스케줄러다. H100 SXM5의 SM 132개에서 모든 스케줄러가 매번 명령을 내고 실행 장치도 이를 받아야 상한에 닿는다. 명령마다 참여하는 레인 수와 연산 수가 달라 FP32 연산 처리량은 따로 구한다." },
] as const;

const INK = "#64748b";
const ACCENT = "#2563eb";
const WARP_CHIPS = Array.from({ length: 8 }, (_, index) => index);
const THREADS = Array.from({ length: 32 }, (_, index) => index);
const SM_CELLS = Array.from({ length: 132 }, (_, index) => index);
const SCHEDULER_X = [24, 106, 188, 270];

function Schedulers({ top, height, rate }: { top: number; height: number; rate: boolean }) {
  return (
    <>
      {SCHEDULER_X.map((x, index) => (
        <g key={x}>
          <rect x={x} y={top} width={66} height={height} rx={6} fill="none" stroke={rate && index === 0 ? ACCENT : INK} strokeWidth={1} />
          <text x={x + 33} y={top + 18} textAnchor="middle" fontSize={11} fill={INK}>scheduler</text>
          <text x={x + 33} y={top + 34} textAnchor="middle" fontSize={12} fontWeight={700} fill={rate ? ACCENT : INK}>{rate ? "1개/클록" : index + 1}</text>
        </g>
      ))}
    </>
  );
}

export default function PlacementLimitViz() {
  return (
    <SceneShell
      eyebrow="배치 단위와 발행 상한"
      title="한 SM에서 네 번 발행하면 SM 132개에서는 몇 번일까?"
      description="스레드가 32개씩 워프를 이룬다. SM은 이 워프를 맡는 GPU 내부 구역이다. 스레드 하나에서 SM 전체까지 범위를 넓혀 본다."
      ariaLabel="스레드 256개를 워프 8개로 나누고 SM당 명령 4개와 H100 SXM5의 클록당 상한 528개를 구하는 과정"
      scenes={SCENES}
      render={(index) => (
        <svg viewBox="0 0 360 230" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[index].label}: ${SCENES[index].summary}`}>
          {index === 0 && (
            <>
              <text x={324} y={16} textAnchor="end" fontSize={12} fill={INK}>스레드 32개 = 워프 하나</text>
              {WARP_CHIPS.map((row) => (
                <g key={row}>
                  <text x={28} y={39 + row * 23} textAnchor="end" fontSize={12} fill={INK}>W{row + 1}</text>
                  {THREADS.map((column) => (
                    <rect key={column} x={36 + column * 9} y={28 + row * 23} width={8} height={15} rx={1} fill={ACCENT} opacity={0.7} />
                  ))}
                </g>
              ))}
              <text x={180} y={222} textAnchor="middle" fontSize={12} fontWeight={700} fill={ACCENT}>8 × 32 = 256</text>
            </>
          )}
          {index === 1 && (
            <>
              {WARP_CHIPS.map((chip) => (
                <g key={chip}>
                  <rect x={18 + chip * 41} y={8} width={36} height={24} rx={4} fill={ACCENT} opacity={0.15} stroke={ACCENT} strokeWidth={1} />
                  <text x={36 + chip * 41} y={25} textAnchor="middle" fontSize={12} fill={ACCENT}>W{chip + 1}</text>
                </g>
              ))}
              <line x1={180} x2={180} y1={36} y2={94} stroke={INK} strokeWidth={1} strokeDasharray="4 3" />
              <path d="M175 88 180 95 185 88" fill="none" stroke={INK} strokeWidth={1} />
              <text x={190} y={68} fontSize={12} fill={INK}>GPU가 배정 · 어느 칸인지 약속 없음</text>
              <rect x={10} y={98} width={340} height={120} rx={8} fill="none" stroke={INK} strokeWidth={1} />
              <text x={22} y={118} fontSize={12} fontWeight={700} fill={INK}>SM 하나 · 블록은 한 SM에서 실행</text>
              <Schedulers top={134} height={70} rate={false} />
            </>
          )}
          {index === 2 && (
            <>
              <rect x={10} y={8} width={340} height={172} rx={8} fill="none" stroke={INK} strokeWidth={1} />
              <text x={22} y={28} fontSize={12} fontWeight={700} fill={INK}>SM 하나 · 스케줄러 네 개</text>
              <Schedulers top={42} height={124} rate />
              {["A", "B", "C", "D"].map((name, chip) => (
                <g key={name}>
                  <rect x={28 + (chip % 2) * 30} y={92 + Math.floor(chip / 2) * 34} width={28} height={28} rx={4} fill={ACCENT} opacity={0.15} stroke={ACCENT} strokeWidth={1} />
                  <text x={42 + (chip % 2) * 30} y={111 + Math.floor(chip / 2) * 34} textAnchor="middle" fontSize={12} fill={ACCENT}>{name}</text>
                </g>
              ))}
              <text x={180} y={206} textAnchor="middle" fontSize={13} fontWeight={700} fill={ACCENT}>1 + 1 + 1 + 1 = SM당 최대 4개/클록</text>
            </>
          )}
          {index === 3 && (
            <>
              {SM_CELLS.map((cell) => {
                const x = 18 + (cell % 12) * 27;
                const y = 6 + Math.floor(cell / 12) * 17;
                return (
                  <g key={cell}>
                    <rect x={x} y={y} width={24} height={14} rx={2} fill="none" stroke={INK} strokeWidth={0.75} />
                    {[0, 1, 2, 3].map((dot) => (
                      <rect key={dot} x={x + 2.5 + dot * 5} y={y + 5} width={4} height={4} fill={ACCENT} />
                    ))}
                  </g>
                );
              })}
              <text x={180} y={212} textAnchor="middle" fontSize={13} fontWeight={700} fill={ACCENT}>SM 132개 × 스케줄러 4개 = 528개/클록</text>
              <text x={180} y={227} textAnchor="middle" fontSize={11} fill={INK}>해당 구성의 모형 상한 · 실측 처리량 아님</text>
            </>
          )}
        </svg>
      )}
    />
  );
}
