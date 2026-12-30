import SceneShell from "./SceneShell";

/**
 * 본문 대응: 도입부 "8채널에 16개 module이면 채널당 두 개입니다".
 * 균등 배치 2×8 = 16. 한 채널을 비우고 총수 16을 지키려면 0 + 3 + 3 + 2×5 = 16(세 개짜리 채널 둘, 가정).
 */
const EVEN = [2, 2, 2, 2, 2, 2, 2, 2] as const;
const SKEWED = [2, 2, 2, 3, 2, 0, 3, 2] as const;
const ROWS = [0, 1, 2] as const;

const SCENES = [
  {
    label: "균등하게 놓은 16개",
    summary: "8채널 × 2개 = 16개",
    layout: EVEN,
    note: "모듈 16개를 8채널에 고르게 놓으면 채널마다 두 개씩이다. CPU는 여덟 통로에 요청을 나눠 보낸다.",
  },
  {
    label: "한 채널을 비운 16개",
    summary: "0 + 3 + 3 + 2×5 = 16개",
    layout: SKEWED,
    note: "한 채널을 비우고 그 자리에 있던 모듈 두 개를 다른 두 채널에 하나씩 더 꽂았다고 가정한다. 모듈 수는 16개 그대로지만 일곱 채널만 쓴다. 두 채널에는 세 개씩 몰려 통로가 붐비고 지원 속도가 내려갈 수 있다.",
  },
] as const;

const MODULE = "#2563eb";
const HEAVY = "#d97706";

export default function ChannelPopulationViz() {
  return (
    <SceneShell
      eyebrow="채널 배치"
      title="같은 16개를 꽂아도 쓰는 채널 수가 달라진다"
      description="세로 한 줄이 채널 하나, 한 칸이 모듈 하나다. 채널은 CPU의 메모리 제어기가 DRAM에 접근하는 독립 통로다."
      note="숫자는 배치를 비교하기 위한 가정이다. 실제 슬롯 순서와 채널당 허용하는 모듈 수는 CPU와 보드 문서에서 확인한다."
      ariaLabel="모듈 16개를 8채널에 고르게 놓은 배치와 한 채널을 비운 배치 비교"
      scenes={SCENES}
      render={(active) => {
        const layout: readonly number[] = SCENES[active].layout;
        const populated = layout.filter((count) => count > 0).length;
        const total = layout.reduce<number>((sum, count) => sum + count, 0);
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-8 gap-1.5 sm:gap-2">
              {layout.map((count, channel) => (
                <div key={channel} className="flex min-w-0 flex-col items-stretch gap-1">
                  <div
                    className={`flex h-[4.375rem] flex-col-reverse sm:h-[7.25rem] gap-1 rounded-md border p-1 ${
                      count === 0 ? "border-dashed border-red-600/70" : "border-border"
                    }`}
                  >
                    {ROWS.map((row) => (
                      <div
                        key={row}
                        className="h-4 rounded-sm border sm:h-8"
                        style={
                          row < count
                            ? { borderColor: count > 2 ? HEAVY : MODULE, backgroundColor: `${count > 2 ? HEAVY : MODULE}26` }
                            : { borderColor: "transparent" }
                        }
                      />
                    ))}
                  </div>
                  <span className="order-first text-center font-mono text-xs text-muted-foreground sm:order-none">CH{channel}</span>
                  <span
                    className={`text-center font-mono text-xs font-bold ${
                      count === 0 ? "text-red-700 dark:text-red-400" : count > 2 ? "text-amber-700 dark:text-amber-400" : ""
                    }`}
                  >
                    {count}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <p className="rounded-md border border-border px-3 py-2">
                <span className="block text-xs text-muted-foreground">모듈 총수</span>
                <span className="font-mono font-bold">{total}개</span>
              </p>
              <p className="rounded-md border border-border px-3 py-2">
                <span className="block text-xs text-muted-foreground">모듈을 꽂은 채널</span>
                <span className={`font-mono font-bold ${populated < 8 ? "text-red-700 dark:text-red-400" : ""}`}>{populated} / 8</span>
              </p>
            </div>
          </div>
        );
      }}
    />
  );
}
