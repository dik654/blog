import SceneShell from "./SceneShell";
import TimeLanes, { type LaneRow, type TimeMark } from "./TimeLanes";

/**
 * 본문 대응: #event-time — 제출 시간과 장치 완료 시간, 여러 stream의 join, 대기의 포함, 기본 줄에 기댄 계측.
 * A 0–9ms, B 2–14ms는 글의 2·5·2ms 모형입니다. B 구간 14 − 2 = 12ms = 자기 일 9ms + 대기 3ms(본문 숫자에서 계산).
 * NonBlocking 장면의 stop 위치는 본문에 숫자가 없어 "worker가 끝나기 전"이라는 관계만 그렸습니다.
 */
const A_PARTS = [{ from: 0, to: 2, label: "H", tone: "send" }, { from: 2, to: 7, label: "kernel", tone: "run" }, { from: 7, to: 9, label: "D", tone: "fetch" }] as const;
const B_PARTS = [{ from: 2, to: 4, label: "H", tone: "send" }, { from: 4, to: 7, label: "대기", tone: "wait" }, { from: 7, to: 12, label: "kernel", tone: "run" }, { from: 12, to: 14, label: "D", tone: "fetch" }] as const;

const SCENES: readonly { label: string; summary: string; note: string; lanes: readonly LaneRow[]; marks: readonly TimeMark[]; ticks: readonly number[] }[] = [
  {
    label: "CPU 시계만 재면",
    summary: "완료가 잡히지 않음",
    note: "CPU 시계로 호출 전후만 재면 호출이 돌아올 때까지의 짧은 시간만 잡힌다. 이 예에서 장치가 작업을 마치는 때는 그 뒤다.",
    lanes: [{ name: "CPU 시계", segs: [{ from: 0, to: 2.6, label: "잰 곳", tone: "bad" }] }, { name: "장치", segs: A_PARTS }],
    marks: [],
    ticks: [0, 9],
  },
  {
    label: "같은 스트림에 기록",
    summary: "9 − 0 = 9ms",
    note: "같은 스트림에 시작 이벤트, 작업, 종료 이벤트를 차례로 넣고 종료를 확인한 뒤 장치의 두 시각을 뺀다. 시간 기록을 끈 이벤트는 쓸 수 없다.",
    lanes: [{ name: "stream A", segs: A_PARTS }],
    marks: [{ at: 0, label: "start" }, { at: 9, label: "stop" }],
    ticks: [0, 9],
  },
  {
    label: "여러 스트림의 전체 시간",
    summary: "stop = 14ms",
    note: "작업 스트림마다 시작 표식을 기다리게 한다. 각 작업의 마지막 표식을 한 스트림에서 모두 기다린 뒤 그곳에 종료를 기록하면 모든 작업이 종료 기록보다 앞선다.",
    lanes: [{ name: "worker A", segs: A_PARTS }, { name: "worker B", segs: B_PARTS }, { name: "join", segs: [{ from: 0, to: 14, label: "A·B의 마지막 표식 기다림", tone: "wait" }] }],
    marks: [{ at: 0, label: "start" }, { at: 14, label: "stop" }],
    ticks: [0, 9, 14],
  },
  {
    label: "구간에 든 기다림",
    summary: "14 − 2 = 12 ms 가운데 대기 3 ms",
    note: "B에 필요한 작업은 2 + 5 + 2 = 9 ms다. B의 시작부터 끝까지는 계산 자리를 기다리는 3 ms를 더해 12 ms다. 두 이벤트 사이에 경합과 대기 시간도 들어갈 수 있다.",
    lanes: [{ name: "worker A", segs: A_PARTS }, { name: "worker B", segs: B_PARTS }],
    marks: [{ at: 2, label: "B start" }, { at: 14, label: "B stop" }],
    ticks: [0, 2, 14],
  },
  {
    label: "기본 스트림 계측",
    summary: "기존 방식은 작업 뒤에 종료 기록",
    note: "simpleMultiCopy는 기본 스트림에 시작과 종료를 기록한다. 기존 기본 스트림은 일반 스트림과 자동으로 순서를 맞춰 마지막 작업 뒤에 종료 기록이 놓인다.",
    lanes: [{ name: "worker A", segs: A_PARTS }, { name: "worker B", segs: B_PARTS }, { name: "기본 스트림", segs: [{ from: 0, to: 14, label: "앞선 작업에 암묵 연결", tone: "wait" }] }],
    marks: [{ at: 0, label: "start" }, { at: 14, label: "stop" }],
    ticks: [0, 14],
  },
  {
    label: "연결이 끊기면",
    summary: "종료 시각은 그대로",
    note: "스레드별 기본 모드나 NonBlocking 작업 스트림에는 앞의 연결이 없다. 나중에 동기화가 끝나도 먼저 기록한 종료 시각은 그대로다. 그림의 종료 위치는 예시다.",
    lanes: [{ name: "worker A", segs: A_PARTS }, { name: "worker B", segs: B_PARTS }, { name: "기본 스트림", segs: [{ from: 0, to: 4, label: "일찍", tone: "bad" }] }, { name: "host", segs: [{ from: 0, to: 14, label: "장치 동기화 대기", tone: "wait" }] }],
    marks: [{ at: 0, label: "start" }, { at: 4, label: "stop" }],
    ticks: [0, 14],
  },
];

export default function TimingJoinViz() {
  return (
    <SceneShell
      eyebrow="시간을 재는 자리"
      title="전체 시간을 재려면 어디에 시작과 종료를 기록할까?"
      description="세로선은 이벤트 표식이다. 2·5·2 ms 모형이며 CPU 시계와 이른 종료 칸의 폭은 임의로 정했다. H는 H2D, D는 D2H다."
      ariaLabel="CPU 시계와 장치 이벤트, 여러 스트림의 완료 대기, 기본 스트림의 연결 여부에 따른 시간 측정 비교"
      scenes={SCENES}
      render={(index) => <TimeLanes lanes={SCENES[index].lanes} marks={SCENES[index].marks} max={14} ticks={SCENES[index].ticks} unit="ms" />}
    />
  );
}
