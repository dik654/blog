import SceneShell from "./SceneShell";

/**
 * 본문 대응: #dimm-electrical-load — UDIMM은 controller가 DRAM load를 직접 구동,
 * RDIMM은 RCD가 command/address를 받아 다시 구동, 3DS는 die 적층, MRDIMM은 두 rank data를 multiplex.
 * DRAM 8개·적층 4단·블록 개수는 그림을 위한 가정입니다.
 */
const SCENES = [
  {
    label: "UDIMM",
    summary: "제어기에서 DRAM 8개로 직접 연결",
    note: "중간 버퍼 없이 제어기의 명령과 주소 신호가 모듈 위 DRAM에 직접 닿는다. DRAM이 늘수록 제어기가 감당할 전기적 부하도 커진다.",
  },
  {
    label: "RDIMM",
    summary: "제어기 → RCD 1개 → DRAM",
    note: "RCD가 명령과 주소를 받아 DRAM으로 다시 보낸다. 그림에서 제어기가 직접 신호를 보내는 곳은 RCD 하나로 줄어든다.",
  },
  {
    label: "3DS RDIMM",
    summary: "RCD 뒤에 DRAM 다이 적층",
    note: "RCD 뒤의 DRAM 자리마다 다이를 쌓아 모듈 하나의 용량을 늘린다. 쌓은 다이를 논리 랭크로 다룬다.",
  },
  {
    label: "MRDIMM",
    summary: "두 랭크의 데이터를 번갈아 전송",
    note: "두 랭크에서 나온 데이터를 한 줄에 번갈아 실어 보낸다. 이 방식을 지원하는 장비에서 전송률을 높일 수 있다.",
  },
] as const;

const CTRL = "#475569";
const CA = "#dc2626";
const RCD = "#7c3aed";
const DRAM = "#2563eb";
const R0 = "#2563eb";
const R1 = "#d97706";
const MUTED = "#94a3b8";

const CHIPS = Array.from({ length: 8 }, (_, i) => 120 + i * 28);
const CHIP_W = 22;
const BUS_Y = 132;
const CHIP_Y = 150;
const CHIP_H = 30;

function Controller() {
  return (
    <g>
      <rect x={6} y={74} width={74} height={40} rx={6} fill="none" stroke={CTRL} strokeWidth={1.25} />
      <text x={43} y={91} textAnchor="middle" fontSize={10} fontWeight={700} fill={CTRL}>memory</text>
      <text x={43} y={105} textAnchor="middle" fontSize={10} fontWeight={700} fill={CTRL}>controller</text>
    </g>
  );
}

function Chips({ stacked }: { stacked: boolean }) {
  return (
    <g>
      {CHIPS.map((x) =>
        stacked ? (
          <g key={x}>
            {[0, 1, 2, 3].map((layer) => (
              <rect key={layer} x={x} y={CHIP_Y + layer * 7.5} width={CHIP_W} height={6} fill={DRAM} fillOpacity={0.25} stroke={DRAM} strokeWidth={0.75} />
            ))}
          </g>
        ) : (
          <rect key={x} x={x} y={CHIP_Y} width={CHIP_W} height={CHIP_H} fill={DRAM} fillOpacity={0.18} stroke={DRAM} strokeWidth={1} />
        ),
      )}
      <text x={CHIPS[0]} y={194} fontSize={10} fill={DRAM}>
        {stacked ? "DRAM 자리마다 다이 4단 (가정)" : "DRAM 8개 (가정)"}
      </text>
    </g>
  );
}

function Bus({ color }: { color: string }) {
  return (
    <g>
      <line x1={CHIPS[0] + CHIP_W / 2} x2={CHIPS[7] + CHIP_W / 2} y1={BUS_Y} y2={BUS_Y} stroke={color} strokeWidth={1.25} />
      {CHIPS.map((x) => (
        <line key={x} x1={x + CHIP_W / 2} x2={x + CHIP_W / 2} y1={BUS_Y} y2={CHIP_Y} stroke={color} strokeWidth={1} />
      ))}
    </g>
  );
}

function Registered({ stacked }: { stacked: boolean }) {
  return (
    <g>
      <Controller />
      <path d="M 80 94 L 100 94 L 100 66 L 196 66" fill="none" stroke={CA} strokeWidth={1.25} />
      <rect x={196} y={50} width={72} height={32} rx={5} fill={RCD} fillOpacity={0.14} stroke={RCD} strokeWidth={1.25} />
      <text x={232} y={70} textAnchor="middle" fontSize={11} fontWeight={700} fill={RCD}>RCD</text>
      <line x1={232} x2={232} y1={82} y2={BUS_Y} stroke={RCD} strokeWidth={1.25} />
      <Bus color={RCD} />
      <Chips stacked={stacked} />
      <text x={86} y={58} fontSize={9} fill={CA}>제어기 연결 1개</text>
      <text x={238} y={110} fontSize={10} fill={RCD}>다시 구동</text>
    </g>
  );
}

function Mux() {
  // 두 랭크에서 블록 두 개씩을 받아 한 줄에 번갈아 보낸다.
  const out = [0, 1, 0, 1] as const;
  return (
    <g>
      <Controller />
      <rect x={270} y={34} width={82} height={30} rx={5} fill={R0} fillOpacity={0.14} stroke={R0} strokeWidth={1.25} />
      <text x={311} y={53} textAnchor="middle" fontSize={11} fontWeight={700} fill={R0}>rank 0</text>
      <rect x={270} y={128} width={82} height={30} rx={5} fill={R1} fillOpacity={0.14} stroke={R1} strokeWidth={1.25} />
      <text x={311} y={147} textAnchor="middle" fontSize={11} fontWeight={700} fill={R1}>rank 1</text>
      <path d="M 270 49 L 222 49 L 222 76" fill="none" stroke={R0} strokeWidth={1} />
      <path d="M 270 143 L 222 143 L 222 112" fill="none" stroke={R1} strokeWidth={1} />
      {[0, 1].map((i) => (
        <rect key={`a-${i}`} x={236 + i * 16} y={43} width={10} height={12} fill={R0} fillOpacity={0.5} stroke={R0} strokeWidth={0.75} />
      ))}
      {[0, 1].map((i) => (
        <rect key={`b-${i}`} x={236 + i * 16} y={137} width={10} height={12} fill={R1} fillOpacity={0.5} stroke={R1} strokeWidth={0.75} />
      ))}
      <rect x={190} y={76} width={64} height={36} rx={5} fill="none" stroke={CTRL} strokeWidth={1.25} />
      <text x={222} y={98} textAnchor="middle" fontSize={10} fontWeight={700} fill={CTRL}>multiplex</text>
      <line x1={80} x2={190} y1={94} y2={94} stroke={CTRL} strokeWidth={1} />
      {out.map((rank, i) => (
        <rect key={i} x={92 + i * 15} y={88} width={10} height={12} fill={rank === 0 ? R0 : R1} fillOpacity={0.5} stroke={rank === 0 ? R0 : R1} strokeWidth={0.75} />
      ))}
      <text x={92} y={124} fontSize={10} fill={CTRL}>한 줄에 0·1을 번갈아</text>
      <text x={6} y={194} fontSize={10} fill={MUTED}>데이터 흐름만 표시 · 블록 수는 가정</text>
    </g>
  );
}

function Unbuffered() {
  return (
    <g>
      <Controller />
      <path d={`M 80 94 L 100 94 L 100 ${BUS_Y} L ${CHIPS[0] + CHIP_W / 2} ${BUS_Y}`} fill="none" stroke={CA} strokeWidth={1.25} />
      <Bus color={CA} />
      <Chips stacked={false} />
      <text x={104} y={120} fontSize={10} fill={CA}>제어기와 DRAM을 직접 연결</text>
    </g>
  );
}

export default function DimmLoadViz() {
  return (
    <SceneShell
      eyebrow="DIMM type"
      title="제어기가 직접 신호를 보내는 곳은 몇 군데일까?"
      description="왼쪽은 CPU의 메모리 제어기이고 오른쪽은 모듈의 DRAM이다. 앞의 세 장면에는 명령과 주소 신호만, 마지막 장면에는 데이터 흐름만 표시했다."
      note="부품 수와 쌓은 층수는 예시다. 지원하는 모듈 종류와 랭크 수, 채널당 모듈 수는 CPU와 보드 문서에서 확인한다."
      ariaLabel="UDIMM, RDIMM, 3DS RDIMM, MRDIMM에서 제어기와 DRAM 사이의 연결 비교"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox="0 0 360 200" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          {active === 0 && <Unbuffered />}
          {active === 1 && <Registered stacked={false} />}
          {active === 2 && <Registered stacked />}
          {active === 3 && <Mux />}
        </svg>
      )}
    />
  );
}
