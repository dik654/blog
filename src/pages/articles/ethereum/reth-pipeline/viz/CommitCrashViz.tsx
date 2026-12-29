import PipelineSceneShell from "./PipelineSceneShell";

/**
 * 본문 대응: #commit — output과 checkpoint를 같은 RW provider transaction에 넣고 commit합니다.
 * 왼쪽 = runner가 밟는 순서와 종료 지점. 오른쪽 = 재시작한 노드가 DB에서 보는 상태.
 * 숫자는 글의 가정(checkpoint 99, threshold 64 → 첫 batch 100..163)을 그대로 씁니다.
 * 마지막 장면은 글이 "기존 글의 설명"이라 부른 두 단계 모델로, 현재 runner의 정상 contract가 아닙니다.
 */

type RowState = "done" | "skip" | "fail";

interface Row {
  title: string;
  body: string;
  /** 이 단계가 끝나도 아직 외부에 공개되지 않은 쓰기인지 */
  hidden: boolean;
}

const CURRENT: readonly Row[] = [
  { title: "쓰기 준비", body: "트랜잭션을 연다", hidden: true },
  { title: "stage.execute", body: "100…163 결과를 쓴다", hidden: true },
  { title: "save_stage_checkpoint", body: "163까지 처리했다고 적는다", hidden: true },
  { title: "provider.commit", body: "결과와 진행 지점을 함께 공개한다", hidden: false },
  { title: "post_execute_commit", body: "확정 뒤 후속 함수를 호출한다", hidden: false },
];

const OLD: readonly Row[] = [
  { title: "stage.execute", body: "100…163 결과를 쓴다", hidden: true },
  { title: "output commit", body: "100…163 결과만 공개한다", hidden: false },
  { title: "진도 기록", body: "163을 나중에 적는다", hidden: false },
  { title: "", body: "", hidden: false },
  { title: "", body: "", hidden: false },
];

interface Scene {
  label: string;
  summary: string;
  note: string;
  rows: readonly Row[];
  /** 이 행 뒤에서 process가 끝납니다. null이면 종료 없음 */
  crashAfter: number | null;
  failRow: number | null;
  checkpoint: 99 | 163;
  outputVisible: boolean;
  verdict: string;
  gap: boolean;
}

const SCENES: readonly Scene[] = [
  {
    label: "결과를 쓴 뒤 종료",
    summary: "재시작 → 100부터",
    note: "100번부터 163번까지 처리한 결과는 트랜잭션 안에만 있다. 저장을 확정하기 전에 프로그램이 종료되면 쓰던 결과는 공개되지 않는다. 진행 지점은 여전히 99번이므로 100번부터 다시 계산한다.",
    rows: CURRENT,
    crashAfter: 1,
    failRow: null,
    checkpoint: 99,
    outputVisible: false,
    verdict: "결과와 진행 지점이 모두 99번",
    gap: false,
  },
  {
    label: "진도를 적은 뒤 종료",
    summary: "재시작 → 여전히 100부터",
    note: "save_stage_checkpoint로 163까지 적었어도 아직 저장을 확정하지 않았다. 결과와 진도 모두 공개되지 않아 앞 장면처럼 다시 시작한다.",
    rows: CURRENT,
    crashAfter: 2,
    failRow: null,
    checkpoint: 99,
    outputVisible: false,
    verdict: "결과와 진행 지점이 모두 99번",
    gap: false,
  },
  {
    label: "확정 직후 종료",
    summary: "재시작 → 164부터",
    note: "provider.commit이 끝나면 100번부터 163번까지의 결과와 진행 지점 163이 함께 저장된다. 다시 켜면 164번부터 이어 간다.",
    rows: CURRENT,
    crashAfter: 3,
    failRow: null,
    checkpoint: 163,
    outputVisible: true,
    verdict: "결과와 진행 지점이 모두 163번",
    gap: false,
  },
  {
    label: "후속 함수 실패",
    summary: "저장한 163은 그대로",
    note: "post_execute_commit은 저장을 마친 뒤에 호출한다. 이 함수가 진행 지점을 저장하는 일까지 맡지 않는다. 함수가 실패해도 앞선 트랜잭션은 취소되지 않는다.",
    rows: CURRENT,
    crashAfter: null,
    failRow: 4,
    checkpoint: 163,
    outputVisible: true,
    verdict: "결과와 진행 지점 모두 163번 유지",
    gap: false,
  },
  {
    label: "둘을 따로 저장한다면?",
    summary: "결과만 앞서 보인다",
    note: "결과를 먼저 확정하고 나중에 진도를 적는다고 가정하자. 그사이 프로그램이 끝나면 163번까지 처리한 결과와 진행 지점 99가 함께 보인다. 실제 실행기는 두 기록을 한 트랜잭션으로 묶는다.",
    rows: OLD,
    crashAfter: 1,
    failRow: null,
    checkpoint: 99,
    outputVisible: true,
    verdict: "결과는 163번까지, 진도는 99번",
    gap: true,
  },
];

const rowState = (scene: Scene, index: number): RowState => {
  if (scene.failRow === index) return "fail";
  if (scene.crashAfter === null) return "done";
  return index <= scene.crashAfter ? "done" : "skip";
};

/** 재시작 뒤 보이는 범위를 99..163 축에 그립니다. */
function RangeBar({ checkpoint, outputVisible, gap }: { checkpoint: number; outputVisible: boolean; gap: boolean }) {
  const L = 22;
  const R = 218;
  const x = (block: number) => L + ((block - 99) / (163 - 99)) * (R - L);
  const cpX = x(checkpoint);
  return (
    <svg viewBox="0 0 240 92" className="h-auto w-full max-w-[320px]" role="img" aria-label={`다시 켠 뒤 진행 지점 ${checkpoint}, 100…163 결과 ${outputVisible ? "보임" : "보이지 않음"}`}>
      <text x={L} y={14} fontSize={10} fill="#64748b">output 100..163</text>
      <rect x={x(99.5)} y={20} width={x(163) - x(99.5)} height={16} rx={2} fill={outputVisible ? (gap ? "#d97706" : "#2563eb") : "none"} fillOpacity={outputVisible ? 0.85 : 0} stroke={outputVisible ? "none" : "#94a3b8"} strokeWidth={1} strokeDasharray="4 3" />
      {!outputVisible && <text x={(x(99.5) + x(163)) / 2} y={32} textAnchor="middle" fontSize={10} fill="#64748b">보이지 않음</text>}
      <line x1={L} x2={R} y1={50} y2={50} stroke="#94a3b8" strokeWidth={1} />
      <text x={L} y={66} textAnchor="middle" fontSize={10} fill="#64748b">99</text>
      <text x={R} y={66} textAnchor="end" fontSize={10} fill="#64748b">163</text>
      <path d={`M ${cpX} 44 l -6 -9 h 12 z`} fill={gap ? "#d97706" : "#0f766e"} />
      <text x={checkpoint === 99 ? cpX + 8 : cpX - 8} y={84} textAnchor={checkpoint === 99 ? "start" : "end"} fontSize={11} fontWeight={700} fill={gap ? "#b45309" : "#0f766e"}>
        checkpoint {checkpoint}
      </text>
    </svg>
  );
}

export default function CommitCrashViz() {
  return (
    <PipelineSceneShell
      eyebrow="종료 지점별 재시작 상태"
      title="저장을 확정하기 전에 끝나면 99번, 그 뒤에 끝나면 163번까지 남는다"
      description="왼쪽은 저장하는 순서와 프로그램이 끝난 지점(✕)이다. 오른쪽은 다시 켠 노드가 읽은 값이다. 99번과 처리 범위 100번부터 163번까지는 설명을 위한 예다."
      note="트랜잭션을 확정하면 그 안에 쓴 값이 한꺼번에 저장되고 공개된다. 마지막 장면은 두 기록을 따로 저장하는 경우를 가정했다."
      ariaLabel="종료 시점에 따라 다시 켠 노드가 읽는 진행 지점과 처리 범위를 비교한다."
      scenes={SCENES}
      render={(index) => {
        const scene = SCENES[index];
        return (
          <div className="grid min-w-0 gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] sm:gap-6">
            <ol className="min-w-0 space-y-2" aria-label={scene.gap ? "따로 저장한다고 가정한 순서" : "실제 저장 순서"}>
              {scene.rows.map((row, rowIndex) => {
                const state = rowState(scene, rowIndex);
                const empty = row.title === "";
                return (
                  <li key={rowIndex} className="relative min-w-0">
                    <div
                      className={`grid min-h-[2.5rem] grid-cols-[1.5rem_minmax(0,1fr)_auto] items-center gap-2 border px-2 py-1 ${
                        empty ? "invisible border-transparent" : state === "fail" ? "border-red-600/70" : state === "done" ? "border-border bg-background" : "border-dashed border-border/60"
                      }`}
                      aria-hidden={empty || undefined}
                    >
                      <span className="font-mono text-[10px] font-bold text-muted-foreground">{String(rowIndex + 1).padStart(2, "0")}</span>
                      <span className="min-w-0">
                        <strong className={`block break-all font-mono text-[11px] leading-4 ${state === "skip" ? "text-muted-foreground/60" : ""}`}>{row.title}</strong>
                        <span className={`block break-keep text-[11px] leading-4 ${state === "skip" ? "text-muted-foreground/50" : "text-muted-foreground"}`}>{row.body}</span>
                      </span>
                      <span className="text-right text-[10px] font-bold leading-4">
                        <span className={`block whitespace-nowrap ${state === "fail" ? "text-red-700 dark:text-red-400" : state === "skip" ? "text-muted-foreground/50" : row.hidden ? "text-muted-foreground" : "text-primary"}`}>
                          {state === "fail" ? "✕ 후속 함수 실패" : state === "skip" ? "실행 안 됨" : row.hidden ? "미공개" : "공개"}
                        </span>
                        <span className={`block whitespace-nowrap text-red-700 dark:text-red-400 ${scene.crashAfter === rowIndex ? "" : "invisible"}`} aria-hidden={scene.crashAfter !== rowIndex || undefined}>✕ 이 뒤 종료</span>
                      </span>
                    </div>
                    {scene.crashAfter === rowIndex && <span aria-hidden="true" className="absolute -bottom-[5px] left-0 right-0 h-px bg-red-600" />}
                  </li>
                );
              })}
            </ol>
            <div className="min-w-0 border-t border-border pt-3 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
              <p className="text-xs font-bold text-muted-foreground">다시 켠 노드가 읽은 값</p>
              <div className="mt-3"><RangeBar checkpoint={scene.checkpoint} outputVisible={scene.outputVisible} gap={scene.gap} /></div>
              <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5 text-xs leading-5">
                <dt className="text-muted-foreground">다음 시작</dt>
                <dd className="font-mono font-bold">{scene.checkpoint + 1}</dd>
                <dt className="text-muted-foreground">판정</dt>
                <dd className={`break-keep font-bold ${scene.gap ? "text-amber-700 dark:text-amber-400" : "text-primary"}`}>{scene.verdict}</dd>
              </dl>
            </div>
          </div>
        );
      }}
    />
  );
}
