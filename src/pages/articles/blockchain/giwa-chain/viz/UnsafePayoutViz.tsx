import SceneShell from "./SceneShell";

/**
 * 본문 대응: #application-boundary 반례 — unsafe deposit T를 보고 다른 지급망에서 출금해 준 뒤
 * L1 reorg로 T가 사라졌다고 가정한다. GIWA 잔액는 되돌아가도 외부 지급은 자동으로 돌아오지 않는다.
 * 금액은 본문에 없어 그리지 않는다.
 */
const SCENES = [
  { label: "T가 unsafe에서 보인다", summary: "반례(가정) · 입금 T는 unsafe", tx: "보임 · unsafe", balance: "입금 반영", external: "아직 없음", externalState: "none", note: "화면을 보여 주는 것처럼 되돌릴 수 있는 일에는 이 기록을 써도 된다. 그 뒤 앱이 무엇을 하는지 살펴보자." },
  { label: "앱이 바로 지급한다", summary: "외부 효과 실행", tx: "보임 · unsafe", balance: "입금 반영", external: "다른 지급망에서 출금", externalState: "paid", note: "앱이 unsafe 상태의 입금 T를 보고 바로 다른 지급망으로 돈을 보냈다. 이제 GIWA 밖에 결과가 남는다." },
  { label: "L1 갈래 변경으로 T가 사라진다", summary: "(가정) · 한쪽만 되돌아감", tx: "사라짐", balance: "되돌아감", external: "그대로 나가 있음", externalState: "stuck", note: "GIWA 안에서 잔액이 원상태로 돌아가도 이미 밖으로 지급한 돈은 자동으로 돌아오지 않는다." },
  { label: "그래서 필요한 장치", summary: "확인 기준 · 처리 ID · 보상 절차", tx: "보임 · unsafe", balance: "입금 반영", external: "지급 보류", externalState: "held", note: "앱에서 safe나 finalized를 요구하면 T가 unsafe인 동안 지급을 보류한다. 처리 식별자로 중복 지급을 막을 수 있지만 이미 나간 지급에는 별도 보상 절차가 필요하다." },
] as const;

const EXTERNAL_STYLE = {
  none: "border-border/60 text-muted-foreground",
  paid: "border-amber-600 font-bold text-amber-700 dark:text-amber-400",
  stuck: "border-red-600 font-bold text-red-700 dark:text-red-400",
  held: "border-primary font-bold text-primary",
} as const;

function Cell({ title, value, className }: { title: string; value: string; className: string }) {
  return (
    <div className={`min-w-0 rounded border bg-background p-2 ${className}`}>
      <span className="block text-xs font-normal text-muted-foreground">{title}</span>
      <span className="mt-1 block break-keep text-sm">{value}</span>
    </div>
  );
}

export default function UnsafePayoutViz() {
  return (
    <SceneShell
      eyebrow="반례 · 되돌아가지 않는 쪽"
      title="GIWA 안은 되돌아가도 밖으로 나간 지급은 자동으로 돌아오지 않는다"
      description="세로줄 왼쪽은 GIWA 안, 오른쪽은 GIWA 밖이다. 체인 밖에 남는 처리 결과에 붙인 식별자를 effect ID라고 한다."
      ariaLabel="unsafe 입금을 보고 외부 지급한 뒤 reorg가 일어날 때 GIWA 안과 밖의 상태"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto_minmax(0,1.1fr)] items-stretch gap-1.5 sm:gap-2">
            <Cell title="거래 T" value={scene.tx} className={scene.externalState === "stuck" ? "border-red-600" : "border-border/70"} />
            <Cell title="GIWA 잔액" value={scene.balance} className="border-border/70" />
            <span aria-hidden="true" className="self-center text-muted-foreground">|</span>
            <Cell title="외부 지급" value={scene.external} className={EXTERNAL_STYLE[scene.externalState]} />
          </div>
        );
      }}
    />
  );
}
