import SceneShell from "./SceneShell";

/**
 * 본문 대응: #sharing-cookie-controls 둘째·셋째 문단 — 로그인 유지 같은 필수 저장과
 * analytics·맞춤형 광고를 분리하고, 선택 전 불필요한 tracker가 전송되지 않는지 browser trace로 본다.
 * Release에서 accept·reject·withdraw receipt를 replay하며, backend도 같은 선택을 적용해야 한다.
 * 실패 주입 표: reject 뒤 광고 SDK 전송(C=0 → P=0), 철회 UI만 있고 backend 계속 처리(parity 실패).
 */
type Cell = { mark: string; text: string; tone: "ok" | "off" | "fail" };
type Column = "essential" | "analytics" | "ads";

const COLUMNS: readonly { id: Column; title: string; sub: string }[] = [
  { id: "essential", title: "로그인 유지", sub: "필수 저장" },
  { id: "analytics", title: "이용 분석", sub: "선택 목적" },
  { id: "ads", title: "맞춤형 광고", sub: "선택 목적" },
];

const SCENES = [
  {
    label: "선택 전 첫 화면",
    summary: "필수 저장만",
    browser: {
      essential: { mark: "○", text: "저장", tone: "ok" },
      analytics: { mark: "–", text: "전송 없어야 함", tone: "off" },
      ads: { mark: "–", text: "전송 없어야 함", tone: "off" },
    },
    backend: null,
    note: "이 시험에서는 로그인 상태를 유지할 때만 저장을 허용한다. 선택하기 전에 분석 업체나 광고 회사로 요청이 나갔는지 확인한다.",
  },
  {
    label: "허용",
    summary: "두 목적을 모두 허용한 경우",
    browser: {
      essential: { mark: "○", text: "저장", tone: "ok" },
      analytics: { mark: "○", text: "전송 허용", tone: "ok" },
      ads: { mark: "○", text: "전송 허용", tone: "ok" },
    },
    backend: null,
    note: "분석과 광고를 모두 허용한 경우다. 어느 화면에서 언제 각 목적을 선택했는지 남긴다. 두 목적은 따로 선택할 수 있다.",
  },
  {
    label: "거절",
    summary: "광고를 보내면 실패",
    browser: {
      essential: { mark: "○", text: "저장", tone: "ok" },
      analytics: { mark: "–", text: "전송 없어야 함", tone: "off" },
      ads: { mark: "✕", text: "보이면 실패", tone: "fail" },
    },
    backend: null,
    note: "두 목적을 거절했다. 광고 회사에 식별자를 한 번이라도 보내면 선택을 반영했다는 조건 C는 0이다. 새 기능의 배포를 보류하고 고친 뒤 다시 시험한다.",
  },
  {
    label: "철회",
    summary: "서버 처리까지 확인",
    browser: {
      essential: { mark: "○", text: "저장", tone: "ok" },
      analytics: { mark: "–", text: "이후 전송 중단", tone: "off" },
      ads: { mark: "–", text: "이후 전송 중단", tone: "off" },
    },
    backend: { mark: "✕", text: "계속 처리하면 실패", tone: "fail" },
    note: "화면에서 광고 요청이 사라져도 서버의 예약이 남을 수 있다. 같은 목적에 관한 철회 기록을 찾아 브라우저와 서버에서 모두 멈췄는지 확인한다.",
  },
] as const satisfies readonly {
  label: string;
  summary: string;
  browser: Record<Column, Cell>;
  backend: Cell | null;
  note: string;
}[];

const TONE: Record<Cell["tone"], string> = {
  ok: "border-border bg-background",
  off: "border-dashed border-border bg-muted/30 text-muted-foreground",
  fail: "border-red-600 bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300",
};

function CellBox({ cell }: { cell: Cell }) {
  return (
    <div className={`flex min-h-[3.25rem] min-w-0 flex-col items-center justify-center rounded-lg border px-1.5 py-2 text-center ${TONE[cell.tone]}`}>
      <span className="font-mono text-base font-bold leading-5" aria-hidden>
        {cell.mark}
      </span>
      <span className="break-keep text-[11px] font-semibold leading-4 sm:text-xs">{cell.text}</span>
    </div>
  );
}

export default function ConsentNetworkViz() {
  return (
    <SceneShell
      eyebrow="선택과 실제 전송"
      title="거절 뒤에 광고 식별자가 나갔을까?"
      description="각 열은 정보를 쓰는 목적이다. 동그라미는 허용, 가로줄은 전송 중단을 뜻한다. 가위표가 있는 칸에서 처리가 계속되면 시험에 실패한다. 허용과 거절은 각각 별개의 시험이다."
      ariaLabel="선택하기 전과 수락, 거절, 철회했을 때 로그인 유지와 이용 분석, 광고를 위해 브라우저와 서버가 처리한 내역"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-2">
            <div className="grid min-w-0 grid-cols-[3.5rem_repeat(3,minmax(0,1fr))] gap-1.5 sm:grid-cols-[5rem_repeat(3,minmax(0,1fr))] sm:gap-2">
              <span />
              {COLUMNS.map((column) => (
                <div key={column.id} className="min-w-0 text-center">
                  <p className="break-keep text-[11px] font-bold leading-4 sm:text-xs">{column.title}</p>
                  <p className="text-[10px] leading-4 text-muted-foreground sm:text-[11px]">{column.sub}</p>
                </div>
              ))}
              <span className="flex items-center text-[11px] font-semibold text-muted-foreground sm:text-xs">브라우저</span>
              {COLUMNS.map((column) => (
                <CellBox key={column.id} cell={scene.browser[column.id]} />
              ))}
              <span className="flex items-center text-[11px] font-semibold text-muted-foreground sm:text-xs">서버</span>
              <div className="col-span-3 min-w-0">
                {scene.backend ? (
                  <CellBox cell={scene.backend} />
                ) : (
                  <div className="flex min-h-[3.25rem] items-center justify-center rounded-lg border border-dashed border-border/50 px-2 text-center text-[11px] text-muted-foreground sm:text-xs">
                    브라우저와 같은 선택을 적용
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
