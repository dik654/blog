import FdsSceneShell from "./FdsSceneShell";

/**
 * 본문 대응: #rules-model-chain 둘째 문단과 아래 Q 식 — 하루 alert 수 × 건당 검토 분을 analyst 가용 분과 비교한다.
 * 글의 숫자: 600건 × 12분 = 7,200분, 6명 × 360분 = 2,160분, Q = 7,200 / 2,160 ≈ 3.33.
 * 산술: 하루 처리 가능 2,160 / 12 = 180건, 남는 600 − 180 = 420건.
 * 매일 같은 유입과 처리라고 가정하면 남는 건이 420, 840, 1,260, 1,680, 2,100건으로 쌓인다.
 */
const ALERTS = 600;
const MINUTES = 12;
const ANALYSTS = 6;
const ANALYST_MINUTES = 360;
const DEMAND = ALERTS * MINUTES;
const SUPPLY = ANALYSTS * ANALYST_MINUTES;
const DONE_PER_DAY = SUPPLY / MINUTES;
const LEFT_PER_DAY = ALERTS - DONE_PER_DAY;
const DAYS = [1, 2, 3, 4, 5] as const;
const BACKLOG = DAYS.map((day) => day * LEFT_PER_DAY);
const MAX_BACKLOG = BACKLOG[BACKLOG.length - 1];

const fmt = (value: number) => value.toLocaleString("ko-KR");

const SCENES = [
  { label: "필요한 검토 시간", summary: `${ALERTS} × ${MINUTES}분 = ${fmt(DEMAND)}분`, note: "600건을 한 건에 12분씩 검토하려면 모두 7200분이 필요하다." },
  { label: "쓸 수 있는 시간", summary: `Q = ${fmt(DEMAND)} / ${fmt(SUPPLY)} ≈ ${(DEMAND / SUPPLY).toFixed(2)}`, note: "여섯 명이 360분씩 검토하면 총 2160분이다. 필요한 시간을 이 값으로 나누면 약 3.33배다." },
  { label: "다음 날로 넘어가는 건", summary: `${DONE_PER_DAY}건 처리 · ${LEFT_PER_DAY}건 남음`, note: "2160분을 12분으로 나누면 하루 180건을 검토할 수 있다. 600건에서 180건을 빼면 420건이 남는다." },
  { label: "닷새 동안의 변화", summary: `5일 뒤 ${fmt(MAX_BACKLOG)}건 대기`, note: "같은 양이 계속 들어오고 같은 인원이 검토하면 하루에 420건씩 대기가 늘어난다. 이 값은 업무량을 나타낸다. 각 거래를 보고할지는 해당 거래의 근거를 살펴 판단한다." },
] as const;

function Bar({ label, value, max, color, strong = false, caption }: { label: string; value: number; max: number; color: string; strong?: boolean; caption: string }) {
  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-2 text-xs sm:grid-cols-[7rem_minmax(0,1fr)] sm:text-sm">
      <span className={strong ? "font-bold" : "text-muted-foreground"}>{label}</span>
      <div className="min-w-0">
        <div className="h-4 rounded-sm bg-muted/40">
          <div className="h-full rounded-sm" style={{ width: `${(value / max) * 100}%`, backgroundColor: color }} />
        </div>
        <span className="mt-0.5 block font-mono text-[11px] text-muted-foreground">{caption}</span>
      </div>
    </div>
  );
}

export default function QueueLoadViz() {
  return (
    <FdsSceneShell
      eyebrow="담당자의 검토 시간"
      title="경보 600건 중 오늘 몇 건을 마칠 수 있을까?"
      description="먼저 하루에 필요한 검토 시간과 실제로 쓸 수 있는 시간을 비교한다. 이어서 다음 날로 넘어간 건이 닷새 동안 얼마나 쌓이는지 확인한다."
      ariaLabel="담당자 여섯 명이 하루 180건을 검토하고 남은 420건이 날마다 더해지는 예"
      scenes={SCENES}
      render={(active) => {
        if (active < 3) {
          return (
            <div className="space-y-3">
              <Bar label="필요한 시간" value={DEMAND} max={DEMAND} color="#d97706" caption={`${ALERTS}건 × ${MINUTES}분 = ${fmt(DEMAND)}분`} />
              <Bar label="가용 시간" value={active >= 1 ? SUPPLY : 0} max={DEMAND} color="#2563eb" caption={active >= 1 ? `${ANALYSTS}명 × ${ANALYST_MINUTES}분 = ${fmt(SUPPLY)}분` : "—"} />
              <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-2 text-xs sm:grid-cols-[7rem_minmax(0,1fr)] sm:text-sm">
                <span className="text-muted-foreground">경보 {ALERTS}건</span>
                <div className="min-w-0">
                  <div className="flex h-4 overflow-hidden rounded-sm bg-muted/40">
                    <div className="h-full" style={{ width: active === 2 ? `${(DONE_PER_DAY / ALERTS) * 100}%` : "0%", backgroundColor: "#2563eb" }} />
                    <div className="h-full" style={{ width: active === 2 ? `${(LEFT_PER_DAY / ALERTS) * 100}%` : "0%", backgroundColor: "#dc2626", opacity: 0.75 }} />
                  </div>
                  <span className="mt-0.5 block font-mono text-[11px] text-muted-foreground">
                    {active === 2 ? `처리 ${DONE_PER_DAY}건 (${fmt(SUPPLY)} ÷ ${MINUTES}) · 남음 ${LEFT_PER_DAY}건` : "—"}
                  </span>
                </div>
              </div>
            </div>
          );
        }
        return (
          <div className="space-y-2">
            {DAYS.map((day, index) => (
              <Bar key={day} label={`${day}일째 끝`} value={BACKLOG[index]} max={MAX_BACKLOG} color="#dc2626" caption={`대기 ${fmt(BACKLOG[index])}건`} />
            ))}
          </div>
        );
      }}
    />
  );
}
