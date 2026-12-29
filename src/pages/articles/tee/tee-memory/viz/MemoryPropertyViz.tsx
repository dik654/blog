import SceneShell from "./SceneShell";

// 칸 무늬는 세 보호 조건을 비교하는 예시이며 실제 암호문의 비트가 아니다.
type Row = { label: string; bits: readonly number[]; tone: "plain" | "tampered" | "old" | "new"; verdict: string };

const C_A = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1] as const;
const C_B = [0, 1, 1, 0, 1, 0, 0, 1, 1, 0] as const;
const C_A_FLIPPED = [1, 0, 0, 1, 0, 1, 1, 0, 1, 1] as const;
const C_A_NEW = [0, 0, 1, 0, 1, 1, 0, 1, 0, 1] as const;
const FLIPPED = new Set([2, 5]);

const SCENES = [
  {
    label: "주소별 조정값",
    summary: "같은 P → C_a ≠ C_b",
    property: 0,
    rows: [
      { label: "주소 a", bits: C_A, tone: "plain", verdict: "C_a" },
      { label: "주소 b", bits: C_B, tone: "plain", verdict: "C_b" },
    ],
    note: "같은 평문 P를 주소 a와 b에 쓴 예다. 조정값 T(a)와 T(b)가 달라 서로 다른 암호문이 저장된다. DRAM의 무늬만 봐서는 두 주소에 같은 평문을 썼는지 바로 알기 어렵다.",
  },
  {
    label: "무결성",
    summary: "변경 확인 → 차단",
    property: 1,
    rows: [
      { label: "주소 a의 원래 값", bits: C_A, tone: "plain", verdict: "C_a" },
      { label: "주소 a의 변경 감지", bits: C_A_FLIPPED, tone: "tampered", verdict: "탐지·차단" },
    ],
    note: "아래 줄의 테두리는 원래 값과 다른 칸이다. 평문을 숨기는 일은 암호화가 맡는다. 허가하지 않은 변경을 찾아내거나 차단하려면 무결성도 확인해야 한다.",
  },
  {
    label: "최신성",
    summary: "이전 C_a → 최신성 검사",
    property: 2,
    rows: [
      { label: "시점 1 · a", bits: C_A, tone: "old", verdict: "처음 값" },
      { label: "시점 2 · a", bits: C_A_NEW, tone: "new", verdict: "새 값 C′_a" },
      { label: "시점 3 · a", bits: C_A, tone: "old", verdict: "이전 값" },
    ],
    note: "시점 3에 보이는 C_a는 시점 1에 정상적으로 만든 암호문이다. 시점 2에 이미 새 값을 저장했다. 이전 값을 현재 기록으로 받아들이지 않으려면 암호화와 별개로 최신성을 확인한다.",
  },
] as const satisfies readonly { label: string; summary: string; property: number; rows: readonly Row[]; note: string }[];

const PROPERTIES = [
  ["기밀성", "평문 보호"],
  ["무결성", "무단 변경 탐지"],
  ["최신성", "이전 기록 구분"],
] as const;

const ROW_Y = [26, 70, 114] as const;
const CELL = 10;
const CELLS_X = 184;
const TONE: Record<Row["tone"], string> = { plain: "#2563eb", tampered: "#2563eb", old: "#7c3aed", new: "#0f766e" };

export default function MemoryPropertyViz() {
  return (
    <SceneShell
      eyebrow="세 가지 성질"
      title="평문을 숨기고 변경과 이전 기록을 가려낸다"
      description="왼쪽은 CPU 안의 평문 P다. 오른쪽의 각 줄은 DRAM에 놓인 암호문이다. 큰 화면의 회색 선은 정상적으로 쓴 값을 잇는다. 빨간 테두리는 달라진 칸이다. 칸 무늬는 설명용 가정이다."
      ariaLabel="주소별 암호문, 변경 여부, 이전 기록과 현재 기록 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const rows = scene.rows as readonly Row[];
        return (
          <div className="min-w-0">
            <div className="space-y-3 text-xs leading-5 sm:hidden">
              <p>CPU 안의 평문 {active === 2 ? "P와 P′" : "P"} → 주소별 암호화 → DRAM</p>
              {rows.map((row, i) => (
                <div key={row.label}>
                  <p className="flex flex-wrap justify-between gap-x-2">
                    <span>{row.label}</span>
                    <strong>{row.verdict}</strong>
                  </p>
                  <div className="mt-1 grid grid-cols-10 gap-1" aria-hidden>
                    {row.bits.map((bit, j) => (
                      <span
                        key={j}
                        className="h-4 rounded-sm"
                        style={{
                          backgroundColor: bit ? TONE[row.tone] : "#e2e8f0",
                          border: i === 1 && row.tone === "tampered" && FLIPPED.has(j) ? "1.25px solid #dc2626" : undefined,
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <svg viewBox="0 0 346 152" className="mx-auto hidden h-auto w-full max-w-[560px] sm:block" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
              <rect x={6} y={44} width={68} height={58} rx={8} fill="#f8fafc" stroke="#64748b" strokeWidth={1} />
              <text x={40} y={66} textAnchor="middle" fontSize={10} fill="#64748b">CPU 안</text>
              <text x={40} y={86} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">{active === 2 ? "P, P′" : "P"}</text>
              <rect x={86} y={52} width={44} height={42} rx={6} fill="#ffffff" stroke="#334155" strokeWidth={1} />
              <text x={108} y={70} textAnchor="middle" fontSize={10} fontWeight={700} fill="#334155">E_K</text>
              <text x={108} y={84} textAnchor="middle" fontSize={9} fill="#64748b">⊕ T(위치)</text>
              <line x1={74} x2={86} y1={73} y2={73} stroke="#64748b" strokeWidth={1} />
              {ROW_Y.map((y, i) => {
                const row = rows[i];
                if (!row) return null;
                const color = TONE[row.tone];
                const alert = row.tone === "tampered" || (row.tone === "old" && i === 2);
                return (
                  <g key={y}>
                    {!alert && <line x1={130} x2={CELLS_X - 4} y1={73} y2={y + 12} stroke="#94a3b8" strokeWidth={1} />}
                    <text x={CELLS_X} y={y - 3} fontSize={9} fill="#64748b">{row.label}</text>
                    {row.bits.map((bit, j) => (
                      <rect
                        key={j}
                        x={CELLS_X + j * CELL}
                        y={y + 2}
                        width={CELL - 2}
                        height={CELL + 6}
                        rx={2}
                        fill={bit ? color : "#e2e8f0"}
                        stroke={row.tone === "tampered" && FLIPPED.has(j) ? "#dc2626" : "none"}
                        strokeWidth={1.25}
                      />
                    ))}
                    <text x={CELLS_X + 10 * CELL + 2} y={y + 15} fontSize={9} fontWeight={700} fill={alert ? "#dc2626" : color}>
                      {row.verdict}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-3">
              {PROPERTIES.map(([name, body], i) => (
                <div key={name} className={`rounded-lg border px-2 py-2 ${i === scene.property ? "border-primary text-foreground" : "border-border/60 text-muted-foreground opacity-60"}`}>
                  <p className="font-bold">{name}</p>
                  <p className="mt-1 leading-5">{body}</p>
                </div>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
}
