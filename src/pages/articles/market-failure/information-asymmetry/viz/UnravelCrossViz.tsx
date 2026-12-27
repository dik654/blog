import PlotAxes from "./PlotAxes";
import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: #unravelling — 부른 값 P와 나온 차들의 평균(산 쪽 값) 두 선이 값 6에서 만난다.
 * 평균 3, 4.5, 6, 7.5, 9, 10.5 / 값 2, 4, 6, 8, 10, 12. 사라지는 몫 4 + 5 + 6 = 15.
 */
const SELL: readonly number[] = [2, 4, 6, 8, 10, 12];
const K = 1.5;
const avgAt = (price: number) => {
  const out = SELL.filter((value) => value <= price);
  return (K * out.reduce<number>((sum, value) => sum + value, 0)) / out.length;
};

const PRICE = "#475569";
const AVG = "#2563eb";
const OK = "#059669";
const WARN = "#dc2626";
const QUIET = "#94a3b8";
const TEXT = "#64748b";

const LEFT = 30;
const RIGHT = 350;
const TOP = 96;
const BOTTOM = 206;
const sx = (value: number) => LEFT + ((value - 2) / 10) * (RIGHT - LEFT - 12) + 6;
const sy = (value: number) => BOTTOM - (value / 13) * (BOTTOM - TOP);
const slotX = (index: number) => 10 + index * 58;

const SCENE_PRICE: readonly number[] = [2, 6, 8, 12, 6];
const SCENES: readonly ShellScene[] = [
  { label: "값 2를 부르면", summary: "1대 · 3 ≥ 2 → 낸다", note: "자기 차를 2로 평가한 첫째 주인만 판다. 구매자가 보는 가치는 3이다. 3이 2보다 크니 구매자도 산다." },
  { label: "값 6을 부르면", summary: "3대 · 6 = 6 → 아슬아슬", note: "세 대가 나오고 구매자가 보는 평균 가치는 (3 + 6 + 9) ÷ 3 = 6이다. 내는 돈과 받는 가치가 같다." },
  { label: "값 8을 부르면", summary: "4대 · 7.5 < 8 → 안 낸다", note: "넷째 차가 들어와도 앞의 세 대는 남는다. 가격은 2 올랐는데 평균은 1.5만 올라 8을 내고 7.5를 받는 셈이다." },
  { label: "가격을 더 올리면 차이가 벌어진다", summary: "10 vs 9 · 12 vs 10.5", note: "10을 부르면 평균이 9, 12를 부르면 10.5다. 차이가 0.5, 1, 1.5로 커지니 가격을 올려도 맞지 않는다." },
  { label: "가격은 6에서 멈춘다", summary: "사라진 몫 4 + 5 + 6 = 15", note: "세 대만 거래된다. 나오지 않은 세 대도 구매자는 12, 15, 18로, 판매자는 8, 10, 12로 평가한다. 모두 거래하면 이득일 차들이다." },
];

export default function UnravelCrossViz() {
  return (
    <SceneShell
      eyebrow="값이 멈추는 자리"
      title="값이 평균보다 빨리 오르면 두 선은 어디서 만나는가"
      description="실선 칸은 그 가격에 나오는 차다. 점은 평균 가치가 가격 이상이면 채우고 모자라면 비워 뒀다. 여섯 대로 줄인 예다. 구매자는 전혀 구별하지 못하고 판매자는 자기 차를 정확히 안다고 본다."
      ariaLabel="부른 값과 나온 차 평균의 산 쪽 값을 비교해 값 6에서 멈추는 과정"
      scenes={SCENES}
      render={(active) => {
        const price = SCENE_PRICE[active];
        const avg = avgAt(price);
        const holds = avg >= price;
        const stop = active === 4;
        return (
          <svg viewBox="0 0 360 238" className="mx-auto h-auto w-full max-w-[460px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={10} y={11} fontSize={10.5} fontWeight={700} fill={TEXT}>판 쪽 값 → 산 쪽 값</text>
            {SELL.map((value, index) => {
              const out = value <= price;
              const color = out ? OK : QUIET;
              return (
                <g key={value}>
                  <rect x={slotX(index)} y={18} width={52} height={26} rx={6} fill={out ? `${OK}14` : "none"} stroke={color} strokeWidth={1} strokeDasharray={out ? undefined : "4 3"} />
                  <text x={slotX(index) + 26} y={35} textAnchor="middle" fontSize={11} fontWeight={700} fill={out ? OK : TEXT}>{value} → {value * K}</text>
                  {stop && !out && (
                    <text x={slotX(index) + 26} y={58} textAnchor="middle" fontSize={11} fontWeight={700} fill={WARN}>+{value * K - value} 사라짐</text>
                  )}
                </g>
              );
            })}
            <PlotAxes
              left={LEFT}
              right={RIGHT}
              top={TOP}
              bottom={BOTTOM}
              sx={sx}
              sy={sy}
              xTicks={SELL.map((value) => ({ value, label: String(value) }))}
              yTicks={[0, 6, 12].map((value) => ({ value, label: String(value) }))}
              xLabel="부른 값"
              legendY={74}
              legend={[
                { label: "부른 값 (산 쪽이 내는 돈)", color: PRICE },
                { label: "나온 차들의 평균 (산 쪽이 받는 값어치)", color: AVG, dash: "5 3" },
              ]}
            />
            <line x1={sx(2)} x2={sx(12)} y1={sy(2)} y2={sy(12)} stroke={PRICE} strokeWidth={1.25} />
            <line x1={sx(2)} x2={sx(12)} y1={sy(avgAt(2))} y2={sy(avgAt(12))} stroke={AVG} strokeWidth={1.25} strokeDasharray="5 3" />
            {SELL.map((value) => {
              const ok = avgAt(value) >= value;
              return (
                <circle key={value} cx={sx(value)} cy={sy(avgAt(value))} r={2.75} fill={ok ? AVG : "#ffffff"} stroke={AVG} strokeWidth={1} />
              );
            })}
            <line x1={sx(price)} x2={sx(price)} y1={TOP} y2={BOTTOM} stroke={stop ? OK : holds ? OK : WARN} strokeWidth={1} strokeDasharray="2 3" />
            <circle cx={sx(price)} cy={sy(price)} r={3.5} fill={PRICE} />
            <circle cx={sx(price)} cy={sy(avg)} r={3.5} fill={holds ? AVG : "#ffffff"} stroke={AVG} strokeWidth={1.25} />
          </svg>
        );
      }}
    />
  );
}
