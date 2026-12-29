import PayloadSceneShell from "./PayloadSceneShell";

/**
 * 본문 대응: #resolve — 같은 job이 interval마다 현재 pool을 다시 읽어 후보를 만들고,
 * value가 더 크면 Best를 바꾸며, Aborted·attempt error는 Best를 유지하고, getPayload가 Best를 resolve한다.
 * 숫자: #candidate 공식 예시의 거래별 value A 63,000 · B 80,000 · C 120,000 gwei.
 * tick 1 pool {A,B} → 143,000, tick 2 pool {A,B,C} → 263,000 (C 도착 시점과 tick별 outcome은 가정).
 * tick 3: pool이 그대로면 다시 263,000. execution-selection.rs의 `!is_better_payload(best, total_fees)`에서
 * 263,000은 263,000보다 크지 않으므로 BuildOutcome::Aborted { fees, .. }(job-poll.rs: "skipped payload build of worse block").
 */
const AXIS_MAX = 300000;
const BASE_Y = 128;
const TOP_Y = 22;
const COLS = ["첫 조립", "재조립", "tick 3", "tick 4", "getPayload"] as const;
const COL_X = [52, 118, 184, 250, 318] as const;
const BAR_W = 34;

type Outcome = { value: number | null; tag: string; color: string };

const OUTCOMES: readonly Outcome[] = [
  { value: 143000, tag: "Better", color: "#2563eb" },
  { value: 263000, tag: "Better", color: "#2563eb" },
  { value: 263000, tag: "Aborted", color: "#64748b" },
  { value: null, tag: "error", color: "#dc2626" },
];
const BEST_AFTER = [143000, 263000, 263000, 263000] as const;

const SCENES = [
  {
    label: "첫 조립",
    summary: "첫 후보 63,000 + 80,000 = 143,000 gwei",
    note: "작업을 만들자마자 첫 후보를 조립한다. A와 B만 대기했다면 합계가 143,000 gwei다. 비어 있던 자리(Missing)에 이 후보를 최선의 결과(Best)로 넣는다.",
    pool: "A · B",
    result: "아직 getPayload 호출 전",
  },
  {
    label: "재조립",
    summary: "C 도착 · 263,000 > 143,000 → 교체",
    note: "같은 부모와 속성으로 다음 주기에 대기열을 다시 읽는다. 그사이 C가 들어왔다고 하자. A와 B, C를 합해 263,000 gwei가 되므로 새 후보를 보관한다.",
    pool: "A · B · C",
    result: "아직 getPayload 호출 전",
  },
  {
    label: "Aborted",
    summary: "다시 263,000 · 기존 후보 유지",
    note: "대기열에 여전히 A와 B, C가 있으면 이번에도 합계가 263,000 gwei다. 더 큰 값이 나오지 않아 이번 조립을 끝낸다(Aborted). 읽어 둔 값은 다시 쓸 수 있도록 남기고 다음 신호를 기다린다.",
    pool: "A · B · C",
    result: "아직 getPayload 호출 전",
  },
  {
    label: "시도 오류",
    summary: "기존 후보 263,000 유지",
    note: "조립 중 오류가 나도 기존 후보는 남는다. 실패를 기록하고 다음 주기에 다시 시도한다.",
    pool: "A · B · C",
    result: "아직 getPayload 호출 전",
  },
  {
    label: "같은 ID",
    summary: "getPayload → Best 263,000 gwei",
    note: "시각과 API 버전을 확인한 뒤 여기서는 이미 만든 후보를 준다. 설정에 따라 조립 중인 후보나 빈 후보를 줄 수도 있다. 기본 구현은 조회를 처리할 때 작업을 목록에서 뺀다.",
    pool: "—",
    result: "후보 반환 → 작업 목록에서 제거",
  },
  {
    label: "모르는 ID",
    summary: "getPayload → UnknownPayload",
    note: "번호를 찾을 수 없으면 UnknownPayload를 돌려준다. 가장 최근에 만든 다른 후보로 대신하지 않는다.",
    pool: "—",
    result: "UnknownPayload · 대체하지 않음",
  },
] as const;

const vy = (value: number) => BASE_Y - (value / AXIS_MAX) * (BASE_Y - TOP_Y);
const fmt = (n: number) => n.toLocaleString("en-US");

function Timeline({ active }: { active: number }) {
  const shownTicks = Math.min(active + 1, 4);
  const resolved = active >= 4;
  const unknown = active === 5;
  const stepPoints = BEST_AFTER.slice(0, shownTicks).flatMap((best, i) => {
    const left = COL_X[i] - BAR_W / 2 - 4;
    const right = i + 1 < shownTicks || (resolved && !unknown) ? COL_X[i + 1] - BAR_W / 2 - 4 : COL_X[i] + BAR_W / 2 + 4;
    return [`${left},${vy(best)}`, `${right},${vy(best)}`];
  });
  return (
    <svg viewBox="0 0 360 170" className="mx-auto h-auto w-full max-w-[400px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
      <text x={8} y={12} fontSize={9} fill="#64748b">팁 합계 (gwei)</text>
      {[0, 100000, 200000, 300000].map((tick) => (
        <g key={tick}>
          <line x1={26} x2={352} y1={vy(tick)} y2={vy(tick)} stroke="#cbd5e1" strokeWidth={1} strokeDasharray={tick === 0 ? undefined : "2 3"} />
          <text x={24} y={vy(tick) + 3} textAnchor="end" fontSize={8} fill="#64748b">{tick === 0 ? "0" : `${tick / 1000}k`}</text>
        </g>
      ))}
      {OUTCOMES.slice(0, shownTicks).map((outcome, i) => (
        <g key={i}>
          {outcome.value !== null ? (
            <>
              <rect x={COL_X[i] - BAR_W / 2} y={vy(outcome.value)} width={BAR_W} height={BASE_Y - vy(outcome.value)} fill={outcome.color} opacity={i === active ? 0.9 : 0.45} rx={2} />
              <text x={COL_X[i]} y={vy(outcome.value) - 12} textAnchor="middle" fontSize={9} fontWeight={700} fill={outcome.color}>{fmt(outcome.value)}</text>
            </>
          ) : (
            <text x={COL_X[i]} y={BASE_Y - 8} textAnchor="middle" fontSize={9} fill={outcome.color}>후보 없음</text>
          )}
          <text x={COL_X[i]} y={BASE_Y + 26} textAnchor="middle" fontSize={9} fontWeight={700} fill={outcome.color}>{outcome.tag}</text>
        </g>
      ))}
      {stepPoints.length > 0 && <polyline points={stepPoints.join(" ")} fill="none" stroke="#d97706" strokeWidth={1.25} />}
      {resolved && (
        <g>
          {unknown ? (
            <>
              <rect x={COL_X[4] - 28} y={BASE_Y - 40} width={56} height={30} fill="none" stroke="#dc2626" strokeWidth={1} strokeDasharray="4 3" rx={3} />
              <text x={COL_X[4]} y={BASE_Y - 21} textAnchor="middle" fontSize={8} fontWeight={700} fill="#dc2626">Unknown</text>
            </>
          ) : (
            <>
              <rect x={COL_X[4] - BAR_W / 2} y={vy(263000)} width={BAR_W} height={BASE_Y - vy(263000)} fill="none" stroke="#d97706" strokeWidth={1.25} rx={2} />
              <text x={COL_X[4]} y={vy(263000) - 12} textAnchor="middle" fontSize={9} fontWeight={700} fill="#d97706">후보 반환</text>
            </>
          )}
        </g>
      )}
      {COLS.map((col, i) => (
        <text key={col} x={COL_X[i]} y={BASE_Y + 13} textAnchor="middle" fontSize={9} fill={i === Math.min(active, 4) ? "#0f172a" : "#64748b"} fontWeight={i === Math.min(active, 4) ? 700 : 400}>{col}</text>
      ))}
      <line x1={196} x2={214} y1={162} y2={162} stroke="#d97706" strokeWidth={1.25} />
      <text x={218} y={165} fontSize={9} fill="#d97706">보관 중인 후보</text>
      <rect x={290} y={156} width={10} height={10} fill="#2563eb" opacity={0.7} rx={1} />
      <text x={304} y={165} fontSize={9} fill="#2563eb">이번 후보</text>
    </svg>
  );
}

export default function BestCandidateTimelineViz() {
  return (
    <PayloadSceneShell
      eyebrow="한 작업에서 조립을 반복할 때"
      title="팁 합계가 더 클 때만 후보를 바꾼다"
      description="가로축은 조립 시도와 getPayload 호출 순서다. 세로축은 후보별 팁 합계다. 거래 금액은 앞 공식과 같다. C의 도착 시점과 각 시도의 결과는 가정이다."
      note="263,000 gwei는 설명을 위한 값으로 실제 수익을 측정한 결과가 아니다. 표에 나온 후보 고정(Freeze)과 마감은 별도로 처리한다."
      ariaLabel="한 작업에서 후보를 바꾸거나 유지하고 getPayload에 응답하는 과정"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0 space-y-2">
          <div className="grid grid-cols-2 gap-px bg-border p-px text-[10px] leading-4 sm:text-xs">
            <div className="min-w-0 bg-background px-2 py-2">
              <strong className="block">이번에 확인한 거래</strong>
              <span className="mt-1 block font-mono text-primary">{SCENES[active].pool}</span>
            </div>
            <div className="min-w-0 bg-background px-2 py-2">
              <strong className="block">getPayload 결과</strong>
              <span className={`mt-1 block break-keep ${active === 5 ? "font-bold text-red-700 dark:text-red-400" : active === 4 ? "font-bold text-amber-700 dark:text-amber-400" : "text-muted-foreground"}`}>{SCENES[active].result}</span>
            </div>
          </div>
          <Timeline active={active} />
        </div>
      )}
    />
  );
}
