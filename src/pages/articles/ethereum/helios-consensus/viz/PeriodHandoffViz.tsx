import HeliosSceneShell from "./HeliosSceneShell";

/**
 * 본문 대응: #committee-lifecycle — 기간 경계 8,192에서 current·next committee를 함께 바꾸는 과정.
 * period(s) = floor(s / 8192): 8,191 → 0, 8,192 → 1, 8,193 → 1.
 * 적용 전 T0: finalized 8,191 · current K0 · next K1. 적용 후 T1: finalized 8,192 · current K1 · next K2.
 */
const SLOTS: readonly { slot: string; period: number; role: string }[] = [
  { slot: "8,191", period: 0, role: "T0 finalized" },
  { slot: "8,192", period: 1, role: "u-8193 finalized" },
  { slot: "8,193", period: 1, role: "signature slot" },
];

type StoreRow = { key: string; value: string; changed?: boolean; bad?: boolean };

const SCENES = [
  {
    label: "T0의 기간은 0이다",
    summary: "확정 8,191 → 기간 0",
    note: "8,191 ÷ 8,192의 몫은 0이다. T0의 확정 헤더는 기간 0에 속한다. T0는 현재 위원회 K0와 다음 위원회 K1을 함께 보관한다.",
    highlight: 0,
    rows: [
      { key: "finalized", value: "8,191 (기간 0)" },
      { key: "current", value: "K0" },
      { key: "next", value: "K1" },
      { key: "참여 최댓값", value: "이전 · 현재 값 보관" },
    ],
  },
  {
    label: "서명 슬롯은 기간 1에 속한다",
    summary: "8,193 → 기간 1 → K1",
    note: "서명 슬롯 8,193을 8,192로 나누면 몫이 1이다. 기간 0을 맡은 K0의 차례가 끝났다. 기간 1은 T0에 있던 다음 위원회 K1이 맡으므로 u-8193의 서명을 K1으로 확인한다.",
    highlight: 2,
    rows: [
      { key: "finalized", value: "8,191 (기간 0)" },
      { key: "current", value: "K0 — 이 서명에 쓰지 않음", bad: true },
      { key: "next", value: "K1 — 서명 검증에 사용", changed: true },
      { key: "참여 최댓값", value: "이전 · 현재 값 보관" },
    ],
  },
  {
    label: "증명 경로로 K2를 확인한다",
    summary: "K2와 서명 대상의 상태를 대조한다",
    note: "새 자료에 든 K2를 서명 대상 헤더의 상태와 머클 경로로 대조한다. 서명이 맞아도 이 경로가 틀리면 K2를 다음 위원회로 쓸 수 없다.",
    highlight: 1,
    rows: [
      { key: "finalized", value: "8,191 (기간 0)" },
      { key: "current", value: "K0" },
      { key: "next", value: "K1" },
      { key: "후보", value: "K2 — 경로 확인 중", changed: true },
    ],
  },
  {
    label: "두 명단을 함께 바꾼다",
    summary: "T1의 현재는 K1, 다음은 K2",
    note: "확정 슬롯이 8,191(기간 0)에서 8,192(기간 1)로 넘어간다. K1이 현재 위원회로 옮겨 가고 새로 검증한 K2가 다음 위원회가 된다. 참여 최댓값은 이전 칸으로 넘기고 현재 값을 0으로 바꾼다.",
    highlight: 1,
    rows: [
      { key: "finalized", value: "8,192 (기간 1)", changed: true },
      { key: "current", value: "K1 (기존 다음 위원회)", changed: true },
      { key: "next", value: "K2 (경로 검증)", changed: true },
      { key: "참여 최댓값", value: "현재 → 이전 · 현재 = 0", changed: true },
    ],
  },
  {
    label: "검증된 다음 위원회가 없다면",
    summary: "새 서명을 확인할 공개 키가 없다",
    note: "새 서명을 확인할 공개 키가 없다. 임의 서버의 위원회 명단을 받아 쓰면 앞선 검증 결과와 이어지지 않는다. ‘가능’으로 표시한 두 방법 중 하나로 다시 연결한다.",
    highlight: 2,
    rows: [
      { key: "finalized", value: "기간 경계를 넘음" },
      { key: "next", value: "검증된 값 없음", bad: true },
      { key: "다음 서명", value: "확인할 공개 키 없음", bad: true },
    ],
  },
] as const;

const SCENE_LIST: readonly (typeof SCENES)[number][] = SCENES;

const BRANCHES = [
  { text: "임의 서버가 보낸 명단으로 계속", ok: false },
  { text: "기존 확정 상태에 이어지는 자료 재요청", ok: true },
  { text: "새 체크포인트를 별도 승인해 초기 상태 구성", ok: true },
] as const;

function SlotRuler({ highlight, nextVerified }: { highlight: number; nextVerified: boolean }) {
  // 경계는 슬롯 8,191과 8,192 사이이다. 칸 너비는 순서만 나타낸다.
  const chip = (i: number) => {
    const s = SLOTS[i];
    if (!s) return null;
    const on = i === highlight;
    return (
      <div key={s.slot} className={`min-w-0 flex-1 rounded-md border px-1.5 py-1.5 text-center ${on ? "border-primary bg-background" : "border-transparent"}`}>
        <span className={`block font-mono text-xs sm:text-sm ${on ? "font-bold text-primary" : "text-muted-foreground"}`}>{s.slot}</span>
        <span className="block break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground sm:text-[11px]">{s.role}</span>
      </div>
    );
  };
  return (
    <div className="min-w-0" role="img" aria-label={nextVerified ? "슬롯 8,191은 기간 0, 8,192와 8,193은 기간 1" : "슬롯 8,192와 8,193은 기간 1이지만 검증된 위원회가 없음"}>
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-1.5">
        <div className="rounded-lg border border-border bg-muted/30 p-1.5">
          <p className="mb-1 text-center text-[11px] font-bold text-muted-foreground sm:text-xs">기간 0 · K0</p>
          <div className="flex">{chip(0)}</div>
        </div>
        <div className="rounded-lg border border-blue-300 bg-blue-500/[0.05] p-1.5 dark:border-blue-800">
          <p className="mb-1 text-center text-[11px] font-bold text-blue-700 sm:text-xs dark:text-blue-300">{nextVerified ? "기간 1 · K1" : "기간 1 · 검증된 위원회 없음"}</p>
          <div className="flex gap-1">{chip(1)}{chip(2)}</div>
        </div>
      </div>
      <p className="mt-1 text-center font-mono text-[11px] text-red-700 dark:text-red-400">슬롯 8,192부터 기간 1</p>
    </div>
  );
}

export default function PeriodHandoffViz() {
  return (
    <HeliosSceneShell
      eyebrow="Committee period · 8,192 slots"
      title="슬롯 8,192로 확정 기록이 넘어가면 위원회가 바뀐다"
      description="띠에 슬롯과 기간, 서명을 확인할 위원회를 표시했다. period(s) = ⌊s ÷ 8,192⌋다. 메인넷에서 32슬롯 × 256에포크는 8,192슬롯이다. 표는 각 장면에 저장된 값을 나타낸다."
      note="세 칸의 간격은 슬롯의 순서만 나타낸다. K0·K1·K2는 위원회에 붙인 이름이다. 실제 공개 키는 생략했다."
      ariaLabel="기간 경계에서 committee를 교체하는 다섯 장면"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENE_LIST[active] ?? SCENE_LIST[0];
        const rows: readonly StoreRow[] = scene.rows;
        return (
          <div className="grid min-w-0 gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="min-w-0">
              <SlotRuler highlight={scene.highlight} nextVerified={active !== 4} />
              {active === 4 ? (
                <ul className="mt-2 space-y-1 text-xs leading-5 sm:text-sm">
                  {BRANCHES.map((b) => (
                    <li
                      key={b.text}
                      className={`break-keep [overflow-wrap:anywhere] rounded-md border px-2.5 py-1 ${
                        b.ok ? "border-primary/60" : "border-dashed border-red-600 text-red-700 line-through dark:text-red-400"
                      }`}
                    >
                      {b.ok ? "가능 · " : "금지 · "}
                      {b.text}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-center font-mono text-xs font-bold sm:text-sm">
                  ⌊{SLOTS[scene.highlight]?.slot} ÷ 8,192⌋ = {SLOTS[scene.highlight]?.period} → {SLOTS[scene.highlight]?.period === 0 ? "K0" : "K1"} 담당
                </p>
              )}
            </div>
            <dl className="grid grid-cols-[5.5rem_minmax(0,1fr)] self-start gap-px overflow-hidden rounded-lg border border-border bg-border text-xs sm:text-sm">
              <dt className="col-span-2 bg-muted/40 px-3 py-1.5 font-mono text-[11px] font-bold text-muted-foreground">
                {active === 3 ? "Store T1 (적용 후)" : active === 4 ? "Store (다음 위원회 없이 기간이 바뀐 경우)" : "Store T0 (적용 전)"}
              </dt>
              {rows.map((row) => (
                <div key={row.key} className="contents">
                  <dt className="bg-background px-3 py-1.5 font-semibold text-muted-foreground">{row.key}</dt>
                  <dd
                    className={`break-keep [overflow-wrap:anywhere] px-3 py-1.5 font-mono ${
                      row.bad
                        ? "bg-red-600/[0.06] text-red-700 dark:text-red-400"
                        : row.changed
                          ? "bg-primary/[0.08] font-bold text-primary"
                          : "bg-background"
                    }`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        );
      }}
    />
  );
}
