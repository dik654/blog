import SceneShell from "./SceneShell";
import { PriceBar, type Seg } from "./PriceBar";
import { ASSEMBLY, LOGISTICS, PART, RETAIL } from "./colors";

/**
 * 본문 대응: #picture — 국경 화살표에 적히는 값(40, 60)과 단계마다 새로 더한 몫(40, 20, 10, 30)을 따로 봅니다.
 * 70은 60 + 10으로 계산한 누적 몫이며 본문이 거래가격으로 제시한 값이 아닙니다.
 */
const SCENES = [
  { label: "부품이 국경을 넘을 때", summary: "화살표 40 · 새로 더한 몫 40", note: "조립국에 40달러짜리 부품이 들어온다. 이 40달러는 모두 다른 나라가 더한 가치라고 두었다(가정). 이 단계는 화살표에 적힌 금액과 새로 더한 몫이 같다." },
  { label: "조립국이 더하는 몫", summary: "40 + 20 = 60", note: "조립국에서 20달러를 더해 60달러가 된다. 이 부품 외에는 조립용 중간재를 따로 사지 않는다고 가정했다." },
  { label: "완제품이 국경을 넘을 때", summary: "화살표 60 · 새로 더한 몫 20", note: "두 번째 화살표에는 60달러가 적혀 있다. 조립국에서 새로 더한 몫은 20달러다. 나머지 40달러는 앞서 들어온 부품값이다." },
  { label: "운송과 통관을 거치면", summary: "60 + 10 = 70", note: "운송과 통관에 든 10달러를 더하면 여기까지 70달러다. 70달러는 중간 합계이므로 국경을 넘는 화살표에는 적지 않는다." },
  { label: "손님에게 판매한 뒤", summary: "70 + 30 = 100", note: "판매와 브랜드 몫 30달러까지 더하면 손님이 낸 100달러가 된다. 국경을 넘는 두 화살표에 적은 40과 60은 최종가격과 기준이 다르다. 물류 10달러와 판매 30달러도 각 회사가 사서 쓴 서비스 비용을 살피기 전에는 전부 새로 더한 가치라고 볼 수 없다." },
] as const;

function Stage({ name, add, segs, on, now }: { name: string; add: number; segs: readonly Seg[]; on: boolean; now: boolean }) {
  return (
    <div className={`grid grid-cols-[minmax(0,1fr)_2.4rem] items-center gap-x-2 gap-y-1 sm:grid-cols-[6.5rem_minmax(0,1fr)_3rem] ${on ? "" : "invisible"}`} aria-hidden={!on}>
      <span className={`col-span-2 break-keep text-xs leading-4 sm:col-span-1 ${now ? "font-bold" : "text-muted-foreground"}`}>{name}</span>
      <PriceBar segs={segs} />
      <span className={`text-right font-mono text-sm ${now ? "font-bold" : "text-muted-foreground"}`}>+{add}</span>
    </div>
  );
}

function Border({ value, on, now }: { value: number; on: boolean; now: boolean }) {
  return (
    <div className={`relative my-2 flex items-center justify-center ${on ? "" : "invisible"}`} aria-hidden={!on}>
      <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-slate-400" />
      <span className={`relative rounded-sm border bg-background px-2 py-0.5 text-xs ${now ? "border-primary font-bold text-foreground" : "border-border text-muted-foreground"}`}>
        국경 화살표 {value}달러 ↓
      </span>
    </div>
  );
}

const PARTS: Seg = { value: 40, color: PART, text: "40" };
const ASM: Seg = { value: 20, color: ASSEMBLY, text: "20" };
const LOG: Seg = { value: 10, color: LOGISTICS, text: "10" };
const RET: Seg = { value: 30, color: RETAIL, text: "30" };

export default function BorderRouteViz() {
  return (
    <SceneShell
      eyebrow="(가정) 같은 100달러 제품"
      title="국경을 지날 때의 금액 중 새로 더한 몫은 얼마일까?"
      description="물건은 위에서 아래로 옮겨 간다. 점선은 국경이다. 막대는 각 단계까지 쌓인 금액이고 오른쪽 숫자는 그 단계에서 가격에 더한 몫이다."
      ariaLabel="부품 40이 국경을 넘고 조립 20이 더해져 60이 국경을 넘은 뒤 물류 10과 판매 30이 붙어 100이 되는 경로"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0">
          <Stage name="다른 나라 부품" add={40} segs={[PARTS]} on now={active === 0} />
          <Border value={40} on now={active === 0} />
          <Stage name="조립국" add={20} segs={[PARTS, ASM]} on={active >= 1} now={active === 1} />
          <Border value={60} on={active >= 2} now={active === 2} />
          <div className="space-y-2">
            <Stage name="물류·통관" add={10} segs={[PARTS, ASM, LOG]} on={active >= 3} now={active === 3} />
            <Stage name="판매·브랜드" add={30} segs={[PARTS, ASM, LOG, RET]} on={active >= 4} now={active === 4} />
          </div>
        </div>
      )}
    />
  );
}
