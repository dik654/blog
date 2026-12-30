import SceneShell from "./SceneShell";

/**
 * 본문 대응: #experiment 03(Replacement flood) — 같은 sender·nonce 후보를 bump 경계 아래·같음·위로 보낸다.
 * 기존 수수료 10, bump 10%는 그림을 위한 가정 → 경계 10 × 1.1 = 11. 후보 10.5 / 11 / 12.
 */
const OLD_FEE = 10;
const BUMP_PERCENT = 10;
const LIMIT = (OLD_FEE * (100 + BUMP_PERCENT)) / 100;
const MIN_FEE = 9;
const MAX_FEE = 13;
const X0 = 24;
const X1 = 336;
const fx = (fee: number) => X0 + ((fee - MIN_FEE) / (MAX_FEE - MIN_FEE)) * (X1 - X0);
const TICKS = [9, 10, 11, 12, 13] as const;

const SCENES = [
  {
    label: "기존 후보와 교체 경계",
    short: "경계",
    summary: `수수료 ${OLD_FEE} → 경계 ${LIMIT}`,
    candidate: null as number | null,
    slot: `${OLD_FEE}`,
    note: `Alice의 7번 자리에 시험 값이 ${OLD_FEE}인 거래가 있다고 하자. 같은 자리의 거래를 교체할 때 적용할 인상률(price bump)을 ${BUMP_PERCENT}%로 가정하면 경계는 ${OLD_FEE} × 1.1 = ${LIMIT}이다.`,
  },
  {
    label: "경계 아래 · 10.5",
    short: "아래 10.5",
    summary: "교체 거절 · 기존 10 유지",
    candidate: 10.5,
    slot: `${OLD_FEE}`,
    note: "10.5는 기존 값보다 높아도 경계인 11에 못 미친다. 새 후보를 거절해 기존 거래 한 건만 남는다.",
  },
  {
    label: "경계와 같음 · 11",
    short: "같음 11",
    summary: "기준 구현의 결과를 고정",
    candidate: LIMIT,
    slot: "10 또는 11",
    note: "경계와 같은 값인 11을 받아들이는지는 기준 구현의 판정 기록을 확인한다. 후보 구현도 같은 판정을 내려야 하고 어느 쪽이든 한 건만 남아야 한다.",
  },
  {
    label: "경계 위 · 12",
    short: "위 12",
    summary: "교체 · 기존 10 제거",
    candidate: 12,
    slot: "12",
    note: "12는 경계를 넘으므로 새 후보가 기존 거래를 대체한다. 세 조건을 반복해도 보낸 계정과 순번이 같으면 한 건만 남아야 한다. 메모리도 한도를 지켜야 한다.",
  },
] as const;

function Line({ active }: { active: number }) {
  const scene = SCENES[active];
  const cand = scene.candidate;
  const candColor = cand === null ? "#64748b" : cand < LIMIT ? "#dc2626" : cand > LIMIT ? "#16a34a" : "#d97706";
  return (
    <svg viewBox="0 0 360 120" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
      <rect x={X0} y={40} width={fx(LIMIT) - X0} height={26} fill="#dc2626" fillOpacity={0.08} />
      <rect x={fx(LIMIT)} y={40} width={X1 - fx(LIMIT)} height={26} fill="#16a34a" fillOpacity={0.08} />
      <text x={(X0 + fx(LIMIT)) / 2} y={57} textAnchor="middle" fontSize={10} fill="#dc2626">교체 거절</text>
      <text x={(fx(LIMIT) + X1) / 2} y={57} textAnchor="middle" fontSize={10} fill="#16a34a">교체</text>
      <line x1={X0} x2={X1} y1={66} y2={66} stroke="#94a3b8" strokeWidth={1} />
      {TICKS.map((tick) => (
        <g key={tick}>
          <line x1={fx(tick)} x2={fx(tick)} y1={66} y2={71} stroke="#94a3b8" strokeWidth={1} />
          <text x={fx(tick)} y={84} textAnchor="middle" fontSize={10} fill="#64748b">{tick}</text>
        </g>
      ))}
      <line x1={fx(LIMIT)} x2={fx(LIMIT)} y1={30} y2={66} stroke="#d97706" strokeWidth={1.25} strokeDasharray="4 3" />
      <text x={fx(LIMIT)} y={24} textAnchor="middle" fontSize={10} fontWeight={700} fill="#d97706">경계 {LIMIT}</text>
      <circle cx={fx(OLD_FEE)} cy={66} r={5} fill="#64748b" />
      <text x={fx(OLD_FEE)} y={102} textAnchor="middle" fontSize={10} fill="#64748b">기존</text>
      {cand !== null ? (
        <>
          <circle cx={fx(cand)} cy={66} r={6} fill="none" stroke={candColor} strokeWidth={1.25} />
          <text x={fx(cand)} y={116} textAnchor="middle" fontSize={10} fontWeight={700} fill={candColor}>새 후보 {cand}</text>
        </>
      ) : null}
      <text x={X1} y={102} textAnchor="end" fontSize={9} fill="#94a3b8">수수료(단순화·가정 단위)</text>
    </svg>
  );
}

export default function ReplacementBumpViz() {
  return (
    <SceneShell
      eyebrow="실험 03 · 교체 경계"
      title="교체 경계인 11에서 두 구현의 판정이 같은지 확인한다"
      description="가로축은 시험용 수수료 한 항목만 나타낸다. 기존 값 10과 인상률 10%는 그림을 위한 가정이다. 시험에 적용하는 비율은 미리 고정한 PriceBumpConfig에서 확인한다."
      ariaLabel="기존 수수료 10과 교체 경계 11을 기준으로 새 후보 10.5, 11, 12의 교체 여부"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0">
          <Line active={active} />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-background px-3 py-2 text-xs sm:text-sm">
            <span className="text-muted-foreground">Alice · nonce 7 자리</span>
            <span className="font-mono font-bold">수수료 {SCENES[active].slot}</span>
            <span className="text-muted-foreground">남은 거래 1건</span>
          </div>
        </div>
      )}
    />
  );
}
