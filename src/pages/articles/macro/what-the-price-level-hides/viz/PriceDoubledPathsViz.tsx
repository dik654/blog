import SceneShell from "./SceneShell";

/**
 * 본문 대응: #not-a-cause 첫 문단 — 값이 두 배가 된 것만 보고는 어느 자리가 움직였는지 가를 수 없다.
 * 값 수준 배수 = 가진 돈 배수 × 손 바뀜 배수 ÷ 오간 물량 배수 (M V = P T 를 P 에 대해 푼 꼴).
 * 돈 ×2 → 2, 손 바뀜 ×2 → 2, 물량 ÷2 → 2, 섞인 예(가정) 1.6 × 1.5 ÷ 1.2 = 2.4 ÷ 1.2 = 2.
 */
type Knobs = { m: number; v: number; q: number } | null;

const SCENES: readonly { label: string; summary: string; note: string; knobs: Knobs; assumed?: boolean }[] = [
  {
    label: "물가만 보이는 경우",
    summary: "값 수준 ×2",
    note: "물가가 두 배가 됐다는 사실만 안다. 돈의 양과 손을 바꾼 횟수, 물량은 모른다. 식은 네 수의 관계만 알려 주므로 나머지 세 칸은 물음표다.",
    knobs: null,
  },
  {
    label: "가진 돈이 두 배였을 수도",
    summary: "2 × 1 ÷ 1 = 2",
    note: "돈이 두 배가 되고 쓰인 횟수와 물량이 같으면 물가는 두 배가 된다.",
    knobs: { m: 2, v: 1, q: 1 },
  },
  {
    label: "손 바뀜이 두 배였을 수도",
    summary: "1 × 2 ÷ 1 = 2",
    note: "돈의 양과 물량이 같고 돈이 두 배 자주 쓰여도 물가는 두 배가 된다. 물가만 보면 앞 장면과 구별할 수 없다.",
    knobs: { m: 1, v: 2, q: 1 },
  },
  {
    label: "오간 물건이 절반이었을 수도",
    summary: "1 × 1 ÷ 0.5 = 2",
    note: "돈의 양도 쓰인 횟수도 그대로인데 물량이 절반이 되면 물가는 두 배가 된다. 물가 한 칸은 앞의 두 경우와 같다.",
    knobs: { m: 1, v: 1, q: 0.5 },
  },
  {
    label: "셋이 섞였을 수도",
    summary: "1.6 × 1.5 ÷ 1.2 = 2 (가정)",
    note: "돈 1.6배, 횟수 1.5배, 물량 1.2배로 가정하면 셋이 모두 달라져도 물가는 두 배다. 네 경우 모두 물가 막대가 같아 물가만으로는 어떤 경우인지 가릴 수 없다.",
    knobs: { m: 1.6, v: 1.5, q: 1.2 },
    assumed: true,
  },
];

const ROWS = [
  { key: "m", label: "가진 돈", color: "#6366f1" },
  { key: "v", label: "손 바뀜", color: "#0ea5e9" },
  { key: "q", label: "오간 물량", color: "#14b8a6" },
] as const;

const PRICE_C = "#ef4444";
const MUTED = "#94a3b8";
const INK = "#334155";
const X0 = 88;
const UNIT = 72;

const fmt = (n: number) => `×${Number(n.toFixed(2))}`;

export default function PriceDoubledPathsViz() {
  return (
    <SceneShell
      eyebrow="거꾸로 거슬러 가기"
      title="물가가 두 배가 되는 경로는 여럿이다"
      description="막대 길이는 기준 해를 1로 둔 배수다. 물가의 배수는 돈의 양과 쓰인 횟수의 배수를 곱해 물량의 배수로 나눈 값이다."
      note="앞의 세 경우는 본문 4절의 예다. 마지막 경우의 1.6배·1.5배·1.2배는 그림을 위한 가정이다."
      ariaLabel="값 수준이 두 배가 되는 네 가지 서로 다른 경우"
      scenes={SCENES}
      render={(active) => {
        const knobs = SCENES[active].knobs;
        return (
          <svg viewBox="0 0 340 214" className="mx-auto h-auto w-full max-w-[520px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <line x1={X0 + UNIT} x2={X0 + UNIT} y1={14} y2={190} stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />
            <text x={X0 + UNIT} y={10} textAnchor="middle" fontSize={11} fill="#64748b">
              기준 ×1
            </text>
            {ROWS.map((row, i) => {
              const y = 26 + i * 40;
              const mult = knobs ? knobs[row.key] : null;
              const changed = mult !== null && mult !== 1;
              return (
                <g key={row.key}>
                  <text x={12} y={y + 14} fontSize={14} fontWeight={700} fill={row.color}>
                    {row.label}
                  </text>
                  {mult === null ? (
                    <text x={X0 + 6} y={y + 15} fontSize={15} fontWeight={700} fill={MUTED}>
                      ?
                    </text>
                  ) : (
                    <>
                      <rect x={X0} y={y} width={UNIT * mult} height={20} rx={3} fill={row.color} opacity={changed ? 0.75 : 0.3} />
                      <text x={X0 + UNIT * mult + 8} y={y + 15} fontSize={14} fontWeight={700} fill={changed ? row.color : MUTED}>
                        {fmt(mult)}
                      </text>
                    </>
                  )}
                </g>
              );
            })}
            <line x1={12} x2={328} y1={150} y2={150} stroke={MUTED} strokeWidth={1} />
            <text x={12} y={180} fontSize={14} fontWeight={700} fill={PRICE_C}>
              값 수준
            </text>
            <rect x={X0} y={166} width={UNIT * 2} height={20} rx={3} fill={PRICE_C} opacity={0.75} />
            <text x={X0 + UNIT * 2 + 8} y={181} fontSize={14} fontWeight={700} fill={PRICE_C}>
              ×2 (관찰)
            </text>
            <text x={12} y={208} fontSize={11} fill={knobs ? INK : MUTED}>
              {knobs ? "값 = 돈 × 손 바뀜 ÷ 물량 (배수)" : "식만으로 세 칸을 채울 수 없다"}
            </text>
          </svg>
        );
      }}
    />
  );
}
