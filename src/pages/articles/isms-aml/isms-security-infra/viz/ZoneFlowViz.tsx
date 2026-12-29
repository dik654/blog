import SceneShell from "./SceneShell";

/**
 * 본문 대응: #zone-flow-policy 첫 문단 — Payroll web→API 443, API service identity→DB 5432만 명시하고
 * 나머지는 default deny. ‘내부망 전체 허용’은 lateral movement의 blast radius를 키운다.
 * web→DB 직접 접속과 뚫린 web 서버는 이 그림이 고른 예(가정)이다.
 */
const SCENES = [
  {
    label: "허용한 두 구간",
    summary: "웹 → API 443 · API → DB 5432",
    note: "점선은 같은 규칙을 적용하는 구역의 경계다. 급여 화면에서 API로 가는 요청과 API에서 데이터베이스로 가는 질의에 각각 다른 규칙을 적용한다.",
  },
  {
    label: "목록에 없는 연결은 거절한다",
    summary: "웹에서 DB로 직접 연결하면 거절",
    note: "그림에서 급여 화면과 데이터베이스를 바로 잇는 줄은 없다. 목록에 없는 연결을 기본적으로 막도록 정했으므로 이 요청도 거절한다.",
  },
  {
    label: "내부망 전체에 연결을 허용하면",
    summary: "한 곳의 사고가 넓게 번질 수 있다",
    note: "내부망 전체에 연결을 허용한 상황을 가정하자. 웹 서버 한 대에 문제가 생겼을 때 그 서버에서 접근할 수 있는 다른 시스템까지 영향을 받을 수 있다.",
  },
] as const;

const INK = "#475569";
const MUTED = "#94a3b8";
const OK = "#2563eb";
const BAD = "#dc2626";

const NODES = [
  { key: "web", zone: "Web zone", x: 18 },
  { key: "API", zone: "Application zone", x: 136 },
  { key: "DB", zone: "DB zone", x: 254 },
] as const;
const ZW = 92;
const NODE_Y = 96;
const NODE_H = 34;

function Arrow({ x1, x2, y, color, label, dashed = false }: { x1: number; x2: number; y: number; color: string; label: string; dashed?: boolean }) {
  return (
    <g>
      <line x1={x1} y1={y} x2={x2 - 6} y2={y} stroke={color} strokeWidth={1.25} strokeDasharray={dashed ? "4 3" : undefined} />
      <polygon points={`${x2},${y} ${x2 - 7},${y - 4} ${x2 - 7},${y + 4}`} fill={color} />
      <text x={(x1 + x2) / 2} y={y - 6} fontSize={11.5} fontWeight={700} fill={color} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

export default function ZoneFlowViz() {
  return (
    <SceneShell
      eyebrow="구역과 통신 경로"
      title="허용한 통신에만 화살표를 그린다"
      description="점선 상자에는 급여 화면과 API, 데이터베이스가 있다. 화살표가 어느 구역에서 출발해 어느 구역에 닿는지 살펴보자."
      note="웹 서버가 데이터베이스에 직접 연결을 요청하거나 웹 서버 한 대가 침해된 상황은 가정이다."
      ariaLabel="급여 화면과 API, 데이터베이스 사이의 연결 두 건과 기본 거절, 내부망 전체 허용의 차이"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          {NODES.map((n) => {
            const breached = active === 2 && n.key === "web";
            const exposed = active === 2 && n.key !== "web";
            return (
              <g key={n.key}>
                <rect x={n.x - 6} y={60} width={ZW} height={100} rx={8} fill="none" stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />
                <text x={n.x - 6 + ZW / 2} y={152} fontSize={10.5} fill={INK} textAnchor="middle">
                  {n.zone}
                </text>
                <rect
                  x={n.x}
                  y={NODE_Y}
                  width={ZW - 12}
                  height={NODE_H}
                  rx={6}
                  fill={breached || exposed ? BAD : OK}
                  fillOpacity={0.1}
                  stroke={breached || exposed ? BAD : OK}
                  strokeWidth={1}
                />
                <text x={n.x + (ZW - 12) / 2} y={NODE_Y + 21} fontSize={12.5} fontWeight={700} fill={breached || exposed ? BAD : INK} textAnchor="middle">
                  {n.key}
                </text>
              </g>
            );
          })}

          {active !== 2 && (
            <>
              <Arrow x1={98} x2={136} y={113} color={OK} label="443" />
              <Arrow x1={216} x2={254} y={113} color={OK} label="5432" />
            </>
          )}

          {active === 1 && (
            <g>
              {/* 거부된 시도는 ✕ 상자에서 끝나고 DB에 닿지 않는다(장면 3의 ‘닿음’ 곡선과 구분). */}
              <path d="M 58 96 C 58 63, 117 46.5, 176 46" fill="none" stroke={BAD} strokeWidth={1.25} strokeDasharray="4 3" />
              <rect x={150} y={30} width={60} height={20} rx={4} fill="#fef2f2" stroke={BAD} strokeWidth={1} />
              <text x={180} y={44} fontSize={11.5} fontWeight={700} fill={BAD} textAnchor="middle">
                ✕ 거부
              </text>
              <text x={180} y={20} fontSize={11.5} fill={BAD} textAnchor="middle">
                웹 → DB 5432는 목록에 없음
              </text>
            </g>
          )}

          {active === 2 && (
            <g>
              <Arrow x1={98} x2={136} y={113} color={BAD} label="" dashed />
              <Arrow x1={216} x2={254} y={113} color={BAD} label="" dashed />
              <path d="M 58 96 C 58 30, 294 30, 294 92" fill="none" stroke={BAD} strokeWidth={1.25} strokeDasharray="4 3" />
              <polygon points="294,96 290,88 298,88" fill={BAD} />
              <text x={180} y={20} fontSize={11.5} fill={BAD} textAnchor="middle">
                내부망 전체 허용 · 모든 포트
              </text>
              <text x={294} y={178} fontSize={11.5} fontWeight={700} fill={BAD} textAnchor="middle">
                여기까지 닿음
              </text>
              <text x={58} y={178} fontSize={11.5} fontWeight={700} fill={BAD} textAnchor="middle">
                뚫림(가정)
              </text>
            </g>
          )}

          {active === 0 && (
            <text x={180} y={34} fontSize={11.5} fill={INK} textAnchor="middle">
              화살표 하나에 규칙 한 줄
            </text>
          )}
          {active === 1 && (
            <text x={180} y={178} fontSize={11.5} fill={INK} textAnchor="middle">
              거절한 기록도 확인
            </text>
          )}
        </svg>
      )}
    />
  );
}
