import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #kernel-trick — 같은 세 행렬 φ(Q)·φ(K)ᵀ·V를 어느 쪽부터 묶느냐가 중간 결과의 모양을 바꾼다.
 * 순서 A: φ(Q)φ(K)ᵀ → n×n 유사도 표(n²칸). 순서 B: φ(K)ᵀV → d×d(d=128이면 16,384칸).
 * n=1,000 → n²=1,000,000, n=1,000,000 → n²=10¹². 도형은 모양만 나타내며 축척이 아니다.
 */
const SCENES = [
  {
    label: "순서 A · 유사도 표부터",
    summary: "중간 결과 n×n",
    note: "φ(Q)와 φ(K)ᵀ를 먼저 곱하면 query n개 × key n개의 유사도 표가 생긴다. 이 표를 채우는 것이 O(n²)이고, 그다음에야 V를 곱한다.",
  },
  {
    label: "순서 B · φ(K)ᵀV부터",
    summary: "중간 결과 d×d",
    note: "곱셈의 결합법칙으로 괄호만 옮겨 φ(K)ᵀ와 V를 먼저 묶으면 중간 결과는 d×d 하나다. query는 이 결과 하나만 읽으면 되므로 전체 비용이 O(n)이 된다.",
  },
  {
    label: "n을 늘려 본다",
    summary: "d×d는 16,384칸 그대로",
    note: "d=128이면 순서 B의 중간 결과는 n과 상관없이 128×128 = 16,384칸이다. 순서 A의 표는 n=1,000에서 100만 칸, n=100만에서 1조 칸으로 n²을 따라 커진다.",
  },
] as const;

const AMBER = "#d97706";
const SKY = "#0284c7";
const SLATE = "#64748b";
const LINE = "#94a3b8";

function Matrix({ x, y, w, h, label, dims, color }: { x: number; y: number; w: number; h: number; label: string; dims: string; color: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={2} fill={color} fillOpacity={0.14} stroke={color} strokeWidth={1} />
      <text x={x + w / 2} y={146} textAnchor="middle" fontSize={11} fontWeight={700} fill={color}>{label}</text>
      <text x={x + w / 2} y={160} textAnchor="middle" fontSize={10} fill={SLATE}>{dims}</text>
    </g>
  );
}

function Op({ x, text }: { x: number; text: string }) {
  return <text x={x} y={84} textAnchor="middle" fontSize={13} fill={SLATE}>{text}</text>;
}

/** 좁은 화면에서는 먼저 곱할 두 행렬을 괄호로 묶고 그 결과를 아래에 둔다. */
function MobileOrder({ isA, description }: { isA: boolean; description: string }) {
  const ink = isA ? "#92400e" : "#075985";
  const left = isA ? 12 : 84;
  const right = left + 152;
  // 실제 차원과 구분해 두 변의 그림상 길이를 정한다.
  const nSide = 38;
  const dSide = 12;
  const size = isA ? nSide : dSide;
  const top = 130 - size / 2;
  const factors = [
    { x: 40, label: "φ(Q)", dims: "n×d", w: dSide, h: nSide, selected: isA },
    { x: 124, label: "φ(K)ᵀ", dims: "d×n", w: nSide, h: dSide, selected: true },
    { x: 208, label: "V", dims: "n×d", w: dSide, h: nSide, selected: !isA },
  ];
  return (
    <svg width="100%" viewBox="0 0 248 153" className="mx-auto h-auto max-w-[300px] sm:hidden" role="img" aria-label={description} fontSize={15} textAnchor="middle" fill="#334155">
      <rect x={left} y={4} width={right - left} height={86} rx={8} fill={ink} fillOpacity={0.05} />
      <path d={`M${left + 8} 4 Q${left - 8} 47 ${left + 8} 90 M${right - 8} 4 Q${right + 8} 47 ${right - 8} 90`} fill="none" stroke={ink} strokeWidth={1.25} />
      {factors.map(({ x, label, dims, w, h, selected }) => (
        <g key={label} fill={selected ? ink : "#475569"}>
          <text x={x} y={19} fontWeight={700}>{label}</text>
          <rect x={x - w / 2} y={45 - h / 2} width={w} height={h} rx={2} fillOpacity={0.14} stroke={selected ? ink : SLATE} />
          <text x={x} y={82}>{dims}</text>
        </g>
      ))}
      <text x={73} y={50}>×</text>
      <text x={175} y={50}>×</text>
      <g fill="none" stroke={ink} strokeWidth={1.25}>
        <path d={`M${left + 8} 90 H${right - 8}`} strokeDasharray="4 3" />
        <path d={`M${(left + right) / 2} 90 V99 H44 V${top - 4} m-4 -6 l4 6 4 -6`} />
      </g>
      <rect x={44 - size / 2} y={top} width={size} height={size} rx={2} fill={ink} fillOpacity={0.14} stroke={ink} />
      <text x={85} y={124} textAnchor="start" fill={ink} fontWeight={700}>중간 결과 {isA ? "n×n" : "d×d"}</text>
      <text x={85} y={144} textAnchor="start">{isA ? "n과 함께 커진다" : "n과 무관하다"}</text>
    </svg>
  );
}

function OrderDiagram({ order }: { order: "A" | "B" }) {
  const isA = order === "A";
  const description = isA ? "φ(Q)와 φ(K)ᵀ를 먼저 곱해 n×n 표를 만드는 순서" : "φ(K)ᵀ와 V를 먼저 곱해 d×d 행렬을 만드는 순서";
  return (
    <>
      <MobileOrder isA={isA} description={description} />
      <DesktopOrder isA={isA} description={description} />
    </>
  );
}

function DesktopOrder({ isA, description }: { isA: boolean; description: string }) {
  const color = isA ? AMBER : SKY;
  return (
    <svg viewBox="0 0 360 170" className="mx-auto hidden h-auto w-full max-w-[560px] sm:block" role="img" aria-label={description}>
      <rect x={isA ? 28 : 70} y={22} width={isA ? 150 : 146} height={112} rx={6} fill="none" stroke={color} strokeWidth={1.25} strokeDasharray="4 3" />
      <text x={isA ? 103 : 143} y={16} textAnchor="middle" fontSize={10} fontWeight={700} fill={color}>먼저 곱하는 묶음</text>
      <Matrix x={36} y={30} w={20} h={100} label="φ(Q)" dims="n×d" color={isA ? color : SLATE} />
      <Op x={64} text="×" />
      <Matrix x={74} y={70} w={100} h={20} label="φ(K)ᵀ" dims="d×n" color={color} />
      <Op x={182} text="×" />
      <Matrix x={190} y={30} w={20} h={100} label="V" dims="n×d" color={isA ? SLATE : color} />
      {isA ? (
        <>
          {/* 순서 A의 n×n 표는 φ(Q)φ(K)ᵀ 묶음에서 나오므로 화살표를 V가 아니라 묶음 상자에서 출발시킨다. */}
          <path d="M178 34 Q214 4 248 32" fill="none" stroke={LINE} strokeWidth={1} />
          <path d="M241 31 L248 32 L245 25" fill="none" stroke={LINE} strokeWidth={1} />
        </>
      ) : (
        <>
          <line x1={222} x2={286} y1={80} y2={80} stroke={LINE} strokeWidth={1} />
          <path d="M282 76 L288 80 L282 84" fill="none" stroke={LINE} strokeWidth={1} />
        </>
      )}
      {isA ? (
        <>
          <rect x={252} y={30} width={100} height={100} rx={2} fill={color} fillOpacity={0.14} stroke={color} strokeWidth={1.25} />
          <text x={302} y={84} textAnchor="middle" fontSize={11} fontWeight={700} fill={color}>n×n 표</text>
          <text x={302} y={146} textAnchor="middle" fontSize={11} fontWeight={700} fill={color}>중간 결과</text>
          <text x={302} y={160} textAnchor="middle" fontSize={10} fill={SLATE}>n이 크면 같이 커짐</text>
        </>
      ) : (
        <>
          <rect x={292} y={70} width={20} height={20} rx={2} fill={color} fillOpacity={0.14} stroke={color} strokeWidth={1.25} />
          <text x={302} y={110} textAnchor="middle" fontSize={11} fontWeight={700} fill={color}>d×d</text>
          <text x={302} y={146} textAnchor="middle" fontSize={11} fontWeight={700} fill={color}>중간 결과</text>
          <text x={302} y={160} textAnchor="middle" fontSize={10} fill={SLATE}>n과 무관</text>
        </>
      )}
    </svg>
  );
}

const ROWS = [
  { n: "n = 1,000", a: "100만 칸", b: "16,384칸" },
  { n: "n = 100만", a: "1조 칸", b: "16,384칸" },
] as const;

function GrowthTable() {
  return (
    <div className="min-w-0 text-xs sm:text-sm">
      <div className="grid grid-cols-[5.5rem_minmax(0,1fr)_minmax(0,1fr)] gap-2 border-b border-border pb-2 font-semibold sm:grid-cols-[7rem_minmax(0,1fr)_minmax(0,1fr)]">
        <span className="text-muted-foreground">query 수</span>
        <span className="text-amber-700 dark:text-amber-400">순서 A · n×n</span>
        <span className="text-sky-700 dark:text-sky-400">순서 B · d×d</span>
      </div>
      {ROWS.map((row) => (
        <div key={row.n} className="grid grid-cols-[5.5rem_minmax(0,1fr)_minmax(0,1fr)] gap-2 border-b border-border/60 py-3 sm:grid-cols-[7rem_minmax(0,1fr)_minmax(0,1fr)]">
          <span className="font-mono">{row.n}</span>
          <span className="font-mono text-amber-700 dark:text-amber-400">{row.a}</span>
          <span className="font-mono font-bold text-sky-700 dark:text-sky-400">{row.b}</span>
        </div>
      ))}
      <p className="mt-3 text-xs leading-5 text-muted-foreground">순서 B에서 n이 늘면 φ(K)ᵀV를 만들 때 더해지는 key-value 쌍의 수만 늘어난다.</p>
    </div>
  );
}

export default function KernelOrderViz() {
  return (
    <SceneShell
      eyebrow="곱셈 순서"
      title="어느 두 행렬을 먼저 곱할까?"
      description="n은 토큰 수이고 특징 차원 d는 128이다. φ는 질의와 키를 양수인 특징 벡터로 바꾼다. 행렬의 가로와 세로는 차원을 나타낸다. 칸의 크기는 실제 비율과 다르다."
      ariaLabel="φ(Q)·φ(K)ᵀ·V를 묶는 두 순서와 중간 결과 크기 비교"
      scenes={SCENES}
      render={(active) => (
        <StableSceneStack active={active} scenes={[<OrderDiagram key="a" order="A" />, <OrderDiagram key="b" order="B" />, <GrowthTable key="g" />]} />
      )}
    />
  );
}
