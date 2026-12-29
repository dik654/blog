import SceneShell from "./SceneShell";

/**
 * 본문 대응: #position-nft — 수수료 0.12가 두 step에서 생기고, 유동성 1당 누적값에서 range 밖 몫을 빼서 나눈다.
 * step1: 총입력 30/0.997 ≈ 30.0903, 수수료 ≈ 0.0903, 활성 L 60 → 유동성 1당 ≈ 0.001505
 * step2: 총입력 ≈ 9.9097, 수수료 ≈ 0.0297, 활성 L 100 → 유동성 1당 ≈ 0.000297
 * Alice(√P 1~3): 두 step 모두 안 → 0.001802 × 60 ≈ 0.1081
 * Bob(√P 2.5~3.5): step1은 lower 아래 → 0.000297 × 40 ≈ 0.0119
 */
const FEE1 = (30 / 0.997) * 0.003;
const FEE2 = (40 - 30 / 0.997) * 0.003;
const G1 = FEE1 / 60;
const G2 = FEE2 / 100;
const ALICE = (G1 + G2) * 60;
const BOB = G2 * 40;

const fmt = (value: number, digits: number) => value.toFixed(digits);

const W = 360;
const H = 244;
const AX_L = 30;
const AX_R = 340;
const S_MIN = 1;
const S_MAX = 3.5;
const sx = (s: number) => AX_L + ((s - S_MIN) / (S_MAX - S_MIN)) * (AX_R - AX_L);

const BAR_L = 30;
const BAR_W = 250;
const gx = (g: number) => BAR_L + (g / (G1 + G2)) * BAR_W;

const STEP1 = "#2563eb";
const STEP2 = "#d97706";
const OUT = "#94a3b8";

const SCENES = [
  {
    label: "구간마다 생긴 수수료",
    summary: `${fmt(FEE1, 4)} + ${fmt(FEE2, 4)} = 0.1200`,
    note: "첫 구간(√P 2→2.5)에서는 활성 유동성이 60일 때 약 0.0903이 생긴다. 둘째 구간(2.5→2.5988)에서는 활성 유동성이 100일 때 약 0.0297이 생긴다.",
  },
  {
    label: "유동성 1단위당 누적값",
    summary: `f_global 증가 ≈ ${fmt(G1 + G2, 6)}`,
    note: `풀은 수수료를 당시 활성 유동성으로 나눠 f_global에 더한다. 첫 구간은 0.0903/60 ≈ ${fmt(G1, 6)}, 둘째 구간은 0.0297/100 ≈ ${fmt(G2, 6)}이다. 수수료가 같아도 유동성이 크면 1단위당 몫이 작다.`,
  },
  {
    label: "두 구간에 참여한 Alice",
    summary: `${fmt(G1 + G2, 6)} × 60 ≈ ${fmt(ALICE, 4)}`,
    note: "구간 아래와 위의 몫을 f_below와 f_above, 안쪽 몫을 f_inside라 한다. Alice의 구간 1~3은 두 단계를 모두 포함해 바깥쪽 몫이 0이다. f_global 전체 증가분이 f_inside이므로 L 60을 곱하면 약 0.1081이다.",
  },
  {
    label: "첫 구간에 참여하지 않은 Bob",
    summary: `${fmt(G2, 6)} × 40 ≈ ${fmt(BOB, 4)}`,
    note: `Bob의 구간은 2.5에서 시작해 첫 단계의 ${fmt(G1, 6)}은 아래쪽 경계 밖의 몫(f_below)이다. 이를 빼면 f_inside에는 둘째 단계의 ${fmt(G2, 6)}만 남는다. 여기에 L 40을 곱하면 약 0.0119다. 두 사람의 몫은 합쳐서 0.12다.`,
  },
] as const;

function GrowthRow({
  y,
  label,
  insideFirst,
  dim,
  result,
}: {
  y: number;
  label: string;
  insideFirst: boolean;
  dim: boolean;
  result: string;
}) {
  return (
    <g opacity={dim ? 0.25 : 1}>
      <text x={BAR_L} y={y - 5} fontSize={12} fontWeight={700} fill="#64748b">{label}</text>
      <rect x={gx(0)} y={y} width={gx(G1) - gx(0)} height={16} fill={insideFirst ? STEP1 : "none"} stroke={insideFirst ? STEP1 : OUT} strokeDasharray={insideFirst ? undefined : "3 2"} opacity={insideFirst ? 0.85 : 1} />
      {!insideFirst && (
        <text x={(gx(0) + gx(G1)) / 2} y={y + 12} textAnchor="middle" fontSize={11} fill="#64748b">f_below · 빼냄</text>
      )}
      <rect x={gx(G1)} y={y} width={gx(G1 + G2) - gx(G1)} height={16} fill={STEP2} opacity={0.85} />
      <text x={BAR_L + BAR_W + 6} y={y + 12.5} fontSize={12} fontWeight={700} fill="#2563eb">{result}</text>
    </g>
  );
}

export default function FeeInsideViz() {
  return (
    <SceneShell
      eyebrow="수수료 0.12 나누기 · 설명용 연속값"
      title="누적값에서 구간 밖의 몫을 빼면 포지션별 수수료가 남는다"
      description="위는 √P 축에서 본 교환의 두 단계와 두 포지션의 구간이다. 아래는 유동성 1단위당 누적값(f_global)이다. 교환 직전의 누적값과 f_last가 0이라고 가정해 증가분만 살펴본다. Q128 배율은 생략했다."
      ariaLabel="두 단계의 수수료를 유동성 1단위마다 누적한 뒤 Alice와 Bob의 구간에 따라 나누는 과정"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          <line x1={AX_L} x2={AX_R} y1={34} y2={34} stroke="#94a3b8" strokeWidth={1} />
          {[1, 2, 2.5, 3, 3.5].map((t) => (
            <text key={t} x={sx(t)} y={50} textAnchor="middle" fontSize={11} fill="#64748b">{t}</text>
          ))}
          <rect x={sx(2)} y={26} width={sx(2.5) - sx(2)} height={8} fill={STEP1} />
          <rect x={sx(2.5)} y={26} width={sx(2.5988) - sx(2.5)} height={8} fill={STEP2} />
          <text x={sx(2.25)} y={22} textAnchor="middle" fontSize={11} fontWeight={700} fill={STEP1}>step1</text>
          <text x={sx(2.5988) + 3} y={22} fontSize={11} fontWeight={700} fill={STEP2}>step2</text>
          <g opacity={active === 3 ? 0.3 : 1}>
            <rect x={sx(1)} y={58} width={sx(3) - sx(1)} height={15} fill="none" stroke={STEP1} strokeWidth={1} />
            <text x={sx(1) + 4} y={69.5} fontSize={11} fontWeight={700} fill={STEP1}>Alice 1~3 · L 60</text>
          </g>
          <g opacity={active === 2 ? 0.3 : 1}>
            <rect x={sx(2.5)} y={78} width={sx(3.5) - sx(2.5)} height={15} fill="none" stroke="#64748b" strokeWidth={1} />
            <text x={sx(3.5) - 4} y={89.5} textAnchor="end" fontSize={11} fontWeight={700} fill="#64748b">Bob 2.5~3.5 · L 40</text>
          </g>
          <g opacity={active === 0 ? 0.25 : 1}>
            <text x={BAR_L} y={116} fontSize={12} fontWeight={700} fill="#64748b">f_global 증가 (유동성 1당)</text>
            <rect x={gx(0)} y={121} width={gx(G1) - gx(0)} height={16} fill={STEP1} opacity={0.85} />
            <rect x={gx(G1)} y={121} width={gx(G1 + G2) - gx(G1)} height={16} fill={STEP2} opacity={0.85} />
            <text x={(gx(0) + gx(G1)) / 2} y={133} textAnchor="middle" fontSize={11} fill="#ffffff">{fmt(G1, 6)}</text>
            <text x={BAR_L + BAR_W + 6} y={133.5} fontSize={11} fill="#475569">+{fmt(G2, 6)}</text>
          </g>
          <GrowthRow y={170} label="Alice f_inside × 60" insideFirst dim={active < 2 || active === 3} result={`≈ ${fmt(ALICE, 4)}`} />
          <GrowthRow y={220} label="Bob f_inside × 40" insideFirst={false} dim={active !== 3} result={`≈ ${fmt(BOB, 4)}`} />
        </svg>
      )}
    />
  );
}
