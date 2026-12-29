import SceneShell from "./SceneShell";

/**
 * 본문 대응: #overlap AlgorithmBlock — S=3, T=5(가정)로 prologue와 loop 앞부분을 손으로 돌린 장부.
 * load(k, k%S), wait(full[k%S]), wait(empty[(k+S−1)%S]), load(k+S−1), compute(k), arrive(empty[k%S]).
 */
type SlotState = "empty" | "requested" | "computing";
interface Slot { tile: number | null; state: SlotState }

const e: Slot = { tile: null, state: "empty" };
const r = (tile: number): Slot => ({ tile, state: "requested" });
const c = (tile: number): Slot => ({ tile, state: "computing" });

const SLOTS: readonly (readonly Slot[])[] = [
  [r(0), r(1), e],
  [c(0), r(1), r(2)],
  [e, r(1), r(2)],
  [r(3), c(1), r(2)],
  [r(3), e, r(2)],
  [r(3), r(4), c(2)],
];
const DONE: readonly number[] = [0, 0, 1, 1, 2, 2];

const SCENES = [
  { label: "처음 두 칸 채우기", summary: "load(0,0)  load(1,1)", note: "S칸 가운데 S−1칸만 먼저 채운다. 2번 칸을 비워 둬야 첫 반복에 다음 타일을 중복 없이 요청할 수 있다." },
  { label: "k = 0 · 요청하고 계산", summary: "load(2,2)  mma(0)", note: "wait(full[0])으로 타일 0이 왔는지 보고 wait(empty[2])로 2번 칸이 비었는지 확인한다. S−1개 앞선 타일 2를 요청하고 타일 0을 계산한다." },
  { label: "k = 0 · 칸 돌려주기", summary: "arrive(empty[0])", note: "다 읽은 0번 칸을 값을 가져오는 쪽에 돌려준다. 이 신호가 늦으면 다음 읽기가 멈춘다." },
  { label: "k = 1 · 첫 칸을 다시 쓴다", summary: "load(3,0)  mma(1)", note: "(1 + 2) % 3 = 0이므로 타일 3은 방금 비운 0번 칸으로 온다. 칸 번호가 k % S로 되풀이돼 타일 번호가 커져도 칸은 세 개면 된다." },
  { label: "k = 1 · 칸 돌려주기", summary: "arrive(empty[1])", note: "1번 칸이 비면 다음 요청이 그 칸을 쓴다. 다음 타일을 계산할 때마다 빈 칸도 한 칸씩 옮겨 간다." },
  { label: "k = 2 · 같은 순서로 반복", summary: "load(4,1)  mma(2)", note: "(2 + 2) % 3 = 1이므로 타일 4는 1번 칸으로 간다. T가 5라면 k + S − 1 < T를 만족하는 마지막 차례다. 이제 새 요청 없이 남은 타일을 계산한다. 결과 쓰기와 조각 읽기는 생략했다." },
] as const;

const STATE_LABEL: Record<SlotState, string> = { empty: "빈 칸", requested: "요청함", computing: "계산 중" };
const STATE_CLASS: Record<SlotState, string> = {
  empty: "border-dashed border-border text-muted-foreground",
  requested: "border-amber-600 bg-amber-500/15",
  computing: "border-blue-600 bg-blue-600/15",
};

export default function StageRingViz() {
  return (
    <SceneShell
      eyebrow="공유 메모리 칸의 순서"
      title="세 칸을 돌려 쓰며 다음 타일을 받는다"
      description="공유 메모리에 세 칸을 두고 타일 다섯 개를 처리하는 예의 앞부분이다. 한 칸에 타일 하나를 받는다. full과 empty는 각각 도착과 빈자리를 알리는 신호다. load(k, s)는 타일 k를 s번 칸으로 옮기는 요청이고 mma(k)는 타일 k의 계산이다."
      ariaLabel="세 칸을 돌려 쓰며 타일을 요청하고 계산한 뒤 칸을 돌려주는 순서"
      scenes={SCENES}
      render={(active) => {
        const slots = SLOTS[active];
        const statusOf = (tile: number) => {
          const slot = slots.find((item) => item.tile === tile);
          if (slot) return STATE_LABEL[slot.state];
          return tile < DONE[active] ? "완료" : "대기";
        };
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-3 gap-2">
              {slots.map((slot, index) => (
                <div key={index} className={`rounded-lg border px-1 py-3 text-center text-xs leading-5 sm:text-sm ${STATE_CLASS[slot.state]}`}>
                  <span className="block text-muted-foreground">{`칸 ${index}`}</span>
                  <span className="block text-base font-bold">{slot.tile === null ? "−" : `타일 ${slot.tile}`}</span>
                  <span className="block font-semibold">{STATE_LABEL[slot.state]}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs font-semibold text-muted-foreground">타일 순서</p>
            <div className="mt-2 grid grid-cols-5 gap-1.5">
              {[0, 1, 2, 3, 4].map((tile) => {
                const status = statusOf(tile);
                return (
                  <div key={tile} className={`rounded-md border px-0.5 py-1.5 text-center text-[11px] leading-4 sm:text-xs ${status === "대기" ? "border-dashed border-border text-muted-foreground" : "border-border bg-background"}`}>
                    <span className="block font-bold">{tile}</span>
                    <span className="block">{status}</span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }}
    />
  );
}
