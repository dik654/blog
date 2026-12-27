import SceneShell from "./SceneShell";
import { Bracket, Legend, PriceBar } from "./PriceBar";
import { LOGISTICS, MAKE, RETAIL, TARIFF } from "./colors";

/**
 * 본문 대응: #comparison — 과세가격 60 또는 70에 10%를 매기는 경우와, 운임 제외 관세 6달러가 지나가는 두 경로입니다.
 * 60 + 10 + 6 + 24 = 100, 60 + 10 + 30 + 6 = 106. 세율과 과세가격은 본문의 가정이며 실제 국가·품목의 값이 아닙니다.
 */
const SCALE = 110;
const MAKE_SEG = { value: 60, color: MAKE, text: "제조 60" };
const LOG_SEG = { value: 10, color: LOGISTICS };

const SCENES = [
  { label: "관세 전", summary: "60 + 10 + 30 = 100", note: "지금까지의 계산에 완제품을 들여오는 판매자가 관세 10%를 내는 경우를 추가한다. 설명을 위해 가정한 세율로 실제 국가나 품목의 세율과 구분한다." },
  { label: "운임을 빼는 나라", summary: "60 × 0.1 = 6달러", note: "관세를 매기는 기준 금액이 과세가격이다. 운임을 빼는 나라에서는 60달러가 기준이므로 관세는 6달러다." },
  { label: "운임을 넣는 나라", summary: "70 × 0.1 = 7달러", note: "WTO 관세평가협정에 따르면 회원국은 운송비 등을 과세가격에 넣을지 법으로 정한다. 물류 10달러를 넣으면 같은 10%로도 관세는 7달러다. 다음 두 경우는 관세 6달러로 비교한다." },
  { label: "경로 1 · 가격 유지", summary: "60 + 10 + 6 + 24 = 100", note: "제조대금 60달러와 물류 10달러, 소비가격 100달러가 그대로면 판매 몫이 30달러에서 24달러로 줄어든다." },
  { label: "경로 2 · 넘길 수 있다면", summary: "60 + 10 + 30 + 6 = 106", note: "판매자가 30달러를 유지하면서 추가 비용을 전부 고객에게 넘기면 소비가격은 106달러가 된다. 실제로 어느 쪽이 가능할지는 계약과 경쟁, 고객의 반응에 달려 있다." },
] as const;

function barOf(active: number) {
  if (active === 3) return [MAKE_SEG, LOG_SEG, { value: 6, color: TARIFF }, { value: 24, color: RETAIL, text: "판매 24" }];
  if (active === 4) return [MAKE_SEG, LOG_SEG, { value: 30, color: RETAIL, text: "판매 30" }, { value: 6, color: TARIFF }];
  return [MAKE_SEG, LOG_SEG, { value: 30, color: RETAIL, text: "판매 30" }];
}

export default function TariffRoutesViz() {
  return (
    <SceneShell
      eyebrow="(가정) 10% 관세"
      title="관세 6달러가 판매 몫을 줄이는 경로와 가격을 올리는 경로"
      description="막대의 폭은 금액에 비례한다. 세로 눈금은 기존 소비가격 100달러다. 이 계산은 설명을 위한 예다. 실제 부담은 재고 소유와 가격 조정 조항, 경쟁과 대체 공급자에 달려 있다."
      ariaLabel="과세가격 60과 70에 따른 관세 6과 7, 그리고 판매 몫 24 또는 소비가격 106으로 가는 두 경로"
      scenes={SCENES}
      render={(active) => {
        const base = active === 1 ? 60 : active === 2 ? 70 : 0;
        return (
          <div className="min-w-0">
            <div className={base ? "flex" : "invisible flex"} aria-hidden={!base}>
              <Bracket value={base || 60} scale={SCALE} text={`과세가격 ${base || 60}`} color={TARIFF} />
            </div>
            <div className="relative mt-1">
              <PriceBar scale={SCALE} segs={barOf(active)} />
              <div className="absolute -bottom-1.5 -top-1.5 w-0 border-l border-foreground" style={{ left: `${(100 / SCALE) * 100}%` }} />
            </div>
            <div className="relative mt-2 h-10 text-xs">
              <span className="absolute -translate-x-1/2 font-mono font-bold" style={{ left: `${(100 / SCALE) * 100}%` }}>100</span>
              {active === 4 && <span className="absolute top-5 font-mono font-bold" style={{ color: TARIFF, right: `${((SCALE - 106) / SCALE) * 100}%` }}>106</span>}
            </div>
            <div className={base ? "mt-1 flex items-center gap-2 text-sm" : "invisible mt-1 flex items-center gap-2 text-sm"} aria-hidden={!base}>
              <span className="font-mono">× 10% =</span>
              <span className="inline-flex h-7 items-center justify-center font-mono text-xs font-bold text-white" style={{ width: `${((base === 70 ? 7 : 6) / SCALE) * 100}%`, minWidth: "1.25rem", backgroundColor: TARIFF }}>{base === 70 ? 7 : 6}</span>
              <span className="text-xs text-muted-foreground">관세</span>
            </div>
            <Legend items={[{ color: MAKE, text: "제조대금" }, { color: LOGISTICS, text: "물류 10" }, { color: RETAIL, text: "판매 단계" }, { color: TARIFF, text: "관세" }]} />
          </div>
        );
      }}
    />
  );
}
