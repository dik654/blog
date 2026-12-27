import SceneShell from "./SceneShell";

/**
 * 본문 대응: mechanism 절(가정) — 하루 8시간, 돌봄 4시간 중 2시간을 시간당 1.5만원 서비스에 맡기고
 * 비워진 2시간에 시간당 2만원 유급 일을 할 수 있다고 놓는다. 수입 +4만원, 지출 −3만원, 차액 +1만원.
 * 시간을 소득으로 못 바꾸면 추가 수입 0. 요금을 그대로 낸다면 0 − 3 = −3만원(계산).
 */
const SCENES = [
  { label: "맡기기 전", summary: "돌봄 4시간 + 일할 수 있는 4시간", note: "한 성인이 하루 8시간 가운데 가족 돌봄에 4시간을 쓰면 밖에서 일할 수 있는 시간은 4시간이다. 통근과 휴식은 생략했다. 모든 가구에 같은 시간표를 적용할 수는 없다." },
  { label: "2시간 맡기기", summary: "돌봄 2시간 + 일할 수 있는 6시간", note: "외부 서비스가 돌봄 2시간을 맡는다. 누군가는 여전히 돌보고 있지만 가구의 성인이 쓸 수 있는 시간은 2시간 늘어난다." },
  { label: "시간이 소득이 되면", summary: "+4만원 − 3만원 = +1만원", note: "비운 2시간에 시간당 2만 원을 벌면 수입이 4만 원 늘어난다. 서비스 요금은 시간당 1.5만 원이라 지출도 3만 원 늘어난다. 세금과 통근비는 생략했다." },
  { label: "시간이 소득이 안 되면", summary: "추가 수입 0만원", note: "서비스가 너무 멀거나 고용주가 근무시간을 늘려 주지 않으면 4만 원을 더 벌 수 없다. 이때도 요금으로 3만 원을 내면 차액은 −3만 원이다(계산). 시간을 비울 수 있는지와 그 시간에 소득을 얻을 수 있는지는 따로 확인한다." },
] as const;

function Hour({ tone, label }: { tone: "family" | "work" | "service" | "blank"; label: string }) {
  const look = {
    family: "border-[#b45309] bg-[#b45309]/20",
    work: "border-primary bg-primary/25",
    service: "border-[#64748b] bg-[#64748b]/25",
    blank: "border-dashed border-border/40 bg-transparent",
  }[tone];
  return <span className={`flex h-10 items-center justify-center rounded-sm border text-[11px] font-semibold leading-3 ${look}`}>{label}</span>;
}

function Money({ label, value, color, max = 4 }: { label: string; value: number; color: string; max?: number }) {
  return (
    <div className="grid grid-cols-[4.5rem_minmax(0,1fr)_3.5rem] items-center gap-2 text-xs">
      <span className="font-semibold">{label}</span>
      <div className="h-4 min-w-0 rounded-sm bg-muted/40">
        <div className="h-full rounded-sm" style={{ width: `${(Math.abs(value) / max) * 100}%`, backgroundColor: color }} />
      </div>
      <span className="text-right font-mono font-bold">{value > 0 ? "+" : value < 0 ? "−" : ""}{Math.abs(value)}만원</span>
    </div>
  );
}

export default function CareTimeMoneyViz() {
  return (
    <SceneShell
      eyebrow="시간과 돈"
      title="시간을 비우면 그 시간만큼 더 벌 수 있을까?"
      description="한 칸은 1시간이다. 윗줄은 가구 성인의 하루 8시간이고 아랫줄은 성인의 시간표 밖에서 외부에 맡긴 돌봄이다. 숫자는 모두 가정이다."
      ariaLabel="돌봄 2시간을 외부에 맡겼을 때 시간표와 가계 수입 지출의 변화"
      scenes={SCENES}
      render={(active) => {
        const moved = active >= 1;
        const earns = active === 2;
        const showMoney = active >= 2;
        return (
          <div className="min-w-0">
            <p className="mb-1 text-xs font-bold">가구 성인의 하루 8시간</p>
            <div className="grid grid-cols-8 gap-1">
              {Array.from({ length: 8 }, (_, hour) => {
                const family = hour < (moved ? 2 : 4);
                return <Hour key={hour} tone={family ? "family" : "work"} label={family ? "돌봄" : "일 가능"} />;
              })}
            </div>
            <p className={`mb-1 mt-3 text-xs font-bold ${moved ? "" : "invisible"}`}>외부 서비스가 맡은 돌봄</p>
            <div className="grid grid-cols-8 gap-1">
              {Array.from({ length: 8 }, (_, hour) => (
                <Hour key={hour} tone={moved && hour >= 2 && hour < 4 ? "service" : "blank"} label={moved && hour >= 2 && hour < 4 ? "서비스" : ""} />
              ))}
            </div>
            <div className={`mt-4 space-y-2 ${showMoney ? "" : "invisible"}`}>
              <Money label="늘어난 수입" value={earns ? 4 : 0} color="#2563eb" />
              <Money label="늘어난 지출" value={-3} color="#b45309" />
              <Money label="차액" value={earns ? 1 : -3} color="#475569" />
            </div>
          </div>
        );
      }}
    />
  );
}
