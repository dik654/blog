import SceneShell from "./SceneShell";

/**
 * 본문 대응: #snappy-encoding — 압축한 입력의 크기와 원문의 길이를 각각 확인한다.
 * n = 10 MiB = 10,485,760 B, ⌊n/6⌋ = 1,747,626, C_max = 32 + n + ⌊n/6⌋ = 12,233,418.
 * 상한 눈금만 실제 비율로 그리고, 입력 크기는 어느 구간에 드는지만 보인다(크기 가정).
 */
const RAW = 10_485_760;
const SLACK = Math.floor(RAW / 6);
const FIXED = 32;
const C_MAX = FIXED + RAW + SLACK;
const AXIS_MAX = 16 * 1_048_576;

const W = 360;
const LEFT = 12;
const RIGHT = 348;
const xOf = (bytes: number) => LEFT + (bytes / AXIS_MAX) * (RIGHT - LEFT);

type Zone = "ok" | "over" | "skip";

const SCENES = [
  {
    label: "상한의 구성",
    summary: "C_max = 12,233,418 bytes",
    note: "원문 상한 n은 10 MiB로 10,485,760바이트다. 여기에 32와 n을 6으로 나눈 몫 1,747,626을 더하면 12,233,418바이트다. 압축한 결과가 원문보다 조금 클 수도 있어 여유를 둔다.",
    wire: "skip" as Zone,
    decoded: "skip" as Zone,
    stop: -1,
  },
  {
    label: "압축 입력의 길이",
    summary: "① 압축 상한에서 거절",
    note: "압축한 데이터가 12,233,418바이트를 넘으면 거기서 멈춘다. 처리할 입력의 크기를 제한하는 단계다. 이때는 원문의 길이를 구하거나 압축을 풀지 않는다.",
    wire: "over" as Zone,
    decoded: "skip" as Zone,
    stop: 1,
  },
  {
    label: "예상 원문 길이",
    summary: "② 해제 크기 상한에서 거절",
    note: "받은 데이터가 작아도 snappy.DecodedLen이 알려 주는 원문 길이는 클 수 있다. 이 길이가 10 MiB를 넘으면 원문을 담을 메모리를 할당하기 전에 거절한다.",
    wire: "ok" as Zone,
    decoded: "over" as Zone,
    stop: 2,
  },
  {
    label: "두 상한 통과",
    summary: "이제 블록을 읽을 차례",
    note: "두 크기가 한도 안에 들면 메모리를 할당하고 압축을 풀어 포크에 맞는 SSZ 형식으로 읽는다. 전파할 수 있는지 알려면 서명과 제안자, 부모 블록과 슬롯까지 확인해야 한다.",
    wire: "ok" as Zone,
    decoded: "ok" as Zone,
    stop: 3,
  },
] as const;

const GATES = ["받은 값", "① 압축 상한", "② 원문 상한", "SSZ 읽기"] as const;

function ZoneRuler({ y, label, bound, boundLabel, zone }: { y: number; label: string; bound: number; boundLabel: string; zone: Zone }) {
  const bx = xOf(bound);
  const okFill = zone === "ok" ? "#16a34a" : "#94a3b8";
  const overFill = zone === "over" ? "#dc2626" : "#94a3b8";
  const tokenX = zone === "ok" ? (LEFT + bx) / 2 : (bx + RIGHT) / 2;
  return (
    <g>
      <text x={LEFT} y={y - 10} fontSize={11} fontWeight={700} fill="#475569">{label}</text>
      <rect x={LEFT} y={y} width={bx - LEFT} height={14} rx={2} fill={okFill} opacity={zone === "ok" ? 0.28 : 0.12} />
      <rect x={bx} y={y} width={RIGHT - bx} height={14} rx={2} fill={overFill} opacity={zone === "over" ? 0.28 : 0.12} />
      <line x1={bx} x2={bx} y1={y - 4} y2={y + 18} stroke="#0f172a" strokeWidth={1.25} />
      <text x={bx} y={y + 30} textAnchor="middle" fontSize={10} fill="#334155">{boundLabel}</text>
      <text x={(LEFT + bx) / 2} y={y + 30} textAnchor="middle" fontSize={10} fill="#64748b">허용</text>
      <text x={(bx + RIGHT) / 2} y={y + 30} textAnchor="middle" fontSize={10} fill="#64748b">초과</text>
      {zone === "skip" ? (
        <text x={(LEFT + RIGHT) / 2} y={y + 11} textAnchor="middle" fontSize={10} fill="#64748b">계산하지 않음</text>
      ) : (
        <g>
          <rect x={tokenX - 34} y={y - 1} width={68} height={16} rx={8} fill="#ffffff" stroke={zone === "ok" ? "#16a34a" : "#dc2626"} strokeWidth={1.25} />
          <text x={tokenX} y={y + 11} textAnchor="middle" fontSize={10} fontWeight={700} fill={zone === "ok" ? "#15803d" : "#b91c1c"}>
            {zone === "ok" ? "이 입력 ✓" : "이 입력 ✕"}
          </text>
        </g>
      )}
    </g>
  );
}

function Composition() {
  const x0 = xOf(0);
  const xFixed = xOf(FIXED);
  const xRaw = xOf(FIXED + RAW);
  const xMax = xOf(C_MAX);
  const xRawOnly = xOf(RAW);
  return (
    <svg viewBox={`0 0 ${W} 150`} className="mx-auto h-auto w-full max-w-[460px]" role="img" aria-label="압축 입력 상한 12,233,418 bytes의 구성">
      <text x={LEFT} y={18} fontSize={11} fontWeight={700} fill="#475569">원문 상한 n (압축을 푼 뒤)</text>
      <rect x={x0} y={26} width={xRawOnly - x0} height={18} rx={2} fill="#64748b" opacity={0.75} />
      <text x={xRawOnly + 4} y={39} fontSize={10} fill="#334155">10,485,760</text>
      <text x={LEFT} y={72} fontSize={11} fontWeight={700} fill="#475569">압축 입력 상한 C_max (wire)</text>
      <rect x={xFixed} y={80} width={xRaw - xFixed} height={18} rx={2} fill="#64748b" opacity={0.75} />
      <rect x={xRaw} y={80} width={xMax - xRaw} height={18} rx={2} fill="#2563eb" opacity={0.8} />
      <line x1={x0} x2={x0} y1={76} y2={102} stroke="#d97706" strokeWidth={1.25} />
      <text x={x0} y={116} fontSize={10} fill="#b45309">+32 고정 여유</text>
      <text x={(xFixed + xRaw) / 2} y={93} textAnchor="middle" fontSize={10} fontWeight={700} fill="#ffffff">n = 10,485,760</text>
      <text x={(xRaw + xMax) / 2} y={116} textAnchor="middle" fontSize={10} fill="#1d4ed8">+⌊n/6⌋ 1,747,626</text>
      <text x={xMax} y={136} textAnchor="end" fontSize={11} fontWeight={700} fill="#0f172a">= 12,233,418 bytes</text>
    </svg>
  );
}

export default function SnappyBoundsViz() {
  return (
    <SceneShell
      eyebrow="SSZ-Snappy 크기 검사"
      title="두 가지 길이를 어느 순서로 확인할까?"
      description="위쪽은 검사 순서다. 첫 장면에서 압축 입력 상한을 구한다. 다음 장면부터는 두 눈금에 상한을 실제 비율로 표시한다. 예시 입력은 어느 쪽에 드는지만 표시하고 정확한 크기는 정하지 않았다."
      note="Prysm v7.3.1의 메인넷 설정인 MAX_PAYLOAD_SIZE = 10 MiB를 기준으로 삼았다. SSZ 타입별 제한이 더 작다면 그 제한도 적용한다."
      ariaLabel="Snappy 압축 입력 상한과 해제 크기 상한이 각각 거르는 입력"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-4">
            <ol className="grid grid-cols-4 gap-1.5">
              {GATES.map((gate, index) => {
                const stopped = scene.stop === index && scene.stop !== 3;
                const reached = scene.stop >= index;
                const tone =
                  scene.stop < 0
                    ? "border-border text-muted-foreground"
                    : stopped
                      ? "border-red-600 text-red-700 dark:text-red-400"
                      : reached
                        ? "border-green-600 text-foreground"
                        : "border-dashed border-border text-muted-foreground/60";
                return (
                  <li key={gate} className={`min-w-0 break-keep rounded-lg border px-1 py-1.5 text-center text-[11px] font-semibold leading-4 ${tone}`}>
                    {gate}
                    <span className="mt-1 block text-[10px] font-normal">
                      {scene.stop < 0 ? `${index + 1}번째` : stopped ? "거절" : reached ? "도달" : "안 감"}
                    </span>
                  </li>
                );
              })}
            </ol>
            <div>
              {active === 0 ? (
                <Composition />
              ) : (
                <svg viewBox={`0 0 ${W} 150`} className="mx-auto h-auto w-full max-w-[460px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
                  <ZoneRuler y={26} label="① 받은 데이터의 크기" bound={C_MAX} boundLabel="12,233,418" zone={scene.wire} />
                  <ZoneRuler y={98} label="② DecodedLen이 알려 준 원문 크기" bound={RAW} boundLabel="10 MiB" zone={scene.decoded} />
                </svg>
              )}
            </div>
          </div>
        );
      }}
    />
  );
}
