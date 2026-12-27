import SceneShell from "./SceneShell";

/**
 * 본문 대응: #serviceability — BMC·Redfish는 OS가 멈춰도 상태를 읽고 제어할 길을 만들 수 있지만,
 * redundant PSU·data durability·자동 복구를 만들지는 않는다.
 */
const SCENES = [
  {
    label: "접속 경로는 두 가지다",
    summary: "운영체제 경로 + 관리 경로",
    note: "위쪽은 운영체제를 거쳐 응용 프로그램에 접속하는 경로다. 아래쪽은 운영체제와 독립된 관리 제어기(BMC)로 이어진다. Redfish는 전원, 센서, 장치 목록과 펌웨어를 관리하는 방식을 표준화한다.",
  },
  {
    label: "운영체제가 멈추면",
    summary: "관리 경로로 상태 읽기·전원 제어",
    note: "운영체제가 멈추면 위쪽 경로가 끊긴다. 아래쪽 관리 경로가 살아 있으면 BMC로 상태를 읽고 전원을 제어할 수 있다.",
  },
  {
    label: "복구에 따로 필요한 것",
    summary: "이중화와 복구는 별도 준비가 필요하다",
    note: "Redfish API를 갖춰도 전원 이중화와 데이터 보존, 자동 복구는 따로 준비한다. 현장 교체 부품(FRU)과 표시등, 슬롯 번호, 예비 부품, 복구 절차서와 응용 프로그램 복제본도 필요하다.",
  },
] as const;

const BLUE = "#2563eb";
const RED = "#dc2626";
const AMBER = "#d97706";
const SLATE = "#64748b";
const LINE = "#94a3b8";

const W = 360;
const H = 210;

export default function OutOfBandPathViz() {
  return (
    <SceneShell
      eyebrow="운영체제 밖의 관리 경로"
      title="운영체제가 멈춰도 BMC에 접속할 수 있다"
      description="왼쪽의 원격 관리자가 오른쪽 서버의 어디에 접속할 수 있는지 두 경로를 따라 살핀다."
      ariaLabel="운영체제를 거치는 접속과 BMC에 직접 연결하는 접속, 운영체제가 멈췄을 때의 관리 범위와 별도 복구 조건"
      scenes={SCENES}
      render={(active) => {
        const osDown = active >= 1;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <rect x={8} y={62} width={64} height={46} rx={6} fill="none" stroke={LINE} strokeWidth={1} />
            <text x={40} y={82} textAnchor="middle" fontSize={11} fontWeight={600} fill="currentColor">운영자</text>
            <text x={40} y={97} textAnchor="middle" fontSize={10} fill={SLATE}>원격</text>

            <rect x={110} y={8} width={244} height={142} rx={8} fill="none" stroke={LINE} strokeWidth={1} />
            <text x={118} y={22} fontSize={10} fill={SLATE}>서버 한 대</text>

            {/* 운영체제 경로 */}
            <line x1={72} y1={74} x2={128} y2={48} stroke={osDown ? LINE : BLUE} strokeWidth={osDown ? 1 : 1.25} strokeDasharray={osDown ? "4 3" : undefined} />
            {osDown && (
              <g stroke={RED} strokeWidth={1.25}>
                <line x1={94} y1={56} x2={104} y2={66} />
                <line x1={104} y1={56} x2={94} y2={66} />
              </g>
            )}
            <rect x={128} y={30} width={118} height={36} rx={6} fill="none" stroke={osDown ? RED : BLUE} strokeWidth={1} strokeDasharray={osDown ? "4 3" : undefined} />
            <text x={187} y={46} textAnchor="middle" fontSize={11} fontWeight={600} fill={osDown ? SLATE : "currentColor"}>application · OS</text>
            <text x={187} y={60} textAnchor="middle" fontSize={10} fill={osDown ? RED : SLATE}>{osDown ? "멈춤" : "운영체제 경로"}</text>

            {/* 관리 경로 */}
            <line x1={72} y1={98} x2={128} y2={118} stroke={BLUE} strokeWidth={1.25} />
            <rect x={128} y={100} width={118} height={36} rx={6} fill="none" stroke={BLUE} strokeWidth={1} />
            <text x={187} y={116} textAnchor="middle" fontSize={11} fontWeight={600} fill="currentColor">BMC</text>
            <text x={187} y={130} textAnchor="middle" fontSize={10} fill={SLATE}>OS와 별도 제어기</text>
            <line x1={246} y1={118} x2={262} y2={118} stroke={BLUE} strokeWidth={1.25} />

            <rect x={262} y={30} width={84} height={106} rx={6} fill="none" stroke={LINE} strokeWidth={1} />
            {["전원", "센서", "장치 목록", "펌웨어"].map((t, i) => (
              <text key={t} x={304} y={56 + i * 20} textAnchor="middle" fontSize={10.5} fill={osDown ? BLUE : "currentColor"} fontWeight={osDown ? 600 : 400}>
                {t}
              </text>
            ))}

            {active === 0 && (
              <text x={W / 2} y={178} textAnchor="middle" fontSize={10.5} fill={SLATE}>
                아래쪽 관리 경로는 운영체제를 거치지 않는다
              </text>
            )}
            {active === 1 && (
              <text x={W / 2} y={178} textAnchor="middle" fontSize={10.5} fill={BLUE}>
                BMC로 상태를 읽고 전원을 제어할 수 있다
              </text>
            )}
            {active === 2 && (
              <g>
                <text x={14} y={170} fontSize={10} fill={AMBER}>관리 API 외에 따로 준비할 기능</text>
                {["전원 이중화", "데이터 보존", "자동 복구"].map((t, i) => (
                  <g key={t}>
                    <rect x={14 + i * 114} y={178} width={106} height={24} rx={6} fill="none" stroke={AMBER} strokeWidth={1} strokeDasharray="4 3" />
                    <text x={67 + i * 114} y={194} textAnchor="middle" fontSize={10.5} fill="currentColor">{t}</text>
                  </g>
                ))}
              </g>
            )}
          </svg>
        );
      }}
    />
  );
}
