import PipelineSceneShell from "./PipelineSceneShell";

/**
 * 본문 대응: #unwind — 공통 조상 140까지 stage 목록을 역순으로 되감습니다.
 * 막대 = 각 stage checkpoint까지 저장된 output (축 100..250). 점선 = 이번 unwind로 지워진 141..250.
 * 순서는 본문 카드(Merkle → Execution → Senders → Bodies → Headers)를 따르며, 조회·보존 stage는 생략했습니다(실제로는 Finish부터 역순).
 * prune 대조가 먼저라는 점과 stage마다 "checkpoint > 140인 동안 unwind·저장·commit 반복"은 pipeline/mod.rs 설명을 따릅니다.
 */

const STAGES = ["Merkle", "Execution", "Senders", "Bodies", "Headers"] as const;
const TOP = 250;
const TARGET = 140;

const SCENES = [
  {
    label: "삭제한 범위를 먼저 본다",
    summary: "target 140 ↔ prune checkpoint",
    note: "복구에 앞서 목표 140번과 오래된 자료를 지운 지점을 비교한다. 140번 이후를 되돌릴 자료를 이미 지웠다면 140번까지 돌아가지 못할 수 있다.",
    doneCount: 0,
    current: -1,
  },
  {
    label: "Merkle부터 되돌린다",
    summary: "Merkle 250 → 140",
    note: "그림에 보이는 다섯 단계 중 앞 단계의 자료를 맨 마지막에 쓰는 Merkle부터 되돌린다. 나머지는 아직 250번까지 남아 있다. 뒤 단계가 앞 단계를 앞지르지 않는다.",
    doneCount: 1,
    current: 0,
  },
  {
    label: "140번까지 실행 결과를 되돌린다",
    summary: "되돌리기 → 진도 기록 → 확정 ↺",
    note: "Execution의 진행 지점이 140보다 크면 unwind를 호출하고 돌아온 지점을 저장한 뒤 트랜잭션을 확정한다. 한 번에 140번에 이르지 못하면 반복한다. 반복 횟수는 예에서 정하지 않았다.",
    doneCount: 2,
    current: 1,
  },
  {
    label: "Senders, Bodies",
    summary: "소비자에서 입력 쪽으로",
    note: "같은 규칙으로 Senders와 Bodies도 140번으로 돌아간다. 어느 시점에 멈춰도 위 막대가 바로 아래 막대보다 길지 않다.",
    doneCount: 4,
    current: 3,
  },
  {
    label: "머리글도 140번으로",
    summary: "다섯 단계 모두 140번",
    note: "마지막으로 Headers까지 140번에 이르면 뒤에 있던 결과와 진행 기록이 사라진다. 그다음 새 갈래를 실행한다.",
    doneCount: 5,
    current: 4,
  },
] as const;

const W = 360;
const LEFT = 78;
const RIGHT = 342;
const ROW_H = 30;
const AXIS_Y = 24;
const FIRST_Y = 38;
const x = (block: number) => LEFT + ((block - 100) / (TOP - 100)) * (RIGHT - LEFT);
const H = FIRST_Y + STAGES.length * ROW_H + 12;

export default function UnwindOrderViz() {
  return (
    <PipelineSceneShell
      eyebrow="공통 조상 140번까지 복구"
      title="지운 범위를 확인한 뒤 마지막 단계부터 140번까지 되돌린다"
      description="막대 하나는 한 단계가 저장한 범위다. 위에서 아래로 되돌린다. 점선은 이번에 지운 141번부터 250번까지다. 출발점 250번은 설명을 위한 예다. 그림에서는 조회와 보관을 생략했다. 실제로는 Finish부터 시작한다."
      note="오래된 자료를 지우는 단계를 Prune이라고 한다. 어디까지 지웠는지 기록하는 지점은 설정에 따라 달라져 그림에서는 숫자를 정하지 않았다."
      ariaLabel="Merkle, Execution, Senders, Bodies, Headers 순서로 250번에서 140번까지 되돌린다."
      scenes={SCENES}
      render={(index) => {
        const scene = SCENES[index];
        return (
          <div className="min-w-0">
            <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[460px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
              <line x1={LEFT} x2={RIGHT} y1={AXIS_Y} y2={AXIS_Y} stroke="#94a3b8" strokeWidth={1} />
              {[100, TARGET, TOP].map((block) => (
                <g key={block}>
                  <line x1={x(block)} x2={x(block)} y1={AXIS_Y - 4} y2={AXIS_Y} stroke="#94a3b8" strokeWidth={1} />
                  <text x={x(block)} y={AXIS_Y - 8} textAnchor={block === 100 ? "start" : block === TOP ? "end" : "middle"} fontSize={10} fill={block === TARGET ? "#b91c1c" : "#64748b"} fontWeight={block === TARGET ? 700 : 400}>
                    {block === TARGET ? "target 140" : block}
                  </text>
                </g>
              ))}
              <line x1={x(TARGET)} x2={x(TARGET)} y1={AXIS_Y} y2={H - 6} stroke="#b91c1c" strokeWidth={1} strokeDasharray="3 3" />
              {STAGES.map((stage, row) => {
                const y = FIRST_Y + row * ROW_H;
                const done = row < scene.doneCount;
                const isCurrent = row === scene.current || (index === 3 && row === 2);
                const end = done ? TARGET : TOP;
                return (
                  <g key={stage}>
                    <text x={LEFT - 8} y={y + 15} textAnchor="end" fontSize={11} fontWeight={isCurrent ? 700 : 400} fill={isCurrent ? "#0f172a" : "#475569"} className="dark:fill-slate-200">
                      {stage}
                    </text>
                    <rect x={x(100)} y={y + 4} width={x(end) - x(100)} height={16} rx={2} fill={isCurrent ? "#2563eb" : "#64748b"} fillOpacity={isCurrent ? 0.9 : 0.55} />
                    {done && <rect x={x(TARGET)} y={y + 4} width={x(TOP) - x(TARGET)} height={16} rx={2} fill="none" stroke="#94a3b8" strokeWidth={1} strokeDasharray="4 3" />}
                    <text x={done ? x(TARGET) + 6 : x(TOP) - 6} y={y + 16} textAnchor={done ? "start" : "end"} fontSize={10} fontWeight={700} fill={done ? "#64748b" : "#ffffff"}>
                      {done ? "141..250 지움" : "250"}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className="mt-3 grid grid-cols-3 gap-1.5 text-[11px] leading-4 sm:gap-2 sm:text-xs sm:leading-5">
              {index === 0 ? (
                <>
                  <div className="border border-border bg-background p-2"><strong className="block break-keep">대조</strong><span className="mt-0.5 block break-keep text-muted-foreground">unwind target 140 ↔ prune checkpoint</span></div>
                  <div className="border border-border bg-background p-2"><strong className="block break-keep text-primary">자료가 남아 있음</strong><span className="mt-0.5 block break-keep text-muted-foreground">뒤 단계부터 복구</span></div>
                  <div className="border border-dashed border-amber-600/70 bg-background p-2"><strong className="block break-keep text-amber-700 dark:text-amber-400">이미 지운 자료</strong><span className="mt-0.5 block break-keep text-muted-foreground">140번까지 돌아갈 수 있는지 확인</span></div>
                </>
              ) : (
                <>
                  <div className="border border-border bg-background p-2"><strong className="block break-keep">1 · stage.unwind</strong><span className="mt-0.5 block break-keep text-muted-foreground">140번 이후의 결과 되돌리기</span></div>
                  <div className="border border-border bg-background p-2"><strong className="block break-keep">2 · 진도 기록</strong><span className="mt-0.5 block break-keep text-muted-foreground">되돌린 지점</span></div>
                  <div className={`border bg-background p-2 ${index === 2 ? "border-primary" : "border-border"}`}><strong className="block break-keep">3 · commit</strong><span className="mt-0.5 block break-keep text-muted-foreground">{index === 2 ? "140보다 크면 1로 ↺" : "140이면 다음 단계"}</span></div>
                </>
              )}
            </div>
          </div>
        );
      }}
    />
  );
}
