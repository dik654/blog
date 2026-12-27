import SceneShell from "./SceneShell";

/**
 * 본문 대응: #latency-hiding — 지연 4, scheduler 하나의 발행률 1에서 warp 수와 warp당 독립 일이 빈자리를 어떻게 바꾸는가.
 * [발행 clock, 결과 준비 clock] 쌍으로 적었다. B 첫 대기 8은 7절 사례이며 clock 7~10은 같은 규칙을 이어 계산했다.
 */
type Interval = readonly [number, number];
interface Plan {
  rows: readonly { name: string; work: readonly Interval[] }[];
  eligible: readonly number[];
}

const A: readonly Interval[] = [[1, 5], [5, 9], [9, 13]];
const B: readonly Interval[] = [[2, 6], [6, 10], [10, 14]];
const C: readonly Interval[] = [[3, 7], [7, 11]];
const D: readonly Interval[] = [[4, 8], [8, 12]];

const PLANS: readonly Plan[] = [
  { rows: [{ name: "A", work: A }, { name: "B", work: B }, { name: "C", work: C }, { name: "D", work: D }], eligible: [4, 3, 2, 1, 1, 1, 1, 1, 1, 1] },
  { rows: [{ name: "A", work: A }, { name: "B", work: B }, { name: "C", work: C }, { name: "—", work: [] }], eligible: [3, 2, 1, 0, 1, 1, 1, 0, 1, 1] },
  { rows: [{ name: "A 일①", work: A }, { name: "B 일①", work: B }, { name: "A 일②", work: C }, { name: "B 일②", work: D }], eligible: [2, 2, 2, 1, 1, 1, 1, 1, 1, 1] },
  { rows: [{ name: "A", work: A }, { name: "B", work: [[2, 10], [10, 14]] }, { name: "C", work: C }, { name: "D", work: D }], eligible: [4, 3, 2, 1, 1, 0, 1, 1, 1, 1] },
];

const SCENES = [
  { label: "워프 4개 · 일 1개씩", summary: "빈 클록 없음", note: "워프 네 개가 돌아가며 발행해 A가 다시 준비될 때까지 자리를 메운다. 클록 4부터 후보는 하나여도 매 클록 발행한다. 처음 네 자리가 차고 나면 진행 중인 일은 L × r = 4 × 1 = 4개다." },
  { label: "워프 3개 · 일 1개씩", summary: "클록 4와 8이 빈다", note: "같은 지연과 목표 발행률에서 워프 하나를 뺐다고 가정한다. 일 세 개만 동시에 진행할 수 있어 네 번째마다 빈자리가 생긴다. 워프당 일을 하나씩 맡기면 적어도 ⌈4/1⌉ = 4개가 필요하다." },
  { label: "워프 2개 · 일 2개씩", summary: "4 ÷ 2 = 워프 2개", note: "워프 두 개가 독립된 일 두 개씩을 맡는 ILP의 예다. 네 줄에서 일 네 개를 진행한다. 후보는 워프 단위로 세므로 클록 1에 후보는 두 개다. 선택 순서는 가정이다. 실제 명령 배치와 자원이 이런 겹침을 허용해야 한다." },
  { label: "워프 4개 · B의 첫 대기 8", summary: "클록 6이 빈다", note: "B의 지연이 길어지면 같은 워프 네 개를 배치해도 빈자리가 생긴다. 일 네 개가 진행 중인데도 B가 더 오래 자리를 차지한다. 배치한 수만으로 발행을 보장할 수 없다." },
] as const;

const CLOCKS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const GRID = "grid grid-cols-[3.1rem_repeat(10,minmax(0,1fr))] gap-[2px]";

function cellKind(work: readonly Interval[], clock: number) {
  if (work.some(([at]) => at === clock)) return "issue";
  if (work.some(([at, ready]) => at < clock && clock < ready)) return "wait";
  return "none";
}

function NumberRow({ label, values, strong = false }: { label: string; values: readonly (number | string)[]; strong?: boolean }) {
  return (
    <div className={`${GRID} mt-[2px]`}>
      <span className={`self-center text-[11px] ${strong ? "font-bold" : "text-muted-foreground"}`}>{label}</span>
      {values.map((value, column) => (
        <span key={column} className={`flex h-6 items-center justify-center rounded-sm font-mono text-[11px] ${value === "빈" ? "border border-dashed border-red-600 font-bold text-red-700 dark:text-red-400" : "bg-muted/40"} ${strong ? "font-bold" : ""}`}>
          {value}
        </span>
      ))}
    </div>
  );
}

export default function LatencyCoverViz() {
  return (
    <SceneShell
      eyebrow="지연을 가리는 독립된 일"
      title="독립적인 일 네 개를 워프 몇 개가 맡을까?"
      description="가로 한 칸은 클록 하나, 세로 한 줄은 독립적인 일 하나다. 지연 4클록과 스케줄러 하나의 클록당 발행 한 번을 가정했다. 본문의 여섯 클록에 이어 7~10도 같은 규칙으로 계산했다."
      ariaLabel="워프 수와 워프마다 독립적인 일의 수를 바꿔 가며 열 클록을 비교하는 시간표"
      scenes={SCENES}
      render={(index) => {
        const plan = PLANS[index];
        const all = plan.rows.flatMap((row) => row.work);
        const issued = CLOCKS.map((clock) => (all.some(([at]) => at === clock) ? "●" : "빈"));
        const flight = CLOCKS.map((clock) => all.filter(([at, ready]) => at <= clock && clock < ready).length);
        return (
          <div className="min-w-0">
            <div className={GRID}>
              <span className="text-[11px] text-muted-foreground">clock</span>
              {CLOCKS.map((clock) => (
                <span key={clock} className="text-center font-mono text-[11px] text-muted-foreground">{clock}</span>
              ))}
            </div>
            {plan.rows.map((row, rowIndex) => (
              <div key={rowIndex} className={`${GRID} mt-[2px]`}>
                <span className="self-center whitespace-nowrap text-[11px] font-semibold">{row.name}</span>
                {CLOCKS.map((clock) => {
                  const kind = cellKind(row.work, clock);
                  return (
                    <span
                      key={clock}
                      className={`flex h-7 items-center justify-center rounded-sm font-mono text-[11px] ${
                        kind === "issue" ? "bg-[#2563eb] font-bold text-white" : kind === "wait" ? "bg-[#d97706]/25 text-[#b45309] dark:text-[#fbbf24]" : "bg-muted/30"
                      }`}
                    >
                      {kind === "issue" ? "발" : kind === "wait" ? "·" : ""}
                    </span>
                  );
                })}
              </div>
            ))}
            <div className="mt-3">
              <NumberRow label="발행" values={issued} strong />
              <NumberRow label="후보" values={plan.eligible} />
              <NumberRow label="진행 중" values={flight} />
            </div>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">발은 명령 발행, 점은 결과 대기를 나타낸다. 진행 중인 일은 해당 클록에 아직 결과가 나오지 않은 일이다.</p>
          </div>
        );
      }}
    />
  );
}
