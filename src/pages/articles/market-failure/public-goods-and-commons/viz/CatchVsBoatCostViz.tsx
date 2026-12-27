import SceneShell from "./SceneShell";

/**
 * 본문 대응: #congestion — 남던 16이 어디로 갔는가. 건진 값 T(B) = B(12 − B)와 배 값 4B의 간격이 남는 몫이다.
 * 4척 32−16=16, 5척 35−20=15, 6척 36−24=12, 8척 32−32=0.
 */
const COST = 4;
const catchAt = (boats: number) => boats * (12 - boats);
const costAt = (boats: number) => COST * boats;

const W = 360;
const H = 226;
const LEFT = 30;
const RIGHT = 16;
const TOP = 14;
const BASE = 196;
const Y_MAX = 40;
const x = (boats: number) => LEFT + (boats / 8) * (W - LEFT - RIGHT);
const y = (value: number) => BASE - (value / Y_MAX) * (BASE - TOP);
const BOATS = [0, 1, 2, 3, 4, 5, 6, 7, 8];

const BLUE = "#2563eb";
const AMBER = "#d97706";
const GREEN = "#16a34a";
const SLATE = "#94a3b8";
const LABEL = "#64748b";
const BEST = 4;

const SCENES = [
  { label: "네 척", boats: 4, summary: "32 − 16 = 16", note: "한 척이 8을 건진다. 네 척이 32를 건지고 배에 16을 쓴다. 두 선의 간격인 순이득은 여기서 16으로 가장 크다." },
  { label: "다섯 척", boats: 5, summary: "35 − 20 = 15", note: "잡은 가치는 3 늘지만 배 비용이 4 늘어 간격이 15로 좁아진다. 다섯째 배는 7을 건지고 4를 써서 자기 몫이 3이니 들어온다." },
  { label: "여섯 척", boats: 6, summary: "36 − 24 = 12", note: "한 척이 6을 건져 전체 어획 가치는 36으로 가장 크다. 배 비용을 빼면 12라서 네 척의 16보다 적다." },
  { label: "여덟 척", boats: 8, summary: "32 − 32 = 0", note: "네 척일 때와 똑같이 32를 건진다. 배 비용은 16에서 32로 두 배가 되어 간격이 0이 된다. 잡은 양은 같은데 배에 더 쓴 만큼 이득을 잃었다." },
] as const;

const line = (pick: (boats: number) => number) => BOATS.map((boats) => `${x(boats)},${y(pick(boats))}`).join(" ");

function Stat({ name, value, color }: { name: string; value: number; color: string }) {
  return (
    <div className="rounded-lg border border-border bg-background px-2 py-1.5 text-center">
      <span className="block text-xs text-muted-foreground">{name}</span>
      <span className="block font-mono text-base font-bold" style={{ color }}>{value}</span>
    </div>
  );
}

export default function CatchVsBoatCostViz() {
  return (
    <SceneShell
      eyebrow="사라진 16"
      title="같은 양을 잡는데도 배 비용이 두 배가 되면"
      description="가로축은 배의 수다. 위쪽 곡선은 잡은 물고기의 전체 가치, 아래쪽 직선은 배에 쓴 비용의 합이다. 두 선의 간격을 읽으면 순이득을 알 수 있다."
      note="본문처럼 한 척이 12에서 배의 수를 뺀 만큼 건지고 한 척에 4가 든다고 가정했다."
      ariaLabel="배의 수에 따른 호수 전체의 건진 값과 배 값 합계, 그 간격"
      scenes={SCENES}
      render={(scene) => {
        const item = SCENES[scene];
        const boats = item.boats;
        const caught = catchAt(boats);
        const spent = costAt(boats);
        const net = caught - spent;
        return (
          <div key={scene} className="min-w-0">
            <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${item.label}: ${item.summary}`}>
              {[0, 16, 32].map((tick) => (
                <g key={tick}>
                  <line x1={LEFT} x2={W - RIGHT} y1={y(tick)} y2={y(tick)} stroke={SLATE} strokeWidth={1} strokeOpacity={tick === 0 ? 1 : 0.35} />
                  <text x={LEFT - 6} y={y(tick) + 4} textAnchor="end" fontSize={12} fill={LABEL}>{tick}</text>
                </g>
              ))}
              {BOATS.slice(1).map((value) => (
                <text key={value} x={x(value)} y={BASE + 15} textAnchor="middle" fontSize={12} fontWeight={value === boats ? 700 : 400} fill={value === boats ? BLUE : LABEL}>{value}</text>
              ))}
              <text x={W - RIGHT} y={BASE + 28} textAnchor="end" fontSize={12} fill={LABEL}>배의 수(척)</text>

              <polyline points={line(catchAt)} fill="none" stroke={BLUE} strokeWidth={1.25} />
              <polyline points={line(costAt)} fill="none" stroke={AMBER} strokeWidth={1.25} />
              <text x={x(0.25)} y={y(37)} fontSize={12} fontWeight={700} fill={BLUE}>건진 값</text>
              <text x={x(5.1)} y={y(12)} fontSize={12} fontWeight={700} fill={AMBER}>배 값의 합</text>

              {boats !== BEST && (
                <g>
                  <line x1={x(BEST)} x2={x(BEST)} y1={y(catchAt(BEST))} y2={y(costAt(BEST))} stroke={SLATE} strokeWidth={1} strokeDasharray="3 3" />
                  <text x={x(BEST) - 4} y={y(24) + 4} textAnchor="end" fontSize={12} fill={LABEL}>16</text>
                </g>
              )}
              {net > 0 && (
                <g>
                  <line x1={x(boats)} x2={x(boats)} y1={y(caught)} y2={y(spent)} stroke={GREEN} strokeWidth={1.25} />
                  <text x={x(boats) + 5} y={y((caught + spent) / 2) + 4} fontSize={12} fontWeight={700} fill={GREEN}>{net}</text>
                </g>
              )}
              <circle cx={x(boats)} cy={y(caught)} r={3.5} fill={BLUE} />
              <circle cx={x(boats)} cy={y(spent)} r={3.5} fill={net === 0 ? BLUE : AMBER} />
            </svg>
            <div className="mt-2 grid grid-cols-3 gap-2">
              <Stat name="건진 값" value={caught} color={BLUE} />
              <Stat name="배 값의 합" value={spent} color={AMBER} />
              <Stat name="남는 것" value={net} color={GREEN} />
            </div>
          </div>
        );
      }}
    />
  );
}
