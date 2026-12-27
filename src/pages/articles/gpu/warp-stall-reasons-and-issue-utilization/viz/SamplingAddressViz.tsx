import SceneShell from "./SceneShell";

/**
 * 본문 대응: #sampling — counter 는 사건 수만 세고, sampler 는 고정 간격으로 warp 하나의 상태와 주소를 적는다.
 * 40 clock·warp 4개·4 clock 간격·표본 10개는 그림을 위한 가정이다. 표본 10개 중 6개가 memory 대기(글의 100개 중 60개와 같은 비율).
 */
const COLS = 40;
const WARPS = [0, 1, 2, 3] as const;
const ISSUES: readonly (readonly [number, number])[] = [
  [0, 0], [2, 1], [5, 2], [9, 3], [11, 0], [15, 1], [18, 2], [21, 3], [25, 0], [27, 1], [31, 2], [34, 3], [38, 0],
];
const SAMPLES = [
  { clock: 3, warp: 0, addr: "A", wait: true },
  { clock: 7, warp: 2, addr: "A", wait: true },
  { clock: 11, warp: 0, addr: "C", wait: false },
  { clock: 15, warp: 3, addr: "A", wait: true },
  { clock: 19, warp: 1, addr: "B", wait: true },
  { clock: 23, warp: 2, addr: "A", wait: true },
  { clock: 27, warp: 1, addr: "C", wait: false },
  { clock: 31, warp: 3, addr: "A", wait: true },
  { clock: 35, warp: 0, addr: "B", wait: false },
  { clock: 39, warp: 2, addr: "B", wait: false },
] as const;
const ADDRESSES = ["A", "B", "C"] as const;
const WAIT_TOTAL = SAMPLES.filter((sample) => sample.wait).length;

const LEFT = 28;
const CELL = 8.1;
const TOP = 22;
const ROW = 16;
const WAIT_COLOR = "#d97706";
const OTHER_COLOR = "#64748b";
const ISSUE_COLOR = "#2563eb";

const SCENES = [
  { label: "카운터의 역할", summary: `발행 ${ISSUES.length}번`, note: "카운터는 명령을 몇 번 냈는지 센다. 파란 칸이 몇 개인지는 알 수 있어도 빈 칸에서 어느 워프가 무엇을 기다렸는지는 알 수 없다." },
  { label: "하나씩 뽑기", summary: "4클록 간격 가정", note: "SM마다 일정한 간격으로 활동 중인 워프 하나를 무작위로 뽑아 명령 주소와 상태를 기록한다. 실제 장치의 간격으로는 32클록과 2,048클록이 예로 나온다." },
  { label: "주소별 집계", summary: "A 5 · B 3 · C 2", note: "어느 주소에 표본이 많이 몰렸는지 알 수 있다. 주소별 집계만으로는 표본을 언제 뽑았는지 알 수 없다." },
  { label: "대기 비율", summary: `${WAIT_TOTAL} / ${SAMPLES.length} = 60%`, note: "표본 10개 중 6개가 읽은 값을 기다렸다. 관측 비율은 60%다. 표본 수가 적으면 이 비율이 크게 흔들릴 수 있다." },
] as const;

const cx = (clock: number) => LEFT + clock * CELL;
const ry = (warp: number) => TOP + warp * ROW;

export default function SamplingAddressViz() {
  return (
    <SceneShell
      eyebrow="카운터와 표본"
      title="일정한 간격으로 워프 하나를 뽑아 명령 주소별로 모은다"
      description="가로줄 하나가 워프 하나다. 한 칸은 1클록이다. 워프 4개와 주소 A, B, C, 표본 10개는 그림을 위해 정한 값이다."
      ariaLabel="카운터가 센 명령 수와 일정한 간격으로 뽑은 워프의 주소별 상태"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0">
          <svg viewBox="0 0 360 232" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {WARPS.map((warp) => (
              <g key={warp}>
                <text x={0} y={ry(warp) + 11} fontSize={11} fill="currentColor">W{warp}</text>
                {Array.from({ length: COLS }, (_, clock) => (
                  <rect key={clock} x={cx(clock)} y={ry(warp)} width={CELL - 1} height={ROW - 2} fill="none" stroke="#94a3b8" strokeOpacity={0.35} strokeWidth={1} />
                ))}
              </g>
            ))}
            {ISSUES.map(([clock, warp]) => (
              <rect key={clock} x={cx(clock)} y={ry(warp)} width={CELL - 1} height={ROW - 2} fill={ISSUE_COLOR} opacity={active === 0 || active === 1 ? 0.9 : 0.35} />
            ))}
            {active >= 1 && SAMPLES.map((sample) => (
              <g key={sample.clock} opacity={active >= 2 ? 0.35 : 1}>
                <line x1={cx(sample.clock) + CELL / 2} x2={cx(sample.clock) + CELL / 2} y1={TOP - 8} y2={TOP - 2} stroke="#64748b" strokeWidth={1} />
                <rect x={cx(sample.clock) - 1} y={ry(sample.warp) - 1} width={CELL + 1} height={ROW} fill={sample.wait ? WAIT_COLOR : OTHER_COLOR} fillOpacity={0.55} stroke={sample.wait ? WAIT_COLOR : OTHER_COLOR} strokeWidth={1.25} />
              </g>
            ))}

            {active === 0 && (
              <g>
                <rect x={LEFT} y={112} width={324} height={46} rx={8} fill="none" stroke={ISSUE_COLOR} strokeWidth={1} />
                <text x={LEFT + 12} y={141} fontSize={14} fontWeight={700} fill="currentColor">발행 {ISSUES.length}번</text>
                <rect x={LEFT} y={170} width={324} height={46} rx={8} fill="none" stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 3" />
                <text x={LEFT + 12} y={199} fontSize={13} fill="currentColor">빈 칸에서 무엇을 기다렸나: 기록 없음</text>
              </g>
            )}

            {active === 1 && (
              <g>
                <text x={LEFT} y={124} fontSize={12} fill="currentColor">수집 예시 순서 (워프 · 주소)</text>
                {SAMPLES.map((sample, index) => {
                  const col = index % 5;
                  const row = Math.floor(index / 5);
                  return (
                    <g key={sample.clock}>
                      <rect x={LEFT + col * 65} y={136 + row * 40} width={60} height={32} rx={4} fill={sample.wait ? WAIT_COLOR : OTHER_COLOR} fillOpacity={0.2} stroke={sample.wait ? WAIT_COLOR : OTHER_COLOR} strokeWidth={1} />
                      <text x={LEFT + col * 65 + 30} y={157 + row * 40} textAnchor="middle" fontSize={12} fill="currentColor">W{sample.warp} · {sample.addr}</text>
                    </g>
                  );
                })}
              </g>
            )}

            {active >= 2 && (
              <g>
                {ADDRESSES.map((addr, column) => {
                  const inBin = SAMPLES.filter((sample) => sample.addr === addr);
                  const x = LEFT + column * 66;
                  return (
                    <g key={addr}>
                      {inBin.map((sample, index) => (
                        <rect key={sample.clock} x={x + 6} y={198 - (index + 1) * 16} width={44} height={14} fill={sample.wait ? WAIT_COLOR : OTHER_COLOR} fillOpacity={0.55} stroke={sample.wait ? WAIT_COLOR : OTHER_COLOR} strokeWidth={1} />
                      ))}
                      <line x1={x} x2={x + 56} y1={200} y2={200} stroke="#94a3b8" strokeWidth={1} />
                      <text x={x + 28} y={216} textAnchor="middle" fontSize={12} fontWeight={700} fill="currentColor">주소 {addr} · {inBin.length}</text>
                    </g>
                  );
                })}
                {active === 2 && (
                  <g fontSize={12} fill="currentColor">
                    <text x={236} y={136}>순서는 사라지고</text>
                    <text x={236} y={154}>주소·상태별</text>
                    <text x={236} y={172}>개수만 남는다</text>
                  </g>
                )}
                {active === 3 && (
                  <g fontSize={12} fill="currentColor">
                    <text x={236} y={124} fontWeight={700}>표본 1개의 무게</text>
                    <text x={236} y={144}>10개 중 1개 → 10%</text>
                    <text x={236} y={162}>100개 중 1개 → 1%</text>
                    <text x={236} y={190}>표본으로 구한</text>
                    <text x={236} y={208}>관측 비율</text>
                  </g>
                )}
              </g>
            )}
          </svg>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span><span className="mr-1 inline-block h-2.5 w-2.5 align-middle" style={{ backgroundColor: ISSUE_COLOR }} />파랑 발행</span>
            <span><span className="mr-1 inline-block h-2.5 w-2.5 align-middle" style={{ backgroundColor: WAIT_COLOR }} />주황 읽기 대기</span>
            <span><span className="mr-1 inline-block h-2.5 w-2.5 align-middle" style={{ backgroundColor: OTHER_COLOR }} />회색 그 외 표본</span>
          </div>
        </div>
      )}
    />
  );
}
