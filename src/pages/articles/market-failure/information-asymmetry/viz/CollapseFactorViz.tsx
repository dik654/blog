import PlotAxes from "./PlotAxes";
import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: #unravelling — 배수와 바닥이 무너지는 정도를 정한다.
 * 평균 2, 3, 4, 5, 6, 7에 배수를 곱한다. k=1.2: 2.4, 3.6, … k=2: 4, 6, … 14(값 12보다 큼).
 * 바닥 0의 연속형: 평균이 P의 절반 근처, 1.5배면 0.75P 근처라 어디서도 P에 못 미친다.
 */
const SELL: readonly number[] = [2, 4, 6, 8, 10, 12];
const meanAt = (price: number) => {
  const out = SELL.filter((value) => value <= price);
  return out.reduce<number>((sum, value) => sum + value, 0) / out.length;
};

const PRICE = "#475569";
const AVG = "#2563eb";
const OK = "#059669";
const WARN = "#dc2626";
const TEXT = "#64748b";

const LEFT = 30;
const RIGHT = 350;
const TOP = 66;
const BOTTOM = 212;
const sx = (value: number) => LEFT + (value / 12) * (RIGHT - LEFT - 8);
const sy = (value: number) => BOTTOM - (value / 15) * (BOTTOM - TOP);

const CASES: readonly { k: number; traded: number }[] = [
  { k: 1.5, traded: 3 },
  { k: 1.2, traded: 1 },
  { k: 2, traded: 6 },
  { k: 1.5, traded: 0 },
];
const SCENES: readonly ShellScene[] = [
  { label: "1.5배 · 바닥 2", summary: "값 6까지 · 세 대", note: "앞에서 계산한 경우다. 가격 6에서 두 선이 만나고 그 뒤에는 평균 가치가 가격에 못 미친다." },
  { label: "1.2배 · 바닥 2", summary: "값 2까지 · 한 대", note: "4를 부르면 두 대의 평균 3을 1.2배 해도 3.6이라 4에 못 미친다. 가장 싼 한 대만 거래된다. 배수가 1에 가까우면 거래에서 얻을 이득도 작으므로 얼마를 잃는지도 함께 보자." },
  { label: "2배 · 바닥 2", summary: "값 12까지 · 여섯 대", note: "12를 부르면 여섯 대의 판매자 평가액이 평균 7이다. 두 배인 14가 12를 넘는다. 차를 구별할 수 없어도 거래가 하나도 사라지지 않는다." },
  { label: "1.5배 · 바닥 0", summary: "어떤 값에도 거래 없음", note: "논문의 연속형 예처럼 가장 낮은 가치가 0까지 이어지면 평균이 P의 절반 근처라 1.5배 해도 P에 못 미친다. 이때 거래가 모두 사라진다. 가장 낮은 가치가 얼마인지에 따라 결과가 다르다." },
];

export default function CollapseFactorViz() {
  return (
    <SceneShell
      eyebrow="얼마나 무너지는가"
      title="배수와 가장 낮은 가치를 바꾸면 두 선이 만나는 곳도 달라진다"
      description="배수는 구매자가 판매자 평가액의 몇 배로 가치를 매기는지, 바닥은 판매자가 보는 가장 낮은 가치를 뜻한다. 네 그림의 가로축과 세로축은 같다. 점은 차가 한 대 더 나오는 가격이다. 선은 그 점들을 잇는다. 평균 가치가 가격 이상이면 점을 채우고 미치지 못하면 비워 뒀다."
      ariaLabel="배수 1.5, 1.2, 2와 바닥 0에서 부른 값과 평균 값어치 비교"
      scenes={SCENES}
      render={(active) => {
        const item = CASES[active];
        const continuous = active === 3;
        return (
          <svg viewBox="0 0 360 244" className="mx-auto h-auto w-full max-w-[460px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <PlotAxes
              left={LEFT}
              right={RIGHT}
              top={TOP}
              bottom={BOTTOM}
              sx={sx}
              sy={sy}
              xTicks={[0, ...SELL].map((value) => ({ value, label: String(value) }))}
              yTicks={[0, 5, 10, 15].map((value) => ({ value, label: String(value) }))}
              xLabel="부른 값"
              legendY={14}
              legend={[
                { label: "부른 값", color: PRICE },
                { label: continuous ? "평균 × 1.5 (연속형, P의 0.75배 근처)" : `나온 차들의 평균 × ${item.k}`, color: AVG, dash: "5 3" },
              ]}
            />
            <line x1={sx(0)} x2={sx(12)} y1={sy(0)} y2={sy(12)} stroke={PRICE} strokeWidth={1.25} />
            {continuous ? (
              <line x1={sx(0)} x2={sx(12)} y1={sy(0)} y2={sy(9)} stroke={AVG} strokeWidth={1.25} strokeDasharray="5 3" />
            ) : (
              <>
                <polyline points={SELL.map((value) => `${sx(value)},${sy(item.k * meanAt(value))}`).join(" ")} fill="none" stroke={AVG} strokeWidth={1.25} strokeDasharray="5 3" />
                {SELL.map((value) => {
                  const ok = item.k * meanAt(value) >= value;
                  return <circle key={value} cx={sx(value)} cy={sy(item.k * meanAt(value))} r={3} fill={ok ? AVG : "#ffffff"} stroke={AVG} strokeWidth={1} />;
                })}
                {item.traded < 6 && (
                  <line x1={sx(SELL[item.traded - 1])} x2={sx(SELL[item.traded - 1])} y1={TOP} y2={BOTTOM} stroke={OK} strokeWidth={1} strokeDasharray="2 3" />
                )}
              </>
            )}
            <text x={RIGHT} y={14} textAnchor="end" fontSize={11} fontWeight={800} fill={item.traded === 0 ? WARN : item.traded === 6 ? OK : TEXT}>
              {continuous ? "거래 0" : `${item.traded}대 / 6대`}
            </text>
          </svg>
        );
      }}
    />
  );
}
