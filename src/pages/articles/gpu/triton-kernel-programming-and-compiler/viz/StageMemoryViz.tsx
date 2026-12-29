import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: #launch-and-autotune — 단계마다 A 128×32 + B 32×128 = 8,192개, 값마다 2바이트.
 * 3단계 × 8,192 × 2 = 49,152바이트 = 48KiB. 1·2단계 값은 같은 식의 산술입니다.
 */
const BYTES_PER_STAGE = 8192 * 2;
const TOTAL = BYTES_PER_STAGE * 3;

const SCENES: readonly (ShellScene & { stages: number })[] = [
  { label: "한 벌", summary: "8,192개 × 2바이트 = 16,384바이트", note: "A 타일은 128 × 32칸, B 타일은 32 × 128칸이다. 각각 4,096개여서 합치면 8,192개다. FP16 한 값이 2바이트다.", stages: 1 },
  { label: "두 벌", summary: "2 × 16,384 = 32,768바이트", note: "단계가 하나 늘면 같은 양을 공유 메모리에 더 올려 둔다. 여기서는 비교를 위해 num_stages를 2로 잡았다.", stages: 2 },
  { label: "num_stages = 3", summary: "49,152바이트 = 48KiB", note: "세 벌에 8,192개씩, 한 값에 2바이트씩 든다. 단계가 늘면 읽는 동안 다른 계산을 더 할 수 있다. 공유 메모리 사용량이 늘면 한 SM에 함께 놓일 인스턴스 수는 줄 수 있다.", stages: 3 },
];

const A_COLOR = "#2563eb";
const B_COLOR = "#d97706";
const SCALE = 0.42;
const A_W = 32 * SCALE;
const A_H = 128 * SCALE;
const B_W = 128 * SCALE;
const B_H = 32 * SCALE;
const SLOT_W = 100;
const BAR_X = 10;
const BAR_W = 300;
const BAR_Y = 118;

export default function StageMemoryViz() {
  return (
    <SceneShell
      eyebrow="단계 수와 메모리"
      title="미리 읽을 단계마다 A와 B 타일 한 벌을 공유 메모리에 둔다"
      description="각 칸이 단계별로 받을 타일 한 벌이고 막대는 바이트 수다. SM은 GPU 안에서 스레드 블록을 받아 실행한다. 같은 블록의 스레드끼리 공유 메모리를 쓴다."
      note="이 예에서는 SM이 가진 공유 메모리 총량을 따로 정하지 않았다."
      ariaLabel="단계가 하나씩 늘어 세 단계가 될 때까지 공유 메모리에 올리는 양"
      scenes={SCENES}
      render={(active) => {
        const { stages } = SCENES[active];
        return (
          <svg viewBox="0 0 320 156" className="mx-auto block w-full max-w-[520px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {[0, 1, 2].map((slot) => {
              const on = slot < stages;
              const x = BAR_X + slot * (SLOT_W + 3);
              return (
                <g key={slot} opacity={on ? 1 : 0.22}>
                  <text x={x + SLOT_W / 2} y={12} textAnchor="middle" fontSize={12} fill="currentColor">
                    {slot + 1}단계
                  </text>
                  <rect x={x} y={20} width={SLOT_W} height={68} rx={3} fill="none" stroke="#64748b" strokeWidth={1} strokeDasharray={on ? undefined : "3 3"} />
                  <rect x={x + 8} y={27} width={A_W} height={A_H} fill={A_COLOR} fillOpacity={0.3} stroke={A_COLOR} strokeWidth={1} />
                  <rect x={x + 8 + A_W + 8} y={27} width={B_W} height={B_H} fill={B_COLOR} fillOpacity={0.3} stroke={B_COLOR} strokeWidth={1} />
                  <text x={x + 8 + A_W + 8} y={56} fontSize={11} fill="currentColor">A 128×32</text>
                  <text x={x + 8 + A_W + 8} y={70} fontSize={11} fill="currentColor">B 32×128</text>
                </g>
              );
            })}
            <text x={BAR_X} y={108} fontSize={12} fill="currentColor">공유 메모리 사용량 · 막대 끝이 세 벌</text>
            <rect x={BAR_X} y={BAR_Y} width={BAR_W} height={14} fill="#94a3b8" fillOpacity={0.18} stroke="#64748b" strokeWidth={1} />
            <rect x={BAR_X} y={BAR_Y} width={(BAR_W * stages * BYTES_PER_STAGE) / TOTAL} height={14} fill={A_COLOR} fillOpacity={0.5} />
            <text x={BAR_X + BAR_W} y={150} textAnchor="end" fontSize={13} fontWeight={700} fill="currentColor">
              {(stages * BYTES_PER_STAGE).toLocaleString("en-US")}바이트
            </text>
          </svg>
        );
      }}
    />
  );
}
