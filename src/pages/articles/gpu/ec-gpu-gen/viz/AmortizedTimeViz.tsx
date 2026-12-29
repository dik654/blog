import SceneShell from "./SceneShell";

/**
 * 본문 대응: #artifact-lifecycle — T_amort 예시.
 * 60s/600 runs=100ms, 2s/100 runs=20ms, steady 30ms, 합계 150ms.
 */
const PARTS = [
  { name: "빌드", formula: "60초 ÷ 600회", ms: 100, meaning: "소스 생성과 컴파일" },
  { name: "초기화", formula: "2초 ÷ 100회", ms: 20, meaning: "장치 확인과 프로그램 불러오기" },
  { name: "반복 실행", formula: "준비 뒤 한 번의 시간", ms: 30, meaning: "전송과 계산, 동기화" },
] as const;

const TOTAL = PARTS.reduce<number>((sum, part) => sum + part.ms, 0);

const SCENES = [
  { label: "빌드 시간을 나눈다", summary: "60s ÷ 600 = 100ms", note: "빌드에 60초가 들고 같은 파일로 600번 실행하면 한 번에 100ms씩 부담한다." },
  { label: "초기화 시간을 나눈다", summary: "2s ÷ 100 = 20ms", note: "프로세스가 시작할 때 든 2초를 100회에 나누면 한 번에 20ms다." },
  { label: "한 번의 실행 시간을 더한다", summary: "+ 30ms", note: "준비한 뒤 한 번 실행할 때마다 걸리는 30ms를 더한다." },
  { label: "한 번의 평균 시간", summary: `합계 ${TOTAL}ms`, note: "30ms만 세면 120ms를 빠뜨린다. 이 예의 600회와 100회는 실제 배포와 실행에서 관찰한 횟수로 바꿔 넣는다." },
] as const;

const W = 360;
const H = 58;
const BAR_L = 10;
const BAR_W = 340;
const px = (ms: number) => (ms / TOTAL) * BAR_W;

export default function AmortizedTimeViz() {
  return (
    <SceneShell
      eyebrow="실행 한 번의 시간"
      title="실행은 30ms인데 한 번에 150ms가 드는 이유"
      description="한 번만 드는 비용은 같은 파일과 프로세스를 쓴 횟수로 나눈다. 막대 전체가 150ms다. 진하게 표시한 칸이 지금 더하는 몫이다."
      ariaLabel="빌드와 초기화, 준비 뒤 실행을 합쳐 평균 150밀리초를 구하는 과정"
      scenes={SCENES}
      render={(active) => {
        const shown = PARTS.slice(0, active + 1);
        const offsets = PARTS.map((_, index) => PARTS.slice(0, index).reduce<number>((sum, part) => sum + part.ms, 0));
        return (
          <div className="min-w-0 space-y-4">
            <div className="space-y-2">
              {PARTS.map((part, index) => {
                const on = index <= active;
                return (
                  <div key={part.name} className={`grid grid-cols-[minmax(0,1fr)_3.5rem] items-center gap-2 rounded-lg border px-3 py-2 ${on ? (index === active ? "border-primary bg-background" : "border-border bg-background") : "border-dashed border-border/50 text-muted-foreground/60"}`}>
                    <div className="min-w-0 text-xs leading-5 sm:text-sm">
                      <span className="font-semibold">{part.name}</span>
                      <span className={on ? " text-muted-foreground" : ""}> · {part.meaning}</span>
                      <span className="block font-mono">{part.formula}</span>
                    </div>
                    <span className="text-right font-mono text-sm font-bold">{part.ms}ms</span>
                  </div>
                );
              })}
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[600px]" role="img" aria-label={`누적 ${shown.reduce<number>((sum, part) => sum + part.ms, 0)}밀리초 / 전체 ${TOTAL}밀리초`}>
              <rect x={BAR_L} y={6} width={BAR_W} height={24} rx={3} fill="#94a3b8" opacity={0.15} />
              {shown.map((part, index) => (
                <g key={part.name}>
                  <rect x={BAR_L + px(offsets[index])} y={6} width={px(part.ms)} height={24} strokeWidth={1} className={`stroke-background ${index === active || active === PARTS.length ? "fill-primary" : "fill-muted-foreground"}`} />
                  <text x={BAR_L + px(offsets[index]) + px(part.ms) / 2} y={23} textAnchor="middle" fontSize={12} fontWeight={700} className={index === active || active === PARTS.length ? "fill-primary-foreground" : "fill-background"}>{part.ms}</text>
                </g>
              ))}
              <text x={BAR_L} y={48} fontSize={12} fill="#64748b">0</text>
              <text x={BAR_L + BAR_W} y={48} textAnchor="end" fontSize={12} fill="#64748b">{TOTAL}ms</text>
            </svg>
          </div>
        );
      }}
    />
  );
}
