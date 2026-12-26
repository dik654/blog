import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: #case — 자료 여덟 칸의 비중.
 * 같은 비중: 칸마다 1/8 → 오차 20/8=2.5, 변화율 32/8=4 → 3−0.4=2.6.
 * 묶음 평균을 반씩: 앞 두 칸 1/4씩, 뒤 여섯 칸 1/12씩 → 오차 (1+3)/2=2, 변화율 (2+14/3)/2=10/3 → 3−1/3≈2.666667.
 */
const SCENES: readonly ShellScene[] = [
  { label: "여덟 자료를 같은 비중으로", summary: "오차 20 ÷ 8 = 2.5", note: "칸 너비는 자료 하나에 주는 비중이다. 여덟 칸의 폭을 같게 맞추면 앞 묶음이 1/4, 뒤 묶음이 3/4를 차지한다." },
  { label: "묶음 평균을 다시 반씩", summary: "오차 (1 + 3) ÷ 2 = 2", note: "묶음별 평균 1과 3을 반씩 섞으면 앞의 두 칸이 전체 비중의 절반을 차지한다. 뒤의 여섯 칸이 나머지 절반을 나눠 가지니 짧은 묶음의 비중이 커진 셈이다." },
  { label: "갱신한 값 비교", summary: "2.6 ≠ 약 2.666667", note: "같은 3에서 출발해 변화율의 0.1배를 빼도 어디에 도착하는지는 자료마다 준 비중에 달렸다. 합계는 계산을 설명하려고 가정한 값이다." },
];

const EQUAL = [1 / 8, 1 / 8, 1 / 8, 1 / 8, 1 / 8, 1 / 8, 1 / 8, 1 / 8];
const HALF = [1 / 4, 1 / 4, 1 / 12, 1 / 12, 1 / 12, 1 / 12, 1 / 12, 1 / 12];
const FIRST = "#d97706";
const SECOND = "#2563eb";

function Cells({ weights, firstLabel, secondLabel }: { weights: readonly number[]; firstLabel: string; secondLabel: string }) {
  return (
    <div className="min-w-0">
      <div className="flex h-9 w-full gap-px">
        {weights.map((weight, index) => (
          <div key={index} className="h-full rounded-sm" style={{ width: `${weight * 100}%`, backgroundColor: index < 2 ? FIRST : SECOND, opacity: 0.8 }} />
        ))}
      </div>
      <div className="mt-1 flex w-full text-xs font-semibold">
        <span className="min-w-0 text-amber-700 dark:text-amber-400" style={{ width: `${(weights[0] + weights[1]) * 100}%` }}>
          {firstLabel}
        </span>
        <span className="min-w-0 text-blue-700 dark:text-blue-400">{secondLabel}</span>
      </div>
    </div>
  );
}

function Calc({ name, line, strong }: { name: string; line: string; strong?: boolean }) {
  return (
    <div className={`rounded-lg border px-3 py-2 ${strong ? "border-primary bg-primary/5" : "border-border bg-background"}`}>
      <p className="text-xs text-muted-foreground">{name}</p>
      <p className="font-mono text-sm font-bold">{line}</p>
    </div>
  );
}

export default function WeightShareViz() {
  return (
    <SceneShell
      eyebrow="여덟 자료의 비중"
      title="똑같은 여덟 자료도 평균을 내는 방식에 따라 비중이 달라진다"
      description="주황 두 칸은 첫 묶음, 파란 여섯 칸은 둘째 묶음이다. 폭은 자료의 비중을 나타내며 자료의 값과는 무관하다. 오차 합은 각각 2와 18, 변화율 합은 4와 28이다 (가정)."
      ariaLabel="두 묶음을 평균하는 방식에 따른 자료 여덟 개의 비중과 결과"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0 space-y-4">
          <Cells weights={active === 0 ? EQUAL : HALF} firstLabel={active === 0 ? "1/4" : "1/2"} secondLabel={active === 0 ? "3/4" : "1/2"} />
          {active === 2 ? (
            <div className="grid gap-2 sm:grid-cols-2">
              <Calc name="같은 비중 (평균 변화율 4)" line="3 − 0.1 × 4 = 2.6" strong />
              <Calc name="반씩 (평균 변화율 10/3)" line="3 − 0.1 × 10/3 ≈ 2.666667" />
            </div>
          ) : (
            <div className="grid gap-2 sm:grid-cols-2">
              <Calc name={active === 0 ? "합을 자료 수로" : "첫 묶음 평균"} line={active === 0 ? "(2 + 18) ÷ 8" : "2 ÷ 2 = 1"} />
              <Calc name={active === 0 ? "오차 평균" : "둘째 묶음 평균"} line={active === 0 ? "2.5" : "18 ÷ 6 = 3"} strong={active === 0} />
            </div>
          )}
        </div>
      )}
    />
  );
}
