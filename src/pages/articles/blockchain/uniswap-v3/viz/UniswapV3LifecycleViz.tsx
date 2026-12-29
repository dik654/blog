import { useEffect, useRef } from "react";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "두 구간",
  "현재 보유량",
  "교환 시작",
  "첫 구간 이동",
  "경계 통과",
  "둘째 구간 이동",
  "대금 확인",
  "최종 장부",
] as const;

const SHORT = ["구간", "보유량", "시작", "1차", "경계", "2차", "결제", "장부"] as const;

const NOTES = [
  "Alice는 √P=1~3에 유동성 60을, Bob은 2.5~3.5에 유동성 40을 공급한다. 현재 √P=2에서는 Alice가 공급한 60만 교환에 쓰인다.",
  "Alice의 몫은 현재 token0 10개와 token1 60개다. 가격이 오른쪽으로 가면 token0이 줄고 token1이 늘어난다. 이 양은 별도 상자에 담아 둔 수량이 아니라 구간과 L에서 구한 몫이다.",
  "교환할 사람은 token1 입력을 40개로 고정한다. 수수료 0.3%를 뺀 양이 가격을 오른쪽으로 움직인다. 처음 만날 유동성 경계는 √P=2.5다.",
  "활성 유동성이 60일 때 순입력 30이 √P를 2에서 2.5로 옮긴다. token0 출력은 6이고 수수료를 합쳐 경계까지 필요한 총입력은 약 30.0903이다.",
  "√P=2.5에 이르면 Bob이 정한 아래쪽 경계를 넘는다. 경계 바깥의 누적값을 전환하고 liquidityNet +40을 더하면 활성 유동성이 60에서 100으로 바뀐다.",
  "남은 총입력 약 9.9097에서 수수료를 뺀 순입력은 9.88이다. 유동성이 100인 이 구간에서 √P는 2.5에서 2.5988로 움직이고 token0이 약 1.5207개 더 나온다.",
  "풀은 token0을 약 7.5207개 먼저 보내고 콜백으로 token1을 받는다. 호출 전보다 token1 잔액이 40개 이상 늘지 않으면 호출이 취소되며 가격과 눈금, 수수료 변화도 남지 않는다.",
  "교환 뒤 √P=2.5988, 활성 유동성 100, token0 출력은 약 7.5207개다. 총수수료 0.12 중 Alice의 몫은 약 0.1081, Bob의 몫은 약 0.0119다. 받을 수량(tokensOwed)에는 다음 포지션 갱신 때 더한다.",
] as const;

const SQRT_PRICE = [2, 2, 2, 2.5, 2.5, 2.5988, 2.5988, 2.5988] as const;
const ACTIVE_L = [60, 60, 60, 60, 100, 100, 100, 100] as const;

const METRICS = [
  ["입력", "0", "출력", "0", "수수료", "0"],
  ["Alice", "x 10 · y 60", "활성 L", "60", "Bob", "대기"],
  ["남은 입력", "40", "첫 목표", "√P 2.5", "활성 L", "60"],
  ["사용 입력", "30.0903", "누적 출력", "6.0000", "누적 수수료", "0.0903"],
  ["liquidityNet", "+40", "활성 L", "100", "경계", "√P 2.5"],
  ["남은 입력", "0", "누적 출력", "7.5207", "누적 수수료", "0.1200"],
  ["콜백 납부", "40 token1", "받은 양", "7.5207 token0", "미납", "호출 취소"],
  ["최종 √P", "2.5988", "활성 L", "100", "수수료 누적", "두 구간에 배분"],
] as const;

function pct(value: number) {
  return `${((value - 1) / 2.5) * 100}%`;
}

function PoolRangeTrack({ scene }: { scene: number }) {
  const price = SQRT_PRICE[scene];
  return (
    <div className="border-y border-border py-4" aria-label="Alice와 Bob의 가격 구간과 현재 제곱근 가격">
      <div className="relative mx-4 h-32 sm:mx-8">
        <div className="absolute inset-x-0 top-14 h-px bg-border" />
        <div className="absolute top-4 h-5 border border-primary/70 bg-primary/10" style={{ left: pct(1), width: `calc(${pct(3)} - ${pct(1)})` }}>
          <span className="absolute left-1 top-0.5 whitespace-nowrap text-xs font-bold text-primary">Alice · L 60</span>
        </div>
        <div className="absolute top-9 h-5 border border-foreground/35 bg-muted" style={{ left: pct(2.5), width: `calc(${pct(3.5)} - ${pct(2.5)})` }}>
          <span className="absolute right-1 top-0.5 whitespace-nowrap text-xs font-bold">Bob · L 40</span>
        </div>
        {[1, 2, 2.5, 3, 3.5].map((value) => (
          <div key={value} className="absolute top-12 -translate-x-1/2" style={{ left: pct(value) }}>
            <span className="block h-5 border-l border-border" />
            <span className="mt-1 block font-mono text-xs text-muted-foreground">{value}</span>
          </div>
        ))}
        <div className="absolute top-10 -translate-x-1/2" style={{ left: pct(price) }}>
          <span className="block h-9 border-l-2 border-destructive" />
          <strong className="absolute left-1/2 top-14 -translate-x-1/2 whitespace-nowrap font-mono text-xs text-destructive">√P {price}</strong>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-px bg-border p-px text-center text-xs leading-4 sm:text-xs sm:leading-5">
        {[0, 1, 2].map((index) => (
          <div key={METRICS[scene][index * 2]} className="min-w-0 bg-background px-1 py-3 [overflow-wrap:anywhere]">
            <span className="block break-keep text-muted-foreground">{METRICS[scene][index * 2]}</span>
            <strong className="mt-1 block break-keep text-primary">{METRICS[scene][index * 2 + 1]}</strong>
          </div>
        ))}
      </div>
      <p className="mt-3 text-center font-mono text-xs font-bold">현재 교환에 쓰이는 유동성 · {ACTIVE_L[scene]}</p>
    </div>
  );
}

export function UniswapV3LifecycleViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200, { loop: false });
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = tabsRef.current;
    const target = scroller?.querySelector<HTMLElement>('button[aria-pressed="true"]');
    if (!scroller || !target) return;
    const left = target.getBoundingClientRect().left - scroller.getBoundingClientRect().left + scroller.scrollLeft;
    scroller.scrollTo({ left: left - (scroller.clientWidth - target.offsetWidth) / 2, behavior: "auto" });
  }, [scenes.active]);

  return (
    <VizFrame
      eyebrow="한 번의 교환 · 설명용 연속값"
      title="token1 40개가 두 가격 구간을 지나면 유동성과 수수료 몫이 바뀐다"
      description="같은 풀 안에서도 현재 가격을 포함하는 포지션만 이번 계산에 참여한다."
      note="계산 순서를 보여 주는 연속값 예시다. 실제 계약은 가격 눈금, Q64.96·Q128 정수와 방향별 반올림을 쓴다."
      canvasClassName="p-1.5 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-uniswap-v3-scene={scenes.active}
        tabIndex={0}
        role="group"
        aria-label="두 구간을 지나는 Uniswap V3 정확입력 교환을 여덟 장면으로 추적"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage>
          <div ref={tabsRef} className="overflow-x-auto">
            <div className="grid grid-cols-4 gap-px bg-border p-px lg:grid-cols-8">
              {SCENES.map((scene, index) => (
                <button
                  type="button"
                  key={scene}
                  aria-pressed={index === scenes.active}
                  onClick={() => scenes.setActive(index)}
                  className={`min-h-11 min-w-0 bg-background px-1 py-1 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary lg:py-2 ${index === scenes.active ? "text-primary" : index < scenes.active ? "text-foreground" : "text-muted-foreground"}`}
                >
                  <span className="block font-mono text-xs font-black">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="mt-1 block break-keep text-xs leading-3 lg:hidden">{SHORT[index]}</strong>
                  <strong className="mt-1 hidden break-keep text-xs leading-3 lg:block">{scene}</strong>
                </button>
              ))}
            </div>
          </div>
          <div className="mt-2 sm:mt-3"><PoolRangeTrack scene={scenes.active} /></div>
          <p data-scene-note className="mt-2 min-h-[10rem] border-l-2 border-primary/50 pl-2.5 text-xs leading-4 text-muted-foreground sm:mt-3 sm:min-h-[6.5rem] sm:pl-4 sm:text-sm sm:leading-6">
            {NOTES[scenes.active]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={SCENES} playLabel="Uniswap V3 교환 경로 재생" compact />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}

export function PriceEncodingViz() {
  const rows = [
    ["사람이 읽는 가격", "P = token1 / token0", "방향과 소수 자릿수 고정"],
    ["간격을 찾는 번호", "P ≈ 1.0001ⁱ", "tick i는 정수 가격 눈금"],
    ["계산에 저장하는 값", "⌊√P × 2⁹⁶⌋", "설명용 Q64.96 정수"],
    ["유동성이 바뀌는 경계", "initialized tick", "지정한 눈금 간격의 배수"],
  ] as const;

  return (
    <VizFrame
      eyebrow="같은 가격을 보는 네 관점"
      title="현재 가격은 눈금과 제곱근으로 저장하고 유동성 경계는 눈금 중에서 고른다"
      description="현재 가격은 눈금 사이를 움직인다. 포지션의 시작과 끝은 정해 둔 눈금 간격의 배수여야 한다."
      canvasClassName="p-2 sm:p-5"
    >
      <div className="overflow-x-auto">
        <div className="grid grid-cols-2 gap-px bg-border p-px lg:grid-cols-4">
          {rows.map(([role, value, detail], index) => (
            <div key={role} className="relative min-w-0 bg-background p-2 sm:p-4">
              <span className="font-mono text-xs font-black text-primary">0{index + 1}</span>
              <strong className="mt-3 block break-keep text-xs leading-5">{role}</strong>
              <code className="mt-3 block break-words border-y border-border py-2 text-xs">{value}</code>
              <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{detail}</p>
              {index < rows.length - 1 ? <span aria-hidden className="absolute hidden lg:block -right-1 top-1/2 z-10 h-2 w-2 -translate-y-1/2 rotate-45 border-r border-t border-primary bg-background" /> : null}
            </div>
          ))}
        </div>
      </div>
    </VizFrame>
  );
}
