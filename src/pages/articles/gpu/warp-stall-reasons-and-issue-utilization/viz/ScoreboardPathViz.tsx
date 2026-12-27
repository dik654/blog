import SceneShell from "./SceneShell";

/**
 * 본문 대응: #scoreboard-barrier — 장부는 하나이고, long/short 이름은 접근이 지난 경로로 갈린다.
 * register 이름 r1·r2 는 그림을 위한 가정이다.
 */
const SCENES = [
  { label: "L1TEX 경로", summary: "전역 읽기 → long", note: "읽은 값을 받을 레지스터에 미완료 표시를 남긴다. 이 값은 L1TEX 경로를 거친다. 값을 기다리면 long scoreboard로 분류한다." },
  { label: "MIO 경로", summary: "공유 읽기 → short", note: "이번에는 MIO 경로를 거치는 값의 표시를 더한다. 이 값을 기다리는 워프는 short scoreboard로 분류한다." },
  { label: "결과 도착", summary: "표시 지우기", note: "값이 도착하면 표시를 지운다. 보통 걸리는 시간에서 두 이름이 나왔지만 실제 분류는 값이 온 경로를 따른다." },
] as const;

const LONG = "#d97706";
const SHORT = "#0284c7";
const IDLE = "#94a3b8";

function Ledger({ x, name, status, marked }: { x: number; name: string; status: string; marked: boolean }) {
  return (
    <g>
      <rect x={x} y={30} width={150} height={28} rx={4} fill={marked ? "#2563eb" : "none"} fillOpacity={0.12} stroke={marked ? "#2563eb" : IDLE} strokeWidth={1} strokeDasharray={marked ? undefined : "3 3"} />
      <text x={x + 8} y={49} fontSize={12} fontWeight={700} fill="currentColor">{name}</text>
      <text x={x + 142} y={49} textAnchor="end" fontSize={12} fill="currentColor">{status}</text>
    </g>
  );
}

function Route({ y, color, on, unit, lines, stall }: { y: number; color: string; on: boolean; unit: string; lines: readonly string[]; stall: readonly string[] }) {
  const stroke = on ? color : IDLE;
  return (
    <g opacity={on ? 1 : 0.5}>
      <rect x={104} y={y} width={144} height={66} rx={6} fill={on ? color : "none"} fillOpacity={0.12} stroke={stroke} strokeWidth={1} />
      <text x={176} y={y + 19} textAnchor="middle" fontSize={13} fontWeight={700} fill="currentColor">{unit}</text>
      {lines.map((line, index) => (
        <text key={line} x={176} y={y + 37 + index * 15} textAnchor="middle" fontSize={11} fill="currentColor">{line}</text>
      ))}
      <line x1={248} x2={264} y1={y + 33} y2={y + 33} stroke={stroke} strokeWidth={1} />
      <path d={`M264,${y + 29} L270,${y + 33} L264,${y + 37} Z`} fill={stroke} />
      <rect x={272} y={y + 11} width={84} height={44} rx={6} fill="none" stroke={stroke} strokeWidth={1} strokeDasharray="3 3" />
      {stall.map((line, index) => (
        <text key={line} x={314} y={y + 29 + index * 15} textAnchor="middle" fontSize={11} fontWeight={700} fill="currentColor">{line}</text>
      ))}
    </g>
  );
}

export default function ScoreboardPathViz() {
  return (
    <SceneShell
      eyebrow="두 대기의 차이"
      title="스코어보드에 남은 표시를 보고 어떤 경로의 값을 기다리는지 구분한다"
      description="아직 값이 오지 않은 레지스터에 표시를 남긴다. 두 줄은 서로 다른 경로다. r1과 r2는 예시다."
      ariaLabel="스코어보드의 표시와 L1TEX, MIO 경로에 따른 대기 분류"
      scenes={SCENES}
      render={(active) => {
        const issuing = active === 0 ? "global" : active === 1 ? "shared" : null;
        return (
          <svg viewBox="0 0 360 246" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={0} y={18} fontSize={12} fontWeight={700} fill="currentColor">스코어보드</text>
            <Ledger x={0} name="r1" status={active === 2 ? "표시 지움" : "미완료"} marked={active < 2} />
            <Ledger x={206} name="r2" status={active === 0 ? "표시 없음" : active === 1 ? "미완료" : "표시 지움"} marked={active === 1} />

            <rect x={0} y={132} width={84} height={46} rx={6} fill="none" stroke={issuing ? "#2563eb" : IDLE} strokeWidth={1} />
            <text x={42} y={151} textAnchor="middle" fontSize={12} fontWeight={700} fill="currentColor">{issuing ? `${issuing}` : "결과"}</text>
            <text x={42} y={167} textAnchor="middle" fontSize={12} fill="currentColor">{issuing ? "읽기" : "도착"}</text>

            <path d="M84,155 L94,155 L94,109 L104,109" fill="none" stroke={active === 0 ? LONG : IDLE} strokeWidth={1} />
            <path d="M84,155 L94,155 L94,201 L104,201" fill="none" stroke={active === 1 ? SHORT : IDLE} strokeWidth={1} />

            <Route y={76} color={LONG} on={active === 0} unit="L1TEX unit" lines={["global · local", "surface · texture"]} stall={["long", "scoreboard"]} />
            <Route y={168} color={SHORT} on={active === 1} unit="MIO queue" lines={["공유 · 특수 함수", "dynamic branch"]} stall={["short", "scoreboard"]} />
          </svg>
        );
      }}
    />
  );
}
