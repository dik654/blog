import PayloadSceneShell from "./PayloadSceneShell";

/**
 * 본문 대응: #selection — pool 순서는 탐색 순서일 뿐이고, 남은 gas에 안 들어가는 거래는
 * dependent 거래와 함께 빠지며, gas·blob·encoded size는 한 점수로 합치지 않는다.
 * 숫자: #candidate 예시의 block gas limit 100,000과 거래 gas 21,000·40,000·30,000(합 91,000).
 * X(gas limit 50,000)와 X+1, 그리고 pool이 내준 순서는 설명용 가정이다.
 * 21,000 + 40,000 = 61,000 → 남은 39,000 < 50,000 → X 제외 → 61,000 + 30,000 = 91,000.
 */
const LIMIT = 100000;
const AXIS_MAX = 120000;

type Status = "wait" | "in" | "skip" | "drop";
type Check = "pass" | "fail" | "none" | "na";

interface Tx {
  id: string;
  gas: number;
  blob: boolean;
}

const POOL: readonly Tx[] = [
  { id: "A", gas: 21000, blob: false },
  { id: "B", gas: 40000, blob: false },
  { id: "X", gas: 50000, blob: false },
  { id: "X+1", gas: 0, blob: false },
  { id: "C", gas: 30000, blob: true },
];

interface SceneSpec {
  label: string;
  summary: string;
  note: string;
  status: readonly Status[];
  focus: number;
  used: number;
  overflow: number;
  checks: readonly [Check, Check, Check];
  texts?: readonly [string, string, string];
}

const SCENES: readonly SceneSpec[] = [
  {
    label: "첫 거래 A",
    summary: "0 + 21,000 ≤ 100,000",
    note: "대기열에서 받은 순서대로 거래를 검사한다. A는 가스가 충분하므로 실행한다. 21,000을 썼다.",
    status: ["in", "wait", "wait", "wait", "wait"],
    focus: 0,
    used: 21000,
    overflow: 0,
    checks: ["pass", "none", "pass"],
  },
  {
    label: "둘째 거래 B",
    summary: "21,000 + 40,000 = 61,000",
    note: "B까지 넣으면 블록 가스 한도 100,000 중 39,000이 남는다.",
    status: ["in", "in", "wait", "wait", "wait"],
    focus: 1,
    used: 61000,
    overflow: 0,
    checks: ["pass", "none", "pass"],
  },
  {
    label: "X 초과",
    summary: "61,000 + 50,000 = 111,000 > 100,000",
    note: "X의 한도를 50,000이라고 하자. 남은 양 39,000보다 커서 C보다 앞서도 넣지 못한다. X와 같은 계정의 다음 순번인 X+1도 이번 탐색에서 함께 빠진다고 가정한다.",
    status: ["in", "in", "skip", "drop", "wait"],
    focus: 2,
    used: 61000,
    overflow: 50000,
    checks: ["fail", "na", "na"],
  },
  {
    label: "블롭 거래 C",
    summary: "61,000 + 30,000 = 91,000",
    note: "C는 30,000이 필요해 39,000 안에 들어간다. 블롭 수는 포크와 사용자가 정한 상한과 각각 비교한다. 사이드카가 BlobStore에 있고 형식도 맞아 이 검사들을 통과했다고 가정한다.",
    status: ["in", "in", "skip", "drop", "in"],
    focus: 4,
    used: 91000,
    overflow: 0,
    checks: ["pass", "pass", "pass"],
  },
  {
    label: "세 공간 따로",
    summary: "가스 91,000 · 블롭 수와 바이트 수는 별도",
    note: "A와 B, C가 들어간 블록은 가스를 91,000 쓴다. 가스와 블롭 수, Osaka부터 검사하는 RLP 바이트 수는 단위가 달라 각각 한도와 비교한다.",
    status: ["in", "in", "skip", "drop", "in"],
    focus: -1,
    used: 91000,
    overflow: 0,
    checks: ["pass", "pass", "pass"],
    texts: ["91,000 / 100,000 gas", "블롭 수 / 한도", "블록 크기 / RLP 한도"],
  },
];

const X0 = 12;
const X1 = 348;
const gx = (gas: number) => X0 + (gas / AXIS_MAX) * (X1 - X0);
const fmt = (n: number) => n.toLocaleString("en-US");

const STATUS_STYLE: Record<Status, { box: string; text: string; tag: string }> = {
  wait: { box: "border-border text-muted-foreground", text: "", tag: "대기" },
  in: { box: "border-primary bg-primary/5", text: "text-primary", tag: "포함" },
  skip: { box: "border-dashed border-red-600", text: "text-red-700 dark:text-red-400", tag: "가스 초과" },
  drop: { box: "border-dashed border-red-600/60 text-muted-foreground", text: "text-red-700 dark:text-red-400", tag: "함께 제외" },
};

const CHECK_TEXT: Record<Check, string> = {
  pass: "통과",
  fail: "초과 → 제외",
  none: "블롭 없음",
  na: "—",
};

const SEG_COLOR = ["#2563eb", "#3b82f6", "", "", "#0891b2"] as const;

function GasBar({ scene }: { scene: SceneSpec }) {
  const included = POOL.map((tx, i) => ({ tx, i })).filter(({ i }) => scene.status[i] === "in");
  const segments = included.reduce<{ id: string; start: number; end: number; color: string }[]>((acc, { tx, i }) => {
    const start = acc.length ? acc[acc.length - 1].end : 0;
    return [...acc, { id: tx.id, start, end: start + tx.gas, color: SEG_COLOR[i] }];
  }, []);
  return (
    <svg viewBox="0 0 360 92" className="mx-auto h-auto w-full max-w-[400px]" role="img" aria-label={`가스 사용량 ${fmt(scene.used)} / ${fmt(LIMIT)}`}>
      <text x={X0} y={12} fontSize={10} fill="#64748b">Execution gas (block gas limit 100,000)</text>
      <rect x={X0} y={22} width={gx(LIMIT) - X0} height={26} fill="none" stroke="#94a3b8" strokeWidth={1} rx={3} />
      {segments.map((seg) => (
        <g key={seg.id}>
          <rect x={gx(seg.start)} y={22} width={gx(seg.end) - gx(seg.start)} height={26} fill={seg.color} opacity={0.85} />
          <text x={(gx(seg.start) + gx(seg.end)) / 2} y={39} textAnchor="middle" fontSize={10} fontWeight={700} fill="#ffffff">
            {seg.id} {fmt(seg.end - seg.start)}
          </text>
        </g>
      ))}
      {scene.overflow > 0 && (
        <g>
          <rect x={gx(scene.used)} y={24} width={gx(scene.used + scene.overflow) - gx(scene.used)} height={22} fill="none" stroke="#dc2626" strokeWidth={1.25} strokeDasharray="4 3" />
          <text x={(gx(scene.used) + gx(scene.used + scene.overflow)) / 2} y={39} textAnchor="middle" fontSize={10} fontWeight={700} fill="#dc2626">X 50,000</text>
        </g>
      )}
      <line x1={gx(LIMIT)} x2={gx(LIMIT)} y1={16} y2={56} stroke="#0f172a" strokeWidth={1.25} />
      <text x={gx(LIMIT)} y={68} textAnchor="middle" fontSize={9} fill="#475569">한도 100,000</text>
      <text x={X0} y={68} fontSize={9} fill="#475569">0</text>
      <text x={X0} y={86} fontSize={10} fontWeight={700} fill="#2563eb">
        사용 {fmt(scene.used)} · 남은 공간 {fmt(LIMIT - scene.used)}
      </text>
    </svg>
  );
}

export default function GasBudgetSelectionViz() {
  return (
    <PayloadSceneShell
      eyebrow="한 번의 조립에서 거래를 고르는 과정"
      title="대기열에서 먼저 나와도 남은 공간을 넘으면 뺀다"
      description="위 칸은 거래를 살피는 순서, 막대는 블록에서 쓴 가스량이다. 아래 세 칸은 서로 다른 한도를 나타낸다. 가스량은 다음 공식과 같다. X와 X+1, 대기 순서는 가정이다."
      note="앞 거래가 있어야 실행할 수 있는 거래로 같은 계정의 다음 순번을 가정했다. 남은 가스는 다음 거래의 한도와 비교한다. 이 예에서는 각 거래의 한도와 실제 사용량을 같게 뒀다."
      ariaLabel="대기 순서로 거래를 살피며 가스 한도를 넘는 거래와 그 뒤에만 실행할 수 있는 거래를 빼는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-3">
            <div className="grid grid-cols-5 gap-1.5">
              {POOL.map((tx, i) => {
                const style = STATUS_STYLE[scene.status[i]];
                return (
                  <div key={tx.id} className={`min-w-0 rounded-md border px-1 py-2 text-center ${style.box} ${i === scene.focus ? "ring-1 ring-primary" : ""}`}>
                    <span className="block font-mono text-xs font-bold">{tx.id}</span>
                    <span className="block text-[9px] leading-4 text-muted-foreground sm:text-[10px]">
                      {tx.id === "X+1" ? "X에 의존" : `${fmt(tx.gas)}${tx.blob ? " · blob" : ""}`}
                    </span>
                    <span className={`block text-[9px] font-bold leading-4 sm:text-[10px] ${style.text}`}>{style.tag}</span>
                  </div>
                );
              })}
            </div>
            <p className="text-[10px] text-muted-foreground">← 대기열에서 살펴볼 순서 (가정)</p>
            <GasBar scene={scene} />
            <div className="grid grid-cols-3 gap-px bg-border p-px text-center text-[10px] leading-4 sm:text-xs">
              {(["Execution gas", "블롭 수와 첨부 자료", "인코딩한 크기 (Osaka부터)"] as const).map((title, k) => {
                const check = scene.checks[k];
                return (
                  <div key={title} className="min-w-0 bg-background px-1 py-2">
                    <strong className="block break-keep">{title}</strong>
                    <span className={`mt-1 block break-keep ${check === "fail" ? "font-bold text-red-700 dark:text-red-400" : check === "pass" ? "font-bold text-primary" : "text-muted-foreground"}`}>
                      {scene.texts ? scene.texts[k] : k === 2 && check === "pass" ? "RLP 한도 이내 (가정)" : CHECK_TEXT[check]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }}
    />
  );
}
