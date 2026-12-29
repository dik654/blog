import SceneShell from "./SceneShell";

/**
 * 본문 대응: #need — 임시 열쇠의 누적 한도 100.
 * 0+40=40 허용(남은 60) → 70만 보면 100 이하라 통과처럼 보임 → 40+70=110 > 100 거절.
 * #erc4337 마지막 문단: 접수 때 남은 한도 100이어도 먼저 포함된 요청이 80을 쓰면 80+40=120 > 100.
 */
const LIMIT = 100;
const SCALE = 125;

type Seg = { amount: number; label: string; color: string };

const SCENES: readonly {
  label: string;
  summary: string;
  note: string;
  check: string;
  ok: boolean;
  totalLabel: string;
  verdict: string;
  segs: readonly Seg[];
}[] = [
  {
    label: "7번 요청 40",
    summary: "0 + 40 = 40 ≤ 100",
    check: "누적 사용량 0에 40을 더해도 한도 100 안",
    ok: true,
    totalLabel: "누적",
    verdict: "허용 · 남은 한도 60",
    segs: [{ amount: 40, label: "7번 40", color: "#2563eb" }],
    note: "처음 40개를 보내면 누적 사용량은 40개, 남은 한도는 60개다.",
  },
  {
    label: "요청 하나만 보면",
    summary: "70 ≤ 100 → 통과처럼 보임",
    check: "이번 금액 70만 한도와 비교",
    ok: true,
    totalLabel: "이번 요청만",
    verdict: "개별 검사로는 통과",
    segs: [{ amount: 70, label: "다음 요청 70", color: "#d97706" }],
    note: "다음 70개만 따로 보면 100개 이하다. 요청별 수량만 검사하면 이 요청도 통과한다.",
  },
  {
    label: "누적으로 보면",
    summary: "40 + 70 = 110 > 100 → 거절",
    check: "이미 쓴 40 위에 70을 쌓아 한도와 비교",
    ok: false,
    totalLabel: "누적",
    verdict: "한도 10 초과 · 거절",
    segs: [
      { amount: 40, label: "7번 40", color: "#2563eb" },
      { amount: 70, label: "다음 70", color: "#d97706" },
    ],
    note: "두 요청을 더하면 110개로 한도를 10개 넘는다. 서명이 맞아도 거절해야 한다.",
  },
  {
    label: "다른 요청이 먼저 포함되면",
    summary: "80 + 40 = 120 > 100 → 거절",
    check: "실제로 처리되는 순서의 최종 상태에서 다시 비교",
    ok: false,
    totalLabel: "누적",
    verdict: "한도 20 초과 · 거절",
    segs: [
      { amount: 80, label: "먼저 처리된 80", color: "#64748b" },
      { amount: 40, label: "7번 40", color: "#2563eb" },
    ],
    note: "7번 요청을 처음 확인할 때 100개가 남았지만 다른 요청이 먼저 80개를 썼다면 40개를 보낼 수 없다. 동시에 들어온 요청도 처리 순서대로 같은 장부에서 검사한다. 7절에서 이어 볼 사례다.",
  },
];

export default function CumulativeLimitViz() {
  return (
    <SceneShell
      eyebrow="누적 한도"
      title="먼저 보낸 수량까지 더해 한도 100개와 비교한다"
      description="막대 길이는 한도와 비교할 USDC 수량이다. 세로 점선은 한도 100개다. 요청 수량이 각각 100개 이하여도 두 막대를 합칠 때 한도를 넘을 수 있다. 수량은 설명을 위해 가정했다."
      ariaLabel="임시 열쇠의 누적 한도 100에 요청 금액을 쌓아 허용과 거절을 판정하는 도식"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const starts = scene.segs.map((_, index) => scene.segs.slice(0, index).reduce<number>((sum, seg) => sum + seg.amount, 0));
        const total = scene.segs.reduce<number>((sum, seg) => sum + seg.amount, 0);
        return (
          <div className="min-w-0">
            <div className="relative h-24">
              <div className="absolute inset-x-0 top-8 h-9 rounded-sm bg-muted/40" />
              {scene.segs.map((seg, index) => (
                <div
                  key={`${seg.label}-${index}`}
                  className="absolute top-8 flex h-9 items-center justify-center overflow-hidden border-r border-background text-[11px] font-semibold text-white sm:text-xs"
                  style={{ left: `${(starts[index] / SCALE) * 100}%`, width: `${(seg.amount / SCALE) * 100}%`, backgroundColor: seg.color }}
                >
                  <span className="truncate px-1">{seg.label}</span>
                </div>
              ))}
              {total > LIMIT && (
                <div
                  className="absolute top-6 h-[52px] rounded-sm border border-dashed border-red-600"
                  style={{ left: `${(LIMIT / SCALE) * 100}%`, width: `${((total - LIMIT) / SCALE) * 100}%` }}
                />
              )}
              <div className="absolute top-2 h-[84px] border-l border-dashed border-slate-500" style={{ left: `${(LIMIT / SCALE) * 100}%` }} />
              <span className="absolute top-0 -translate-x-1/2 font-mono text-[11px] text-muted-foreground" style={{ left: `${(LIMIT / SCALE) * 100}%` }}>
                한도 100
              </span>
              <span className="absolute bottom-0 left-0 font-mono text-[11px] text-muted-foreground">0</span>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="text-muted-foreground">{scene.check}</span>
              <span className={`rounded-md border px-2 py-0.5 font-semibold ${scene.ok ? "border-emerald-600 text-emerald-700 dark:text-emerald-400" : "border-red-600 text-red-700 dark:text-red-400"}`}>
                {`${scene.totalLabel} ${total} · ${scene.verdict}`}
              </span>
            </div>
          </div>
        );
      }}
    />
  );
}
