import SceneShell from "./SceneShell";
import TimeLanes, { type LaneRow } from "./TimeLanes";

/**
 * 본문 대응: #sync-overhead-divergence — 3μs와 8μs 도착이면 먼저 온 쪽이 적어도 8 − 3 = 5μs 기다린다(가정).
 * 늦는 것과 오지 않는 것은 다른 문제이며, fence 실패와 barrier 실패의 점검 대상도 다르다.
 */
const SCENES: readonly { label: string; summary: string; note: string; lanes?: readonly LaneRow[] }[] = [
  {
    label: "늦게 오는 상대",
    summary: "8 − 3 = 5 μs 대기",
    note: "먼저 온 쪽은 적어도 5 μs를 기다린다. 두 작업량이 달라 생긴 대기이므로 배리어 명령의 고정 비용으로 볼 수 없다. 명령 처리량과 메모리 접근 순서에 드는 비용은 별도다.",
    lanes: [
      { name: "참여자 1", segs: [{ from: 0, to: 3, label: "일 3", tone: "send" }, { from: 3, to: 8, label: "대기 5", tone: "wait" }] },
      { name: "참여자 2", segs: [{ from: 0, to: 8, label: "일 8", tone: "send" }] },
    ],
  },
  {
    label: "오지 않는 상대",
    summary: "대기가 아니라 정확성 문제",
    note: "참여해야 할 스레드가 종료하지 않고 다른 경로를 반복해 배리어에 오지 않는 경우다. 오래 기다리거나 더 빠른 배리어로 바꿔도 해결할 수 없다.",
    lanes: [
      { name: "참여자 1", segs: [{ from: 0, to: 3, label: "일 3", tone: "send" }, { from: 3, to: 12, label: "끝나지 않는 대기", tone: "bad" }] },
      { name: "참여자 2", segs: [{ from: 0, to: 12, label: "다른 경로 반복", tone: "bad" }] },
    ],
  },
  { label: "무엇을 점검할까?", summary: "원인에 따라 다름", note: "원인을 구별해야 고칠 곳을 찾을 수 있다. 정상적인 작업량 차이라면 일을 다시 나누거나 불필요한 동기화를 없애 기다림을 줄인다." },
];

const BRANCHES: readonly (readonly [string, readonly string[]])[] = [
  ["펜스만 쓴 경우", ["읽기와 쓰기 순서", "publication"]],
  ["배리어 문제", ["참여 집합", "분기", "반복 회차", "예상 도착 수"]],
];

export default function LateArrivalViz() {
  return (
    <SceneShell
      eyebrow="배리어에서 기다리는 시간"
      title="늦는 상대와 오지 않는 상대는 어떻게 다를까?"
      description="3 μs와 8 μs는 설명을 위해 가정한 시각이다. 세로선이 배리어다."
      ariaLabel="배리어에 늦게 도착하는 경우와 끝내 도착하지 않는 경우에 각각 확인할 사항"
      scenes={SCENES}
      render={(index) => {
        const lanes = SCENES[index].lanes;
        if (lanes) {
          return <TimeLanes lanes={lanes} max={12} ticks={index === 0 ? [0, 3, 8] : [0, 3]} unit="μs" marks={index === 0 ? [{ at: 8, label: "barrier" }] : [{ at: 12, label: "배리어 통과 불가" }]} />;
        }
        return (
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {BRANCHES.map(([name, items]) => (
              <div key={name} className="rounded-lg border border-border p-2 sm:p-3">
                <p className="text-sm font-bold">{name}</p>
                <ul className="mt-2 space-y-1 text-xs sm:text-sm">
                  {items.map((item) => <li key={item} className="rounded border border-border/70 px-2 py-1">{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        );
      }}
    />
  );
}
