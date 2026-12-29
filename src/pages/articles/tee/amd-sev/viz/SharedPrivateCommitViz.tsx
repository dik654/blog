import SceneShell from "./SceneShell";

/**
 * 본문 대응: #memory-lifecycle — input copy → bounds/schema 검증 → protected computation → private commit → 최소 output copy.
 * SHARE: host-visible I/O bytes와 guest private bytes를 분리하고 exit protocol field를 untrusted input으로 검사한다.
 * 실패 표: Shared/private confusion → fail closed, RMP transition crash → page state receipt로 reconcile, 추측 재사용 금지.
 * crash 단계와 operation ID·page identity·generation·result digest 기록이 재시작 뒤 중복 commit·잘못된 page 재사용을 막는다.
 * op#7, page A, generation 3·4는 설명용 가정이다.
 */
const STEPS = ["입력 복사", "검증", "계산", "상태 확정", "출력 복사"] as const;
const AREA = ["공유 → 전용", "전용", "전용", "전용", "전용 → 공유"] as const;

type Cell = "done" | "commit" | "deny" | "crash" | "idle" | "dup" | "skip";

type Scene = {
  label: string;
  summary: string;
  cells: readonly Cell[];
  ledger: string;
  commits: number;
  note: string;
};

const SCENES: readonly Scene[] = [
  {
    label: "정상 순서",
    summary: "내부 상태 확정 1회",
    cells: ["done", "done", "done", "commit", "done"],
    ledger: "op#7 · 페이지 A 세대 3 · 확정 완료 · 결과 해시값",
    commits: 1,
    note: "호스트가 볼 수 있는 공유 페이지의 입력을 전용 영역으로 복사한다. 복사본을 검사한 뒤 계산하고 전용 페이지에서 상태를 한 번 확정한다. 외부에 보낼 결과만 마지막에 공유 페이지로 복사한다.",
  },
  {
    label: "통신 규약의 필드 오류",
    summary: "검증에서 멈춤 · 상태 확정 0회",
    cells: ["done", "deny", "idle", "idle", "idle"],
    ledger: "op#7 · 검증 실패 · 확정 전",
    commits: 0,
    note: "게스트에서 빠져나올 때 쓰는 통신 규약의 필드는 공유 페이지에 있어 하이퍼바이저도 쓸 수 있다. 외부 입력으로 보고 복사본의 범위나 형식이 맞지 않으면 계산과 상태 확정에 들어가지 않는다.",
  },
  {
    label: "공유와 전용 영역 혼동",
    summary: "버퍼 종류 불일치 → 거부",
    cells: ["done", "deny", "idle", "idle", "idle"],
    ledger: "op#7 · 버퍼 종류 불일치 · 확정 전",
    commits: 0,
    note: "입출력 버퍼의 종류가 예상한 공유 또는 전용과 다르면 처리를 거부한다. 호스트에 보이는 값과 전용 데이터를 섞지 않기 위해서다.",
  },
  {
    label: "상태 확정 전 중단",
    summary: "상태 확정 0회",
    cells: ["done", "done", "crash", "idle", "idle"],
    ledger: "op#7 · 페이지 A 세대 3 · 계산 중 멈춤",
    commits: 0,
    note: "상태를 확정하기 전에 멈췄으므로 이 실행에서 바꾼 전용 상태는 없다. 멈춘 단계를 기록해 둔 덕분에 다시 시작할 때 처음부터 처리해도 된다는 사실을 알 수 있다.",
  },
  {
    label: "상태 확정 뒤 중단 · 기록 없이 재시도",
    summary: "상태 확정 2회 가능",
    cells: ["done", "done", "done", "dup", "done"],
    ledger: "기록 없음 · 확정 여부를 알 수 없음",
    commits: 2,
    note: "상태를 확정하고 출력을 복사하다 멈췄다. 기록이 없으면 다시 시작할 때 이미 확정했는지 알 수 없다. 일시적인 오류로 보고 처음부터 처리하면 같은 작업을 두 번 반영할 수 있다.",
  },
  {
    label: "상태 확정 뒤 중단 · 기록 확인",
    summary: "다시 확정하지 않음 · 1회 유지",
    cells: ["skip", "skip", "skip", "skip", "done"],
    ledger: "op#7 · 페이지 A 세대 3 · 확정 완료 · 결과 해시값 일치",
    commits: 1,
    note: "작업 ID와 결과 해시값을 남겼다면 op#7을 이미 반영한 사실을 확인하고 남은 출력 복사만 이어 간다. 상태를 확정한 횟수는 한 번으로 유지된다.",
  },
  {
    label: "RMP 전환 중 중단 · 세대 변경",
    summary: "기록한 세대 3 ≠ 현재 세대 4 → 재사용 안 함",
    cells: ["skip", "skip", "skip", "deny", "idle"],
    ledger: "op#7 · 페이지 A 세대 3 기록 · 현재 페이지 A 세대 4",
    commits: 0,
    note: "페이지 상태를 바꾸다 멈췄다가 다시 시작했다. 기록에는 페이지 A의 세대가 3인데 현재는 4다. 같은 이름만 보고 다시 쓰지 않는다. 페이지 상태 기록과 현재 상태를 대조한 뒤 다음 처리를 정한다.",
  },
];

const CELL: Record<Cell, { text: string; cls: string }> = {
  done: { text: "완료", cls: "border-border bg-background" },
  commit: { text: "확정 1회", cls: "border-green-600/70 bg-green-50 text-green-800 dark:bg-green-950/40 dark:text-green-200" },
  deny: { text: "거부", cls: "border-red-600/70 bg-red-50 text-red-800 dark:bg-red-950/40 dark:text-red-200" },
  crash: { text: "중단", cls: "border-amber-600/70 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-200" },
  idle: { text: "실행 안 함", cls: "border-dashed border-border text-muted-foreground" },
  dup: { text: "확정 2회", cls: "border-red-600/70 bg-red-50 text-red-800 dark:bg-red-950/40 dark:text-red-200" },
  skip: { text: "기록으로 확인", cls: "border-dashed border-border text-muted-foreground" },
};

export default function SharedPrivateCommitViz() {
  return (
    <SceneShell
      eyebrow="상태를 확정하는 순서"
      title="공유 페이지의 입력을 복사해 검사한 뒤에만 내부 상태를 확정한다"
      description="단계마다 공유 페이지와 전용 페이지 중 어디에서 처리하는지 표시했다. 공유 페이지는 호스트도 볼 수 있는 입출력용이고 전용 페이지는 게스트만 쓴다. 세대는 같은 페이지의 상태 변화를 구분하는 번호다. 작업 번호 op#7과 페이지 A, 세대 번호는 설명용 예시다."
      ariaLabel="SEV-SNP 게스트의 입력 복사와 검증, 계산, 상태 확정과 출력 복사 과정에서 중단된 위치별 결과"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-3">
            <ol className="grid min-w-0 gap-1 sm:grid-cols-5 sm:gap-2">
              {STEPS.map((step, index) => {
                const cell = CELL[scene.cells[index]];
                return (
                  <li key={step} className="grid min-w-0 grid-cols-3 items-center gap-1 sm:block">
                    <p className="sm:min-h-9 [overflow-wrap:anywhere] text-center text-[11px] font-semibold leading-4 sm:text-xs">{step}</p>
                    <div className={`mt-1 flex min-h-12 items-center justify-center rounded-md border px-1 text-center text-[11px] font-bold leading-4 sm:text-xs ${cell.cls}`}>
                      {cell.text}
                    </div>
                    <p className="mt-1 sm:min-h-8 [overflow-wrap:anywhere] text-center text-[10px] leading-4 text-muted-foreground sm:text-[11px]">{AREA[index]}</p>
                  </li>
                );
              })}
            </ol>
            <div className="grid min-w-0 gap-2 sm:grid-cols-[minmax(0,1fr)_9rem]">
              <div className="min-w-0 rounded-md border border-border px-3 py-2">
                <p className="text-[11px] font-bold tracking-wide text-primary">재시작 쪽이 읽는 기록</p>
                <p className="mt-1 break-words font-mono text-xs leading-5 sm:text-sm">{scene.ledger}</p>
              </div>
              <div className="min-w-0 rounded-md border border-border px-3 py-2">
                <p className="text-[11px] font-bold tracking-wide text-primary">이 작업의 상태 확정</p>
                <p className={`mt-1 font-mono text-lg font-bold ${scene.commits > 1 ? "text-red-700 dark:text-red-400" : ""}`}>{scene.commits}회</p>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
