import SceneShell from "./SceneShell";

/**
 * 본문 대응: #manager-delivery, #backpressure — 공용 manager buffer(기본 최대 1,024개)는 모든 ExEx가 받을 때까지
 * notification을 보존하고, ExEx마다 capacity-1 channel이 앞에 있다. B가 멈추면 B channel → buffer → upstream 순서로 막힌다.
 * buffer의 8칸은 1,024칸을 줄여 그린 설명용 표시다.
 */
const SCENES = [
  {
    label: "정상 흐름",
    summary: "두 곳에 보내면 버퍼에서 제거",
    note: "관리자가 공용 버퍼에 넣어 둔 알림을 A와 B의 채널에 각각 보낸다. 두 곳에 모두 보내야 버퍼에서 그 알림을 지울 수 있다.",
  },
  {
    label: "B가 멈춤",
    summary: "B의 채널 1칸이 참",
    note: "B가 읽지 않으면 한 개만 담는 B의 채널이 찬다. A가 계속 읽어도 B에 보내지 못한 알림은 버퍼에서 지울 수 없다.",
  },
  {
    label: "버퍼가 참",
    summary: "최대 크기 도달 → 남은 용량 0",
    note: "B에 보내지 못한 알림이 상한까지 쌓이면 공용 버퍼의 남은 용량이 0이 된다. A에 이미 보낸 알림도 B에 보내기 전까지는 남는다.",
  },
  {
    label: "전송 대기",
    summary: "자리가 날 때까지 send_async 대기",
    note: "남은 용량이 0이면 노드에서 send_async로 알림을 보내려 해도 자리가 날 때까지 기다린다. 읽는 쪽이 느리면 보내는 쪽도 기다리게 해 메모리 사용량을 제한한다. 이를 배압이라고 한다.",
  },
  {
    label: "채널 닫힘",
    summary: "관리자가 오류를 반환",
    note: "배압만으로 B가 빨라지지 않는다. B의 채널이 닫히면 관리자는 그 알림을 건너뛰지 않고 오류를 돌려준다.",
  },
] as const;

const SLOT_X = [30, 66, 102, 138, 174, 210, 246, 282] as const;
const FILLED = [1, 4, 8, 8, 0] as const;
const OK = "#16a34a";
const STUCK = "#d97706";
const BAD = "#dc2626";
const LINE = "#64748b";
const INK = "currentColor";

export default function ExExBackpressureViz() {
  return (
    <SceneShell
      eyebrow="Backpressure"
      title="B가 읽지 않으면 보내는 노드도 기다린다"
      description="가운데는 공용 버퍼, 아래는 한 개씩 담는 전용 채널이다. 기본 상한 1,024개를 8칸으로 줄여 그렸다. 색칠한 칸 수는 실제 점유량과 다르다."
      ariaLabel="B가 멈춘 뒤 채널과 공용 버퍼가 차고 노드가 기다리게 되는 과정과 채널이 닫힌 경우를 비교하는 다섯 장면"
      scenes={SCENES}
      render={(active) => {
        const filled = FILLED[active];
        const bStuck = active >= 1 && active <= 3;
        const bClosed = active === 4;
        const upstreamWait = active === 3;
        const full = active === 2 || active === 3;
        return (
          <svg viewBox="0 0 340 318" className="mx-auto block h-auto w-full max-w-[20rem] text-foreground" role="img" aria-label={SCENES[active].summary}>
            <defs>
              <marker id="exex-bp-ok" viewBox="0 0 8 8" refX={7} refY={4} markerWidth={6} markerHeight={6} orient="auto"><path d="M0 0 L8 4 L0 8 z" fill={OK} /></marker>
              <marker id="exex-bp-line" viewBox="0 0 8 8" refX={7} refY={4} markerWidth={6} markerHeight={6} orient="auto"><path d="M0 0 L8 4 L0 8 z" fill={LINE} /></marker>
              <pattern id="exex-bp-hatch" width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1={0} y1={0} x2={0} y2={6} stroke="#94a3b8" strokeWidth={1.25} /></pattern>
              <marker id="exex-bp-bad" viewBox="0 0 8 8" refX={7} refY={4} markerWidth={6} markerHeight={6} orient="auto"><path d="M0 0 L8 4 L0 8 z" fill={BAD} /></marker>
            </defs>

            {/* upstream */}
            <rect x={50} y={8} width={140} height={40} rx={6} fill="none" stroke={upstreamWait ? BAD : LINE} strokeWidth={upstreamWait ? 1.25 : 1} />
            <text x={120} y={33} textAnchor="middle" fontSize={13} fontWeight={700} fill={INK}>알림을 보내는 노드</text>
            <line x1={120} y1={48} x2={120} y2={72} stroke={upstreamWait ? BAD : LINE} strokeWidth={1} strokeDasharray={upstreamWait ? "3 3" : undefined} markerEnd={upstreamWait ? "url(#exex-bp-bad)" : "url(#exex-bp-line)"} />
            {upstreamWait ? (
              <text x={200} y={33} fontSize={12} fontWeight={700} fill={BAD}>send_async 대기</text>
            ) : null}

            {/* manager buffer */}
            <rect x={20} y={74} width={300} height={62} rx={6} fill="none" stroke={full ? BAD : LINE} strokeWidth={full ? 1.25 : 1} opacity={bClosed ? 0.4 : 1} />
            <text x={30} y={92} fontSize={13} fontWeight={700} fill={INK} opacity={bClosed ? 0.4 : 1}>공용 버퍼</text>
            <text x={310} y={92} textAnchor="end" fontSize={12} fill={full ? BAD : LINE}>
              {active === 0 ? "모두 보내면 제거" : active === 1 ? "B에 보낼 알림 보관" : full ? "가득 참 · 남은 용량 0" : "관리자 오류"}
            </text>
            {SLOT_X.map((x, index) => {
              const on = index < filled;
              const color = active === 0 ? OK : STUCK;
              return <rect key={x} x={x} y={100} width={30} height={28} rx={3} fill={bClosed ? "url(#exex-bp-hatch)" : on ? color : "none"} fillOpacity={bClosed ? 1 : on ? 0.8 : 0} stroke={on ? color : "#cbd5e1"} strokeWidth={1} opacity={bClosed ? 0.4 : 1} />;
            })}

            {/* fan-out */}
            <line x1={120} y1={136} x2={88} y2={184} stroke={OK} strokeWidth={1} markerEnd="url(#exex-bp-ok)" />
            <line x1={220} y1={136} x2={252} y2={184} stroke={bStuck || bClosed ? BAD : OK} strokeWidth={1} strokeDasharray={bStuck || bClosed ? "3 3" : undefined} markerEnd={bStuck || bClosed ? "url(#exex-bp-bad)" : "url(#exex-bp-ok)"} />
            <text x={170} y={168} textAnchor="middle" fontSize={11} fill={LINE}>각각 전달</text>

            {/* A channel + extension */}
            <text x={62} y={206} textAnchor="end" fontSize={11} fill={LINE}>채널</text>
            <text x={62} y={220} textAnchor="end" fontSize={11} fill={LINE}>1칸</text>
            <rect x={68} y={188} width={34} height={30} rx={4} fill="none" stroke={LINE} strokeWidth={1} />
            <line x1={85} y1={218} x2={85} y2={240} stroke={OK} strokeWidth={1} markerEnd="url(#exex-bp-ok)" />
            <rect x={25} y={242} width={120} height={46} rx={6} fill="none" stroke={OK} strokeWidth={1} />
            <text x={85} y={262} textAnchor="middle" fontSize={13} fontWeight={700} fill={INK}>확장 기능 A</text>
            <text x={85} y={279} textAnchor="middle" fontSize={12} fill={OK}>계속 읽음</text>

            {/* B channel + extension */}
            <text x={278} y={206} fontSize={11} fill={LINE}>채널</text>
            <text x={278} y={220} fontSize={11} fill={LINE}>1칸</text>
            <rect x={238} y={188} width={34} height={30} rx={4} fill={bStuck ? STUCK : "none"} fillOpacity={bStuck ? 0.8 : 0} stroke={bStuck || bClosed ? BAD : LINE} strokeWidth={bStuck || bClosed ? 1.25 : 1} />
            {bClosed ? <path d="M244 194 L266 212 M266 194 L244 212" stroke={BAD} strokeWidth={1.25} /> : null}
            <line x1={255} y1={218} x2={255} y2={240} stroke={bStuck || bClosed ? BAD : OK} strokeWidth={1} strokeDasharray={bStuck || bClosed ? "3 3" : undefined} />
            <rect x={195} y={242} width={120} height={46} rx={6} fill="none" stroke={bStuck || bClosed ? BAD : OK} strokeWidth={1} />
            <text x={255} y={262} textAnchor="middle" fontSize={13} fontWeight={700} fill={INK}>확장 기능 B</text>
            <text x={255} y={279} textAnchor="middle" fontSize={12} fill={bStuck || bClosed ? BAD : OK}>
              {bClosed ? "채널 닫힘" : bStuck ? "처리 중단" : "계속 읽음"}
            </text>
            {bClosed ? (
              <text x={170} y={310} textAnchor="middle" fontSize={13} fontWeight={700} fill={BAD}>관리자가 오류를 반환한다</text>
            ) : null}
          </svg>
        );
      }}
    />
  );
}
