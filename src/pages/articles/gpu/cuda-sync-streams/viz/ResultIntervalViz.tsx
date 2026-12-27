import SceneShell from "./SceneShell";
import TimeLanes, { type LaneRow } from "./TimeLanes";

/**
 * 본문 대응: #streams — 첫 결과 지연 9ms, 두 결과 전체 14ms, 결과 간격 5ms를 한 시계에서 구별한다.
 * 2+5+2 = 9. 9·14·19·24ms. 순서대로면 묶음마다 9ms라 네 묶음은 4 × 9 = 36ms(본문 숫자에서 계산).
 */
const SCENES = [
  { label: "첫 결과", summary: "2 + 5 + 2 = 9ms", note: "한 묶음을 보내고 계산하고 가져오는 세 단계가 모두 끝나야 첫 결과가 온다. 이때까지 9 ms가 걸린다." },
  { label: "가장 긴 단계", summary: "max(2, 5, 2) = 5ms", note: "계산 자리가 하나이고 한 묶음마다 5 ms가 걸린다. 이 단계가 가장 길어서 다음 결과가 나오는 간격을 정한다." },
  { label: "두 결과", summary: "9 + 5 = 14ms", note: "두 결과가 모두 필요한 일은 14 ms에 끝난다. 첫 결과까지는 9 ms가 걸리고 그다음 결과는 5 ms 뒤에 온다." },
  { label: "네 결과", summary: "9 · 14 · 19 · 24ms", note: "첫 결과가 나온 뒤 5 ms마다 하나씩 도착하므로 네 번째 결과는 24 ms에 온다." },
  { label: "순차 처리와 비교", summary: "36ms → 24ms", note: "하나씩 끝내면 묶음마다 9 ms이므로 4 × 9 = 36 ms다. 겹쳐서 처리하면 24 ms다. 실제 GPU에서도 이렇게 겹칠 수 있는지는 따로 확인한다." },
] as const;

const FIRST = { from: 0, to: 9, label: "9", tone: "send" } as const;

function lanes(index: number): LaneRow[] {
  if (index === 0) return [{ name: "첫 결과", segs: [FIRST] }];
  if (index === 1) {
    return [
      { name: "보내기", segs: [{ from: 0, to: 2, label: "2", tone: "send" }] },
      { name: "계산", segs: [{ from: 0, to: 5, label: "5 ← 최대", tone: "run" }] },
      { name: "가져오기", segs: [{ from: 0, to: 2, label: "2", tone: "fetch" }] },
    ];
  }
  const gaps = [
    { from: 9, to: 14, label: "5", tone: "fetch" },
    { from: 14, to: 19, label: "5", tone: "fetch" },
    { from: 19, to: 24, label: "5", tone: "fetch" },
  ] as const;
  if (index === 2) return [{ name: "첫 결과", segs: [FIRST] }, { name: "결과 간격", segs: gaps.slice(0, 1) }, { name: "두 결과", segs: [{ from: 0, to: 14, label: "14", tone: "run" }] }];
  if (index === 3) return [{ name: "첫 결과", segs: [FIRST] }, { name: "결과 간격", segs: gaps }, { name: "네 결과", segs: [{ from: 0, to: 24, label: "24", tone: "run" }] }];
  return [{ name: "겹쳐서", segs: [{ from: 0, to: 24, label: "24", tone: "run" }] }, { name: "순서대로", segs: [0, 1, 2, 3].map((n) => ({ from: n * 9, to: (n + 1) * 9, label: "9", tone: "idle" as const })) }];
}

const TICKS = [[0, 9], [0, 2, 5], [0, 9, 14], [0, 9, 14, 19, 24], [0, 9, 18, 27, 36]] as const;

export default function ResultIntervalViz() {
  return (
    <SceneShell
      eyebrow="세 가지 시간"
      title="9 ms, 14 ms, 5 ms는 각각 무엇을 잰 값일까?"
      description="둘째 장면만 단계별 비교를 위해 0~9 ms를 확대했다. 나머지는 가로가 0~36 ms다. 2·5·2 ms와 독립된 복사 통로, 계산 자리 하나와 충분한 버퍼를 가정한다."
      ariaLabel="첫 결과 지연, 가장 긴 단계, 두 결과와 네 결과의 전체 시간, 순서대로 처리한 시간을 같은 축에서 비교"
      scenes={SCENES}
      render={(index) => <TimeLanes lanes={lanes(index)} max={index === 1 ? 9 : 36} ticks={TICKS[index]} unit="ms" />}
    />
  );
}
