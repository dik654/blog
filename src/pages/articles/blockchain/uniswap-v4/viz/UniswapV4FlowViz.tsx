import { useEffect, useRef } from "react";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "풀 선택",
  "잠금 해제",
  "Router callback",
  "교환 실행",
  "차액 기록",
  "100 token0 정산",
  "98 token1 인출",
  "정산 완료",
] as const;

const SHORT = ["풀", "열기", "콜백", "교환", "장부", "정산", "인출", "완료"] as const;

const NOTES = [
  "라우터가 currency0과 currency1, 수수료 설정 3000, tickSpacing, 훅 주소를 담은 PoolKey를 보낸다. 관리 계약은 다섯 값을 해시한 PoolId로 해당 풀의 가격과 유동성을 찾는다.",
  "라우터가 PoolManager.unlock(data)을 부른다. 중첩 호출이 아니면 임시 잠금이 풀린다. 아직 토큰은 움직이지 않았고 라우터의 두 통화 차액은 0이다.",
  "관리 계약은 msg.sender인 라우터의 unlockCallback(data)을 부른다. swap, settle, take의 순서는 라우터 코드가 정한다. 관리 계약은 마지막에 미정산액이 남았는지 확인한다.",
  "라우터는 zeroForOne 방향으로 입력을 100에 고정해 교환을 요청한다. 해당 표시가 켜져 있으면 beforeSwap과 afterSwap 훅이 실행된다. 공식 예시의 결과는 amount0 −100과 amount1 +98이다.",
  "관리 계약은 라우터의 임시 장부에 결과를 기록한다. −100은 token0으로 낼 양이고 +98은 token1으로 받을 양이다. 아직 정산하지 않은 통화가 2개다.",
  "라우터는 sync로 token0의 잔액을 기록하고 사용자로부터 관리 계약에 100개를 보낸 뒤 settle로 정산한다. 실제 잔액이 100개 늘었으므로 token0 차액은 −100에서 0이 된다. 미정산 통화는 1개다.",
  "라우터가 take(token1, user, 98)를 부르면 사용자에게 token1 98개가 전달된다. 라우터가 받을 양은 +98에서 0이 되고 미정산 통화 수도 0이 된다.",
  "콜백이 끝나면 unlock은 NonzeroDeltaCount가 0인지 확인한 뒤 다시 잠근다. 한 건이라도 남으면 CurrencyNotSettled 오류로 거래가 취소돼 풀의 가격과 토큰 전송도 원래대로 돌아간다.",
] as const;

const STATE = [
  { lock: "잠김", action: "PoolId 계산", d0: "0", d1: "0", count: "0", transfer: "없음" },
  { lock: "열림", action: "unlock(data)", d0: "0", d1: "0", count: "0", transfer: "없음" },
  { lock: "열림", action: "unlockCallback", d0: "0", d1: "0", count: "0", transfer: "없음" },
  { lock: "열림", action: "swap 실행", d0: "-100", d1: "+98", count: "2", transfer: "장부만 기록" },
  { lock: "열림", action: "차액 확인", d0: "-100 지급", d1: "+98 수령", count: "2", transfer: "없음" },
  { lock: "열림", action: "sync → settle", d0: "0", d1: "+98 수령", count: "1", transfer: "token0 +100" },
  { lock: "열림", action: "take", d0: "0", d1: "0", count: "0", transfer: "token1 -98" },
  { lock: "잠김", action: "0 확인", d0: "0", d1: "0", count: "0", transfer: "거래 확정" },
] as const;

function active(scene: number, from: number, to = from) {
  return scene >= from && scene <= to;
}

function Node({ title, detail, compact, on }: { title: string; detail: string; compact: string; on: boolean }) {
  return (
    <div className={`min-w-0 border px-1.5 py-2 transition-colors sm:px-3 sm:py-3 ${on ? "border-primary bg-primary/10" : "border-border bg-background"}`}>
      <strong className="block break-keep [overflow-wrap:anywhere] text-xs leading-4 sm:text-[11px] sm:leading-5">{title}</strong>
      <span className="mt-1 block break-keep [overflow-wrap:anywhere] text-xs leading-3 text-muted-foreground sm:hidden">{compact}</span>
      <span className="mt-1 hidden break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground sm:block">{detail}</span>
    </div>
  );
}

export default function UniswapV4FlowViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5000, { loop: false });
  const tabsRef = useRef<HTMLDivElement>(null);
  const state = STATE[scenes.active];

  useEffect(() => {
    const scroller = tabsRef.current;
    const target = scroller?.querySelector<HTMLElement>('button[aria-pressed="true"]');
    if (!scroller || !target) return;
    const left = target.getBoundingClientRect().left - scroller.getBoundingClientRect().left + scroller.scrollLeft;
    scroller.scrollTo({ left: left - (scroller.clientWidth - target.offsetWidth) / 2, behavior: "auto" });
  }, [scenes.active]);

  return (
    <VizFrame
      eyebrow="공식 v4.0.0 테스트 한 건"
      title="token0 100개를 내고 token1 98개를 받기까지 장부와 잔액은 어떻게 바뀔까?"
      description="관리 계약은 계산 결과를 라우터가 내거나 받을 양으로 기록하고 unlock이 끝나기 전에 둘 다 0인지 확인한다."
      note="수치는 v4-core v4.0.0의 PoolManagerTest.test_swap_succeedsIfInitialized 예시다. 당시 환경에 Foundry가 없어 테스트를 다시 실행하지 못했다. 고정한 커밋의 코드와 공식 기대값을 대조했다."
      canvasClassName="p-1.5 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-uniswap-v4-scene={scenes.active}
        tabIndex={0}
        role="group"
        aria-label="Uniswap V4 exact-input 교환과 정산을 여덟 장면으로 추적"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage>
          <div ref={tabsRef} className="overflow-x-auto">
            <div className="grid grid-cols-4 gap-px bg-border p-px lg:grid-cols-8">
              {SCENES.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={index === scenes.active}
                  onClick={() => scenes.setActive(index)}
                  className={`min-h-11 min-w-0 bg-background px-1 py-1 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary lg:py-2 ${index === scenes.active ? "text-primary" : index < scenes.active ? "text-foreground" : "text-muted-foreground"}`}
                >
                  <span className="block font-mono text-xs font-black">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="mt-1 block break-keep [overflow-wrap:anywhere] text-xs leading-3 lg:hidden">{SHORT[index]}</strong>
                  <strong className="mt-1 hidden break-keep [overflow-wrap:anywhere] text-xs leading-3 lg:block">{label}</strong>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 min-h-[25rem] border-y border-border py-3 sm:min-h-[24rem] sm:py-4">
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1 sm:gap-2">
              <Node title="사용자" detail="100 token0 지급 · 98 token1 수령" compact="100 입력 · 98 출력" on={active(scenes.active, 5, 6)} />
              <span aria-hidden className="text-center rotate-90 sm:rotate-0 text-xs text-primary sm:text-base">→</span>
              <Node title="Swap Router" detail="잠금 해제 후 콜백 · 입금 · 인출" compact="콜백 · 정산 · 인출" on={active(scenes.active, 1, 7)} />
              <span aria-hidden className="text-center rotate-90 sm:rotate-0 text-xs text-primary sm:text-base">⇄</span>
              <Node title="PoolManager" detail="풀 상태 · 훅 · 임시 차액 · 미정산 검사" compact="상태 · 훅 · 차액" on={active(scenes.active, 0, 7)} />
            </div>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-px bg-border p-px">
              <div className={`min-w-0 bg-background p-2 sm:p-3 ${scenes.active === 0 ? "ring-2 ring-inset ring-primary" : ""}`}>
                <span className="text-xs font-bold text-primary sm:text-xs">풀 구분</span>
                <p className="mt-2 break-keep [overflow-wrap:anywhere] text-xs font-bold leading-4 sm:hidden">토큰 쌍 · 수수료 · 간격 · 훅</p>
                <p className="mt-2 hidden break-keep [overflow-wrap:anywhere] text-xs font-bold leading-5 sm:block">currency0 · currency1 · fee 3000 · tickSpacing · hooks</p>
                <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground sm:hidden">해시로 풀 찾기</p>
                <p className="mt-1 hidden text-xs leading-4 text-muted-foreground sm:block">keccak256(PoolKey) → 독립 Pool.State</p>
              </div>
              <div className={`min-w-0 bg-background p-2 sm:p-3 ${scenes.active === 3 ? "ring-2 ring-inset ring-primary" : ""}`}>
                <span className="text-xs font-bold text-primary sm:text-xs">훅 호출</span>
                <p className="mt-2 break-keep [overflow-wrap:anywhere] text-xs font-bold leading-4 sm:hidden">교환 전후</p>
                <p className="mt-2 hidden break-keep [overflow-wrap:anywhere] text-xs font-bold leading-5 sm:block">beforeSwap → pool.swap → afterSwap</p>
                <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground sm:hidden">콜백과 차액 반환 권한</p>
                <p className="mt-1 hidden break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground sm:block">주소에 콜백과 차액 반환 권한을 표시</p>
              </div>
              <div className={`min-w-0 bg-background p-2 sm:p-3 ${active(scenes.active, 4, 7) ? "ring-2 ring-inset ring-primary" : ""}`}>
                <span className="text-xs font-bold text-primary sm:text-xs">라우터 차액</span>
                <div className="mt-2 grid grid-cols-2 gap-1 font-mono text-xs sm:gap-2 sm:text-xs">
                  <span>token0</span><strong className={state.d0.startsWith("-") ? "text-destructive" : "text-primary"}>{state.d0}</strong>
                  <span>token1</span><strong className={state.d1.startsWith("+") ? "text-primary" : ""}>{state.d1}</strong>
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-px bg-border p-px">
              {[
                ["LOCK", state.lock],
                ["현재 호출", state.action],
                ["미정산 통화", state.count],
                ["실제 이동", state.transfer],
              ].map(([label, value]) => (
                <div key={label} className="min-w-0 bg-background p-2 text-center sm:p-3">
                  <span className="block break-keep [overflow-wrap:anywhere] text-xs font-bold text-muted-foreground sm:text-xs">{label}</span>
                  <strong className="mt-1 block break-keep [overflow-wrap:anywhere] text-xs leading-3 text-primary sm:text-xs sm:leading-5">{value}</strong>
                </div>
              ))}
            </div>

            <p data-scene-note className="mt-3 min-h-[9rem] border-l-2 border-primary/50 pl-3 text-xs leading-4 text-muted-foreground sm:min-h-[6rem] sm:text-sm sm:leading-6">
              {NOTES[scenes.active]}
            </p>
          </div>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={SCENES} playLabel="V4 교환 경로 재생" compact />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
