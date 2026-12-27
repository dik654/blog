import SceneShell from "./SceneShell";
import TimeLanes, { type LaneRow } from "./TimeLanes";

/**
 * 본문 대응: #picture — B는 4ms에 도착하지만 계산 자리가 7ms에 비어 3ms를 기다린다. A의 8은 7ms에 계산한 곳, 9ms에 읽는 쪽.
 * 2·5·2ms와 계산 자리 하나는 글의 가정입니다.
 */
const SEND: LaneRow = { name: "보내기", segs: [{ from: 0, to: 2, label: "A", tone: "send" }, { from: 2, to: 4, label: "B", tone: "send" }] };
const RUN_A = { from: 2, to: 7, label: "A 계산", tone: "run" } as const;
const RUN_B = { from: 7, to: 12, label: "B 계산", tone: "run" } as const;
const FETCH: LaneRow = { name: "가져오기", segs: [{ from: 7, to: 9, label: "A", tone: "fetch" }, { from: 12, to: 14, label: "B", tone: "fetch" }] };

const SCENES = [
  { label: "B 도착", summary: "B 입력 도착 = 4 ms", note: "A를 계산하는 동안 비어 있는 통로로 B를 보낸다. 입력 전송과 계산은 서로 다른 자원을 쓰므로 겹칠 수 있다." },
  { label: "바로 계산하면", summary: "4~7 ms에 겹쳐 불가능", note: "4 ms에 B의 계산을 시작하면 7 ms까지 A와 B가 하나뿐인 계산 자리를 함께 써야 한다. 이 모형에서는 불가능하다." },
  { label: "3 ms 기다리면", summary: "7 − 4 = 3 ms 대기", note: "B는 4 ms에 도착해 7 ms까지 기다린다. 7~12 ms에 계산하고 12~14 ms에 결과가 돌아온다. 입력 전송과 계산은 겹치지만 두 계산은 차례로 진행한다." },
  { label: "8의 위치", summary: "7 ms 장치 · 9 ms 호스트", note: "A의 결과 8은 7 ms에 계산 장치에 있고 9 ms에 읽을 쪽에 도착한다. 7~9 ms에는 A의 결과를 가져오면서 B를 계산한다." },
] as const;

function lanes(index: number): LaneRow[] {
  if (index === 0) return [SEND, { name: "계산", segs: [RUN_A] }, { name: "B 상태", segs: [{ from: 4, to: 14, label: "도착함", tone: "idle" }] }];
  if (index === 1) return [SEND, { name: "계산", segs: [RUN_A] }, { name: "B 계산?", segs: [{ from: 4, to: 9, label: "A와 겹침", tone: "bad" }] }];
  if (index === 2) return [SEND, { name: "계산", segs: [RUN_A, RUN_B] }, FETCH, { name: "B 상태", segs: [{ from: 4, to: 7, label: "대기", tone: "wait" }] }];
  return [SEND, { name: "계산", segs: [RUN_A, RUN_B] }, FETCH, { name: "A의 8", segs: [{ from: 7, to: 9, label: "이동", tone: "idle" }, { from: 9, to: 14, label: "읽는 쪽", tone: "fetch" }] }];
}

export default function ComputeSlotWaitViz() {
  return (
    <SceneShell
      eyebrow="도착과 시작 사이"
      title="4 ms에 도착한 B는 왜 7 ms까지 기다릴까?"
      description="같은 줄에서 두 칸은 겹칠 수 없다. 2·5·2 ms와 계산 자리 하나는 모형의 가정이다."
      ariaLabel="B가 도착한 뒤 3밀리초를 기다리는 이유와 A의 결과 8이 이동하는 과정"
      scenes={SCENES}
      render={(index) => <TimeLanes lanes={lanes(index)} max={14} ticks={[0, 2, 4, 7, 9, 12, 14]} unit="ms" />}
    />
  );
}
