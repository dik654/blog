import SceneShell from "./SceneShell";
import TimeLanes, { type LaneRow } from "./TimeLanes";

/**
 * 본문 대응: #sync-overhead-divergence — cudaDeviceSynchronize의 위치. 끝에서 한 번이면 14ms, A마다 호출하면 18ms 모양.
 * 2·5·2ms 모형의 앞선 시간표를 그대로 씁니다.
 */
const A = [{ from: 0, to: 2, label: "H", tone: "send" }, { from: 2, to: 7, label: "A 계산", tone: "run" }, { from: 7, to: 9, label: "D", tone: "fetch" }] as const;

const SCENES: readonly { label: string; summary: string; note: string; lanes: readonly LaneRow[]; ticks: readonly number[] }[] = [
  {
    label: "모두 제출한 뒤 한 번",
    summary: "A와 B를 겹치면 14 ms",
    note: "A와 B를 모두 제출한 뒤 호출하면 앞서 맡긴 일의 완료를 기다린다. 이미 제출한 독립 작업들이 겹쳐 실행된 사실은 바뀌지 않는다.",
    lanes: [
      { name: "A", segs: A },
      { name: "B", segs: [{ from: 2, to: 4, label: "H", tone: "send" }, { from: 4, to: 7, label: "대기", tone: "wait" }, { from: 7, to: 12, label: "B 계산", tone: "run" }, { from: 12, to: 14, label: "D", tone: "fetch" }] },
      { name: "host", segs: [{ from: 0, to: 14, label: "한 번 기다림", tone: "wait" }] },
    ],
    ticks: [0, 9, 14],
  },
  {
    label: "A마다 호출",
    summary: "B를 9 ms에 제출하면 18 ms",
    note: "A마다 호출한 뒤 B를 맡기면 B의 제출이 9 ms로 늦어진다. 순차 모형처럼 18 ms가 걸릴 수 있다. 전체를 마치고 기다리는 경우와 작업 사이마다 기다리는 경우를 구별한다.",
    lanes: [
      { name: "A", segs: A },
      { name: "B", segs: [{ from: 9, to: 11, label: "H", tone: "send" }, { from: 11, to: 16, label: "B 계산", tone: "run" }, { from: 16, to: 18, label: "D", tone: "fetch" }] },
      { name: "host", segs: [{ from: 0, to: 9, label: "A 대기", tone: "wait" }, { from: 9, to: 18, label: "B 대기", tone: "wait" }] },
    ],
    ticks: [0, 9, 18],
  },
];

export default function DeviceSyncPlacementViz() {
  return (
    <SceneShell
      eyebrow="대기의 위치"
      title="기다리는 위치를 바꾸면 14 ms가 18 ms로 늘 수 있다"
      description="두 장면 모두 0~18 ms를 보여 준다. 2·5·2 ms를 가정했다. H는 H2D, D는 D2H다."
      ariaLabel="cudaDeviceSynchronize를 끝에 한 번 호출할 때와 작업마다 호출할 때의 시간표 비교"
      scenes={SCENES}
      render={(index) => <TimeLanes lanes={SCENES[index].lanes} max={18} ticks={SCENES[index].ticks} unit="ms" />}
    />
  );
}
