import SceneShell from "./SceneShell";

/**
 * 본문 대응: #residency-budget — H2D 4ms, kernel 7ms, barrier 1ms.
 * 같은 resource라 직렬이면 4+7+1=12ms, 다음 chunk 전송과 현재 kernel이 겹치면 max(4,7)+1=8ms.
 */
const H2D = 4;
const KERNEL = 7;
const BARRIER = 1;
const SPAN = H2D + KERNEL + BARRIER;
const OVERLAP = Math.max(H2D, KERNEL) + BARRIER;

interface Bar {
  lane: 0 | 1;
  start: number;
  length: number;
  label: string;
  color: string;
}

const COPY = "#0891b2";
const COMPUTE = "#7c3aed";
const SERIAL = "#dc2626";

const LAYOUTS: readonly (readonly Bar[])[] = [
  [
    { lane: 0, start: 0, length: H2D, label: `H2D ${H2D}ms`, color: COPY },
    { lane: 1, start: H2D, length: KERNEL, label: `계산 ${KERNEL}ms`, color: COMPUTE },
    { lane: 1, start: H2D + KERNEL, length: BARRIER, label: `${BARRIER}`, color: SERIAL },
  ],
  [
    { lane: 0, start: 0, length: H2D, label: `H2D ${H2D}ms`, color: COPY },
    { lane: 1, start: 0, length: KERNEL, label: `계산 ${KERNEL}ms`, color: COMPUTE },
    { lane: 1, start: KERNEL, length: BARRIER, label: `${BARRIER}`, color: SERIAL },
  ],
];
const ENDS = [SPAN, OVERLAP] as const;

const SCENES = [
  { label: "같은 자원을 쓰면 기다린다", summary: `${H2D} + ${KERNEL} + ${BARRIER} = ${SPAN}ms`, note: "전송을 마친 뒤 커널을 실행하고 그다음에 동기화한다. 세 구간이 차례로 이어지므로 시간을 더한다." },
  { label: "다음 조각을 미리 보낸다", summary: `max(${H2D}, ${KERNEL}) + ${BARRIER} = ${OVERLAP}ms`, note: "위는 다음 조각의 전송, 아래는 현재 조각의 계산이다. 별도 복사 장치와 스트림에서 보내는 4ms가 계산 7ms에 완전히 겹치는지 실행 기록으로 확인한다. 뒤의 동기화 1ms는 따로 든다." },
] as const;

const LANES = ["전송", "계산"] as const;
const TICKS = [0, H2D, KERNEL, OVERLAP, H2D + KERNEL, SPAN] as const;

export default function ChunkTimelineViz() {
  return (
    <SceneShell
      eyebrow="조각별 실행 시간"
      title="전송과 계산을 겹치면 12ms가 8ms로 준다"
      description="GPU로 전송하는 4ms와 커널 실행 7ms, 동기화 1ms를 같은 시간축에 놓았다. 가로 길이는 시간이고 붉은 칸은 다른 일과 겹치지 않는 동기화 구간이다."
      ariaLabel="전송과 계산, 동기화를 차례로 하면 12ms이고 전송과 계산을 겹치면 8ms인 예"
      scenes={SCENES}
      render={(active) => {
        const bars = LAYOUTS[active];
        const end = ENDS[active];
        return (
          <div className="space-y-3">
            {LANES.map((lane, li) => (
              <div key={lane} className="grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-2">
                <span className="text-xs font-semibold text-muted-foreground">{lane}</span>
                <div className="relative h-10 rounded-md bg-muted/40">
                  {bars
                    .filter((bar) => bar.lane === li)
                    .map((bar) => (
                      <div
                        key={bar.label}
                        className="absolute inset-y-1 flex items-center justify-center overflow-hidden rounded-sm px-0.5 text-xs font-bold text-white"
                        style={{ left: `${(bar.start / SPAN) * 100}%`, width: `${(bar.length / SPAN) * 100}%`, backgroundColor: bar.color }}
                      >
                        <span className="truncate">{bar.label}</span>
                      </div>
                    ))}
                </div>
              </div>
            ))}
            <div className="grid grid-cols-[3rem_minmax(0,1fr)] gap-2">
              <span className="text-xs text-muted-foreground">ms</span>
              <div className="relative h-5">
                {TICKS.map((t) => (
                  <span
                    key={t}
                    className={`absolute -translate-x-1/2 font-mono text-xs ${t === end ? "font-bold text-foreground" : "text-muted-foreground"}`}
                    style={{ left: `${(t / SPAN) * 100}%` }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-[3rem_minmax(0,1fr)] gap-2">
              <span />
              <div className="space-y-1">
                <div className="h-2 rounded-sm border border-t-0 border-[#2563eb]" style={{ width: `${(end / SPAN) * 100}%` }} />
                <p className="font-mono text-xs font-bold text-[#2563eb]">한 조각에 {end}ms</p>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
