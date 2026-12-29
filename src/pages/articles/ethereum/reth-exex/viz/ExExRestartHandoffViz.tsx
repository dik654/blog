import SceneShell from "./SceneShell";

/**
 * 본문 대응: #restart, #failure-boundary — with-head stream은 저장한 ExExHead의 canonicality를 먼저 확인한다.
 * 비canonical이면 WAL inverse, 근거가 없으면 오류(fail-closed). canonical이지만 node head보다 뒤면 backfill하고,
 * 그동안 들어온 live notification은 pending queue에 보관했다가 backfill 뒤 먼저 전달한 다음 regular stream으로 돌아간다.
 * ①② 두 개의 live notification은 설명용 개수다.
 */
const SCENES = [
  {
    label: "위치 확인",
    summary: "저장한 102가 기준 체인에 있을까?",
    note: "B가 저장한 위치 102에서 재시작하면 ExExNotificationsWithHead가 해시부터 확인한다. 102는 새 갈래의 공통 조상이므로 지금의 기준 체인에도 있다.",
  },
  {
    label: "갈래가 다를 때",
    summary: "WAL로 되돌릴 알림부터 확인",
    note: "저장한 위치가 현재 갈래에 없다면 WAL에서 그 블록이 포함된 알림을 찾아 뒤집어 돌려준다. 기록도 없고 저장한 높이가 노드보다 앞서지도 않았다면 오류를 돌려준다.",
  },
  {
    label: "누락 구간",
    summary: "103′~105′를 노드에서 채움",
    note: "B는 노드의 105′보다 뒤에 있으므로 103′~105′를 노드에서 읽어 채운다. 이때도 실시간 채널에서 알림을 꺼내 이후 구간의 알림과 갈래 교체 및 취소 알림을 따로 보관한다.",
  },
  {
    label: "대기열 처리",
    summary: "보관한 실시간 알림부터 전달",
    note: "누락 구간을 채우고 대기열에 모아 둔 알림부터 보낸다. 그래야 과거 기록을 따라잡는 동안 일어난 변화가 누락되지 않는다.",
  },
  {
    label: "실시간",
    summary: "평소 경로로 복귀",
    note: "대기열이 비면 이후에 들어오는 알림을 평소처럼 전달한다.",
  },
] as const;

const ACCENT = "border-[#2563eb] text-[#2563eb] bg-[#2563eb]/10";
const MUTED = "border-border text-muted-foreground opacity-50";
const WARN = "border-[#dc2626] text-[#dc2626] bg-[#dc2626]/10";

function Box({ on, tone = ACCENT, title, body }: { on: boolean; tone?: string; title: string; body: string }) {
  return (
    <div className={`min-w-0 rounded-md border px-2 py-1.5 ${on ? tone : MUTED}`}>
      <strong className="block break-keep text-[11px] leading-4 sm:text-xs">{title}</strong>
      <span className="mt-0.5 block break-keep text-[10px] leading-4 sm:text-[11px]">{body}</span>
    </div>
  );
}

const LANE = ["103′", "104′", "105′", "①", "②", "이후"] as const;

export default function ExExRestartHandoffViz() {
  return (
    <SceneShell
      eyebrow="다시 시작할 때"
      title="저장한 위치를 확인하고 빠진 구간부터 채운다"
      description="B가 102에서 다시 시작한다. 위에는 저장한 블록의 해시에 따른 두 경우를, 아래에는 B가 받는 순서를 그렸다. 노드의 저장소에서 기준 체인을 읽어 빠진 구간을 채운다."
      note="설명을 위해 실시간 알림 ①과 ② 두 개가 들어왔다고 가정했다."
      ariaLabel="저장한 블록의 해시를 확인하고 누락 구간을 채운 뒤 대기 중인 알림을 거쳐 실시간 처리로 돌아가는 다섯 장면"
      scenes={SCENES}
      render={(active) => {
        const delivered = active === 2 ? 3 : active === 3 ? 5 : active === 4 ? 6 : 0;
        const pending = active === 2 ? ["①", "②"] : [];
        return (
          <div className="min-w-0 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div className="grid min-w-0 gap-2">
                <Box on={active === 0} title="저장한 ExExHead" body="(102, hash 102)" />
                <Box on={active <= 1} title="기준 체인에 있을까?" body="블록 해시를 대조한다." />
              </div>
              <div className="grid min-w-0 gap-2">
                <Box on={active === 1} tone={WARN} title="없으면 WAL로 복구" body="되돌릴 알림을 찾는다." />
                <Box on={active === 0 || active === 2} title="있으면 높이를 비교" body="B는 102 · 노드는 105′" />
              </div>
            </div>

            <div className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-2 text-[11px] sm:grid-cols-[6rem_minmax(0,1fr)]">
              <span className="text-muted-foreground">대기열</span>
              <div className="flex h-8 min-w-0 items-center gap-1 rounded-md border border-dashed border-border px-1.5">
                {pending.length ? (
                  pending.map((item) => (
                    <span key={item} className="rounded border border-[#d97706] bg-[#d97706]/15 px-1.5 font-mono font-bold text-[#b45309]">{item}</span>
                  ))
                ) : (
                  <span className="text-muted-foreground">{active === 3 || active === 4 ? "비움" : "—"}</span>
                )}
                {active === 2 ? <span className="ml-1 truncate text-muted-foreground">새 알림 보관</span> : null}
              </div>

              <span className="text-muted-foreground">B가 받는 순서</span>
              <div className="grid min-w-0 grid-cols-6 gap-1">
                {LANE.map((item, index) => {
                  const done = index < delivered;
                  const isLive = index === 3 || index === 4;
                  const tone = !done ? "border-dashed border-border text-muted-foreground/60" : isLive ? "border-[#d97706] bg-[#d97706]/15 text-[#b45309]" : index === 5 ? "border-[#16a34a] bg-[#16a34a]/10 text-[#15803d]" : "border-[#2563eb] bg-[#2563eb]/10 text-[#2563eb]";
                  return (
                    <span key={item} className={`rounded border px-0 py-1.5 text-center font-mono text-[9px] font-bold sm:text-[11px] ${tone}`}>
                      {item}
                    </span>
                  );
                })}
              </div>
              <span />
              <div className="grid min-w-0 grid-cols-6 gap-1 text-center text-[9px] leading-3 text-muted-foreground sm:text-[10px]">
                <span className="col-span-3">누락 구간</span>
                <span className="col-span-2">대기분</span>
                <span>이후</span>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
