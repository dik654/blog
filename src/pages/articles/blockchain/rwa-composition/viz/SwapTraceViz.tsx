import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #token-cashflow-control — A의 10개를 B에게 10.15에 판다(가상). 장부 평가 10.20과의 차이 .05.
 * 원자적 교환은 함께 성공하거나 되돌아간다. 결제 토큰과 은행 달러는 다르다.
 */
interface Holdings { aShare: string; aPay: string; bShare: string; bPay: string; bank: string }
const BEFORE: Holdings = { aShare: "10개", aPay: "0", bShare: "0개", bPay: "10.15", bank: "아직 없음" };
const AFTER: Holdings = { aShare: "0개", aPay: "10.15", bShare: "10개", bPay: "0", bank: "아직 없음" };

const SCENES: readonly { label: string; summary: string; note: string; step: number; hold: Holdings; hot: readonly (keyof Holdings)[]; fail?: boolean }[] = [
  { label: "자격 확인", summary: "상품 · 받을 주소", step: 0, hold: BEFORE, hot: [], note: "우선 해당 상품을 거래할 자격과 지분을 받을 주소부터 살핀다. 조건을 갖추지 못하면 거래가 성립하지 않을 수 있다." },
  { label: "가격과 견적", summary: "10.20 평가 · 10.15 견적", step: 1, hold: BEFORE, hot: [], note: "언제 얼마로 평가했는지, 견적이 언제까지 유효한지 확인한다. B가 10.15를 제시하고 A가 동의했다고 하자. 평가액 10.20과의 차이는 0.05다." },
  { label: "교환 성공", summary: "A: −10개 · +10.15", step: 2, hold: AFTER, hot: ["aShare", "aPay", "bShare", "bPay"], note: "체인의 한 거래에서 두 자산이 모두 넘어가거나 모두 원래 상태로 돌아가는 성질을 원자성이라고 한다. 이 장면에서는 양쪽 모두 전달을 마쳤다." },
  { label: "교환 실패", summary: "둘 다 처음 상태로", step: 2, hold: BEFORE, hot: ["aShare", "aPay", "bShare", "bPay"], fail: true, note: "같은 거래에서 한쪽의 전달이 실패하면 두 자산이 모두 원래 상태로 돌아온다. A가 지분을 주고도 결제 토큰을 받지 못하는 일은 이 거래 안에서 생기지 않는다. 체인 밖 자산의 건전성은 별개다." },
  { label: "은행까지", summary: "결제 토큰 ≠ 은행 달러", step: 3, hold: AFTER, hot: ["bank"], note: "교환에 성공한 경우에도 은행에 달러가 입금되려면 토큰 발행자에게 상환을 청구해야 한다. 자격과 수수료, 송금 시각을 더 확인해야 하므로 은행 칸은 비워 뒀다." },
];

const STEPS = ["자격", "견적", "교환", "은행"];

function Slot({ name, value, hot, fail }: { name: string; value: string; hot: boolean; fail?: boolean }) {
  return (
    <div className={`min-w-0 rounded-lg border px-2 py-2 ${hot ? (fail ? "border-red-600 bg-red-600/10" : "border-primary bg-primary/5") : "border-border bg-background"}`}>
      <p className="text-xs leading-5 text-muted-foreground">{name}</p>
      <p className={`font-mono text-sm leading-5 ${hot ? "font-bold" : ""}`}>{value}</p>
    </div>
  );
}

export default function SwapTraceViz() {
  return (
    <SceneShell
      eyebrow="같은 10개 따라가기"
      title="지분을 교환한 뒤 은행에서 달러를 받으려면 한 단계가 더 필요하다"
      description="가상 사례에서 A는 B에게 지분 10개를 팔고 체인에서 대금으로 쓰는 결제 토큰을 받는다. 이 거래로 움직이는 수량만 적었다."
      ariaLabel="자격 확인, 견적, 원자적 교환, 은행 입금까지 A와 B의 보유 변화"
      scenes={SCENES}
      render={(active) => (
        <StableSceneStack
          active={active}
          scenes={SCENES.map((scene) => (
            <div key={scene.label} className="min-w-0">
              <ol className="grid grid-cols-4 gap-1">
                {STEPS.map((step, index) => (
                  <li key={step} className={`rounded-md border px-1 py-1 text-center text-xs font-semibold ${index === scene.step ? (scene.fail ? "border-red-600 text-red-700 dark:text-red-400" : "border-primary text-primary") : index < scene.step ? "border-border text-muted-foreground" : "border-border/40 text-muted-foreground/50"}`}>
                    {index + 1} {step}
                  </li>
                ))}
              </ol>
              <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2">
                <p className="text-xs font-bold text-muted-foreground">A</p>
                <p className="text-xs font-bold text-muted-foreground">B</p>
                <Slot name="지분" value={scene.hold.aShare} hot={scene.hot.includes("aShare")} fail={scene.fail} />
                <Slot name="지분" value={scene.hold.bShare} hot={scene.hot.includes("bShare")} fail={scene.fail} />
                <Slot name="결제 토큰" value={scene.hold.aPay} hot={scene.hot.includes("aPay")} fail={scene.fail} />
                <Slot name="결제 토큰" value={scene.hold.bPay} hot={scene.hot.includes("bPay")} fail={scene.fail} />
                <div className="col-span-2">
                  <Slot name="A의 은행 계좌에 들어온 이 거래 대금" value={scene.hold.bank} hot={scene.hot.includes("bank")} />
                </div>
              </div>
            </div>
          ))}
        />
      )}
    />
  );
}
