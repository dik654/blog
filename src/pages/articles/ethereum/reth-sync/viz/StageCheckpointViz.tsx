import SyncSceneShell from "./SyncSceneShell";

/**
 * 본문 대응: #full-sync — c_sync = min(c_headers, c_bodies, c_execution, c_finish).
 * 글의 예: headers 1,008 · bodies 1,008 · execution 1,005 · finish 1,005 → 1,005.
 * 칸 하나 = block 하나. 1,000까지는 사례의 로컬 canonical(저장 완료)이라 칸으로 그리지 않는다.
 */
const BLOCKS = [1001, 1002, 1003, 1004, 1005, 1006, 1007, 1008] as const;

const STAGES = [
  { name: "헤더", checkpoint: 1008 },
  { name: "본문", checkpoint: 1008 },
  { name: "실행", checkpoint: 1005 },
  { name: "마감", checkpoint: 1005 },
] as const;

const COMMON = Math.min(...STAGES.map((stage) => stage.checkpoint));

const SCENES = [
  {
    label: "수신 단계",
    summary: "c_headers = c_bodies = 1,008",
    visible: 2,
    note: "헤더와 본문을 1,008까지 받았다. 한 칸이 한 블록이다. 이 예에서 1,000까지는 실행과 검증, 저장을 끝낸 기준 체인이다.",
  },
  {
    label: "실행과 마감",
    summary: "c_execution = c_finish = 1,005",
    visible: 4,
    note: "실행과 마감은 1,005에서 멈췄다. 각 단계는 앞 단계가 검증한 연속 구간까지만 쓴다. 두 단계는 1,006–1,008을 아직 처리하지 않았다.",
  },
  {
    label: "공통 완료 위치",
    summary: `min(1008, 1008, 1005, 1005) = ${COMMON.toLocaleString("en-US")}`,
    visible: 4,
    note: "네 줄이 모두 찬 마지막 열이 1,005다. 이 위치까지만 실시간 처리나 다음 작업을 이어 갈 수 있다. 수신한 높이 1,008까지 실행했다고 볼 수 없다.",
  },
] as const;

export default function StageCheckpointViz() {
  return (
    <SyncSceneShell
      eyebrow="Stage checkpoint"
      title="가장 덜 진행한 단계까지 전체가 끝났다"
      description="한 줄에 한 단계, 한 칸에 한 블록을 표시한다. 채운 칸은 해당 단계가 결과와 함께 저장한 연속 블록이다. 아래 공식처럼 네 단계만 가정했다."
      ariaLabel="헤더와 본문은 1,008까지, 실행과 마감은 1,005까지 마쳐 공통 완료 위치가 1,005인 세 장면"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const showCommon = active === SCENES.length - 1;
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-[4.5rem_minmax(0,1fr)_3rem] items-end gap-x-2 sm:grid-cols-[5.5rem_minmax(0,1fr)_3.5rem]">
              <span />
              <div className="grid grid-cols-8 gap-0.5">
                {BLOCKS.map((block) => (
                  <span
                    key={block}
                    className={`text-center font-mono text-[9px] leading-4 sm:text-[10px] ${showCommon && block === COMMON ? "font-bold text-primary" : "text-muted-foreground"}`}
                  >
                    {String(block).slice(-2)}
                  </span>
                ))}
              </div>
              <span className="text-right text-[9px] leading-4 text-muted-foreground sm:text-[10px]">checkpoint</span>
            </div>
            <div className="mt-1 space-y-1.5">
              {STAGES.map((stage, row) => {
                const shown = row < scene.visible;
                return (
                  <div key={stage.name} className="grid grid-cols-[4.5rem_minmax(0,1fr)_3rem] items-center gap-x-2 sm:grid-cols-[5.5rem_minmax(0,1fr)_3.5rem]">
                    <span className={`text-xs ${shown ? "font-semibold" : "text-muted-foreground/50"}`}>{stage.name}</span>
                    <div className="grid grid-cols-8 gap-0.5">
                      {BLOCKS.map((block) => {
                        const filled = shown && block <= stage.checkpoint;
                        const beyondCommon = showCommon && block > COMMON && filled;
                        return (
                          <span
                            key={block}
                            className={`h-6 rounded-sm border ${
                              filled
                                ? beyondCommon
                                  ? "border-[#94a3b8] bg-[#94a3b8]/40"
                                  : "border-[#2563eb] bg-[#2563eb]/70"
                                : "border-dashed border-border bg-transparent"
                            } ${showCommon && block === COMMON ? "ring-1 ring-primary" : ""}`}
                          />
                        );
                      })}
                    </div>
                    <span className={`text-right font-mono text-xs ${shown ? "font-bold" : "text-muted-foreground/50"}`}>{shown ? stage.checkpoint.toLocaleString("en-US") : "−"}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 grid grid-cols-[4.5rem_minmax(0,1fr)_3rem] items-center gap-x-2 sm:grid-cols-[5.5rem_minmax(0,1fr)_3.5rem]">
              <span className={`text-xs font-bold ${showCommon ? "text-primary" : "text-muted-foreground/50"}`}>c_sync</span>
              <span className={`break-keep text-[10px] leading-4 sm:text-xs ${showCommon ? "text-foreground" : "invisible"}`} aria-hidden={!showCommon}>
                네 줄이 모두 찬 열까지 · 회색 1,006–1,008은 일부 단계만 완료
              </span>
              <span className={`text-right font-mono text-xs font-bold ${showCommon ? "text-primary" : "text-muted-foreground/50"}`}>{showCommon ? COMMON.toLocaleString("en-US") : "?"}</span>
            </div>
            <p className="mt-2 text-[10px] leading-4 text-muted-foreground">열 번호 01–08은 블록 1,001–1,008의 끝 두 자리다.</p>
          </div>
        );
      }}
    />
  );
}
