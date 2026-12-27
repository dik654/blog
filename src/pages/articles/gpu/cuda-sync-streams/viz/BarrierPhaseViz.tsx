import SceneShell from "./SceneShell";
import TimeLanes, { type LaneRow } from "./TimeLanes";

/**
 * 본문 대응: #named-async-barrier — cuda::barrier의 기대 도착 수 2 → 1 → 0과 arrive/wait 분리.
 * 가로는 진행 순서입니다. 이것은 C++ barrier의 작은 예로 PTX named barrier와는 별개입니다.
 */
const P_WRITE = { from: 0, to: 3, label: "쓰기", tone: "send" } as const;
const Q_WRITE = { from: 0, to: 5, label: "쓰기", tone: "send" } as const;
const P_ARRIVE = { from: 3, to: 6, label: "arrive", tone: "flag" } as const;
const Q_ARRIVE = { from: 5, to: 8, label: "arrive", tone: "flag" } as const;
const P_WORK = { from: 6, to: 10, label: "독립 계산", tone: "idle" } as const;
const Q_WORK = { from: 8, to: 10, label: "계산", tone: "idle" } as const;
const WAIT_P = { from: 10, to: 12.5, label: "wait", tone: "barrier" } as const;
const WAIT_Q = { from: 10, to: 12.5, label: "wait", tone: "barrier" } as const;
const READ = { from: 12.5, to: 15, label: "읽기", tone: "run" } as const;

const SCENES: readonly { label: string; summary: string; count: number; note: string; lanes: readonly LaneRow[] }[] = [
  { label: "회차 시작", summary: "예상 도착 수 2", count: 2, note: "모든 참여자가 시작하기 전에 초기화를 끝내야 한다. 두 참여자가 한 번씩 도착한다면 예상 도착 수는 2다.", lanes: [{ name: "참여자 1", segs: [P_WRITE] }, { name: "참여자 2", segs: [Q_WRITE] }] },
  { label: "첫 도착", summary: "2 → 1", count: 1, note: "공유할 값을 쓰고 arrive에서 이번 회차를 가리키는 토큰을 받는다. 먼저 도착한 쪽은 멈추지 않고 상대의 값이 필요 없는 계산을 계속한다.", lanes: [{ name: "참여자 1", segs: [P_WRITE, P_ARRIVE, P_WORK] }, { name: "참여자 2", segs: [Q_WRITE] }] },
  { label: "둘째 도착", summary: "1 → 0 · 회차 끝", count: 0, note: "두 번째 참여자가 도착하면 남은 수가 0이 돼 그 회차가 끝난다.", lanes: [{ name: "참여자 1", segs: [P_WRITE, P_ARRIVE, P_WORK] }, { name: "참여자 2", segs: [Q_WRITE, Q_ARRIVE, Q_WORK] }] },
  { label: "대기 뒤 읽기", summary: "wait(token) → 상대 값", count: 0, note: "각자 wait(token)을 마친 뒤 상대의 값을 읽는다. arrive 앞에서 쓴 값이 해당 wait를 마친 참여자에게 보인다. 토큰은 현재나 바로 전 회차의 것을 쓴다.", lanes: [{ name: "참여자 1", segs: [P_WRITE, P_ARRIVE, P_WORK, WAIT_P, READ] }, { name: "참여자 2", segs: [Q_WRITE, Q_ARRIVE, Q_WORK, WAIT_Q, READ] }] },
  { label: "하나가 빠지면", summary: "1에서 멈춤", count: 1, note: "참여자가 빠지면 필요한 도착 수를 채우지 못한다. 블록이나 워프 전체를 단순히 맞출 때는 공식 가이드가 __syncthreads와 __syncwarp를 권장한다.", lanes: [{ name: "참여자 1", segs: [P_WRITE, P_ARRIVE, P_WORK, { from: 10, to: 15, label: "대기가 끝나지 않음", tone: "bad" }] }, { name: "참여자 2", segs: [{ from: 0, to: 15, label: "오지 않음", tone: "bad" }] }] },
];

export default function BarrierPhaseViz() {
  return (
    <SceneShell
      eyebrow="도착 세기"
      title="도착을 알릴 때마다 남은 수는 어떻게 달라질까?"
      description="cuda::barrier에 둘이 참여하는 C++ 예다. 가로는 진행 순서다. 앞의 PTX 예와 따로 본다."
      ariaLabel="남은 도착 수가 2에서 0으로 줄고 대기 뒤에 값을 읽는 과정과 한 참여자가 빠진 경우"
      scenes={SCENES}
      render={(index) => (
        <div className="min-w-0">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-xs font-semibold text-muted-foreground">남은 도착 수</span>
            {[2, 1, 0].map((value) => (
              <span
                key={value}
                className={`flex h-8 w-8 items-center justify-center rounded-sm border font-mono text-sm font-bold ${value === SCENES[index].count ? "border-primary bg-primary text-primary-foreground" : "border-border/70 text-muted-foreground"}`}
              >
                {value}
              </span>
            ))}
          </div>
          <TimeLanes lanes={SCENES[index].lanes} max={15} />
        </div>
      )}
    />
  );
}
