import SceneShell from "./SceneShell";
import { PriceBar } from "./PriceBar";
import { ASSEMBLY, LOGISTICS, PART, RETAIL } from "./colors";

/**
 * 본문 대응: #source — 같은 20달러도 분모에 따라 33.3%(20÷60)와 20%(20÷100)로 읽힙니다.
 * 물류 10달러와 판매 30달러는 그 회사가 사 쓴 중간 서비스 비용을 확인하기 전이라 점선으로 둡니다.
 */
const SCENES = [
  { label: "분모 60", summary: "20 ÷ 60 ≈ 33.3%", note: "조립국에서 수출한 60달러 가운데 국내에서 더한 가치는 20달러다. 수출액의 약 33.3%다." },
  { label: "분모 100", summary: "20 ÷ 100 = 20%", note: "같은 20달러를 최종 소비가격 100달러로 나누면 20%다. 국내 몫이 33.3%에서 줄어든 게 아니다. 분모만 달라졌다." },
  { label: "점선 칸의 성격", summary: "10달러, 30달러는 미확정", note: "물류 10달러와 판매 30달러에서도 각 회사가 사서 쓴 중간 서비스 비용을 확인해야 부가가치를 알 수 있다." },
] as const;

export default function DenominatorViz() {
  return (
    <SceneShell
      eyebrow="(가정) 같은 20달러, 다른 분모"
      title="20달러가 33.3%도 되고 20%도 되는 이유"
      description="두 줄 모두 파란 칸은 20달러로 폭이 같다. 막대 전체 길이가 달라지면 같은 금액을 나누는 분모가 달라진다."
      ariaLabel="20달러를 60달러로 나눈 33.3퍼센트와 100달러로 나눈 20퍼센트 비교"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0">
          <p className={`mb-1 text-xs font-bold ${active === 0 ? "text-foreground" : "text-muted-foreground"}`}>조립국 수출 60달러</p>
          <div style={{ width: "60%" }}>
            <PriceBar scale={60} segs={[{ value: 40, color: PART, text: "외국 40" }, { value: 20, color: ASSEMBLY }]} />
          </div>
          <div className={active >= 1 ? "" : "invisible"} aria-hidden={active < 1}>
            <p className={`mb-1 mt-4 text-xs font-bold ${active === 1 ? "text-foreground" : "text-muted-foreground"}`}>최종 소비가격 100달러</p>
            <PriceBar
              segs={[
                { value: 40, color: PART, text: "외국 40" },
                { value: 20, color: ASSEMBLY },
                { value: 10, color: LOGISTICS, open: active === 2 },
                { value: 30, color: RETAIL, text: "판매 30", open: active === 2 },
              ]}
            />
          </div>
        </div>
      )}
    />
  );
}
