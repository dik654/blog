import { useEffect, useRef } from "react";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "균형 상태",
  "단위 환산",
  "1,000 입력",
  "A와 D",
  "새 y 계산",
  "수수료 반영",
  "최소 출력 검사",
  "교환 확정",
] as const;

const SHORT = ["풀", "환산", "입력", "A·D", "y", "수수료", "검사", "확정"] as const;

const NOTES = [
  "공식 테스트는 일반 토큰인 token0과 token1을 1,500,000개씩 넣는다. 표시값 A는 2000이고 기본 수수료율은 0.01%다. 모든 Curve 풀의 공통 설정은 아니다.",
  "소수 자릿수와 오라클이나 ERC-4626 환산율을 읽고 xpᵢ=rateᵢ×balanceᵢ/1e18로 단위를 맞춘다. 소수 자릿수가 18인 두 일반 토큰의 실질 환산 비율은 1이므로 화면에 표시할 xp도 1,500,000씩이다.",
  "Bob이 token0 1,000개를 보낸다. _transfer_in은 풀이 실제로 받은 dx를 확인한다. 환산 비율이 1이므로 새 x는 1,501,000이다.",
  "현재 block.timestamp의 A를 읽고 입금 전 xp로 D를 계산한다. 잔액이 같은 예에서는 첫 추정값인 합계 3,000,000에서 바로 수렴한다. A는 균형 근처의 곡선을 평평하게 만들어도 토큰의 외부 가격을 보장하지 않는다.",
  "get_y는 D=3,000,000을 유지하는 token1의 잔액을 정수 연산으로 찾는다. 여덟 번 계산하면 y는 약 1,499,000.0003331668이다. 반올림 오차를 고려해 1 wei를 뺀 수수료 전 출력은 약 999.9996668332다.",
  "두 잔액이 비슷해 동적 수수료율이 기본값인 0.01%다. token1 약 0.0999999667개를 빼면 최종 dy는 약 999.8996668665다. 수수료와 1 wei 조정은 모두 계약 계산에 포함된다.",
  "실행할 때 dy가 최저 수령량 min_dy 이상인지 검사한다. 견적 시점의 상태는 바뀔 수 있다. min_dy가 실제 dy보다 1 wei만 커도 출력 전송 전에 거래 전체가 취소된다.",
  "조건을 통과하면 수신자에게 token1을 dy만큼 보내고 TokenExchange 이벤트를 남긴다. 환산율과 잔액 확인, 입금과 A 확인, 정수 계산, 수수료 반영, min_dy 검사와 출력 전송은 한 거래 안에서 함께 반영되거나 취소된다.",
] as const;

const STATE = [
  { raw: "1.5M / 1.5M", xp: "계산 전", amp: "A=2000", invariant: "—", x: "—", y: "—", output: "—", effect: "없음" },
  { raw: "1.5M / 1.5M", xp: "1.5M / 1.5M", amp: "A=2000", invariant: "—", x: "—", y: "—", output: "—", effect: "환산율 기록" },
  { raw: "+1,000 token0", xp: "1.5M / 1.5M", amp: "A=2000", invariant: "—", x: "1.501M", y: "—", output: "—", effect: "입금 확인" },
  { raw: "+1,000 token0", xp: "1.5M / 1.5M", amp: "A=2000", invariant: "D=3.0M", x: "1.501M", y: "—", output: "—", effect: "D 수렴" },
  { raw: "+1,000 token0", xp: "1.5M / 1.5M", amp: "A=2000", invariant: "D=3.0M", x: "1.501M", y: "1.499000000333M", output: "공제 전 999.999666…", effect: "8회 수렴" },
  { raw: "+1,000 token0", xp: "1.5M / 1.5M", amp: "A=2000", invariant: "D=3.0M", x: "1.501M", y: "1.499000000333M", output: "999.899666…", effect: "수수료 −0.099999…" },
  { raw: "+1,000 token0", xp: "실행 시점", amp: "A=2000", invariant: "D=3.0M", x: "1.501M", y: "계산 완료", output: "dy ≥ min_dy", effect: "통과 또는 취소" },
  { raw: "풀 잔액 갱신", xp: "다음 거래 때 갱신", amp: "A=2000", invariant: "이 거래의 D", x: "입력 반영", y: "출력 반영", output: "999.899666…", effect: "token1 전송" },
] as const;

function isActive(scene: number, start: number, end = start) {
  return scene >= start && scene <= end;
}

function FlowNode({ title, compact, detail, active }: { title: string; compact: string; detail: string; active: boolean }) {
  return (
    <div className={`min-w-0 border px-1.5 py-2 transition-colors sm:px-3 sm:py-3 ${active ? "border-primary bg-primary/10" : "border-border bg-background"}`}>
      <strong className="block break-keep [overflow-wrap:anywhere] text-xs leading-4 sm:text-[11px] sm:leading-5">{title}</strong>
      <span className="mt-1 block break-keep [overflow-wrap:anywhere] text-xs leading-3 text-muted-foreground sm:hidden">{compact}</span>
      <span className="mt-1 hidden break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground sm:block">{detail}</span>
    </div>
  );
}

export default function ModernCurveStableViz() {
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
      eyebrow="공식 StableSwap-NG 일반 토큰 테스트"
      title="token0을 1,000개 넣으면 token1을 약 999.899666개 받는다"
      description="잔액을 환산하고 입금을 확인한 뒤 A와 D를 써서 정수 계산을 반복한다. 수수료를 뺀 수량으로 최저 수령량을 검사한다. 표의 M은 백만을 뜻한다."
      note="커밋 2abe778f에서 테스트 조건과 계약 수식을 확인하고 정수 계산을 재현한 값이다. 이 환경에서 Titanoboa 계약 테스트를 새로 실행하지 않았다."
      canvasClassName="p-1.5 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-curve-stable-scene={scenes.active}
        tabIndex={0}
        role="group"
        aria-label="Curve StableSwap 한 교환을 여덟 장면으로 추적"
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

          <div className="mt-3 min-h-[31rem] border-y border-border py-3 sm:min-h-[27rem] sm:py-4">
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-1 sm:gap-2">
              <FlowNode title="Bob" compact="1,000 입력" detail="token0 1,000 지급 · 최저 수령량 0" active={isActive(scenes.active, 2, 7)} />
              <span aria-hidden className="text-center rotate-90 sm:rotate-0 text-xs text-primary sm:text-base">→</span>
              <FlowNode title="풀 계약" compact="현재 상태" detail="잔액 · 환산율 · A · 수수료 설정" active={isActive(scenes.active, 0, 7)} />
              <span aria-hidden className="text-center rotate-90 sm:rotate-0 text-xs text-primary sm:text-base">→</span>
              <FlowNode title="불변량" compact="D · y" detail="get_D · get_y · 정수 계산" active={isActive(scenes.active, 3, 5)} />
              <span aria-hidden className="text-center rotate-90 sm:rotate-0 text-xs text-primary sm:text-base">→</span>
              <FlowNode title="수신자" compact="999.899666" detail="min_dy 통과 뒤 token1 수령" active={scenes.active === 7} />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-4">
              {[
                ["잔액과 입금", state.raw, isActive(scenes.active, 0, 3)],
                ["공통 단위 xp", state.xp, isActive(scenes.active, 1, 5)],
                ["증폭 계수", state.amp, isActive(scenes.active, 2, 6)],
                ["불변량", state.invariant, isActive(scenes.active, 3, 6)],
              ].map(([label, value, active]) => (
                <div key={String(label)} className={`min-w-0 bg-background p-2 sm:p-3 ${active ? "ring-2 ring-inset ring-primary" : ""}`}>
                  <span className="block break-keep [overflow-wrap:anywhere] text-xs font-bold text-muted-foreground sm:text-xs">{String(label)}</span>
                  <strong className="mt-1 block break-keep [overflow-wrap:anywhere] font-mono text-xs leading-4 text-primary sm:text-xs sm:leading-5">{String(value)}</strong>
                </div>
              ))}
            </div>

            <div className="mt-px grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-4">
              {[
                ["새 x", state.x],
                ["계산한 y", state.y],
                ["받을 수량", state.output],
                ["처리 결과", state.effect],
              ].map(([label, value]) => (
                <div key={label} className="min-w-0 bg-background p-2 sm:p-3">
                  <span className="block break-keep [overflow-wrap:anywhere] text-xs font-bold text-muted-foreground sm:text-xs">{label}</span>
                  <strong className="mt-1 block break-keep [overflow-wrap:anywhere] font-mono text-xs leading-4 sm:text-xs sm:leading-5">{value}</strong>
                </div>
              ))}
            </div>

            <p data-scene-note className="mt-3 min-h-[11rem] border-l-2 border-primary/50 pl-3 text-xs leading-4 text-muted-foreground sm:min-h-[7rem] sm:text-sm sm:leading-6">
              {NOTES[scenes.active]}
            </p>
          </div>
        </div>

        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={SCENES} playLabel="StableSwap 교환 경로 재생" compact />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
