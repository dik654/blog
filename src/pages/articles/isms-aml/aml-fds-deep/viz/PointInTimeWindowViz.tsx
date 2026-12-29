import FdsSceneShell from "./FdsSceneShell";

/**
 * 본문 대응: #signal-case-pipeline 첫 문단 — 한울무역의 24시간 송금 횟수는 판단 시각 이전 거래만 포함하고,
 * 나중에 도착한 record를 과거 score에 몰래 넣지 않는다.
 * 위 줄 = event time, 아래 줄 = ingestion time. 송금 건수와 시각은 모두 가정이다.
 * window 안·T 이전 도착 5건 → feature 5. T 뒤 거래 1건과 T 뒤 도착 1건은 그 score에 들어가지 않는다.
 */
const W = 400;
const H = 196;
const X_START = 84;
const X_T = 282;
const Y_EVENT = 62;
const Y_INGEST = 128;

type Kind = "in" | "future" | "late";
const TXS: readonly { event: number; ingest: number; kind: Kind }[] = [
  { event: 102, ingest: 112, kind: "in" },
  { event: 136, ingest: 146, kind: "in" },
  { event: 170, ingest: 180, kind: "in" },
  { event: 204, ingest: 214, kind: "in" },
  { event: 238, ingest: 248, kind: "in" },
  { event: 262, ingest: 322, kind: "late" },
  { event: 342, ingest: 364, kind: "future" },
];
const IN_COUNT = TXS.filter((tx) => tx.kind === "in").length;

const SCENES = [
  { label: "지난 24시간", summary: `송금 횟수 = ${IN_COUNT}`, note: "판단 시각인 정오를 T로 표시했다. 지난 24시간 안에 일어났고 정오까지 기록도 받은 송금 다섯 건을 센다." },
  { label: "정오가 지난 뒤", summary: "정오의 계산에서 제외", note: "정오가 지난 뒤 보낸 돈은 그보다 앞선 기간의 송금 횟수에 넣지 않는다. 이 기록이 집계에 섞였다면 적용을 멈추고 계산할 기간부터 확인한다." },
  { label: "정오 뒤에 도착한 기록", summary: "정오에 확인한 송금 다섯 건", note: "이 돈은 정오 전에 보냈지만 기록은 나중에 도착했다. 정오의 계산을 다시 할 때도 먼저 받은 다섯 건만 들어가야 한다." },
  { label: "정오의 결과 재현", summary: "근거와 번호 대조", note: "같은 고객 정보와 송금 기록, 집계 방법과 규칙을 불러온다. 경보 번호와 검토 번호를 따라가 당시 담당자가 어떤 자료를 봤는지 확인한다." },
] as const;

const IDS = ["customer", "transaction", "rule/model generation", "alert", "case"] as const;

function color(kind: Kind, active: number) {
  if (kind === "in") return active === 0 || active === 3 ? "#2563eb" : "#94a3b8";
  if (kind === "future") return active === 1 ? "#dc2626" : "#cbd5e1";
  return active === 2 ? "#d97706" : "#cbd5e1";
}

export default function PointInTimeWindowViz() {
  return (
    <FdsSceneShell
      eyebrow="기준 시각의 송금 횟수"
      title="정오에 담당자가 볼 수 있었던 송금은 몇 건일까?"
      description="선 하나가 송금 한 건이다. 위의 점은 송금한 시각이고 아래의 점은 기록이 도착한 시각이다. 세로 기준선은 정오다."
      ariaLabel="송금한 시각과 기록이 도착한 시각을 비교해 정오에 집계할 다섯 건을 고르는 그림"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0">
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <rect x={X_START} y={40} width={X_T - X_START} height={108} rx={6} fill="#2563eb" fillOpacity={0.06} stroke="#2563eb" strokeOpacity={0.5} strokeWidth={1} strokeDasharray="4 3" />
            <text x={X_START} y={32} fontSize={13} fill="#64748b">T − 24시간</text>
            <line x1={X_T} x2={X_T} y1={20} y2={160} stroke="#0f766e" strokeWidth={1.25} />
            <text x={X_T} y={14} fontSize={13} fill="#0f766e" textAnchor="middle" fontWeight={700}>판단 시각 T</text>
            <text x={4} y={Y_EVENT + 4} fontSize={12} fill="#64748b">event time</text>
            <text x={4} y={Y_INGEST - 4} fontSize={12} fill="#64748b">ingestion</text>
            <text x={4} y={Y_INGEST + 11} fontSize={12} fill="#64748b">time</text>
            <line x1={72} x2={W - 8} y1={Y_EVENT} y2={Y_EVENT} stroke="#94a3b8" strokeWidth={1} />
            <line x1={72} x2={W - 8} y1={Y_INGEST} y2={Y_INGEST} stroke="#94a3b8" strokeWidth={1} />
            {TXS.map((tx) => {
              const c = color(tx.kind, active);
              return (
                <g key={`${tx.event}-${tx.kind}`}>
                  <line x1={tx.event} x2={tx.ingest} y1={Y_EVENT} y2={Y_INGEST} stroke={c} strokeWidth={1.25} />
                  <circle cx={tx.event} cy={Y_EVENT} r={5} fill={c} />
                  <circle cx={tx.ingest} cy={Y_INGEST} r={5} fill="#ffffff" stroke={c} strokeWidth={1.25} />
                </g>
              );
            })}
            {active === 1 && (
              <text x={342} y={Y_EVENT - 12} fontSize={13} fill="#dc2626" textAnchor="middle" fontWeight={700}>T 뒤 거래</text>
            )}
            {active === 2 && (
              <text x={322} y={Y_INGEST + 22} fontSize={13} fill="#d97706" textAnchor="middle" fontWeight={700}>T 뒤 도착</text>
            )}
            <text x={X_START + (X_T - X_START) / 2} y={182} fontSize={14} fill="#2563eb" textAnchor="middle" fontWeight={700}>
              T의 24시간 송금 횟수 = {IN_COUNT}
            </text>
          </svg>
          <div className="mt-3 flex min-h-[3.5rem] flex-wrap items-start gap-1.5">
            {IDS.map((id) => (
              <span
                key={id}
                className={`rounded-md border px-2 py-1 font-mono text-[11px] leading-4 ${active === 3 ? "border-primary/60 text-foreground" : "border-border/50 text-muted-foreground/50"}`}
              >
                {id} ID
              </span>
            ))}
          </div>
        </div>
      )}
    />
  );
}
