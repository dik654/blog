import SceneShell from "./SceneShell";

/**
 * 본문 대응: #msm-mapping — c=3이면 nonzero digit 1..7이 bucket[0..6]에 대응한다(읽은 값 3 → 2번 통).
 * 뒤에서부터 j=6..0: acc ← acc + bucket[j], res ← res + acc.
 * j를 처리한 뒤 res 안 bucket[i]의 개수는 i−j+1(i≥j)이므로 끝나면 bucket[i]가 i+1번 = 자기 digit만큼 들어간다.
 */
const BUCKETS = 7;
const ROWS = Array.from({ length: BUCKETS }, (_, n) => BUCKETS - 1 - n);
const ROW_H = 26;
const TOP = 38;
const SQ = 17;
const RES_X = 156;

const SCENES = [
  {
    label: "읽은 값으로 통을 고른다",
    summary: "읽은 값 3 → 2번 통",
    note: "읽은 값이 0이면 건너뛴다. 나머지는 1을 뺀 번호의 통에 아핀 좌표의 점을 더한다. j번 통에는 읽은 값이 j+1인 점이 모인다.",
  },
  ...Array.from({ length: BUCKETS }, (_, s) => {
    const j = BUCKETS - 1 - s;
    return {
      label: `j = ${j}`,
      summary: j === 0 ? "res = 1·b₀ + 2·b₁ + … + 7·b₆" : `${j}번부터 6번까지 더한 값을 res에 더한다`,
      note:
        j === 6
          ? "누적값 acc와 결과 res를 모두 무한원점으로 둔다. 맨 끝인 6번 통을 acc에 더하고 그 값을 res에 더한다."
          : j === 0
            ? "0번까지 마치면 i번 통은 res에 i+1번 들어간다. 각 점이 읽은 값만큼 더해졌으므로 res가 이 윈도의 부분합이다."
            : `${j}번 통부터 6번 통까지 더한 값이 acc다. 이를 res에 더하면 뒤쪽 통이 한 번씩 더 들어간다.`,
    };
  }),
] as const;

export default function BucketSumViz() {
  return (
    <SceneShell
      eyebrow="통마다 더한 횟수"
      title="2번 통의 점은 왜 세 번 더해질까"
      description="한 줄에 한 통씩 일곱 통을 놓았다. 가운데 칸은 통이 acc에 들어갔는지, 오른쪽 네모는 res에 몇 번 더해졌는지 나타낸다. 6번부터 0번까지 통의 값을 acc에 더한 뒤 매번 acc를 res에 더한다."
      note="점을 더하는 순서는 첫 그림과 같다. 여기서는 각 통이 최종 합계에 몇 번 들어가는지 센다."
      ariaLabel="일곱 통을 뒤에서부터 누적해 각 점을 스칼라에서 읽은 값만큼 더하는 과정"
      scenes={SCENES}
      render={(active) => {
        const j = BUCKETS - active;
        return (
          <svg viewBox="0 0 360 238" className="mx-auto h-auto w-full max-w-[360px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={14} y={22} fontSize={13} fill="#64748b">통 · 읽은 값</text>
            <text x={122} y={22} textAnchor="middle" fontSize={13} fill="#64748b">acc</text>
            <text x={RES_X} y={22} fontSize={13} fill="#64748b">res에 더한 횟수</text>
            {ROWS.map((i, n) => {
              const y = TOP + n * ROW_H;
              const inAcc = i >= j;
              const count = i >= j ? i - j + 1 : 0;
              const current = i === j;
              const pick = active === 0 && i === 2;
              return (
                <g key={i}>
                  {(current || pick) && <rect x={8} y={y - 4} width={344} height={ROW_H - 4} rx={4} fill="none" stroke={pick ? "#0f766e" : "#2563eb"} strokeWidth={1} />}
                  <text x={14} y={y + 12} fontSize={13} fontWeight={current || pick ? 700 : 400} fill="#334155">
                    {i}번 · {i + 1}
                  </text>
                  <rect x={114} y={y + 1} width={SQ} height={SQ - 2} rx={2} fill={inAcc ? "#d97706" : "none"} stroke={inAcc ? "#d97706" : "#cbd5e1"} strokeWidth={1} />
                  {Array.from({ length: BUCKETS }, (_, q) => (
                    <rect key={q} x={RES_X + q * (SQ + 3)} y={y + 1} width={SQ} height={SQ - 2} rx={2} fill={q < count ? "#2563eb" : "none"} stroke={q < count ? "#2563eb" : "#e2e8f0"} strokeWidth={1} />
                  ))}
                  <text x={350} y={y + 12} textAnchor="end" fontSize={13} fontWeight={700} fill={count > 0 ? "#2563eb" : "#94a3b8"}>
                    ×{count}
                  </text>
                </g>
              );
            })}
            {active === 0 && (
              <text x={14} y={TOP + BUCKETS * ROW_H + 8} fontSize={13} fontWeight={700} fill="#0f766e">읽은 값 3 → 2번 통에 점을 더한다</text>
            )}
          </svg>
        );
      }}
    />
  );
}
