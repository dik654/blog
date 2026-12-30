import PqSceneShell from "./PqSceneShell";

/**
 * 본문 대응: #picture — 3·4절의 설명용 성공 사례.
 * 송금 장부: A 1 → 0.9, B 0 → 0.1 (합 1).
 * 비용 장부: 예치금 0.020 → 0.017 + 예약 0.003 → 0.019(= 0.017 + 환급 0.002), 지급 0.001 (합 0.02).
 * 대조: 0.9 + 0.1 + 0.019 = 1.019, + 지급 0.001 = 1.02.
 */
type Segment = { label: string; value: number; color: string };

const SEND_TOTAL = 1;
const COST_TOTAL = 0.02;

const SCENES = [
  {
    label: "시작",
    summary: "1 + 0.020 = 1.02 ETH · 순번 7",
    note: "A의 송금 잔액은 1 ETH이고 별도로 맡긴 예치금은 0.02 ETH다. 차이가 보이도록 아래쪽 예치금 막대의 눈금을 더 크게 잡았다.",
    send: [
      { label: "A 1", value: 1, color: "#64748b" },
    ],
    cost: [
      { label: "예치금 0.020", value: 0.02, color: "#16a34a" },
    ],
    moves: [] as string[],
  },
  {
    label: "검증·비용 예약",
    summary: "0.017 + 예약 0.003 · 순번 8(잠정)",
    note: "예치금에서 최대 비용 0.003 ETH를 예약해도 A의 송금 잔액은 그대로다. 상위 거래를 취소하면 예치금과 다음 순번도 처음 값으로 돌아간다.",
    send: [
      { label: "A 1", value: 1, color: "#64748b" },
    ],
    cost: [
      { label: "0.017", value: 0.017, color: "#16a34a" },
      { label: "예약 0.003", value: 0.003, color: "#d97706" },
    ],
    moves: ["예치금 → 예약 0.003"],
  },
  {
    label: "송금·정산 완료",
    summary: "A 0.9 · B 0.1 · 예치금 0.019 · 순번 8",
    note: "A가 B에게 0.1 ETH를 보낸다. 예약한 0.003 ETH 중 0.001 ETH를 내고 0.002 ETH를 예치금으로 돌려받는다. 환급액은 A의 송금 잔액에 더하지 않는다.",
    send: [
      { label: "A 0.9", value: 0.9, color: "#64748b" },
      { label: "B 0.1", value: 0.1, color: "#2563eb" },
    ],
    cost: [
      { label: "0.017 + 환급 0.002", value: 0.019, color: "#16a34a" },
      { label: "지급 0.001 (계정 밖)", value: 0.001, color: "#dc2626" },
    ],
    moves: ["A → B 0.1", "예약 → 예치금 0.002", "예약 → 비용 지급 0.001"],
  },
  {
    label: "합계 대조",
    summary: "1.019 + 0.001 = 1.02 ETH",
    note: "A와 B의 잔액에 예치금을 더하면 0.9 + 0.1 + 0.019 = 1.019 ETH다. 이미 낸 비용 0.001 ETH를 더하면 처음 합계 1.02 ETH와 맞는다. 요청별 성공 기록도 함께 대조한다.",
    send: [
      { label: "A 0.9", value: 0.9, color: "#64748b" },
      { label: "B 0.1", value: 0.1, color: "#2563eb" },
    ],
    cost: [
      { label: "예치금 0.019", value: 0.019, color: "#16a34a" },
      { label: "지급 0.001 (계정 밖)", value: 0.001, color: "#dc2626" },
    ],
    moves: ["0.9 + 0.1 + 0.019 = 1.019", "1.019 + 0.001 = 1.02"],
  },
] as const;

function LedgerBar({ title, scale, segments }: { title: string; scale: string; segments: readonly Segment[]; }) {
  const total = segments.reduce<number>((sum, item) => sum + item.value, 0);
  return (
    <div className="min-w-0">
      <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-2 text-xs">
        <span className="font-semibold text-foreground">{title}</span>
        <span className="text-muted-foreground">{scale}</span>
      </div>
      <div className="flex h-9 w-full overflow-hidden rounded-md border border-border">
        {segments.map((item) => (
          <div
            key={item.label}
            className="h-full border-r border-white/70 last:border-r-0 transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${(item.value / total) * 100}%`, backgroundColor: item.color }}
          />
        ))}
      </div>
      <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs">
        {segments.map((item) => (
          <span key={item.label} className="inline-flex min-w-0 items-center gap-1.5 font-mono">
            <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-sm" style={{ backgroundColor: item.color }} />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function LedgerSplitViz() {
  return (
    <PqSceneShell
      eyebrow="7번 송금의 두 장부"
      title="1.02 ETH 중 누가 얼마를 받았을까?"
      description="위 막대 전체는 송금 잔액 1 ETH, 아래 막대 전체는 비용 예치금 0.02 ETH다. 두 막대의 축척은 다르다. 금액은 3절에서 가정한 값이다."
      ariaLabel="송금 잔액과 비용 예치금이 시작, 예약, 완료 단계에서 나뉘는 모습과 합계 대조"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const moves: readonly string[] = scene.moves;
        return (
          <div className="min-w-0 space-y-4">
            <LedgerBar title="송금 장부 (A·B)" scale={`전체 = ${SEND_TOTAL} ETH`} segments={scene.send} />
            <LedgerBar title="비용 장부 (A의 예치금)" scale={`전체 = ${COST_TOTAL} ETH`} segments={scene.cost} />
            <div className="min-h-[3.5rem] rounded-md border border-dashed border-border px-3 py-2 text-xs leading-5">
              {moves.length === 0 ? (
                <span className="text-muted-foreground">아직 움직인 금액 없음</span>
              ) : (
                <ul className="space-y-0.5 font-mono">
                  {moves.map((move) => (
                    <li key={move}>{move}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        );
      }}
    />
  );
}
