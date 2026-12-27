import SceneShell from "./SceneShell";

/**
 * 본문 대응: #peer-piece — PieceTracker::acquire_piece의 선택 순서.
 * B 평균 4초 → 10× 문턱 40초, 3× 문턱 12초. 10× steal → 새 일(priority → queue) → 3× steal → NoneAvailable.
 * 44초·39초는 본문 수치, 10초는 경계를 보이려는 가정.
 */
const AVERAGE = 4;
const TEN_X = AVERAGE * 10;
const THREE_X = AVERAGE * 3;
const AXIS_MAX = 50;

const W = 300;
const H = 92;
const LEFT = 16;
const RIGHT = 284;
const AXIS_Y = 60;
const tx = (seconds: number) => LEFT + (seconds / AXIS_MAX) * (RIGHT - LEFT);

type RowState = "idle" | "pass" | "decide" | "skip";

interface StealScene {
  label: string;
  summary: string;
  note: string;
  elapsed: number | null;
  rows: readonly { state: RowState; text: string }[];
  result: string;
}

const SCENES: readonly StealScene[] = [
  {
    label: "B의 평균으로 두 기준을 정한다",
    summary: "4×10 = 40초 · 4×3 = 12초",
    note: "일을 넘겨받으려는 B가 한 조각에 들인 평균 시간은 4초다. 평균의 10배와 3배를 쓰는 방식은 rqbit v9.0.1의 선택이다. 다른 비트토렌트 클라이언트는 다른 기준을 쓸 수 있다.",
    elapsed: null,
    rows: [
      { state: "idle", text: "40초 이상 붙잡힌 piece?" },
      { state: "idle", text: "priority → queue에서 찾기" },
      { state: "idle", text: "12초 이상 붙잡힌 piece?" },
    ],
    result: "아직 판단 전",
  },
  {
    label: "A가 44초째 붙잡고 있으면",
    summary: "44 ≥ 40 → 첫 칸에서 결정",
    note: "첫 기준인 10배를 넘었다. 새 일을 찾기 전에 B가 1번 조각을 넘겨받는다. 담당을 A에서 B로 바꾸고 시작 시각을 다시 잰다. A에게 보낸 같은 조각의 요청은 취소한다.",
    elapsed: 44,
    rows: [
      { state: "decide", text: "44 ≥ 40 → steal" },
      { state: "skip", text: "보지 않음" },
      { state: "skip", text: "보지 않음" },
    ],
    result: "Stolen(piece 1, A)",
  },
  {
    label: "39초이고 B가 받을 새 일이 있으면",
    summary: "39 < 40 → 새 일 예약",
    note: "39초는 평균의 10배에 못 미친다. 스트림이 곧 읽을 조각과 일반 대기열에서 차례로 B가 가진 조각을 찾아 예약한다. 1번 조각은 여전히 A가 맡는다.",
    elapsed: 39,
    rows: [
      { state: "pass", text: "39 < 40 → 다음 칸" },
      { state: "decide", text: "찾음 → 예약" },
      { state: "skip", text: "보지 않음" },
    ],
    result: "Reserved(새 piece)",
  },
  {
    label: "39초이고 새 일이 없으면",
    summary: "39 ≥ 12 → 마지막 칸에서 steal",
    note: "새 조각이 하나도 없으면 마지막으로 3배 기준을 적용한다. 39초는 12초보다 길어 B가 1번 조각을 넘겨받는다.",
    elapsed: 39,
    rows: [
      { state: "pass", text: "39 < 40 → 다음 칸" },
      { state: "pass", text: "없음 → 다음 칸" },
      { state: "decide", text: "39 ≥ 12 → steal" },
    ],
    result: "Stolen(piece 1, A)",
  },
  {
    label: "10초이고 새 일이 없으면 (가정)",
    summary: "10 < 12 → 줄 일이 없음",
    note: "10초는 두 기준 모두에 못 미치는 예다. 새 일도 없고 넘겨받을 조각도 없어 B는 이번에 조각을 배정받지 못한다.",
    elapsed: 10,
    rows: [
      { state: "pass", text: "10 < 40 → 다음 칸" },
      { state: "pass", text: "없음 → 다음 칸" },
      { state: "pass", text: "10 < 12 → 해당 없음" },
    ],
    result: "NoneAvailable",
  },
];

const ROW_TITLES = ["① 10× steal", "② 새 일 예약", "③ 3× steal"] as const;

const ROW_STYLE: Record<RowState, string> = {
  idle: "border-border text-muted-foreground",
  pass: "border-border text-muted-foreground",
  decide: "border-[#2563eb] bg-[#2563eb]/10 font-bold text-foreground",
  skip: "border-dashed border-border/60 text-muted-foreground/60",
};

export default function PieceStealOrderViz() {
  return (
    <SceneShell
      eyebrow="piece 선택 순서"
      title="B는 위에서부터 세 조건을 살펴보고 처음 맞는 곳에서 멈춘다"
      description="담당 변경(steal)은 한 피어가 오래 맡은 조각을 B에게 넘기는 일이다. 축은 A가 1번 조각을 맡은 시간이고 단위는 초다. 세 칸의 번호는 rqbit 9.0.1이 확인하는 순서다. B가 전송을 허용받았고 1번 조각을 가졌으며 잠금을 얻을 수 있다고 가정한다."
      ariaLabel="평균 4초인 peer B가 10배 문턱 40초, 새 일 예약, 3배 문턱 12초 순서로 piece를 고르는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 lg:grid lg:grid-cols-2 lg:items-center lg:gap-6">
            <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[440px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
              <rect x={tx(THREE_X)} y={AXIS_Y - 14} width={tx(TEN_X) - tx(THREE_X)} height={14} fill="#d97706" opacity={0.14} />
              <rect x={tx(TEN_X)} y={AXIS_Y - 14} width={RIGHT - tx(TEN_X)} height={14} fill="#dc2626" opacity={0.14} />
              <line x1={LEFT} x2={RIGHT} y1={AXIS_Y} y2={AXIS_Y} stroke="#94a3b8" strokeWidth={1} />
              {[0, THREE_X, TEN_X, AXIS_MAX].map((tick) => (
                <g key={tick}>
                  <line x1={tx(tick)} x2={tx(tick)} y1={AXIS_Y - 14} y2={AXIS_Y + 4} stroke="#94a3b8" strokeWidth={1} />
                  <text x={tx(tick)} y={AXIS_Y + 16} textAnchor="middle" fontSize={11} fill="#64748b">{tick}초</text>
                </g>
              ))}
              <text x={tx(THREE_X) + 3} y={AXIS_Y - 18} fontSize={11} fill="#b45309">3× = 12초</text>
              <text x={tx(TEN_X) + 3} y={AXIS_Y - 18} fontSize={11} fill="#b91c1c">10× = 40초</text>
              <text x={LEFT} y={AXIS_Y + 30} fontSize={11} fill="#64748b">A가 piece 1을 붙잡은 시간</text>
              {scene.elapsed !== null && (
                <g>
                  <line x1={tx(scene.elapsed)} x2={tx(scene.elapsed)} y1={14} y2={AXIS_Y} stroke="#2563eb" strokeWidth={1.25} />
                  <circle cx={tx(scene.elapsed)} cy={AXIS_Y} r={3.5} fill="#2563eb" />
                  <text x={tx(scene.elapsed)} y={11} textAnchor={scene.elapsed > 30 ? "end" : "start"} dx={scene.elapsed > 30 ? -5 : 5} fontSize={12} fontWeight={700} fill="#2563eb">
                    {scene.elapsed}초
                  </text>
                </g>
              )}
            </svg>
            <div className="min-w-0">
            <ol className="mt-3 space-y-1.5 lg:mt-0">
              {scene.rows.map((row, index) => (
                <li key={ROW_TITLES[index]} className={`grid grid-cols-[5.75rem_minmax(0,1fr)] items-center gap-2 rounded-lg border px-3 py-2 text-xs leading-5 sm:text-sm ${ROW_STYLE[row.state]}`}>
                  <span className="font-semibold">{ROW_TITLES[index]}</span>
                  <span className="break-keep">{row.text}</span>
                </li>
              ))}
            </ol>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-2 text-xs sm:text-sm">
              <span className="text-muted-foreground">결과</span>
              <strong className="font-mono text-[#2563eb]">{scene.result}</strong>
            </p>
            </div>
          </div>
        );
      }}
    />
  );
}
