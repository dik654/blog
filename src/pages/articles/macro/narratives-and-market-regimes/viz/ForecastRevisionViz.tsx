import SceneShell from "./SceneShell";

/**
 * 본문 대응: #mechanism 셋째 문단.
 * 전망 유지 (150+1875)÷1.08=1875. 첫해만 105 (105+1875)÷1.08≈1833.33(−41.67). 영구 105 (105+1312.5)÷1.08=1312.5(−562.5).
 */
const SCENES = [
  { label: "처음 전망", summary: "(150 + 1875) ÷ 1.08 = 1875", cash: 150, rest: 1875, today: 1875, note: "처음 전망을 기준으로 삼는다. 1년 뒤 받을 현금 150과 그 이후의 가치 1875를 더해 8%로 할인한다." },
  { label: "첫해만 105로 낮을 때", summary: "(105 + 1875) ÷ 1.08 ≈ 1833.33", cash: 105, rest: 1875, today: 1833.33, note: "첫해에만 적게 남았다고 본다. 이후에 매년 150을 받을 수 있다면 첫해 이후의 가치는 여전히 1875다. 오늘 가치는 약 41.67 낮아진다." },
  { label: "앞으로도 매년 105로 바꿀 때", summary: "105 ÷ 0.08 = 1312.5", cash: 105, rest: 1312.5, today: 1312.5, note: "앞으로도 매년 105만 남는다고 보면 첫해 이후의 가치도 1312.5로 줄어든다. 오늘 가치는 처음보다 562.5 낮다. 첫해 실적은 같은 105여도 오늘 가치는 전망에 따라 1833.33과 1312.5로 갈린다." },
] as const;

const X0 = 12;
const SCALE = 336 / 2025;
const BLUE = "#2563eb";
const AMBER = "#d97706";
const GRAY = "#64748b";

export default function ForecastRevisionViz() {
  return (
    <SceneShell
      eyebrow="같은 105, 다른 판단"
      title="첫해만 줄어들 때와 그 뒤로도 계속 줄어들 때를 비교한다"
      description="위 띠에는 1년 뒤를 기준으로 그해 현금과 그 이후의 가치를 그렸다. 아래 띠는 8%로 할인한 오늘 가치다. 150은 전망이고 105는 관측했다고 가정한 결과다. 두 띠의 축척은 같다."
      ariaLabel="첫해 실적만 낮을 때와 영구 전망을 낮출 때의 오늘 가치 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const restW = scene.rest * SCALE;
        const cashW = scene.cash * SCALE;
        const todayW = scene.today * SCALE;
        const baseX = X0 + 1875 * SCALE;
        return (
          <svg viewBox="0 0 360 150" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            <text x={X0} y={14} fontSize={12} fontWeight={700} fill={GRAY}>1년 뒤</text>
            <text x={X0 + restW + cashW} y={14} textAnchor="end" fontSize={12} fontWeight={700} fill={AMBER}>그해 현금 {scene.cash}</text>
            <rect x={X0} y={20} width={restW} height={28} fill="#64748b" opacity={0.7} />
            <text x={X0 + 8} y={39} fontSize={12} fontWeight={700} fill="#ffffff">그 뒤 가치 {scene.rest}</text>
            <rect x={X0 + restW} y={20} width={cashW} height={28} fill={AMBER} />
            <text x={X0} y={82} fontSize={12} fontWeight={700} fill={GRAY}>오늘 가치 (÷ 1.08)</text>
            <rect x={X0} y={88} width={todayW} height={28} fill={BLUE} opacity={0.8} />
            <text x={X0 + 8} y={107} fontSize={12} fontWeight={700} fill="#ffffff">{scene.today}</text>
            <line x1={baseX} x2={baseX} y1={78} y2={126} stroke={GRAY} strokeWidth={1} strokeDasharray="3 3" />
            <text x={baseX} y={140} textAnchor="end" fontSize={11} fill={GRAY}>점선: 처음 전망의 1875</text>
          </svg>
        );
      }}
    />
  );
}
