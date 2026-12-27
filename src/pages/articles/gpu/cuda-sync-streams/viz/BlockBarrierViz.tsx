import SceneShell from "./SceneShell";
import TimeLanes, { type LaneRow } from "./TimeLanes";

/**
 * 본문 대응: #block-sync — thread0의 7 쓰기 → block barrier → thread1 읽기, barrier가 하지 않는 일 셋.
 * 가로는 진행 순서이며 시간 수치가 아닙니다. x++ 장면: 두 thread가 7을 읽어 8을 쓰면 7 + 2 = 9가 아니라 8입니다.
 */
const BAR = { from: 7, to: 10.2, label: "barrier", tone: "barrier" } as const;

const SCENES: readonly { label: string; summary: string; note: string; lanes: readonly LaneRow[] }[] = [
  {
    label: "순서 없이",
    summary: "읽을 때 7이 있다는 보장 없음",
    note: "0번 스레드가 쓰기 전에 1번이 읽으면 7을 받는다는 보장이 없다. 한 블록 안에서도 순서를 따로 맞춰야 한다.",
    lanes: [{ name: "thread0", segs: [{ from: 5, to: 9, label: "7 쓰기", tone: "send" }] }, { name: "thread1", segs: [{ from: 1, to: 5, label: "읽기?", tone: "bad" }] }],
  },
  {
    label: "배리어로 잇기",
    summary: "쓰기 → 배리어 → 읽기 → 8",
    note: "참여 스레드들이 같은 동기화 지점에 도달할 때까지 기다린다. 그 앞의 메모리 접근을 뒤의 참여 스레드가 올바른 순서로 보게 된다. 먼저 온 스레드는 대기 칸만큼 기다린다.",
    lanes: [
      { name: "thread0", segs: [{ from: 1, to: 7, label: "7 쓰기", tone: "send" }, BAR] },
      { name: "thread1", segs: [{ from: 1, to: 3, label: "일", tone: "idle" }, { from: 3, to: 7, label: "대기", tone: "wait" }, BAR, { from: 10.2, to: 14, label: "7 읽어 8", tone: "run" }] },
    ],
  },
  {
    label: "다른 블록",
    summary: "배리어 밖에서 따로 진행",
    note: "이 호출은 다른 블록의 도착을 기다리지 않는다. 옆 블록은 자기 일을 계속하므로 블록 사이의 순서는 정해지지 않는다.",
    lanes: [
      { name: "block 0 t0", segs: [{ from: 1, to: 7, label: "7 쓰기", tone: "send" }, BAR] },
      { name: "block 0 t1", segs: [{ from: 3, to: 7, label: "대기", tone: "wait" }, BAR, { from: 10.2, to: 14, label: "7 읽어 8", tone: "run" }] },
      { name: "block 1", segs: [{ from: 1, to: 14, label: "배리어와 무관하게 진행", tone: "idle" }] },
    ],
  },
  {
    label: "x++는 다른 문제",
    summary: "두 번 더했는데 9가 아니라 8",
    note: "둘이 함께 7을 읽고 각자 8을 쓰면 한 번 늘린 효과가 사라진다. 배리어가 x++를 원자적으로 만들지는 않는다. 원자적 연산이나 별도 출력 영역이 필요하다.",
    lanes: [
      { name: "thread0", segs: [{ from: 1, to: 7, label: "7 읽기", tone: "idle" }, { from: 7, to: 13, label: "8 쓰기", tone: "bad" }] },
      { name: "thread1", segs: [{ from: 1, to: 7, label: "7 읽기", tone: "idle" }, { from: 7, to: 13, label: "8 쓰기", tone: "bad" }] },
    ],
  },
  {
    label: "한쪽만 배리어로",
    summary: "미도착 → 동작 미정의",
    note: "참여할 스레드가 아직 종료하지 않았는데 다른 경로로 빠져 같은 지점에 오지 않으면 동작이 정의되지 않는다. 블록 전체에서 조건이 같게 평가돼야 한다.",
    lanes: [
      { name: "thread0", segs: [{ from: 1, to: 3, label: "참", tone: "idle" }, { from: 3, to: 14, label: "상대가 오지 않음 · 미정의", tone: "bad" }] },
      { name: "thread1", segs: [{ from: 1, to: 3, label: "거짓", tone: "idle" }, { from: 3, to: 14, label: "다른 경로 · 배리어 없음", tone: "send" }] },
    ],
  },
];

export default function BlockBarrierViz() {
  return (
    <SceneShell
      eyebrow="블록 안의 순서"
      title="블록 배리어가 맞춰 주는 순서에는 어떤 한계가 있을까?"
      description="가로는 진행 순서를 나타낸다. 시간 값은 정하지 않았다. 배리어 칸에서 __syncthreads()를 호출한다."
      ariaLabel="블록 배리어로 맞추는 쓰기와 읽기 순서, 다른 블록과 동시 갱신, 분기에 관한 한계"
      scenes={SCENES}
      render={(index) => <TimeLanes lanes={SCENES[index].lanes} max={14} />}
    />
  );
}
