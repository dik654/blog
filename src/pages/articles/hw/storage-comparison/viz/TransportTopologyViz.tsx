import SceneShell from "./SceneShell";

/**
 * 본문 대응: #io-path — SATA(ATA command·SATA link·NCQ, point-to-point), SAS(SCSI command, dual-port·expander를
 * 제공할 수 있음), NVMe(queue 중심 protocol, PCIe·fabric transport; PCIe에서 SQ·CQ는 host 메모리, doorbell로 알림). drive 수·queue 수는 예시.
 */
const SCENES = [
  {
    label: "SATA",
    summary: "ATA 명령과 일대일 연결",
    note: "SATA는 ATA 명령을 SATA 통로로 보낸다. 선 하나가 컴퓨터 포트 하나와 드라이브 한 대를 잇는다. NCQ는 명령을 여러 개 대기시킨다. 대기열의 칸 수는 예시다.",
  },
  {
    label: "SAS",
    summary: "SCSI 명령과 확장기, 이중 포트",
    note: "SAS는 SCSI 명령을 쓴다. 확장기는 연결 하나를 여러 드라이브로 나눈다. 이중 포트는 드라이브 하나에 두 경로로 접근할 수 있게 한다. 두 기능을 지원하는지는 실제 장비에서 확인한다.",
  },
  {
    label: "NVMe",
    summary: "대기열과 PCIe 또는 네트워크 연결",
    note: "NVMe는 대기열을 쓴다. PCIe로 직접 연결하거나 네트워크 너머의 장치에 연결할 수 있다. PCIe에서 보통 제출과 완료 대기열은 컴퓨터의 메모리에 있다. 컴퓨터가 알림용 레지스터에 값을 쓰면 장치가 명령을 가져간다. 제어기 메모리에 대기열을 두는 방식도 있다. 칸 수는 예시다. 오른쪽 장치가 모두 SSD여도 이 차이는 남는다.",
  },
] as const;

const BLUE = "#2563eb";
const AMBER = "#d97706";
const SLATE = "#64748b";
const LINE = "#94a3b8";

const W = 360;
const H = 200;

function Box({ x, y, w, h, label, sub, stroke = LINE, dashed = false }: { x: number; y: number; w: number; h: number; label: string; sub?: string; stroke?: string; dashed?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill="none" stroke={stroke} strokeWidth={1} strokeDasharray={dashed ? "4 3" : undefined} />
      <text x={x + w / 2} y={sub ? y + h / 2 - 2 : y + h / 2 + 4} textAnchor="middle" fontSize={10.5} fontWeight={600} fill="currentColor">{label}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 11} textAnchor="middle" fontSize={9.5} fill={SLATE}>{sub}</text>}
    </g>
  );
}

function Queue({ x, y, slots }: { x: number; y: number; slots: number }) {
  return (
    <g>
      {Array.from({ length: slots }, (_, i) => (
        <rect key={i} x={x + i * 11} y={y} width={9} height={14} rx={2} fill={AMBER} opacity={0.75} />
      ))}
    </g>
  );
}

function Sata() {
  return (
    <g>
      <Box x={12} y={76} w={84} h={44} label="컴퓨터" sub="SATA 포트" />
      <line x1={96} y1={98} x2={262} y2={98} stroke={BLUE} strokeWidth={1.25} />
      <text x={179} y={90} textAnchor="middle" fontSize={10.5} fill="currentColor">ATA 명령</text>
      <text x={179} y={114} textAnchor="middle" fontSize={10} fill={SLATE}>SATA 일대일 연결</text>
      <Box x={262} y={76} w={86} h={44} label="드라이브" sub="1대" stroke={BLUE} />
      <Queue x={262} y={130} slots={4} />
      <text x={246} y={160} fontSize={10} fill={AMBER}>NCQ로 여러 명령 대기</text>
    </g>
  );
}

function Sas() {
  const drives = [22, 82, 142];
  return (
    <g>
      <Box x={8} y={30} w={70} h={36} label="포트 A" />
      <Box x={8} y={128} w={70} h={36} label="포트 B" />
      <Box x={112} y={30} w={74} h={36} label="확장기" />
      <Box x={112} y={128} w={74} h={36} label="확장기" />
      <line x1={78} y1={48} x2={112} y2={48} stroke={BLUE} strokeWidth={1.25} />
      <line x1={78} y1={146} x2={112} y2={146} stroke={AMBER} strokeWidth={1.25} />
      {drives.map((y) => (
        <g key={y}>
          <line x1={186} y1={48} x2={262} y2={y + 12} stroke={BLUE} strokeWidth={1} />
          <line x1={186} y1={146} x2={262} y2={y + 24} stroke={AMBER} strokeWidth={1} strokeDasharray="4 3" />
          <Box x={262} y={y} w={86} h={36} label="드라이브" sub="포트 2개" />
        </g>
      ))}
      <text x={149} y={94} textAnchor="middle" fontSize={10} fill={SLATE}>한 연결 → 여러 장치</text>
      <text x={149} y={108} textAnchor="middle" fontSize={10} fill={SLATE}>장치당 통로 두 개</text>
      <text x={8} y={192} fontSize={10} fill={SLATE}>SCSI 명령 · 이중 포트 구성 예시</text>
    </g>
  );
}

function Nvme() {
  return (
    <g>
      <rect x={12} y={14} width={100} height={110} rx={6} fill="none" stroke={LINE} strokeWidth={1} />
      <text x={62} y={30} textAnchor="middle" fontSize={10.5} fontWeight={600} fill="currentColor">컴퓨터</text>
      <text x={62} y={43} textAnchor="middle" fontSize={9.5} fill={SLATE}>메모리</text>
      <g>
        {[0, 1, 2].map((r) => (
          <Queue key={r} x={22} y={54 + r * 18} slots={3} />
        ))}
        <text x={58} y={66} fontSize={10} fill={AMBER}>SQ·CQ</text>
        <text x={58} y={80} fontSize={9} fill={AMBER}>(개수 예시)</text>
      </g>
      <line x1={112} y1={62} x2={262} y2={62} stroke={BLUE} strokeWidth={1.25} />
      <text x={187} y={54} textAnchor="middle" fontSize={10.5} fill="currentColor">PCIe에 직접</text>
      <text x={187} y={78} textAnchor="middle" fontSize={9.5} fill={SLATE}>알림 → 명령 가져오기</text>
      <Box x={262} y={40} w={86} h={44} label="NVMe 장치" sub="비휘발성 저장소" stroke={BLUE} />
      <path d="M54 124 V164 H130" fill="none" stroke={BLUE} strokeWidth={1} strokeDasharray="4 3" />
      <line x1={204} y1={164} x2={262} y2={164} stroke={BLUE} strokeWidth={1} strokeDasharray="4 3" />
      <rect x={130} y={152} width={74} height={24} rx={12} fill="none" stroke={LINE} strokeWidth={1} />
      <text x={167} y={168} textAnchor="middle" fontSize={10} fill="currentColor">네트워크</text>
      <text x={100} y={190} fontSize={10} fill={SLATE}>연결망으로 전송</text>
      <Box x={262} y={146} w={86} h={36} label="NVMe 장치" sub="원격" dashed />
    </g>
  );
}

export default function TransportTopologyViz() {
  return (
    <SceneShell
      eyebrow="명령과 전송, 연결 구조"
      title="SATA와 SAS, NVMe의 연결은 어떻게 다를까?"
      description="왼쪽 컴퓨터에서 오른쪽 저장 장치까지 명령이 전달되는 경로를 선으로 그렸다. 같은 위치에서 세 가지 연결을 비교한다."
      ariaLabel="SATA의 일대일 연결과 NCQ, SAS의 확장기와 이중 포트, NVMe의 대기열과 PCIe 또는 네트워크 연결"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          {active === 0 && <Sata />}
          {active === 1 && <Sas />}
          {active === 2 && <Nvme />}
        </svg>
      )}
    />
  );
}
