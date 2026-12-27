import SceneShell from "./SceneShell";

/**
 * 본문 대응: #not-a-cause 의 절차 마지막 줄 — 손 바뀜 배수 = 값 배수 × 물량 배수 ÷ 돈 배수.
 * 세 나라(가정) 모두 값 ×2, 물량 ×1 로 셌고 가진 돈만 ×2·×1·×4 로 다르다.
 * 역산한 손 바뀜은 1·2·0.5 이고, 어느 경우든 돈 × 손 바뀜 = 값 × 물량 = 2 로 식이 맞는다.
 */
const CASES = [
  { name: "가 나라", money: 2 },
  { name: "나 나라", money: 1 },
  { name: "다 나라", money: 4 },
] as const;
const PRICE = 2;
const QTY = 1;

const SCENES = [
  {
    label: "세 수를 재고 나머지 하나를 역산한다",
    summary: "2 × 1 ÷ 2 = 손 바뀜 ×1",
    note: "가 나라에서는 물가 ×2, 물량 ×1, 돈의 양 ×2를 관측했다고 하자(가정). 횟수는 직접 세지 않고 물가 배수 × 물량 배수 ÷ 돈 배수로 구한다. 그러면 돈 × 횟수 = 2, 물가 × 물량 = 2로 등식이 맞는다.",
  },
  {
    label: "돈이 그대로여도 맞는다",
    summary: "2 × 1 ÷ 1 = 손 바뀜 ×2",
    note: "나 나라에서는 돈의 양이 그대로였다(가정). 역산한 횟수의 배수가 2로 바뀌어 이번에도 등식이 맞는다.",
  },
  {
    label: "돈이 네 배여도 맞는다",
    summary: "2 × 1 ÷ 4 = 손 바뀜 ×0.5",
    note: "다 나라에서는 돈이 네 배였다(가정). 횟수의 배수는 0.5가 나오고 등식은 또 맞는다.",
  },
  {
    label: "등식이 맞아도 어느 경우인지 모른다",
    summary: "세 나라 모두 2 = 2",
    note: "세 나라의 사정이 다른데도 모두 등식이 맞는다. 횟수를 독립적으로 관찰하지 않고 식으로 거꾸로 구했기 때문이다. 정의상 늘 맞는 식만으로는 어느 경우도 반증할 수 없다.",
  },
] as const;

const fmt = (n: number) => `×${Number(n.toFixed(2))}`;

export default function ResidualVelocityViz() {
  return (
    <SceneShell
      eyebrow="역산한 자리"
      title="횟수를 역산하면 세 경우 모두 등식이 맞는다"
      description="세 나라의 숫자는 그림을 위한 가정이다. 실선 칸은 관측한 배수, 점선 칸은 나머지 세 수에서 역산한 배수다. 맨 아래 줄은 돈 × 횟수와 물가 × 물량이다."
      ariaLabel="세 나라에서 손 바뀜을 역산하면 교환방정식이 늘 맞는 모습"
      scenes={SCENES}
      render={(active) => {
        const shown = (i: number) => (active === 3 ? true : i === active);
        const rowLabel = "flex items-center text-xs font-bold text-muted-foreground sm:text-sm";
        const cell = (on: boolean, dashed = false) =>
          `flex min-h-8 items-center justify-center rounded-md border px-1 text-center font-mono text-xs sm:text-sm ${
            dashed ? "border-dashed" : ""
          } ${on ? "border-primary/60 bg-primary/5 font-bold text-foreground" : "border-border text-muted-foreground/50"}`;
        return (
          <div className="grid grid-cols-[4.75rem_repeat(3,minmax(0,1fr))] gap-1.5 sm:grid-cols-[6rem_repeat(3,minmax(0,1fr))] sm:gap-2">
            <div />
            {CASES.map((c, i) => (
              <div key={c.name} className={`text-center text-xs font-bold sm:text-sm ${shown(i) ? "text-foreground" : "text-muted-foreground/50"}`}>
                {c.name}
              </div>
            ))}
            <div className={rowLabel}>값</div>
            {CASES.map((c, i) => (
              <div key={`p-${c.name}`} className={cell(shown(i))}>{shown(i) ? fmt(PRICE) : "—"}</div>
            ))}
            <div className={rowLabel}>물량</div>
            {CASES.map((c, i) => (
              <div key={`q-${c.name}`} className={cell(shown(i))}>{shown(i) ? fmt(QTY) : "—"}</div>
            ))}
            <div className={rowLabel}>가진 돈</div>
            {CASES.map((c, i) => (
              <div key={`m-${c.name}`} className={cell(shown(i))}>{shown(i) ? fmt(c.money) : "—"}</div>
            ))}
            <div className={rowLabel}>손 바뀜 (역산)</div>
            {CASES.map((c, i) => (
              <div key={`v-${c.name}`} className={cell(shown(i), true)}>{shown(i) ? fmt((PRICE * QTY) / c.money) : "—"}</div>
            ))}
            <div className={`${rowLabel} border-t border-border pt-2`}>양쪽 곱</div>
            {CASES.map((c, i) => (
              <div key={`eq-${c.name}`} className={`border-t border-border pt-2 ${shown(i) ? "" : "opacity-40"}`}>
                <div className={cell(shown(i))}>
                  {shown(i) ? `${Number((c.money * ((PRICE * QTY) / c.money)).toFixed(2))} = ${PRICE * QTY}` : "—"}
                </div>
              </div>
            ))}
          </div>
        );
      }}
    />
  );
}
