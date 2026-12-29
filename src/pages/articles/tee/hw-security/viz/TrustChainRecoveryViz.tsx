import HwSceneShell from "./HwSceneShell";

/**
 * 본문 대응: #roots-resilience — RoT(Boot ROM 또는 CPU의 hardware-backed key)가 다음 firmware를
 * 검증하고, firmware가 다음 단계를 검증하거나 측정한다. 서명 확인 성공은 runtime 정상을 보장하지
 * 않으므로 변경 탐지와 복구 경로가 함께 필요하다. 부팅 뒤 변경은 경계를 보이려는 가정 사건이다.
 */
const SCENES = [
  {
    label: "작고 고정된 시작점",
    summary: "신뢰의 뿌리",
    note: "신뢰의 뿌리(RoT)는 맨 처음에 검증하거나 측정하는 일을 맡는다. 여기서는 부팅용 읽기 전용 메모리(Boot ROM)와 CPU가 보호하는 키가 그 예다.",
  },
  {
    label: "RoT가 펌웨어를 검증",
    summary: "RoT → 펌웨어",
    note: "신뢰의 뿌리에서 다음 펌웨어를 검증한다. 통과해야 그 펌웨어를 믿고 다음 확인을 맡긴다.",
  },
  {
    label: "다음 단계의 검증과 측정",
    summary: "펌웨어 → 다음 단계",
    note: "검증을 통과한 펌웨어가 다음에 실행할 코드를 검증하거나 측정한다. 여기까지는 부팅할 때 확인한 사실이다.",
  },
  {
    label: "부팅 뒤 상태 변경(가정)",
    summary: "서명 통과 ≠ 계속 정상",
    note: "부팅 뒤에 상태가 바뀌어도 부팅 때 확인한 서명에는 통과 표시가 남는다. 그 표시만으로 지금도 정상인지 알 수 없다.",
  },
  {
    label: "탐지한 뒤 정상 상태로 복구",
    summary: "탐지 → 복구",
    note: "부팅 측정값과 실행 중 상태, 검증 실패 기록을 살핀다. 변경이 드러나면 따로 보관한 복구 이미지와 실패 기록을 바탕으로 원래 상태를 되찾는다.",
  },
] as const;

const NODES = [
  { title: "신뢰의 뿌리", sub: "부팅 ROM · 키", pass: "" },
  { title: "펌웨어", sub: "RoT가 검증", pass: "✓ 검증 통과" },
  { title: "다음 단계", sub: "펌웨어가 확인", pass: "✓ 검증 또는 측정" },
] as const;

function Arrow({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 16 10" width={16} height={10} aria-hidden className="mt-7 shrink-0">
      <line x1={0} x2={11} y1={5} y2={5} stroke={on ? "#2563eb" : "#cbd5e1"} strokeWidth={1.25} />
      <path d="M 16 5 l -6 -4 v 8 z" fill={on ? "#2563eb" : "#cbd5e1"} />
    </svg>
  );
}

export default function TrustChainRecoveryViz() {
  return (
    <HwSceneShell
      eyebrow="신뢰의 시작점과 복구"
      title="부팅 뒤 달라진 상태는 다시 확인해야 한다"
      description="위쪽은 부팅 때 신뢰가 이어지는 순서다. 아래쪽은 실행 중에 변화를 찾아 복구하는 과정이다. ‘다음 단계’에는 뒤따라 실행하는 여러 구성 요소가 들어갈 수 있다."
      note="두 시점의 차이를 보이기 위해 부팅 뒤 상태가 바뀌었다고 가정했다."
      ariaLabel="신뢰의 뿌리에서 펌웨어와 다음 단계로 이어지는 검증과 실행 중 변경을 찾아 복구하는 과정"
      scenes={SCENES}
      render={(active) => {
        const changed = active === 3;
        const recovered = active === 4;
        return (
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-muted-foreground">부팅 시점</p>
            <div className="mt-2 flex min-w-0 items-start gap-1 sm:gap-2">
              {NODES.map((node, index) => {
                const on = active >= index;
                const current = active === index;
                const broken = index === 2 && changed;
                const border = broken
                  ? "border-red-600"
                  : current
                    ? "border-blue-600"
                    : on
                      ? "border-border"
                      : "border-dashed border-border/60";
                return (
                  <div key={node.title} className="flex min-w-0 flex-1 items-start gap-1 sm:gap-2">
                    {index > 0 && <Arrow on={on} />}
                    <div className="min-w-0 flex-1">
                      <div className={`rounded-lg border px-1 py-2 text-center sm:px-2 ${border} ${on ? "bg-background" : "bg-muted/20"}`}>
                        <strong className={`block break-keep text-[11px] leading-5 sm:text-sm ${on ? "text-foreground" : "text-muted-foreground/60"}`}>{node.title}</strong>
                        <span className={`mt-0.5 block break-keep text-[10px] leading-4 sm:text-[11px] ${on ? "text-muted-foreground" : "text-muted-foreground/50"}`}>{node.sub}</span>
                      </div>
                      <p className="mt-1 min-h-8 break-keep text-center sm:min-h-5 text-[10px] font-semibold leading-4 text-green-700 dark:text-green-400 sm:text-[11px]">
                        {index > 0 && on ? node.pass : ""}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-1 border-t border-border pt-2 text-[11px] font-bold text-muted-foreground">부팅 뒤 실행 중</p>
            <div className="mt-2 flex min-h-28 min-w-0 items-stretch gap-2 sm:min-h-20">
              {recovered ? (
                <>
                  <div className="min-w-0 flex-1 rounded-lg border border-blue-600 px-2 py-2 text-center">
                    <strong className="block text-xs text-blue-700 dark:text-blue-400 sm:text-sm">탐지</strong>
                    <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground sm:text-[11px]">부팅 기록과 실행 상태, 검증 실패 확인</span>
                  </div>
                  <Arrow on />
                  <div className="min-w-0 flex-1 rounded-lg border border-green-600 px-2 py-2 text-center">
                    <strong className="block text-xs text-green-700 dark:text-green-400 sm:text-sm">복구</strong>
                    <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground sm:text-[11px]">복구 이미지와 실패 기록으로 복원</span>
                  </div>
                </>
              ) : changed ? (
                <>
                  <div className="min-w-0 flex-[2]" />
                  <div className="min-w-0 flex-1 rounded-lg border border-dashed border-red-600 px-2 py-2 text-center">
                    <strong className="block break-keep text-xs text-red-700 dark:text-red-400 sm:text-sm">변경 발생 (가정)</strong>
                    <span className="mt-1 block break-keep text-[10px] leading-4 text-muted-foreground sm:text-[11px]">위의 ✓ 표시는 유지</span>
                  </div>
                </>
              ) : (
                <p className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-border/60 text-[11px] text-muted-foreground/70">아직 상태가 바뀌지 않음</p>
              )}
            </div>
          </div>
        );
      }}
    />
  );
}
