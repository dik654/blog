import SceneShell from "../../reth-net/viz/SceneShell";

/**
 * 본문 대응: #failure — 종료 뒤 pending·active count, inflight request, queue bytes와 timer가
 * 기준선으로 돌아오지 않으면 cleanup 실패.
 * pending 1→0, active 0→1은 #baseline의 Session receipt 값이다.
 * 시작 전 0, 교환 중 inflight 1·queue bytes·timer "있음", 실패 run의 잔류값은 그림용 가정이다.
 */
const COUNTERS = ["준비", "활성", "미결 요청", "대기 바이트", "타이머"] as const;
const MOMENTS = ["시작 전", "확인", "연결", "교환 중", "종료 뒤"] as const;
const SHORT_MOMENTS = ["시작 전", "확인", "연결", "교환 중", "종료 뒤"] as const;

const BASE: readonly (readonly string[])[] = [
  ["0", "0", "0", "0", "없음"],
  ["1", "0", "0", "0", "있음"],
  ["0", "1", "0", "0", "있음"],
  ["0", "1", "1", "> 0", "있음"],
  ["0", "0", "0", "0", "없음"],
];

const LEAK: readonly string[] = ["0", "1", "1", "0", "있음"];

const SCENES = [
  { label: "시작 전", summary: "다섯 값을 먼저 기록한다", note: "실행 전에 다섯 항목의 값을 기준으로 남긴다. 이 예에서는 열린 연결이 없다고 가정한다." },
  { label: "상대 확인 중", summary: "준비 0 → 1", note: "상대의 ID와 통신 규격, Status를 확인하는 동안 준비 중인 자리 하나를 쓴다. 타이머의 유무는 그림을 위한 가정이다." },
  { label: "Established", summary: "준비 1 → 0 · 활성 0 → 1", note: "정상 연결 기록과 같다. 준비하던 자리 하나를 비우고 활성 연결 한 곳을 등록한다." },
  { label: "자료 교환 중", summary: "요청 수와 대기열이 잠시 늘어난다", note: "응답을 기다리는 동안 미결 요청 수와 대기열에 담긴 바이트 수가 0보다 커질 수 있다. 그림 속 개수는 예시다." },
  { label: "종료 뒤 · 통과", summary: "다섯 값이 모두 처음과 같다", note: "세션을 닫은 뒤 다섯 값이 모두 시작 전 값으로 돌아왔다. 자원을 제대로 정리했다." },
  { label: "종료 뒤 · 실패", summary: "사용한 자리와 요청, 타이머가 남았다", note: "연결은 끝났는데 활성 연결 1개와 요청 1건, 타이머가 남았다고 하자. 처음 값으로 돌아오지 않아 정리에 실패했다." },
] as const;

export default function CleanupCountersViz() {
  return (
    <SceneShell
      eyebrow="종료 뒤 정리 판정"
      title="연결을 닫으면 다섯 값이 처음으로 돌아와야 한다"
      description="열은 한 연결의 시점이고 행은 사용한 자원이다. 미결 요청은 아직 답을 기다리는 요청이다. 타이머는 기다릴 시간이 끝나면 실행할 일정을 가리킨다."
      ariaLabel="연결을 준비해 자료를 교환하고 종료한 뒤 자리와 요청, 대기열과 타이머가 처음으로 돌아오는지 확인하는 표"
      scenes={SCENES}
      render={(active) => {
        const shown = Math.min(active, MOMENTS.length - 1);
        const leak = active === SCENES.length - 1;
        return (
          <div className="grid min-w-0 grid-cols-[4.75rem_repeat(5,minmax(0,1fr))] gap-1 text-center text-[10px] sm:grid-cols-[6rem_repeat(5,minmax(0,1fr))] sm:gap-1.5 sm:text-xs">
            <span />
            {MOMENTS.map((moment, column) => (
              <span key={moment} className={`break-keep pb-1 font-bold ${column === shown ? "text-primary" : "text-muted-foreground"}`}>
                <span className="sm:hidden">{SHORT_MOMENTS[column]}</span>
                <span className="hidden sm:inline">{moment}</span>
              </span>
            ))}
            {COUNTERS.map((counter, row) => (
              <div key={counter} className="contents">
                <span className="self-center text-left font-mono font-bold">{counter}</span>
                {MOMENTS.map((moment, column) => {
                  const visible = column <= shown;
                  const value = leak && column === MOMENTS.length - 1 ? LEAK[row] : BASE[column][row];
                  const residual = leak && column === MOMENTS.length - 1 && value !== BASE[0][row];
                  const back = !leak && column === MOMENTS.length - 1 && visible;
                  return (
                    <div
                      key={moment}
                      className={`min-w-0 rounded border py-1.5 font-mono ${
                        !visible
                          ? "border-dashed border-border/50 text-transparent"
                          : residual
                            ? "border-[#dc2626] bg-[#dc2626]/10 font-bold text-red-700 dark:text-red-400"
                            : back
                              ? "border-[#16a34a] text-green-700 dark:text-green-400"
                              : column === shown
                                ? "border-primary"
                                : "border-border"
                      }`}
                    >
                      {visible ? value : "·"}
                    </div>
                  );
                })}
              </div>
            ))}
            <span />
            <span className="col-span-5 pt-1 text-left text-[10px] leading-4 text-muted-foreground sm:text-xs">
              <span className="mb-0.5 block sm:hidden">HS = handshake · Est. = Established</span>
              {active >= MOMENTS.length - 1 ? (leak ? "빨간 칸은 시작 전과 달라 정리에 실패했다." : "초록 칸은 시작 전과 같다.") : "종료 뒤와 시작 전의 두 열을 비교한다."}
            </span>
          </div>
        );
      }}
    />
  );
}
