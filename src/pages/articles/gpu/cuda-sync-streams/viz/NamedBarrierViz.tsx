import SceneShell from "./SceneShell";
import TimeLanes, { type LaneRow } from "./TimeLanes";

/**
 * 본문 대응: #named-async-barrier — PTX 9.0 생산자·소비자 예. barrier 0과 1은 방향이 반대인 두 완료 표시다.
 * 가로는 진행 순서입니다. 64는 PTX 예제의 thread 수이며 생산자와 소비자의 인원 배분은 본문에 없어 적지 않습니다.
 */
const WRITE = { from: 0, to: 3, label: "쓰기", tone: "send" } as const;
const ARRIVE0 = { from: 3, to: 6, label: "arrive 0", tone: "flag" } as const;
const SYNC0 = { from: 3, to: 6, label: "sync 0", tone: "barrier" } as const;
const READ = { from: 6, to: 9, label: "읽기", tone: "run" } as const;
const ARRIVE1 = { from: 9, to: 12, label: "arrive 1", tone: "flag" } as const;
const SYNC1 = { from: 9, to: 12, label: "sync 1", tone: "barrier" } as const;
const REWRITE = { from: 12, to: 15, label: "덮기", tone: "send" } as const;

const SCENES: readonly { label: string; summary: string; note: string; lanes: readonly LaneRow[] }[] = [
  {
    label: "생산 쪽 알림",
    summary: "bar.arrive 0,64",
    note: "쓰는 쪽은 7을 쓴 뒤 도착만 알린다. 읽는 쪽이 올 때까지 멈추지 않는다. 스레드 64개 모두 같은 0번 배리어에 참여한다.",
    lanes: [{ name: "생산자", segs: [WRITE, ARRIVE0] }, { name: "소비자", segs: [] }],
  },
  {
    label: "소비 쪽 대기",
    summary: "bar.sync 0,64 뒤 읽기",
    note: "읽는 쪽은 같은 0번에 대해 bar.sync를 지난 뒤 읽는다. 두 쪽이 같은 번호를 써야 같은 작업의 완료를 기다린다.",
    lanes: [{ name: "생산자", segs: [WRITE, ARRIVE0] }, { name: "소비자", segs: [{ from: 0, to: 3, label: "일", tone: "idle" }, SYNC0, READ] }],
  },
  {
    label: "반대 방향 완료",
    summary: "1번 배리어 뒤 덮어쓰기",
    note: "읽기가 끝나면 1번 배리어로 반대 방향에 완료를 알린다. 쓰는 쪽은 이 지점을 지나야 다음 값을 쓸 수 있다. 그래서 번호가 두 개 필요하다.",
    lanes: [{ name: "생산자", segs: [WRITE, ARRIVE0, { from: 6, to: 9, label: "다른 일", tone: "idle" }, SYNC1, REWRITE] }, { name: "소비자", segs: [{ from: 0, to: 3, label: "일", tone: "idle" }, SYNC0, READ, ARRIVE1] }],
  },
  {
    label: "번호가 어긋나면",
    summary: "같은 완료가 아님",
    note: "PTX의 배리어는 0부터 15까지 번호로 대기 지점을 구별한다. 두 쪽이 다른 번호를 쓰면 읽는 쪽이 엉뚱한 지점에서 기다린다. 7을 볼 수 있다는 보장이 없다. PTX의 예제는 이렇게 짜지 않는다.",
    lanes: [{ name: "생산자", segs: [WRITE, { from: 3, to: 6, label: "arrive 0", tone: "bad" }] }, { name: "소비자", segs: [{ from: 0, to: 3, label: "일", tone: "idle" }, { from: 3, to: 6, label: "sync 1", tone: "bad" }, { from: 6, to: 9, label: "읽기?", tone: "bad" }] }],
  },
];

export default function NamedBarrierViz() {
  return (
    <SceneShell
      eyebrow="번호 붙은 대기점"
      title="번호 두 개로 쓰기와 읽기 순서를 어떻게 맞출까?"
      description="NVIDIA GPU의 저수준 명령 표기인 PTX ISA 9.0의 예다. 가로로 읽는다. arrive에서 도착을 알리고 sync에서 기다린다."
      ariaLabel="0번 배리어에서 쓰기 완료를 알리고 1번 배리어에서 읽기 완료를 알리는 순서"
      scenes={SCENES}
      render={(index) => <TimeLanes lanes={SCENES[index].lanes} max={15} />}
    />
  );
}
