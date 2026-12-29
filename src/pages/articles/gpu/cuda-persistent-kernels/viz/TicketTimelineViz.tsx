import SceneShell from "./SceneShell";

/**
 * 본문 대응: #work-assignment — 같은 8-task fixture [8,1,1,1,8,1,1,1]ms를 시간축에 놓아
 * static·dynamic·chunk 배분이 makespan과 ticket 수를 어떻게 바꾸는지 보여 준다.
 * static: W0=T0+T4=16, 나머지 2 → 16ms, task마다 받는 queue ticket 없음.
 * dynamic: t=0 T0..T3, t=1 T4·T5·T6, t=2 T7 → 8·9·3·2, makespan 9, ticket 8.
 * chunk k=2(가정): [T0,T1]=9 [T2,T3]=2 [T4,T5]=9 [T6,T7]=2 → 9ms, ticket 4.
 * chunk k=4(가정): [T0..T3]=11 [T4..T7]=11 → 11ms, ticket 2.
 * Ticket 0.05ms는 본문처럼 시간축에 더하지 않는다(scheduling-only).
 */
const DUR: readonly number[] = [8, 1, 1, 1, 8, 1, 1, 1];
const AXIS = 16;

type Seg = { task: number; start: number };
type Plan = readonly (readonly Seg[])[];

/** 한 worker가 받은 task 묶음을 시작 시각부터 이어 붙입니다. */
function lane(tasks: readonly number[], start = 0): Seg[] {
  return tasks.map((task, index) => ({
    task,
    start: start + tasks.slice(0, index).reduce<number>((sum, t) => sum + DUR[t], 0),
  }));
}

const STATIC_PLAN: Plan = [lane([0, 4]), lane([1, 5]), lane([2, 6]), lane([3, 7])];
const DYNAMIC_FULL: Plan = [
  lane([0]),
  [{ task: 1, start: 0 }, { task: 4, start: 1 }],
  [{ task: 2, start: 0 }, { task: 5, start: 1 }, { task: 7, start: 2 }],
  [{ task: 3, start: 0 }, { task: 6, start: 1 }],
];
const CHUNK2: Plan = [lane([0, 1]), lane([2, 3]), lane([4, 5]), lane([6, 7])];
const CHUNK4: Plan = [lane([0, 1, 2, 3]), lane([4, 5, 6, 7]), [], []];

function upTo(plan: Plan, lastTask: number): Plan {
  return plan.map((segs) => segs.filter((seg) => seg.task <= lastTask));
}

const SCENES = [
  { label: "고정 배정", summary: "전체 16ms", plan: STATIC_PLAN, groups: null, tickets: "거의 없음", note: "0번 블록은 작업 0과 4를, 1번은 작업 1과 5를 맡는다. 네 칸씩 건너뛰면 긴 두 일이 0번에 몰린다. 0번은 16ms를 일하고 나머지는 2ms 뒤에 쉰다." },
  { label: "동적 배정 · 0ms", summary: "먼저 번호표 네 장", plan: upTo(DYNAMIC_FULL, 3), groups: null, tickets: "4 / 8", note: "블록 네 개가 원자 연산으로 작업 0부터 3까지 하나씩 맡는다. 누가 어느 번호를 받는지는 원자 연산의 순서에 달려 있다. 그림의 블록 번호는 한 가지 예다." },
  { label: "동적 배정 · 1ms", summary: "빈 블록부터 배정", plan: upTo(DYNAMIC_FULL, 6), groups: null, tickets: "7 / 8", note: "짧은 작업을 마친 세 블록이 작업 4와 5와 6을 받는다. 작업 0을 맡은 블록이 아직 바빠서 긴 작업 4는 다른 블록으로 간다." },
  { label: "동적 배정 완료", summary: "전체 9ms", plan: DYNAMIC_FULL, groups: null, tickets: "8 / 8", note: "2ms에 작업 7까지 나간다. 마지막 블록은 1 + 8 = 9ms에 끝난다. 번호가 달라져도 긴 두 일은 다른 블록이 맡는다. 번호표를 받는 0.05ms는 더하지 않았다." },
  { label: "두 개씩 묶기", summary: "번호표 4장 · 9ms", plan: CHUNK2, groups: 2, tickets: "4", note: "원자 연산 한 번에 두 개씩 맡으면 번호표는 여덟 장에서 네 장으로 준다. 이 예에서 긴 작업은 서로 다른 묶음에 들어가므로 전체 시간은 9ms로 같다." },
  { label: "네 개씩 묶기", summary: "번호표 2장 · 11ms", plan: CHUNK4, groups: 4, tickets: "2", note: "번호표는 두 장이다. 두 블록은 8 + 1 + 1 + 1 = 11ms씩 일하고 두 블록은 쉰다. 번호표를 줄이자 일이 다시 한쪽에 몰렸다." },
] as const;

const MAKESPAN = SCENES.map((scene) =>
  scene.plan.reduce<number>((max, segs) => Math.max(max, ...segs.map((seg) => seg.start + DUR[seg.task])), 0),
);

function Gantt({ scene }: { scene: number }) {
  const item = SCENES[scene];
  const makespan = MAKESPAN[scene];
  const showMakespan = scene !== 1 && scene !== 2;
  return (
    <div className="min-w-0" role="img" aria-label={item.note}>
      <div className="space-y-2">
        {item.plan.map((segs, worker) => {
          const busy = segs.reduce<number>((sum, seg) => sum + DUR[seg.task], 0);
          return (
            <div key={worker} className="grid grid-cols-[1.75rem_minmax(0,1fr)_2.5rem] items-center gap-2 sm:grid-cols-[2.25rem_minmax(0,1fr)_3rem]">
              <span className="font-mono text-xs font-bold">W{worker}</span>
              <div className="relative h-8 min-w-0 rounded-sm border border-border bg-background">
                {segs.map((seg) => {
                  const long = DUR[seg.task] === 8;
                  const color = long ? "#dc2626" : "#2563eb";
                  return (
                    <span
                      key={seg.task}
                      className="absolute inset-y-0 flex items-center justify-center overflow-hidden border font-mono text-[9px] font-bold sm:text-[11px]"
                      style={{
                        left: `${(seg.start / AXIS) * 100}%`,
                        width: `${(DUR[seg.task] / AXIS) * 100}%`,
                        borderColor: color,
                        backgroundColor: `${color}1f`,
                        color,
                      }}
                    >
                      {seg.task}
                    </span>
                  );
                })}
                {showMakespan && (
                  <span
                    className="absolute -inset-y-1 w-px"
                    style={{ left: `${(makespan / AXIS) * 100}%`, backgroundColor: "#334155" }}
                    aria-hidden="true"
                  />
                )}
              </div>
              <span className="text-right font-mono text-[10px] text-muted-foreground sm:text-xs">{busy}ms</span>
            </div>
          );
        })}
      </div>
      <div className="mt-1 grid grid-cols-[1.75rem_minmax(0,1fr)_2.5rem] gap-2 sm:grid-cols-[2.25rem_minmax(0,1fr)_3rem]">
        <span />
        <div className="relative h-4 font-mono text-[9px] text-muted-foreground sm:text-[10px]">
          {[0, 4, 8, 12, 16].map((t) => (
            <span key={t} className="absolute -translate-x-1/2" style={{ left: `${(t / AXIS) * 100}%` }}>{t}</span>
          ))}
        </div>
        <span className="text-right font-mono text-[9px] text-muted-foreground sm:text-[10px]">ms</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-px bg-border p-px text-center">
        <div className="min-w-0 bg-background px-2 py-2">
          <span className="block text-[9px] text-muted-foreground sm:text-[10px]">배분</span>
          <strong className="block text-[11px] sm:text-sm">{scene === 0 ? "static" : item.groups ? `chunk k=${item.groups}` : "dynamic"}</strong>
        </div>
        <div className="min-w-0 bg-background px-2 py-2">
          <span className="block text-[9px] text-muted-foreground sm:text-[10px]">번호표</span>
          <strong className="block font-mono text-[11px] sm:text-sm">{item.tickets}</strong>
        </div>
        <div className="min-w-0 bg-background px-2 py-2">
          <span className="block text-[9px] text-muted-foreground sm:text-[10px]">전체 시간</span>
          <strong className="block font-mono text-[11px] sm:text-sm">{showMakespan ? `${makespan}ms` : "진행 중"}</strong>
        </div>
      </div>
      <p className="mt-2 text-[10px] leading-5 text-muted-foreground sm:text-xs">
        숫자는 작업 번호, 빨강은 8ms, 파랑은 1ms다. 세로선은 마지막 블록이 끝나는 시각이다.
      </p>
    </div>
  );
}

export default function TicketTimelineViz() {
  return (
    <SceneShell
      eyebrow="작업을 나눠 주는 순서"
      title="같은 여덟 작업도 몇 개씩 받느냐에 따라 끝나는 시각이 달라진다"
      description="가로축은 시간이고 한 줄이 블록 하나다. 맨 나중에 끝난 블록의 종료 시각을 비교한다. 번호표를 받는 0.05ms는 뺐다."
      ariaLabel="고정 배정과 동적 배정, 묶음 배정의 블록별 시간 비교"
      scenes={SCENES}
      render={(active) => <Gantt scene={active} />}
    />
  );
}
