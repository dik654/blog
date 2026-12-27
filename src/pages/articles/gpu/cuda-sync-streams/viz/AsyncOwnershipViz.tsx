import SceneShell from "./SceneShell";
import TimeLanes, { type LaneRow, type TimeMark } from "./TimeLanes";

/**
 * 본문 대응: #host-memory — 호출 반환과 buffer 사용 끝은 다른 시점이다. H2D event는 입력, D2H event는 출력의 기준.
 * 2·5·2ms 모형입니다. host 호출과 준비 대기의 길이는 본문에 없어 시간 칸의 폭만 설명용으로 그렸습니다.
 */
const DEVICE: LaneRow = { name: "장치", segs: [{ from: 0, to: 2, label: "H2D", tone: "send" }, { from: 2, to: 7, label: "계산", tone: "run" }, { from: 7, to: 9, label: "D2H", tone: "fetch" }] };
const HOST_FREE: LaneRow = { name: "host", segs: [{ from: 0, to: 0.6, tone: "barrier" }, { from: 0.6, to: 11, label: "호출 반환 뒤 다른 일", tone: "idle" }] };
const IN_USE = { from: 0, to: 2, label: "사용", tone: "wait" } as const;

const SCENES: readonly { label: string; summary: string; note: string; lanes: readonly LaneRow[]; marks?: readonly TimeMark[] }[] = [
  {
    label: "호출이 돌아와도",
    summary: "반환 ≠ 8 도착",
    note: "호출이 먼저 돌아와도 그 뒤에 복사와 계산이 진행될 수 있다. 고정 메모리는 둘을 겹칠 준비를 해 준다. 실제로 겹치는지는 다른 조건도 살펴야 한다.",
    lanes: [HOST_FREE, DEVICE, { name: "입력 7", segs: [IN_USE] }, { name: "출력", segs: [] }],
  },
  {
    label: "보내는 중에 덮으면",
    summary: "입력 7 → 9 = 계약 위반",
    note: "A를 보내는 동안 CPU가 입력을 9로 덮어쓰면 7과 9 중 어느 값이 전송될지 보장할 수 없다.",
    lanes: [HOST_FREE, DEVICE, { name: "입력 7", segs: [{ from: 0, to: 2, label: "덮기", tone: "bad" }] }, { name: "출력", segs: [] }],
  },
  {
    label: "H2D 뒤 이벤트",
    summary: "완료 뒤 입력 재사용",
    note: "H2D 뒤의 이벤트가 완료되면 입력을 다시 써도 된다. 어떤 버퍼에서 어떤 이벤트를 기다려야 하는지 확인한다.",
    lanes: [HOST_FREE, DEVICE, { name: "입력 7", segs: [IN_USE, { from: 2, to: 11, label: "재사용 가능", tone: "send" }] }, { name: "출력", segs: [] }],
    marks: [{ at: 2, label: "H2D event" }],
  },
  {
    label: "D2H 뒤 이벤트",
    summary: "완료 뒤 출력 읽기",
    note: "결과를 옮기는 동안에는 출력을 읽거나 해제하면 안 된다. 호스트는 D2H 뒤의 이벤트가 끝나면 8을 읽을 수 있다.",
    lanes: [HOST_FREE, DEVICE, { name: "입력 7", segs: [IN_USE, { from: 2, to: 11, label: "재사용 가능", tone: "send" }] }, { name: "출력", segs: [{ from: 7, to: 9, label: "금지", tone: "bad" }, { from: 9, to: 11, label: "8", tone: "fetch" }] }],
    marks: [{ at: 2, label: "H2D event" }, { at: 9, label: "D2H event" }],
  },
  {
    label: "일반 호스트 입력",
    summary: "Async여도 호스트가 기다릴 수 있음",
    note: "일반 호스트 메모리는 고정 영역에 먼저 복사해야 할 수 있다. Async 복사를 요청해도 호스트가 기다리거나 드라이버가 스트림을 기다릴 수 있다.",
    lanes: [{ name: "host", segs: [{ from: 0, to: 3, label: "준비·대기", tone: "wait" }, { from: 3, to: 11, label: "호출 반환 뒤", tone: "idle" }] }, DEVICE, { name: "입력 7", segs: [IN_USE] }, { name: "출력", segs: [] }],
  },
];

export default function AsyncOwnershipViz() {
  return (
    <SceneShell
      eyebrow="호출 반환과 버퍼 사용"
      title="호출이 돌아온 뒤 언제 버퍼를 다시 써도 될까?"
      description="A의 7을 보내 8을 받는 2·5·2 ms 모형이다. CUDA 런타임 13.0.2를 기준으로 삼았다. 호스트의 호출과 준비 대기 칸의 폭은 설명을 위해 임의로 정했다."
      ariaLabel="비동기 호출이 돌아온 뒤 입력과 출력 버퍼를 다시 쓸 시점을 이벤트로 확인하는 다섯 장면"
      scenes={SCENES}
      render={(index) => <TimeLanes lanes={SCENES[index].lanes} marks={SCENES[index].marks ?? [{ at: 0, label: "호출" }]} max={11} ticks={[0, 2, 7, 9]} unit="ms" />}
    />
  );
}
