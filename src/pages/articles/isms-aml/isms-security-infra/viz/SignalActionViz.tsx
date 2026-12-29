import SceneShell from "./SceneShell";

/**
 * 본문 대응: #detect-enforce-observe 첫 문단 — IDS는 signal, IPS는 inline에서 drop·reset·rate limit.
 * Alert ≠ incident, IPS action ≠ 공격 전체 차단. bypass·fail-open/fail-closed를 기록한다.
 * "IDS alert지만 IPS bypass path 사용"은 release 표의 행이다. IDS를 경로 옆에 둔 배치는 그림의 가정이다.
 */
const SCENES = [
  {
    label: "IDS가 이상 징후를 알린다",
    summary: "경보가 울려도 통신은 계속된다",
    note: "IDS는 패킷, 통신 흐름, 단말 기록을 살핀다. 알려진 특징이나 평소와 다른 움직임을 발견하면 경보를 낸다. 사고 여부는 조사로 확인한다.",
  },
  {
    label: "IPS가 통신 경로에서 조치한다",
    summary: "패킷 폐기, 연결 중단, 전송량 제한",
    note: "IPS는 패킷이 지나는 위치에서 정책에 따라 통신을 제한할 수 있다. 한 건을 막았어도 남은 피해를 확인해야 한다.",
  },
  {
    label: "패킷이 IPS를 지나지 않았다면",
    summary: "IDS 경보 한 건 · IPS 차단 영 건",
    note: "IDS의 경보는 남아도 이 패킷은 IPS를 지나지 않았다. 실제 경로와 장치의 조치 내역을 맞춰 보고 감시가 닿지 않은 구간을 기록한다.",
  },
  {
    label: "IPS가 멈춘 뒤의 두 가지 설정",
    summary: "검사 없이 허용하거나 통신을 중단한다",
    note: "고장 때 통과시키는 설정을 fail-open, 고장 때 차단하는 설정을 fail-closed라고 한다. 앞의 경우에는 검사하지 못한 범위를, 뒤의 경우에는 업무가 멈추는 범위를 확인한다.",
  },
] as const;

const INK = "#475569";
const MUTED = "#94a3b8";
const FLOW = "#2563eb";
const ALERT = "#d97706";
const BAD = "#dc2626";

const PATH_Y = 104;
const IPS_X = 160;
const IPS_W = 64;

export default function SignalActionViz() {
  return (
    <SceneShell
      eyebrow="탐지와 차단"
      title="경보가 난 곳과 차단한 곳을 각각 찾는다"
      description="파란 선은 통신 경로다. 경로 위에 IPS를, 옆에 IDS를 표시했다."
      note="IDS가 통신을 관찰하는 예를 보이기 위해 경로 옆에 배치했다. 실제 배치는 운영 환경에 따라 다르다."
      ariaLabel="IDS가 낸 경보와 IPS의 차단 기록, 감시하지 못한 구간과 고장 때의 두 가지 설정"
      scenes={SCENES}
      render={(active) => {
        const bypass = active === 2;
        const failed = active === 3;
        const acted = active === 1;
        return (
          <svg viewBox="0 0 360 200" className="mx-auto h-auto w-full max-w-[500px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={16} y={PATH_Y - 10} fontSize={12} fill={INK}>트래픽</text>
            <text x={344} y={PATH_Y - 10} fontSize={12} fill={INK} textAnchor="end">서버</text>

            {/* 주 경로. bypass 장면에서는 갈라지는 지점(130)까지와 다시 합류한 지점(260) 뒤만 실제 트래픽이 지난다. */}
            <line x1={16} y1={PATH_Y} x2={bypass ? 130 : IPS_X} y2={PATH_Y} stroke={FLOW} strokeWidth={1.25} />
            {bypass && <line x1={130} y1={PATH_Y} x2={IPS_X} y2={PATH_Y} stroke={MUTED} strokeWidth={1} />}
            {bypass && <line x1={IPS_X + IPS_W} y1={PATH_Y} x2={260} y2={PATH_Y} stroke={MUTED} strokeWidth={1} />}
            {/* action 장면에서는 IPS 뒤 구간을 흐리게 해 action이 걸린 트래픽이 그대로 가지 않음을 보인다. */}
            {!failed && (
              <line
                x1={bypass ? 260 : IPS_X + IPS_W}
                y1={PATH_Y}
                x2={338}
                y2={PATH_Y}
                stroke={acted ? MUTED : FLOW}
                strokeWidth={acted ? 1 : 1.25}
                strokeDasharray={acted ? "3 3" : undefined}
              />
            )}
            {!failed && <polygon points={`344,${PATH_Y} 337,${PATH_Y - 4} 337,${PATH_Y + 4}`} fill={acted ? MUTED : FLOW} />}

            {/* IDS: 경로 옆 */}
            <line x1={96} y1={PATH_Y} x2={96} y2={52} stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />
            <rect x={64} y={22} width={64} height={30} rx={6} fill={active === 0 || bypass ? ALERT : MUTED} fillOpacity={0.12} stroke={active === 0 || bypass ? ALERT : MUTED} strokeWidth={1} />
            <text x={96} y={41} fontSize={12.5} fontWeight={700} fill={INK} textAnchor="middle">IDS</text>
            <text x={106} y={78} fontSize={11} fill={MUTED}>관측</text>
            {(active === 0 || bypass) && (
              <g>
                <rect x={136} y={24} width={44} height={22} rx={4} fill={ALERT} fillOpacity={0.15} stroke={ALERT} strokeWidth={1} />
                <text x={158} y={39} fontSize={12} fontWeight={700} fill={ALERT} textAnchor="middle">경보</text>
              </g>
            )}

            {/* IPS: 경로 안 */}
            <rect
              x={IPS_X}
              y={PATH_Y - 18}
              width={IPS_W}
              height={36}
              rx={6}
              fill={active === 1 ? BAD : MUTED}
              fillOpacity={active === 1 ? 0.12 : 0.08}
              stroke={active === 1 ? BAD : failed ? MUTED : INK}
              strokeWidth={1}
              strokeDasharray={failed ? "3 3" : undefined}
            />
            <text x={IPS_X + IPS_W / 2} y={PATH_Y + 4} fontSize={12.5} fontWeight={700} fill={failed ? MUTED : INK} textAnchor="middle">
              {failed ? "IPS 멈춤" : "IPS"}
            </text>
            <text x={IPS_X + IPS_W / 2} y={PATH_Y - 24} fontSize={11} fill={MUTED} textAnchor="middle">경로 위</text>

            {active === 1 && (
              <g>
                <text x={IPS_X + IPS_W / 2} y={PATH_Y + 34} fontSize={12} fontWeight={700} fill={BAD} textAnchor="middle">
                  폐기 · 중단 · 전송량 제한
                </text>
                <text x={IPS_X + IPS_W + 8} y={PATH_Y - 6} fontSize={13} fontWeight={700} fill={BAD}>✕</text>
              </g>
            )}

            {bypass && (
              <g>
                <path d={`M 130 ${PATH_Y} L 130 156 L 260 156 L 260 ${PATH_Y}`} fill="none" stroke={FLOW} strokeWidth={1.25} />
                <polygon points={`260,${PATH_Y + 2} 256,${PATH_Y + 10} 264,${PATH_Y + 10}`} fill={FLOW} />
                <text x={195} y={172} fontSize={12} fontWeight={700} fill={FLOW} textAnchor="middle">IPS를 거치지 않은 경로</text>
                <text x={IPS_X + IPS_W / 2} y={PATH_Y + 34} fontSize={11.5} fill={MUTED} textAnchor="middle">조치 없음</text>
                <text x={16} y={192} fontSize={11.5} fontWeight={700} fill={BAD}>이 구간은 경보만 있고 차단 기록은 없다</text>
              </g>
            )}

            {failed && (
              <g>
                {/* fail-open: 검사 없이 서버까지 이어짐 */}
                <line x1={IPS_X + IPS_W} y1={PATH_Y} x2={338} y2={PATH_Y} stroke={FLOW} strokeWidth={1.25} strokeDasharray="5 3" />
                <polygon points={`344,${PATH_Y} 337,${PATH_Y - 4} 337,${PATH_Y + 4}`} fill={FLOW} />
                <text x={248} y={PATH_Y + 18} fontSize={11.5} fontWeight={700} fill={FLOW}>fail-open</text>
                <text x={248} y={PATH_Y + 31} fontSize={11} fill={INK}>검사 없이 서버까지</text>
                {/* fail-closed: IPS 앞에서 끊김 */}
                <line x1={IPS_X - 14} y1={PATH_Y - 9} x2={IPS_X - 14} y2={PATH_Y + 9} stroke={BAD} strokeWidth={1.25} />
                <text x={IPS_X - 14} y={PATH_Y + 30} fontSize={11.5} fontWeight={700} fill={BAD} textAnchor="middle">fail-closed</text>
                <text x={IPS_X - 14} y={PATH_Y + 43} fontSize={11} fill={INK} textAnchor="middle">여기서 멈춤</text>
                <text x={16} y={192} fontSize={11.5} fill={INK}>설정에 따라 둘 중 하나만 일어남</text>
              </g>
            )}

            {active === 0 && (
              <text x={16} y={192} fontSize={11.5} fill={INK}>경보가 울려도 통신은 계속된다</text>
            )}
            {active === 1 && (
              <text x={16} y={192} fontSize={11.5} fill={INK}>한 건을 막은 뒤에도 남은 피해를 확인한다</text>
            )}
          </svg>
        );
      }}
    />
  );
}
