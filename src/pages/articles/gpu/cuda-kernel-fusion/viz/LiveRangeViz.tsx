import FusionSceneShell from "./FusionSceneShell";

/**
 * 본문 대응: #megakernel 첫 문단 — 서로 다른 stage를 합치면 A 출력의 live range와 B·C 임시값oraries가 겹치고,
 * thread당 register와 shared memory가 늘어 resident warps가 줄며 더 심하면 spill이 생긴다.
 * 가로 = 프로그램 순서(A → B → C 계산). 막대 = 값이 register에 살아 있는 구간. 길이는 개념도용 가정.
 * 맨 아래 칸 = 그 구간에 동시에 살아 있는 값 묶음 수(그림의 막대 개수를 센 값).
 */
const SCENES = [
  {
    label: "커널을 나누면 한 번에 한 묶음씩만 둔다",
    summary: "구간마다 묶음 1개",
    note: "A 커널은 출력을 HBM에 쓰고 끝난다. B와 C도 각자 계산에 필요한 임시값만 레지스터에 둔다. 한 시점에 필요한 값은 한 묶음이다.",
  },
  {
    label: "합치면 B와 C를 계산할 때까지 A의 출력이 남는다",
    summary: "B와 C를 계산할 때는 두 묶음",
    note: "값을 만든 뒤 마지막으로 쓸 때까지 레지스터를 차지하는 구간을 생존 구간이라 한다. 한 커널 안에서 A의 출력을 계속 쓰면 B와 C의 임시값과 생존 구간이 겹친다.",
  },
  {
    label: "값이 가장 많이 겹칠 때 레지스터가 얼마나 필요할까",
    summary: "겹치는 값이 늘면 스레드마다 레지스터가 더 필요하다",
    note: "합친 커널이 세 단계를 모두 실행한다. 값이 가장 많이 겹치는 구간에 맞춰 스레드당 레지스터 수가 늘 수 있다. 같은 이유로 블록당 공유 메모리도 더 필요할 수 있다.",
  },
  {
    label: "SM에서 함께 일할 워프가 줄고 일부 값은 메모리로 밀려날 수 있다",
    summary: "상주 워프 감소 · 레지스터 넘침 가능",
    note: "SM당 레지스터가 65,536개이고 한 블록이 256스레드라고 하자. 레지스터만 따지면 스레드당 32개일 때는 최대 8블록, 72개일 때는 최대 3블록이 함께 일한다. 실제로는 다른 한도도 있다. 레지스터에 다 담지 못한 값을 로컬 메모리로 내보내는 일을 스필이라 한다.",
  },
] as const;

const W = 340;
const H = 196;
const SEG = [
  { name: "A 계산", x: 80 },
  { name: "B 계산", x: 165 },
  { name: "C 계산", x: 250 },
] as const;
const SEG_W = 85;
const ROWS = [
  { name: "A 출력", y: 46, color: "#2563eb", light: "#dbeafe" },
  { name: "B 임시값", y: 72, color: "#7c3aed", light: "#ede9fe" },
  { name: "C 임시값", y: 98, color: "#0f766e", light: "#ccfbf1" },
] as const;

export default function LiveRangeViz() {
  return (
    <FusionSceneShell
      eyebrow="값의 생존 구간"
      title="커널을 합치면 앞 단계와 뒤 단계의 값이 함께 레지스터를 차지한다"
      description="가로축은 계산 순서다. 막대는 값이 레지스터에 남는 구간을 나타낸다. 막대 길이는 설명을 위해 정했다. 실제 레지스터 개수와는 무관하다."
      ariaLabel="커널을 합치기 전후로 A의 출력과 B와 C의 임시값이 레지스터에 함께 남는 구간 비교"
      scenes={SCENES}
      render={(active) => {
        const fused = active >= 1;
        const aEnd = fused ? 335 : 160;
        const counts = fused ? [1, 2, 2] : [1, 1, 1];
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[460px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {SEG.map((seg) => (
              <text key={seg.name} x={seg.x + SEG_W / 2} y={14} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">{seg.name}</text>
            ))}
            {fused ? (
              <rect x={80} y={22} width={255} height={92} rx={6} fill="none" stroke="#475569" strokeWidth={1.25} />
            ) : (
              SEG.map((seg) => <rect key={seg.name} x={seg.x + 3} y={22} width={SEG_W - 6} height={92} rx={6} fill="none" stroke="#94a3b8" strokeWidth={1} />)
            )}
            {!fused && (
              <>
                <text x={165} y={128} textAnchor="middle" fontSize={13} fill="#b45309">HBM</text>
                <text x={250} y={128} textAnchor="middle" fontSize={13} fill="#b45309">HBM</text>
              </>
            )}
            {fused && <text x={330} y={128} textAnchor="end" fontSize={13} fill="#475569">커널 하나</text>}
            {ROWS.map((row) => (
              <text key={row.name} x={6} y={row.y + 4} fontSize={13} fill="#334155">{row.name}</text>
            ))}
            <rect x={118} y={ROWS[0].y - 7} width={aEnd - 118} height={14} rx={3} fill={ROWS[0].light} stroke={ROWS[0].color} strokeWidth={1} />
            <rect x={178} y={ROWS[1].y - 7} width={62} height={14} rx={3} fill={ROWS[1].light} stroke={ROWS[1].color} strokeWidth={1} />
            <rect x={262} y={ROWS[2].y - 7} width={62} height={14} rx={3} fill={ROWS[2].light} stroke={ROWS[2].color} strokeWidth={1} />

            <text x={6} y={148} fontSize={13} fill="#64748b">동시에 쓸</text>
            <text x={6} y={161} fontSize={13} fill="#64748b">묶음 수</text>
            {SEG.map((seg, index) => {
              const peak = fused && index > 0 && active >= 2;
              return (
                <g key={seg.name}>
                  {Array.from({ length: counts[index] }, (_, unit) => (
                    <rect key={unit} x={seg.x + SEG_W / 2 - 14} y={164 - (unit + 1) * 13} width={28} height={11} rx={2} fill={peak ? "#f59e0b" : "#cbd5e1"} />
                  ))}
                  <text x={seg.x + SEG_W / 2 + 20} y={160} fontSize={13} fontWeight={700} fill={peak ? "#b45309" : "#475569"}>{counts[index]}</text>
                </g>
              );
            })}
            <line x1={80} x2={335} y1={166} y2={166} stroke="#94a3b8" strokeWidth={1} />
            {active >= 2 && (
              <text x={335} y={186} textAnchor="end" fontSize={13} fontWeight={700} fill="#b45309">
                {active === 2 ? "값이 가장 많이 겹칠 때 필요한 레지스터 수" : "상주 워프가 줄고 값이 메모리로 밀려날 수 있다"}
              </text>
            )}
          </svg>
        );
      }}
    />
  );
}
