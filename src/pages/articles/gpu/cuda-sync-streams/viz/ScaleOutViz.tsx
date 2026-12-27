import SceneShell from "./SceneShell";
import TimeLanes, { type LaneRow } from "./TimeLanes";

/**
 * 본문 대응: #peer-copy — GPU 하나 20ms, 둘로 나눠 계산 10ms + 차례로 통신 12ms = 22ms(가정).
 * 겹치는 장면의 통신 위치는 본문에 숫자가 없어 합계를 적지 않았습니다.
 */
const ONE: LaneRow = { name: "GPU 1개", segs: [{ from: 0, to: 20, label: "전체 일 20", tone: "send" }] };

const SCENES: readonly { label: string; summary: string; note: string; lanes: readonly LaneRow[]; ticks: readonly number[] }[] = [
  { label: "GPU 하나", summary: "20ms", note: "GPU 하나로 전체 일을 20 ms에 마친다고 가정한다.", lanes: [ONE, { name: "GPU 2개", segs: [] }], ticks: [0, 20] },
  { label: "계산만 두 배 빠르면", summary: "20 ÷ 2 = 10ms?", note: "계산을 나누면 10 ms가 걸린다. 여기에는 나눈 일 사이에 필요한 통신이 빠져 있다.", lanes: [ONE, { name: "GPU 2개", segs: [{ from: 0, to: 10, label: "계산 10", tone: "run" }] }], ticks: [0, 10, 20] },
  { label: "통신을 차례로", summary: "10 + 12 = 22ms > 20ms", note: "계산 뒤 통신에 12 ms가 들면 전체는 22 ms로 GPU 하나보다 느리다. 장치가 두 개라고 곧 두 배 빨라지지는 않는다.", lanes: [ONE, { name: "GPU 2개", segs: [{ from: 0, to: 10, label: "계산 10", tone: "run" }, { from: 10, to: 22, label: "통신 12", tone: "fetch" }] }], ticks: [0, 10, 22] },
  { label: "겹칠 수 있다면", summary: "시간표가 달라짐", note: "계산과 통신을 겹치려면 다음 통신에 어떤 결과가 필요한지부터 확인한다. 겹칠 수 있는 시간이 정해지지 않아 합계는 적지 않았다.", lanes: [ONE, { name: "계산", segs: [{ from: 0, to: 10, label: "계산 10", tone: "run" }] }, { name: "통신", segs: [{ from: 4, to: 16, label: "통신 12 · 위치 미정", tone: "wait" }] }], ticks: [0, 20] },
];

export default function ScaleOutViz() {
  return (
    <SceneShell
      eyebrow="GPU 두 개"
      title="GPU 두 개로 일을 나누면 왜 느려질 수도 있을까?"
      description="모든 장면의 가로 범위는 0~22 ms다. 20 ms와 10 ms, 12 ms는 모형에서 가정한 시간이다."
      ariaLabel="GPU 하나에 걸린 20밀리초와 두 개로 나눈 계산 10밀리초에 통신 12밀리초를 더한 22밀리초 비교"
      scenes={SCENES}
      render={(index) => <TimeLanes lanes={SCENES[index].lanes} max={22} ticks={SCENES[index].ticks} unit="ms" />}
    />
  );
}
