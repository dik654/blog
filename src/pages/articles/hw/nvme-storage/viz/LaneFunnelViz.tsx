import SceneShell from "./SceneShell";

/**
 * 본문 대응: #path-budget — "4개 x4 drive가 x8 uplink를 공유하면 합계는 uplink를 넘지 못합니다."
 * lane 수만으로 비교(같은 세대·표기대로 협상됐다고 가정). 수요 4 / 8 / 16 lane, uplink 8 lane.
 */
type Scene = { label: string; summary: string; note: string; active: number };

const SCENES: readonly Scene[] = [
  { label: "장치 하나에서 읽는다", summary: "필요한 4레인 ≤ 상위 8레인", active: 1, note: "x4 장치 하나의 전송량은 x8 상위 통로가 감당할 수 있다. 장치나 앞 구간의 한계에 먼저 닿는다." },
  { label: "두 장치에서 함께 읽는다", summary: "필요한 8레인 = 상위 8레인", active: 2, note: "두 장치가 각각 4레인을 모두 쓰면 합계가 상위 통로의 8레인과 같아진다." },
  { label: "네 장치에서 함께 읽는다", summary: "필요한 16레인 > 상위 8레인", active: 4, note: "16레인 분량을 요구해도 합계는 8레인 분량을 넘지 못한다. 균등하게 나누면 장치당 평균 2레인 분량이다. 이 상한으로 작은 임의 입출력의 지연 시간 중 99백분위수를 예측할 수는 없다." },
];

const W = 360;
const H = 200;
const DRIVE_X = 8;
const DRIVE_W = 62;
const DRIVE_H = 34;
const SW_X = 178;
const SW_W = 56;
const ROOT_X = 296;
const ROOT_W = 56;
const MID_Y = 100;
const driveY = (i: number) => 14 + i * 46;

export default function LaneFunnelViz() {
  return (
    <SceneShell
      eyebrow="공유 구간"
      title="x4 장치 네 개가 공유하는 x8 통로에서 전송량이 제한된다"
      description="레인은 PCIe의 송신과 수신을 맡는 선로 한 쌍이다. 선 하나가 레인 하나이고 x4는 네 레인을 뜻한다. 같은 세대의 모든 구간이 표시한 폭으로 연결됐다고 가정해 레인 수를 비교한다. 실제 한계는 구간별로 측정한다."
      ariaLabel="x4 drive 1개, 2개, 4개가 x8 switch uplink를 공유할 때 수요 lane과 uplink 폭 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const demand = scene.active * 4;
        const used = Math.min(demand, 8);
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            {[0, 1, 2, 3].map((d) => {
              const on = d < scene.active;
              const y = driveY(d);
              return (
                <g key={d}>
                  <rect x={DRIVE_X} y={y} width={DRIVE_W} height={DRIVE_H} rx={6} fill={on ? "#eff6ff" : "#ffffff"} stroke={on ? "#2563eb" : "#cbd5e1"} strokeWidth={1} />
                  <text x={DRIVE_X + DRIVE_W / 2} y={y + 15} textAnchor="middle" fontSize={11} fontWeight={700} fill={on ? "#1e3a8a" : "#94a3b8"}>{`장치 ${d + 1}`}</text>
                  <text x={DRIVE_X + DRIVE_W / 2} y={y + 28} textAnchor="middle" fontSize={9} fill={on ? "#1e40af" : "#94a3b8"}>x4</text>
                  {[0, 1, 2, 3].map((l) => {
                    const y1 = y + 8 + l * 6;
                    const y2 = MID_Y - 34 + (d * 4 + l) * 4.25;
                    return <line key={l} x1={DRIVE_X + DRIVE_W} y1={y1} x2={SW_X} y2={y2} stroke={on ? "#2563eb" : "#e2e8f0"} strokeWidth={1} />;
                  })}
                </g>
              );
            })}
            <rect x={SW_X} y={MID_Y - 40} width={SW_W} height={80} rx={6} fill="#ffffff" stroke="#64748b" strokeWidth={1} />
            <text x={SW_X + SW_W / 2} y={MID_Y - 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#334155">공유</text>
            <text x={SW_X + SW_W / 2} y={MID_Y + 10} textAnchor="middle" fontSize={11} fontWeight={700} fill="#334155">스위치</text>
            {Array.from({ length: 8 }, (_, l) => {
              const y = MID_Y - 21 + l * 6;
              const on = l < used;
              return <line key={l} x1={SW_X + SW_W} y1={y} x2={ROOT_X} y2={y} stroke={on ? (demand > 8 ? "#d97706" : "#2563eb") : "#cbd5e1"} strokeWidth={on ? 1.25 : 1} strokeDasharray={on ? undefined : "2 2"} />;
            })}
            <text x={(SW_X + SW_W + ROOT_X) / 2} y={MID_Y - 30} textAnchor="middle" fontSize={10} fontWeight={700} fill="#475569">상위 x8</text>
            <text x={(SW_X + SW_W + ROOT_X) / 2} y={MID_Y + 40} textAnchor="middle" fontSize={10} fontWeight={700} fill={demand > 8 ? "#b45309" : "#1d4ed8"}>{`${used}/8 사용`}</text>
            <rect x={ROOT_X} y={MID_Y - 30} width={ROOT_W} height={60} rx={6} fill="#ffffff" stroke="#64748b" strokeWidth={1} />
            <text x={ROOT_X + ROOT_W / 2} y={MID_Y - 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#334155">CPU</text>
            <text x={ROOT_X + ROOT_W / 2} y={MID_Y + 10} textAnchor="middle" fontSize={11} fontWeight={700} fill="#334155">루트</text>
            <text x={W / 2 + 60} y={H - 8} textAnchor="middle" fontSize={11} fontWeight={700} fill={demand > 8 ? "#b45309" : "#334155"}>
              {`요구 ${demand}레인 → 통과 ${used}레인 분량`}
            </text>
          </svg>
        );
      }}
    />
  );
}
