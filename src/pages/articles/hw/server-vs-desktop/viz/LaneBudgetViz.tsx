import SceneShell from "./SceneShell";

/**
 * 본문 대응: 도입 사례의 숫자 절 — (가정) GPU 네 개 × 16 lane = 64 lane, 여기에 NIC·NVMe가 더해지고,
 * 합계가 맞아도 어느 root·slot·socket에 연결되는지가 실제 폭과 locality를 정한다.
 * NIC·NVMe의 lane 수는 글에 없으므로 눈금 위 길이로 그리지 않는다.
 */
const GPU_COUNT = 4;
const LANES_PER_GPU = 16;
const GPU_LANES = GPU_COUNT * LANES_PER_GPU;

const W = 360;
const H = 200;
const LEFT = 20;
const BAR_W = W - 2 * LEFT;
const SEG_W = BAR_W / GPU_COUNT;

const SCENES = [
  {
    label: "GPU 네 장의 요구량",
    summary: `${LANES_PER_GPU} × ${GPU_COUNT} = ${GPU_LANES}레인`,
    note: "PCIe 레인은 주변 장치가 자료를 주고받는 통로 한 쌍이다. GPU 네 장이 각각 16레인씩 쓴다고 가정하면 GPU에만 64레인이 필요하다.",
  },
  {
    label: "NIC와 NVMe도 레인을 쓴다",
    summary: `${GPU_LANES} + NIC + NVMe`,
    note: "고속 네트워크 카드(NIC)와 NVMe 장치도 레인을 쓴다. 두 장치의 레인 수를 정하지 않아 막대 길이로 표시하지 않았다. 각 장치를 CPU에 독립적으로 직접 연결하려면 이 합계만큼 레인이 필요하다.",
  },
  {
    label: "같은 통로를 나눠 쓰면",
    summary: "공유한 슬롯 두 개의 전송 폭이 줄었다",
    note: "CPU에서 각 장치로 연결이 갈라지는 지점을 루트라고 한다. 앞의 예에서 운영체제는 네 장을 모두 인식했다. 그중 두 슬롯은 다른 장치와 통로를 나눠 써서 전송 폭이 줄었다. 어느 두 슬롯을 표시할지는 예시로 정했다.",
  },
  {
    label: "한 소켓에 몰리면",
    summary: "다른 소켓에 접근할 때 드는 비용",
    note: "CPU와 메모리의 거리에 따라 접근 비용이 달라지는 구조를 NUMA라고 한다. 레인이 충분해도 모든 장치가 소켓 하나에 몰리면 다른 소켓에서 메모리와 네트워크에 접근하는 데 비용이 더 들 수 있다.",
  },
] as const;

const BLUE = "#2563eb";
const AMBER = "#d97706";
const SLATE = "#64748b";
const LINE = "#94a3b8";

function Box({ x, y, w, h, label, sub, stroke = LINE, dashed = false, muted = false }: { x: number; y: number; w: number; h: number; label: string; sub?: string; stroke?: string; dashed?: boolean; muted?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill="none" stroke={stroke} strokeWidth={1} strokeDasharray={dashed ? "4 3" : undefined} />
      <text x={x + w / 2} y={sub ? y + h / 2 - 2 : y + h / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={600} fill={muted ? SLATE : "currentColor"}>
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 11} textAnchor="middle" fontSize={10} fill={SLATE}>
          {sub}
        </text>
      )}
    </g>
  );
}

function LaneBar({ showExtra }: { showExtra: boolean }) {
  return (
    <g>
      <text x={LEFT} y={30} fontSize={11} fill={SLATE}>
        필요한 레인 수 (한 칸은 GPU 한 장의 16레인)
      </text>
      {Array.from({ length: GPU_COUNT }, (_, i) => (
        <g key={i}>
          <rect x={LEFT + i * SEG_W + 1} y={42} width={SEG_W - 2} height={34} rx={4} fill={BLUE} opacity={i % 2 === 0 ? 0.85 : 0.65} />
          <text x={LEFT + i * SEG_W + SEG_W / 2} y={63} textAnchor="middle" fontSize={11} fontWeight={600} fill="#ffffff">
            GPU{i + 1} · 16
          </text>
        </g>
      ))}
      <text x={LEFT} y={96} fontSize={10} fill={SLATE}>0</text>
      <text x={LEFT + BAR_W} y={96} textAnchor="end" fontSize={10} fill={SLATE}>{GPU_LANES} lane</text>
      {showExtra ? (
        <g>
          <text x={LEFT} y={124} fontSize={11} fontWeight={600} fill="currentColor">더할 장치 (레인 수는 정하지 않음)</text>
          <Box x={LEFT} y={134} w={150} h={40} label="고속 NIC" sub="레인 수 미정" stroke={AMBER} dashed />
          <Box x={LEFT + 170} y={134} w={150} h={40} label="NVMe" sub="레인 수 미정" stroke={AMBER} dashed />
        </g>
      ) : (
        <text x={W / 2} y={140} textAnchor="middle" fontSize={13} fontWeight={700} fill="currentColor">
          {LANES_PER_GPU} × {GPU_COUNT} = {GPU_LANES}레인 (GPU만)
        </text>
      )}
    </g>
  );
}

function SharedPath() {
  const cpu = { x: 130, y: 12, w: 100, h: 34 };
  const slotY = 152;
  const slotW = 70;
  const slotX = (i: number) => 14 + i * 84;
  const shared = { x: 232, y: 98 };
  return (
    <g>
      <Box x={cpu.x} y={cpu.y} w={cpu.w} h={cpu.h} label="CPU root" />
      {[0, 1].map((i) => (
        <line key={i} x1={cpu.x + 30 + i * 12} y1={cpu.y + cpu.h} x2={slotX(i) + slotW / 2} y2={slotY} stroke={BLUE} strokeWidth={1.25} />
      ))}
      <line x1={cpu.x + 70} y1={cpu.y + cpu.h} x2={shared.x} y2={shared.y} stroke={AMBER} strokeWidth={1.25} />
      {[2, 3].map((i) => (
        <line key={i} x1={shared.x} y1={shared.y} x2={slotX(i) + slotW / 2} y2={slotY} stroke={AMBER} strokeWidth={1} strokeDasharray="4 3" />
      ))}
      <line x1={shared.x} y1={shared.y} x2={316} y2={80} stroke={AMBER} strokeWidth={1} strokeDasharray="4 3" />
      <circle cx={shared.x} cy={shared.y} r={4} fill={AMBER} />
      <Box x={286} y={58} w={64} h={24} label="다른 장치" muted />
      <text x={shared.x - 8} y={shared.y + 4} textAnchor="end" fontSize={10} fill={AMBER}>공유 통로</text>
      {Array.from({ length: GPU_COUNT }, (_, i) => (
        <Box key={i} x={slotX(i)} y={slotY} w={slotW} h={34} label={`GPU${i + 1}`} sub={i < 2 ? "제 폭" : "폭 감소"} stroke={i < 2 ? BLUE : AMBER} />
      ))}
      <text x={14} y={136} fontSize={10} fill={BLUE}>직접 연결</text>
    </g>
  );
}

function SocketSkew() {
  const sockets = [
    { x: 14, label: "socket 0" },
    { x: 206, label: "socket 1" },
  ];
  const devices = ["GPU1", "GPU2", "GPU3", "GPU4", "NIC", "NVMe"];
  return (
    <g>
      {sockets.map((s) => (
        <g key={s.label}>
          <Box x={s.x} y={10} w={140} h={26} label={`memory (${s.label})`} muted />
          <line x1={s.x + 70} y1={36} x2={s.x + 70} y2={50} stroke={LINE} strokeWidth={1} />
          <Box x={s.x} y={50} w={140} h={30} label={s.label} />
        </g>
      ))}
      <line x1={154} y1={65} x2={206} y2={65} stroke={AMBER} strokeWidth={1.25} strokeDasharray="4 3" />
      <text x={180} y={58} textAnchor="middle" fontSize={10} fill={AMBER}>소켓 사이</text>
      {devices.map((d, i) => {
        const x = 8 + i * 32;
        return (
          <g key={d}>
            <line x1={84} y1={80} x2={x + 14} y2={140} stroke={BLUE} strokeWidth={1} />
            <rect x={x} y={140} width={28} height={30} rx={4} fill="none" stroke={BLUE} strokeWidth={1} />
            <text x={x + 14} y={159} textAnchor="middle" fontSize={8.5} fontWeight={600} fill="currentColor">{d}</text>
          </g>
        );
      })}
      <text x={276} y={112} textAnchor="middle" fontSize={11} fill={SLATE}>연결된 장치 없음</text>
      <text x={276} y={150} textAnchor="middle" fontSize={10.5} fill={AMBER}>소켓 1의 메모리를 쓰면</text>
      <text x={276} y={166} textAnchor="middle" fontSize={10.5} fill={AMBER}>다른 소켓을 거쳐야 한다</text>
      <text x={8} y={190} fontSize={10} fill={SLATE}>장치를 소켓 0에 모은 예</text>
    </g>
  );
}

export default function LaneBudgetViz() {
  return (
    <SceneShell
      eyebrow="레인 수와 연결 위치"
      title="64레인을 확보한 뒤에도 연결을 확인해야 한다"
      description="먼저 GPU와 주변 장치에 필요한 레인을 센다. 이어서 같은 장치들이 어느 루트와 소켓을 거치는지 살핀다."
      ariaLabel="GPU 네 장에 필요한 64레인, NIC와 NVMe의 추가 요구, 공유에 따른 전송 폭 감소와 소켓 한쪽으로 몰린 장치"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          {active <= 1 && <LaneBar showExtra={active === 1} />}
          {active === 2 && <SharedPath />}
          {active === 3 && <SocketSkew />}
        </svg>
      )}
    />
  );
}
