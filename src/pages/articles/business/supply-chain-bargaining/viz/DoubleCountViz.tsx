import type { ReactNode } from "react";
import SceneShell from "./SceneShell";
import { Legend, PriceBar } from "./PriceBar";
import { ASSEMBLY, LOGISTICS, MAKE, PART, RETAIL } from "./colors";

/**
 * 본문 대응: #mechanism — 40달러 부품과 60달러 완제품이 각각 국경을 넘을 때 두 수출액의 합 100은 새 가치의 합이 아닙니다.
 * 40 + 60 = 100, 그 안의 40이 두 번 들어가므로 새로 더한 값은 40 + 20 = 60입니다.
 */
const SCENES = [
  { label: "두 번의 수출", summary: "40달러, 60달러", note: "부품 40달러가 국경을 넘고 완제품 60달러가 다시 국경을 넘는다. 두 금액은 각각 수출액으로 잡힌다." },
  { label: "그대로 더하면", summary: "40 + 60 = 100", note: "두 수출액을 더하면 100달러다. 손님이 낸 100달러와 숫자가 같아도 더한 항목이 다르다. 손님이 낸 돈은 60 + 10 + 30이다." },
  { label: "완제품 60달러에 들어 있는 부품값", summary: "60 = 40 + 20", note: "완제품 60달러에는 앞줄의 부품 40달러가 이미 들어 있다. 두 줄을 더하면 같은 40달러를 두 번 센다." },
  { label: "새로 더한 값", summary: "40 + 20 = 60", note: "두 수출에서 새로 더한 몫은 부품 40달러와 조립 20달러를 합한 60달러다. 수출액을 합친 100달러가 모두 새로 만든 가치는 아니다." },
] as const;

function Row({ label, children, on = true }: { label: string; children: ReactNode; on?: boolean }) {
  return (
    <div className={`mt-3 first:mt-0 ${on ? "" : "invisible"}`} aria-hidden={!on}>
      <p className="mb-1 text-xs font-bold text-muted-foreground">{label}</p>
      {children}
    </div>
  );
}

export default function DoubleCountViz() {
  return (
    <SceneShell
      eyebrow="(가정) 같은 100달러 제품"
      title="두 수출액을 더할 때 같은 부품을 두 번 세는 이유"
      description="막대의 폭은 금액에 비례한다. 모든 줄의 축척은 같다. 옅은 회색 칸은 어느 줄에서나 같은 부품 40달러를 가리킨다."
      ariaLabel="부품 수출 40과 완제품 수출 60의 합 100 안에 부품 40이 두 번 들어가고 새로 더한 값은 60임을 보이는 막대"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0">
          <Row label="부품 수출">
            <div style={{ width: "40%" }}><PriceBar scale={40} segs={[{ value: 40, color: PART }]} /></div>
          </Row>
          <Row label="완제품 수출">
            <div style={{ width: "60%" }}>
              <PriceBar scale={60} segs={active >= 2 ? [{ value: 40, color: PART }, { value: 20, color: ASSEMBLY }] : [{ value: 60, color: MAKE }]} />
            </div>
          </Row>
          <div className="mt-3 grid">
            <div className={`col-start-1 row-start-1 ${active === 1 || active === 2 ? "" : "invisible"}`} aria-hidden={!(active === 1 || active === 2)}>
              <Row label="두 수출액의 합">
                <PriceBar segs={active >= 2 ? [{ value: 40, color: PART }, { value: 40, color: PART, text: "같은 40" }, { value: 20, color: ASSEMBLY }] : [{ value: 40, color: PART }, { value: 60, color: MAKE }]} />
              </Row>
            </div>
            <div className={`col-start-1 row-start-1 ${active === 3 ? "" : "invisible"}`} aria-hidden={active !== 3}>
              <Row label="새로 더한 값">
                <div style={{ width: "60%" }}><PriceBar scale={60} segs={[{ value: 40, color: PART }, { value: 20, color: ASSEMBLY }]} /></div>
              </Row>
            </div>
          </div>
          <div className={active === 1 ? "" : "invisible"} aria-hidden={active !== 1}>
            <p className="mb-1 mt-3 text-xs font-bold text-muted-foreground">비교: 손님 가격의 구성</p>
            <PriceBar segs={[{ value: 60, color: MAKE }, { value: 10, color: LOGISTICS }, { value: 30, color: RETAIL }]} />
          </div>
          <Legend items={active >= 2 ? [{ color: PART, text: "부품 40" }, { color: ASSEMBLY, text: "조립 20" }] : [{ color: PART, text: "부품 40" }, { color: MAKE, text: "완제품 60" }]} />
        </div>
      )}
    />
  );
}
