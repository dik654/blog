import SceneShell from "./SceneShell";

/**
 * 본문 대응: #degraded-release — timeout은 "결과 없음"과 다르고, retry해도 첫 attempt의 effect 가능성은 남는다.
 * retry는 새 request identity를 쓰고 늦게 온 old response와 구분해야 한다. write tool은 operation key·status lookup·effect receipt가 필요하다.
 * 가로축은 순서만 나타내며 시간 눈금은 없다. retry의 id 4는 설명용 가정이다.
 */
const W = 340;
const H = 168;
const CLAW_Y = 40;
const SERVER_Y = 128;
const X0 = 62;

const SCENES = [
  {
    label: "응답 대기 시간 초과",
    summary: "ID 3의 응답을 기다리다 시간이 지났다",
    note: "클라이언트가 ID 3으로 검색을 요청했다. 정해진 시간 안에 응답을 받지 못해 검색 결과가 몇 건인지 아직 모른다.",
  },
  {
    label: "서버의 처리 여부",
    summary: "서버는 이미 요청을 처리했을 수도 있다",
    note: "아래쪽 물음표는 서버가 첫 요청을 처리했는지 클라이언트가 모른다는 뜻이다. 연결을 다시 맺어도 서버에서 이미 처리한 일은 그대로 남는다.",
  },
  {
    label: "새 ID로 재시도",
    summary: "ID 4로 다시 요청한 뒤 ID 3의 응답이 왔다",
    note: "두 번째 요청에는 새 번호를 붙인다. 예를 들어 ID 4로 재시도했다면 뒤늦게 도착한 ID 3의 응답은 첫 번째 요청의 결과로 구별할 수 있다.",
  },
  {
    label: "쓰기 작업의 중복",
    summary: "요청이 두 번 도착하면 같은 변경이 두 번 일어날 수 있다",
    note: "검색과 달리 쓰기는 같은 작업을 두 번 처리할 위험이 있다. 두 시도를 하나의 작업 키로 묶고 서버의 처리 상태와 기록을 확인한다. 배포 전에는 중복 적용이 0건인지 검사한다.",
  },
] as const;

const LEGEND = [
  { mark: "1", text: "ID 3 요청", from: 0 },
  { mark: "2", text: "대기 시간 초과", from: 0 },
  { mark: "3", text: "ID 4 재시도", from: 2 },
  { mark: "4", text: "늦게 온 ID 3 응답", from: 2 },
] as const;

function Badge({ x, y, mark, on }: { x: number; y: number; mark: string; on: boolean }) {
  return (
    <g opacity={on ? 1 : 0.15}>
      <circle cx={x} cy={y} r={8} fill="#ffffff" stroke="#64748b" strokeWidth={1} />
      <text x={x} y={y + 3.5} textAnchor="middle" fontSize={10} fontWeight={700} fill="#64748b">{mark}</text>
    </g>
  );
}

export default function RetryTimelineViz() {
  return (
    <SceneShell
      eyebrow="응답 지연과 재시도"
      title="기다리던 응답이 재시도 뒤에 도착하면 어떻게 구별할까?"
      description="위는 Claw의 요청 관리자, 아래는 docs 서버다. 왼쪽에서 오른쪽으로 사건의 순서만 표시했다."
      ariaLabel="첫 요청이 시간을 넘겨 새 번호로 다시 요청한 뒤 늦은 응답을 구별하고 중복 처리 여부를 확인하는 과정"
      scenes={SCENES}
      render={(active) => {
        const retryOn = active >= 2;
        const unknownOn = active >= 1;
        const writeOn = active === 3;
        return (
          <div className="min-w-0">
            <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
              <defs>
                <marker id={`retry-arrow-${active}`} viewBox="0 0 8 8" refX={7} refY={4} markerWidth={7} markerHeight={7} orient="auto">
                  <path d="M0,0 L8,4 L0,8 z" fill="#64748b" />
                </marker>
              </defs>
              <text x={8} y={CLAW_Y + 4} fontSize={11} fontWeight={700} fill="#64748b">Claw</text>
              <text x={8} y={SERVER_Y + 4} fontSize={11} fontWeight={700} fill="#64748b">docs 서버</text>
              <line x1={X0} x2={W - 8} y1={CLAW_Y} y2={CLAW_Y} stroke="#94a3b8" strokeWidth={1} />
              <line x1={X0} x2={W - 8} y1={SERVER_Y} y2={SERVER_Y} stroke="#94a3b8" strokeWidth={1} />

              {/* 1: id 3 request */}
              <line x1={78} y1={CLAW_Y} x2={112} y2={SERVER_Y - 2} stroke="#64748b" strokeWidth={1} markerEnd={`url(#retry-arrow-${active})`} />
              <Badge x={77} y={84} mark="1" on />
              {/* first attempt effect on server */}
              <rect x={112} y={SERVER_Y + 6} width={50} height={20} rx={4} fill="none" stroke={unknownOn ? "#d97706" : "#cbd5e1"} strokeWidth={1} strokeDasharray="3 3" />
              <text x={137} y={SERVER_Y + 20} textAnchor="middle" fontSize={10} fill={unknownOn ? "#b45309" : "#94a3b8"}>처리?</text>
              {/* 2: timeout */}
              <line x1={160} x2={160} y1={CLAW_Y - 12} y2={CLAW_Y + 12} stroke="#dc2626" strokeWidth={1.25} />
              <Badge x={160} y={CLAW_Y - 22} mark="2" on />

              {/* 3: retry id 4 */}
              <g opacity={retryOn ? 1 : 0.12}>
                <line x1={196} y1={CLAW_Y} x2={236} y2={SERVER_Y - 2} stroke="#2563eb" strokeWidth={1} markerEnd={`url(#retry-arrow-${active})`} />
              </g>
              <Badge x={200} y={84} mark="3" on={retryOn} />
              {/* 4: late response id 3 */}
              <g opacity={retryOn ? 1 : 0.12}>
                <line x1={252} y1={SERVER_Y} x2={286} y2={CLAW_Y + 2} stroke="#64748b" strokeWidth={1} strokeDasharray="4 3" markerEnd={`url(#retry-arrow-${active})`} />
              </g>
              <Badge x={287} y={84} mark="4" on={retryOn} />
              {/* second effect if write */}
              <rect x={236} y={SERVER_Y + 6} width={58} height={20} rx={4} fill="none" stroke={writeOn ? "#dc2626" : "#cbd5e1"} strokeWidth={1} strokeDasharray="3 3" opacity={retryOn ? 1 : 0.12} />
              <text x={265} y={SERVER_Y + 20} textAnchor="middle" fontSize={10} fill={writeOn ? "#b91c1c" : "#94a3b8"} opacity={retryOn ? 1 : 0.12}>
                {writeOn ? "또 처리?" : "재시도"}
              </text>
              <text x={W - 8} y={H - 4} textAnchor="end" fontSize={10} fill="#64748b">순서 →</text>
            </svg>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-xs leading-5">
              {LEGEND.map((item) => (
                <li key={item.mark} className={active >= item.from ? "text-foreground" : "text-muted-foreground/50"}>
                  <span className="mr-1 font-mono font-bold">{item.mark}</span>
                  {item.text}
                </li>
              ))}
            </ul>
            <p className={`mt-2 rounded-md border px-3 py-2 text-xs leading-5 ${writeOn ? "border-red-600 text-red-700 dark:text-red-400" : "border-dashed border-border text-muted-foreground"}`}>
              쓰기 작업은 같은 작업 키로 처리 상태와 실행 기록을 확인한다.
            </p>
          </div>
        );
      }}
    />
  );
}
