import SceneShell from "./SceneShell";

/**
 * 본문 대응: #need — 차입 100억·스왑 80억(80%) → 조기상환으로 차입 50억, 스왑 80억이면 160%
 * → 목적이 유지되면 50억의 80%인 40억을 기준으로 지정 범위와 재조정 요건 검토, 목적이 끝났으면 중단 판단(5·6·7절, 용어 정리).
 * 금리 +1%p 단순 계산(억 원): 시작 차입 +1.0·스왑 +0.8 → 순 +0.2 / 상환 뒤 차입 +0.5·스왑 +0.8 → 순 −0.3.
 * 지정 수량만 바꾼 예에서 스왑 80억의 현금 수취는 그대로(지정 0.4 + 지정 밖 0.4). 남는 40억의 처리는 본문에 없다.
 */
const SHOCK = 0.01;

const SCENES = [
  {
    label: "차입금의 80% 지정",
    summary: "스왑 80 ÷ 차입 100 = 80%",
    loan: 100, designated: 80, outside: 0, ended: false, branch: "none",
    note: "차입 100억 원의 기준금리 위험 중 80%를 스왑 80억 원으로 줄인다고 지정했다. 금리가 1%포인트 오르면 차입 이자는 1억 원, 스왑 수취는 8,000만 원 늘어 회사 순부담은 2,000만 원 늘어난다.",
  },
  {
    label: "조기상환 뒤 차입 50억",
    summary: "스왑 80 ÷ 차입 50 = 160%",
    loan: 50, designated: 80, outside: 0, ended: false, branch: "none",
    note: "차입이 50억 원으로 줄었는데 스왑은 80억 원 그대로다. 금리가 1%포인트 오르면 차입 이자는 5,000만 원 늘지만 스왑 수취는 8,000만 원 늘어, 회사는 오히려 3,000만 원 이익을 본다. 금리가 내리면 반대로 손실이다. 차입금보다 많은 30억 원만큼 반대 방향의 금리 위험이 생긴다.",
  },
  {
    label: "남은 위험과 지정 수량 검토",
    summary: "지정 스왑 40 ÷ 차입 50 = 80%",
    loan: 50, designated: 40, outside: 40, ended: false, branch: "rebalance",
    note: "차입 50억 원의 80%인 40억 원만 스왑과 연결할 수 있다고 가정하자. 원래 스왑 80억 원의 현금흐름은 그대로고 나머지 40억 원은 지정 범위 밖에 남는다. 그 40억 원의 처리는 별도로 검토한다. 차입 감소만으로 회계상 재조정을 단정할 수 없고 상환한 부분의 중단 여부와 남은 관계의 효과 요건을 확인해야 한다.",
  },
  {
    label: "목적 종료 → 중단 판단",
    summary: "중단한 부분과 후속 처리 확인",
    loan: 50, designated: 80, outside: 0, ended: true, branch: "discontinue",
    note: "위험관리 목적 자체가 끝났거나 대상 거래가 더는 예상되지 않으면 재조정으로 기존 관계를 유지하지 않는다. 헤지회계 중단 문제를 따로 판단하고, 중단 시점과 누적 금액의 후속 회계 처리를 기록한다.",
  },
] as const;

const SCALE = 100;
const eok = (value: number) => `${value > 0 ? "+" : value < 0 ? "−" : ""}${Number(Math.abs(value).toFixed(2))}억`;

function QtyBar({ label, value, color, dashed = false, muted = false }: { label: string; value: number; color: string; dashed?: boolean; muted?: boolean }) {
  return (
    <div className={`grid grid-cols-[5.5rem_minmax(0,1fr)_3rem] items-center gap-2 text-xs sm:text-sm ${muted ? "opacity-40" : ""}`}>
      <span className="text-muted-foreground">{label}</span>
      <div className="h-4 min-w-0 rounded-sm bg-muted/40">
        <div
          className="h-full rounded-sm transition-[width] duration-300 motion-reduce:transition-none"
          style={{ width: `${(value / SCALE) * 100}%`, backgroundColor: dashed ? "transparent" : color, border: dashed && value > 0 ? `1px dashed ${color}` : undefined }}
        />
      </div>
      <span className="text-right font-mono">{value}억</span>
    </div>
  );
}

export default function RebalanceViz() {
  return (
    <SceneShell
      eyebrow="헤지비율 재조정"
      title="총차입금 대비 스왑이 160%가 되면 지정한 대상부터 확인한다"
      description="막대 길이는 금액(억 원)이고 가장 긴 칸이 100억 원이다. 아래 숫자는 기준금리가 1%포인트 오를 때의 연 이자 변화이며, 날짜·이자 계산 방식 차이를 뺀 단순 계산이다."
      ariaLabel="차입 100억과 스왑 80억에서 차입 50억으로 줄 때 160퍼센트, 재조정과 중단의 갈림"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const loanUp = scene.loan * SHOCK;
        const swapUp = (scene.designated + scene.outside) * SHOCK;
        const net = loanUp - swapUp;
        return (
          <div className="min-w-0 space-y-4">
            <div className="space-y-2">
              <QtyBar label="총차입금" value={scene.loan} color="#475569" />
              <QtyBar label={scene.outside > 0 ? "지정 스왑" : "스왑"} value={scene.designated} color="#2563eb" muted={scene.ended} />
              <QtyBar label="지정 밖 스왑" value={scene.outside} color="#d97706" dashed muted={scene.outside === 0} />
            </div>
            <div className="rounded-lg border border-border px-3 py-2 font-mono text-xs leading-6 sm:text-sm">
              <p className="text-muted-foreground">금리 +1%p일 때 연 이자 변화</p>
              <p>차입 이자 {eok(loanUp)} · 스왑 수취 {eok(swapUp)}{scene.outside > 0 ? ` (지정 ${eok(scene.designated * SHOCK)} + 밖 ${eok(scene.outside * SHOCK)})` : ""}</p>
              <p className={`font-bold ${net < 0 ? "text-amber-700 dark:text-amber-400" : ""}`}>
                회사 순부담 {eok(net)}{net < 0 ? " · 금리가 오르면 이익, 내리면 손실" : ""}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs leading-5">
              <div className={`rounded-lg border px-2 py-2 ${scene.branch === "rebalance" ? "border-primary bg-primary/5" : "border-dashed border-border text-muted-foreground"}`}>
                <span className="block font-bold">목적 유지 · 요건 검토</span>
                필요한 경우에만 재조정
              </div>
              <div className={`rounded-lg border px-2 py-2 ${scene.branch === "discontinue" ? "border-red-600 bg-red-600/5" : "border-dashed border-border text-muted-foreground"}`}>
                <span className="block font-bold">목적 종료 · 거래 예상 안 됨</span>
                헤지회계 중단 판단
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
