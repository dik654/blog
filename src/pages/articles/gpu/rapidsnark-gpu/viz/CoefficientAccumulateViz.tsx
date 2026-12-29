import SceneShell from "./SceneShell";

/**
 * 본문 대응: #cpu-stage-map — sparse coefficient record가 가리키는 slot에 witness×계수를 더한다.
 * 설명용 작은 예(가정, field 원소 대신 보통 정수): witness w = [1, 4, 2, 5]
 * A 레코드: (slot 0, s1, 2)→8 · (slot 2, s2, 1)→2 · (slot 2, s3, 3)→15 · (slot 3, s0, 7)→7 → a = [8, 0, 17, 7]
 * B 레코드: (slot 0, s0, 1)→1 · (slot 1, s2, 3)→6 · (slot 2, s0, 1)→1 · (slot 3, s1, 1)→4 → b = [1, 6, 1, 4]
 * a·b = [8, 0, 17, 28]
 */
const WITNESS = [1, 4, 2, 5] as const;
const A_RECORDS = [
  { slot: 0, s: 1, k: 2, thread: 1 },
  { slot: 2, s: 2, k: 1, thread: 1 },
  { slot: 2, s: 3, k: 3, thread: 2 },
  { slot: 3, s: 0, k: 7, thread: 2 },
] as const;
const B_RECORDS = [
  { slot: 0, s: 0, k: 1, thread: 1 },
  { slot: 1, s: 2, k: 3, thread: 1 },
  { slot: 2, s: 0, k: 1, thread: 2 },
  { slot: 3, s: 1, k: 1, thread: 2 },
] as const;
const A_VALUES = [8, 0, 17, 7] as const;
const B_VALUES = [1, 6, 1, 4] as const;
const PRODUCT = [8, 0, 17, 28] as const;
const SLOTS = [0, 1, 2, 3] as const;
const THREAD_COLOR: Record<number, string> = { 1: "#0284c7", 2: "#7c3aed" };

const SCENES = [
  { label: "계수 기록 하나", summary: "w₃ × 3 = 15 → a[2]", note: "zkey에 든 한 기록은 어느 제약의 칸에 어느 신호의 값을 어떤 계수로 곱해 더할지 알려 준다. 대부분의 칸은 0이므로 값이 있는 칸만 기록한다. 이 예는 계산을 보이기 위해 정수를 쓴다." },
  { label: "스레드 둘이 나누어 계산한다", summary: "두 스레드가 2번 칸에 더한다", note: "파란색과 보라색으로 표시한 두 스레드는 같은 2번 칸에 더한다. 2와 15를 모두 더해야 a[2]=17이다. 함께 쓰는 칸을 보호하지 않으면 한쪽이 다른 쪽의 결과를 덮어쓸 수 있다." },
  { label: "덧셈을 한 번에 하나씩 한다", summary: "a = [8, 0, 17, 7]", note: "이 판은 칸 번호를 기준으로 나눠 둔 잠금을 사용해 스레드 하나씩 더하게 한다. GPU에서도 원자적 덧셈과 정렬 후 합산, 구간별 합산 중 같은 칸의 덧셈을 모을 방법을 정해야 한다." },
  { label: "B를 더한 뒤 칸마다 곱한다", summary: "a·b = [8, 0, 17, 28]", note: "위 카드는 B의 계수 기록 네 개다. 같은 방식으로 b에 더한다. 그다음 각 칸에서 a와 b를 곱해 배열 c를 만든다. 이 배열은 칸의 번호 c와 구분한다. 다음 단계에서 세 배열로 FFT를 수행한다." },
] as const;

function Cell({ value, tone, sub }: { value: string; tone: "plain" | "hit" | "done" | "muted"; sub?: string }) {
  const cls =
    tone === "hit"
      ? "border-amber-600 bg-amber-50 text-amber-800 dark:border-amber-400 dark:bg-amber-950/40 dark:text-amber-200"
      : tone === "done"
        ? "border-emerald-600 text-emerald-800 dark:border-emerald-400 dark:text-emerald-200"
        : tone === "muted"
          ? "border-dashed border-border/50 text-muted-foreground/40"
          : "border-border";
  return (
    <div className={`flex h-11 flex-col items-center justify-center rounded-md border font-mono ${cls}`}>
      <span className="whitespace-nowrap text-sm font-bold">{value}</span>
      <span className="text-xs leading-3 text-muted-foreground">{sub ?? " "}</span>
    </div>
  );
}

export default function CoefficientAccumulateViz() {
  return (
    <SceneShell
      eyebrow="계수 누적"
      title="같은 칸에 더할 두 값이 모두 남아야 한다"
      description="위에는 계수 기록 네 개, 아래에는 0번부터 3번까지의 칸이 있다. 마지막 장면은 B의 기록이다. 증인 값 w=[1, 4, 2, 5]와 계수는 설명용 정수다. 실제로는 스칼라체 원소를 쓴다."
      ariaLabel="A 계수 네 개와 증인 값의 곱을 각 칸에 더할 때 두 스레드가 같은 2번 칸을 쓴다. 이어서 b와 곱 a·b를 구한다."
      scenes={SCENES}
      render={(active) => {
        const finalA = active >= 2;
        const records: readonly { slot: number; s: number; k: number; thread: number }[] = active === 3 ? B_RECORDS : A_RECORDS;
        return (
          <div className="min-w-0 space-y-4">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {records.map((record, index) => {
                const focus = active === 0 ? index === 2 : true;
                const color = active === 0 ? "#64748b" : THREAD_COLOR[record.thread];
                return (
                  <div
                    key={`${record.slot}-${record.s}`}
                    className={`rounded-lg border px-2 py-1.5 text-xs leading-5 ${focus ? "" : "opacity-35"}`}
                    style={{ borderColor: color }}
                  >
                    <span className="block font-semibold" style={{ color }}>{active === 0 ? "A 계수" : active === 3 ? `B · 스레드 ${record.thread}` : `스레드 ${record.thread}`}</span>
                    <span className="block whitespace-nowrap font-mono">{record.slot}번 ← w{record.s}×{record.k}</span>
                    <span className="block whitespace-nowrap font-mono text-muted-foreground">
                      {WITNESS[record.s as 0 | 1 | 2 | 3]}×{record.k} = +{WITNESS[record.s as 0 | 1 | 2 | 3] * record.k}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="grid grid-cols-[3.5rem_repeat(4,minmax(0,1fr))] items-center gap-1.5 sm:gap-2">
              <span className="text-xs text-muted-foreground">slot</span>
              {SLOTS.map((slot) => (
                <span key={slot} className="text-center font-mono text-xs font-bold">{slot}</span>
              ))}
              <span className="text-xs font-semibold">a</span>
              {SLOTS.map((slot) => {
                if (active === 0) {
                  return slot === 2 ? <Cell key={slot} value="+15" tone="hit" sub="이 레코드" /> : <Cell key={slot} value="·" tone="muted" />;
                }
                if (active === 1) {
                  return slot === 2 ? <Cell key={slot} value="2+15" tone="hit" sub="동시 갱신" /> : <Cell key={slot} value={String(A_VALUES[slot])} tone="plain" />;
                }
                return <Cell key={slot} value={String(A_VALUES[slot])} tone={finalA && slot === 2 ? "done" : "plain"} sub={slot === 2 ? "한 번에 하나씩" : undefined} />;
              })}
              <span className="text-xs font-semibold">b</span>
              {SLOTS.map((slot) => (
                <Cell key={slot} value={active === 3 ? String(B_VALUES[slot]) : "·"} tone={active === 3 ? "plain" : "muted"} />
              ))}
              <span className="text-xs font-semibold">a·b</span>
              {SLOTS.map((slot) => (
                <Cell key={slot} value={active === 3 ? String(PRODUCT[slot]) : "·"} tone={active === 3 ? "done" : "muted"} sub={active === 3 ? `${A_VALUES[slot]}×${B_VALUES[slot]}` : undefined} />
              ))}
            </div>
          </div>
        );
      }}
    />
  );
}
