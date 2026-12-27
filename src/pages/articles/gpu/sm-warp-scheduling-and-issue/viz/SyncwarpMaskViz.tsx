import SceneShell from "./SceneShell";

/**
 * 본문 대응: #thread-scheduling — __syncwarp(mask)의 호출 규칙. 네 자리만 그린 그림이다.
 * 호출 thread의 bit가 mask에 있어야 하고, mask에 포함된 종료하지 않은 thread는 같은 mask로 호출해야 한다.
 */
type LaneState = "call" | "away" | "outside";
const INK = "#64748b";
const ACCENT = "#2563eb";
const BAD = "#dc2626";
const BARRIER_X = 228;

const CASES: readonly { bits: readonly number[]; lanes: readonly { state: LaneState; order?: number; text: string; bad?: boolean }[]; verdict: string; ok: boolean }[] = [
  {
    bits: [1, 1, 1, 1],
    lanes: [{ state: "call", order: 2, text: "호출" }, { state: "call", order: 4, text: "호출" }, { state: "call", order: 1, text: "호출" }, { state: "call", order: 3, text: "호출" }],
    verdict: "규칙 충족 · 네 자리의 대기와 메모리 순서 보장",
    ok: true,
  },
  {
    bits: [1, 1, 1, 1],
    lanes: [{ state: "call", order: 1, text: "호출" }, { state: "call", order: 3, text: "호출" }, { state: "call", order: 2, text: "호출" }, { state: "away", text: "호출 없음", bad: true }],
    verdict: "규칙 위반 · 마스크에 있는 레인 3의 대응 호출 없음",
    ok: false,
  },
  {
    bits: [1, 1, 0, 1],
    lanes: [{ state: "call", order: 3, text: "호출" }, { state: "call", order: 1, text: "호출" }, { state: "call", order: 2, text: "자기 비트 0", bad: true }, { state: "call", order: 4, text: "호출" }],
    verdict: "규칙 위반 · 호출한 레인 2의 비트가 마스크에 없음",
    ok: false,
  },
  {
    bits: [1, 1, 0, 0],
    lanes: [{ state: "call", order: 2, text: "호출" }, { state: "call", order: 1, text: "호출" }, { state: "outside", text: "참여 안 함" }, { state: "outside", text: "참여 안 함" }],
    verdict: "규칙 충족 · 보장은 레인 0·1 사이에만",
    ok: true,
  },
];

const SCENES = [
  { label: "모두 호출", summary: "mask 1 1 1 1", note: "__syncwarp(mask)는 지정한 스레드들이 서로 기다리고 메모리 접근 순서를 지키도록 한다. 같은 워프의 스레드도 도착 시점이 다를 수 있어 도착 순서를 섞었다." },
  { label: "참여자가 빠짐", summary: "mask 1 1 1 1 · 호출 3개", note: "마스크에 포함된 스레드 중 아직 끝나지 않은 스레드는 같은 마스크로 대응하는 호출을 해야 한다. 레인 3이 다른 경로로 빠져 호출하지 않으면 이 규칙을 어긴다." },
  { label: "자기 비트 누락", summary: "마스크 1 1 0 1 · 호출 4개", note: "호출한 스레드의 비트가 마스크에 있어야 한다. 레인 2가 호출했는데 자기 비트는 0이다." },
  { label: "마스크 밖의 레인", summary: "마스크 1 1 0 0 · 호출 2개", note: "메모리 순서는 참여자 사이에서만 보장된다. 블록 전체나 다른 블록에 적용되지는 않는다. 임의로 마스크를 바꾸기 전에 누가 어떤 값을 언제 읽는지 확인한다." },
] as const;

export default function SyncwarpMaskViz() {
  return (
    <SceneShell
      eyebrow="__syncwarp(mask)의 참여 규칙"
      title="마스크에 표시한 레인과 호출한 레인이 맞아야 한다"
      description="참여할 스레드를 마스크에 1로 표시한다. 워프의 32자리 중 네 자리만 그렸다. 왼쪽부터 레인 0, 1, 2, 3 순이다. 동그라미 속 숫자는 도착 순서다."
      ariaLabel="마스크의 비트와 호출 여부가 참여 규칙을 충족하는지 비교"
      scenes={SCENES}
      render={(index) => {
        const item = CASES[index];
        const lastCall = item.lanes.reduce<number>((last, lane, row) => (lane.state === "call" ? row : last), 0);
        return (
          <svg viewBox="0 0 360 214" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[index].label}: ${item.verdict}`}>
            <text x={62} y={16} textAnchor="middle" fontSize={12} fill={INK}>bit</text>
            <text x={BARRIER_X} y={16} textAnchor="middle" fontSize={12} fontWeight={700} fill={ACCENT}>__syncwarp</text>
            <line x1={BARRIER_X} x2={BARRIER_X} y1={24} y2={52 + lastCall * 40 + 16} stroke={ACCENT} strokeWidth={1.25} />
            {item.lanes.map((lane, row) => {
              const y = 52 + row * 40;
              const bit = item.bits[row];
              return (
                <g key={row}>
                  <text x={0} y={y + 4} fontSize={12} fill={INK}>lane {row}</text>
                  <rect x={50} y={y - 12} width={24} height={24} rx={4} fill={bit ? ACCENT : "none"} opacity={bit ? 0.85 : 1} stroke={lane.bad && !bit ? BAD : INK} strokeWidth={1} />
                  <text x={62} y={y + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill={bit ? "#ffffff" : lane.bad ? BAD : INK}>{bit}</text>
                  {lane.state === "call" && (
                    <>
                      <line x1={84} x2={BARRIER_X - 14} y1={y} y2={y} stroke={INK} strokeWidth={1} />
                      <circle cx={BARRIER_X - 12} cy={y} r={10} fill={ACCENT} />
                      <text x={BARRIER_X - 12} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">{lane.order}</text>
                    </>
                  )}
                  {lane.state === "away" && <path d={`M84 ${y} H150 L176 ${y + 16}`} fill="none" stroke={BAD} strokeWidth={1} strokeDasharray="4 3" />}
                  {lane.state === "outside" && <line x1={84} x2={BARRIER_X + 2} y1={y} y2={y} stroke={INK} strokeWidth={1} strokeDasharray="2 4" />}
                  <text x={BARRIER_X + 12} y={y + 4} fontSize={12} fontWeight={lane.bad ? 700 : 400} fill={lane.bad ? BAD : INK}>{lane.text}</text>
                </g>
              );
            })}
            <text x={0} y={208} fontSize={12} fontWeight={700} fill={item.ok ? ACCENT : BAD}>{item.verdict}</text>
          </svg>
        );
      }}
    />
  );
}
