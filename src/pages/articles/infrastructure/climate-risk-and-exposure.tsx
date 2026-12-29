import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FLOOD, DAMAGE, CITIES, DANGER } from "./climate-risk-and-exposure/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import CoverageViz from "./climate-risk-and-exposure/viz/CoverageViz";
import ExpectedLossViz from "./climate-risk-and-exposure/viz/ExpectedLossViz";
import LeverMapViz from "./climate-risk-and-exposure/viz/LeverMapViz";
import LossAreaViz from "./climate-risk-and-exposure/viz/LossAreaViz";
import LossShareViz from "./climate-risk-and-exposure/viz/LossShareViz";
import RiskFrameViz from "./climate-risk-and-exposure/viz/RiskFrameViz";

/** teach-system S→B→0…7. 공식 문서 확인 2026-10-04, 사례 수치는 가정. */
export default function ClimateRiskAndExposureArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teaching-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">S · 같은 비가 와도 피해가 달라지는 이유</h2>
        <ShortExplainer spec={FLOOD} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">재난 뉴스를 보면 비가 얼마나 왔고 바람이 얼마나 셌는지부터 눈에 들어온다. 같은 비가 내려도 사람이 사는 위치와 집의 상태에 따라 피해는 달라진다.</p>
          <p className="leading-8">날씨와 그곳에 있는 자산, 자산이 손상된 비율을 나눠 보자. 손실이 보험과 대출에 어떤 영향을 주는지 따라가며 무엇을 줄여야 피해가 줄어드는지 살핀다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">물이 차서 건물이 손상된 뒤에는 누가 복구 비용을 낼까?</p>
      </section>
      <section id="black-box" data-teaching-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">B · 물이 집에 들어온 뒤 누가 복구 비용을 내는지는 계약에 달려 있다</h2>
        <ShortExplainer spec={DAMAGE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">비가 내려 물이 차면 그곳의 집과 설비가 손상된다. 가구와 기업은 복구비와 일을 멈춰 생긴 비용을 부담한다. 보장 계약이 있다면 다른 지급자가 약속한 몫을 나눠 낸다.</p>
          <p className="leading-8">돈을 나눠 내자는 약속과 물이 집에 닿지 않게 막는 시설은 역할이 다르다. 어느 하나가 있다고 다른 역할까지 해 주지는 않는다.</p>
        </div>
        <NumericPath title="큰 흐름부터 읽기" steps={[{"label": "물리적 사건", "value": "1"}, {"label": "자산의 손상", "value": "2"}, {"label": "손실을 나누기", "value": "3"}]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 홍수가 두 지역에 일어났을 때 직접 손상된 자산부터 계산해 보자.</p>
      </section>
      <section id="case" data-teaching-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">0 · 같은 홍수에서 A는 10, B는 60을 잃는다</h2>
        <ShortExplainer spec={CITIES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">두 지역에 같은 홍수가 났다고 하자(가정). A에는 자산이 100만큼 있는데 그중 10%가 손상돼 손실은 10이다. B에는 자산이 300만큼 있고 20%가 손상돼 손실은 60이다. 설명을 위한 예이며 모든 금액은 같은 단위로 표시했다.</p>
          <p className="leading-8">홍수가 이미 일어난 조건에서 자산에 생긴 직접 손실만 계산했다. 한 해에 홍수가 날 확률도, 인명 피해나 영업 중단도 아직 반영하지 않았다. 60을 곧바로 B의 연간 예상 손실로 읽을 수는 없다.</p>
        </div>
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 홍수로 B의 손실이 A의 여섯 배가 됐다. 어느 값이 얼마나 달랐을까?</p>
      </section>
      <section id="picture" data-teaching-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1 · 물이 찬 곳의 자산가치에 손상 비율을 곱한다</h2>
        <LossAreaViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">B의 자산이 300이고 손상 비율이 20%라면 손실은 300×0.20=60이다. 손상 비율을 유지하고 자산을 절반으로 줄이면 30이다. 반대로 자산은 그대로 두고 손상 비율만 절반으로 낮춰도 30이다(가정). 조치가 달라도 줄어든 금액은 같을 수 있다.</p>
        </div>
        <NumericPath title="(가정) 지역 B의 한 번의 홍수 손실" steps={[{"label": "그곳의 자산", "value": "300"}, {"label": "그 사건의 손상률", "value": "×20%"}, {"label": "직접 자산 손실", "value": "60"}]} />
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">무엇을 줄이느냐에 따라 어떤 조치가 필요할까?</p>
      </section>
      <section id="need" data-teaching-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2 · 개발 제한과 방재, 보험은 각각 무엇을 바꿀까?</h2>
        <LeverMapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">위험한 곳에 새 건물을 짓지 않으면 그곳에 놓이는 자산을 줄일 수 있다. 배수를 개선하고 건물을 보강하면 같은 홍수에도 손상될 비율을 낮출 수 있다. 어느 쪽이든 조치에 드는 비용과 주민이 옮겨 갈 때의 부담은 남는다.</p>
          <p className="leading-8">보험금은 사고가 난 뒤 복구에 쓸 돈을 나눠 부담하는 데 쓰인다. 사고 당시 건물이 손상되는 비율을 직접 낮추지는 않는다. 경보와 대피는 사람의 목숨을 지키는 데 도움이 되므로 자산 손실만으로 가치를 판단할 수 없다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">홍수가 일어날 가능성과 피해를 볼 대상, 같은 사건에도 더 크게 다칠 수 있는 조건을 어떤 말로 구분할까?</p>
      </section>
      <section id="names" data-teaching-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3 · 위해와 노출, 취약성이 맞물려 위험이 달라진다</h2>
        <ShortExplainer spec={DANGER} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">위해는 인명과 건강에 피해를 주거나 재산과 기반 시설, 생계에 손실을 일으킬 수 있는 물리적 사건이나 추세가 나타날 가능성이다. 홍수처럼 자연에서 일어나는 일뿐 아니라 사람이 일으킨 사건도 포함한다(IPCC AR6 WGII 용어집). 여기서는 일상어로 쓰는 위험과 구분하려고 그런 사건 자체를 가리킬 때 위해라는 말을 쓴다.</p>
          <p className="leading-8">위해가 닿는 곳에 사람과 자산이 있는 상태가 노출이다. 사례에서는 노출을 자산의 금액 100과 300으로 단순화했다.</p>
          <p className="leading-8">같은 위해에도 나쁜 영향을 받기 쉬운 성향이나 소인을 취약성이라고 한다. IPCC 용어집은 여기에 피해에 대한 민감성과 대응·적응 능력의 부족을 포함한다. 사례의 10%와 20%는 특정 홍수에서의 손상 비율로, 민감성만 단순화해 가정한 값이다. 복구 기간이나 회복 능력의 차이는 들어 있지 않다. 실제 위험을 언제나 세 숫자의 단순한 곱으로 계산할 수는 없다.</p>
        </div>
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">이런 조건에서 집이 손상됐다. 복구 비용은 누가 얼마나 나눠 낼까?</p>
      </section>
      <section id="mechanism" data-teaching-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4 · B의 손실 60 중 보험이 40을 지급하고 소유자가 20을 부담한다</h2>
        <LossShareViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">B에서 손실 60이 생겨 보험이 40을 지급하고 소유자가 20을 부담한다고 하자(가정). 물리적으로 입은 손실의 합은 여전히 60이다. 보험금으로 복구를 도울 수는 있어도 이미 생긴 손상이 사라지지는 않는다.</p>
          <p className="leading-8">다음 해에 보험료가 오르거나 보장 한도가 줄면 소유자가 지출할 돈과 직접 떠안을 몫이 커진다. 돈을 빌려준 쪽은 담보를 복구할 수 있는지와 보험 조건을 다시 살필 수 있다. 이렇게 기후 손실이 보험과 대출에 영향을 미치는 경로를 기후 손실의 금융 전달이라고 한다.</p>
          <p className="leading-8">방재로 손상 비율을 20%에서 10%로 낮추면 같은 자산 300의 직접 손실은 30이다. 다만 공사비와 유지비도 내야 하므로 손실을 30 줄였다고 해서 그만큼이 곧 사업의 순편익은 아니다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">보험이 지급한 금액과 소유자에게 남은 부담, 물리적으로 입은 손실을 구분했다. 국제 평가에서는 이런 대응을 어떻게 설명할까?</p>
      </section>
      <section id="source" data-teaching-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5 · IPCC는 위해와 노출, 취약성이 서로 작용한다고 설명한다</h2>
        <RiskFrameViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">IPCC AR6 WGII 그림 1.4는 위해와 노출, 취약성이 서로 작용하는 모습을 보여 준다. 홍수를 같게 가정했어도 노출과 손상 비율이 달라 손실이 10과 60으로 갈렸다는 해석이 여기에 해당한다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">그림 1.4의 설명은 세 요소가 대응(responses)에 따라 달라진다고 덧붙인다. 그림 1.5는 대응이 위해와 취약성, 노출을 각각 조정하는 역할을 이번 평가에서 새롭게 강조한다. 4절에서 방재로 손상 비율을 20%에서 10%로 낮춘 일과 보험이 40을 지급한 일이 그 예다. IPCC 용어집에 따르면 기후 변화에 대한 사람의 대응에서도 위험이 생길 수 있다. 대응이 언제나 위험을 줄인다고 보기는 어렵다.</p>
          <p className="leading-8">실제 피해는 물의 깊이와 물이 차 있는 시간, 설비의 위치에 따라 비선형으로 달라진다. 100×10%는 특정 조건에서 금액을 계산한 예시다. IPCC가 모든 피해에 적용하라고 제시한 함수가 아니다.</p>
        </div>
        <SourceApplication source="IPCC AR6 WGII · Chapter 1, Figure 1.4" excerpt="Risk results from interactions among the determinants of risk—hazard, vulnerability, and exposure, shaped by responses" application="같은 홍수에서 A는 100×10%=10, B는 300×20%=60이다. 특정 사건을 가정하고 발생확률과 인명 손실은 생략했다." />
        <CitationBlock source="IPCC AR6 WGII · Chapter 1, Figure 1.4" citeKey={1} href="https://www.ipcc.ch/report/ar6/wg2/downloads/report/IPCC_AR6_WGII_Chapter01.pdf">기후 위험의 세 요소와 상호작용을 설명하는 IPCC 평가.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">사례의 단순한 곱셈에는 어떤 피해가 빠졌을까? 두 지역을 비교하려면 노출의 범위를 먼저 맞춰야 한다.</p>
      </section>
      <section id="comparison" data-teaching-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6 · UNDRR은 노출에 사람과 기반 시설도 포함한다</h2>
        <CoverageViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">UNDRR은 위험 지역에 있는 사람과 주택, 기반 시설 등을 노출에 포함한다. 따라서 자산 300만으로는 지역 B의 위험 전체를 나타낼 수 없다. 얼마나 많은 사람이 사는지, 병원에 갈 수 있는지와 생활 기반이 어디에 있는지도 조사한다.</p>
          <p className="leading-8">부유한 해안 도시와 자산가격이 낮은 농촌을 피해액 순으로만 놓으면 생계 손실과 회복 능력의 차이가 가려진다. 회복 능력은 3절에서 본 취약성의 한 요소인 대응·적응 능력과 관련된다. UNDRR도 노출된 대상의 취약성과 역량을 노출과 함께 봐야 위험을 수치로 추정할 수 있다고 설명한다. 나라별로 비교할 때는 통화와 가격 기준, 인구와 자산 대비 손실, 복구 기간을 맞춘다.</p>
          <p className="leading-8">지도와 건축 규칙은 현지 기관이 관할한다. 2026-10-04에 확인한 국제 정의만으로 특정 필지의 안전을 보증할 수는 없다.</p>
        </div>
        <SourceApplication source="UNDRR · Exposure terminology" excerpt="The situation of people, infrastructure, housing, production capacities and other tangible human assets located in hazard-prone areas." application="B에서 자산 300은 노출의 일부다. 손실 60이 생활에 어떤 의미인지 비교하려면 사람과 병원, 도로가 어디에 있는지도 살펴야 한다." />
        <CitationBlock source="UNDRR · Exposure terminology" citeKey={2} href="https://www.undrr.org/terminology/exposure">노출의 범위에 관한 국제 재난위험 정의. 2026-10-04 확인.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">노출이 자산 금액에 그치지 않는다면 과거에 피해가 작았던 곳도 다시 살펴야 할까?</p>
      </section>
      <section id="limits" data-teaching-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7 · 과거에 안전했던 땅도 조건이 달라지면 다시 살펴야 한다</h2>
        <ExpectedLossViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">같은 지역에 건물이 늘면 날씨가 그대로여도 노출이 커진다. 배수 시설이 낡거나 보강되면 취약성이 바뀐다. 기후가 변하면 과거에 재난이 일어난 빈도가 미래에도 그대로 이어지지 않을 수 있다.</p>
          <p className="leading-8">연간 예상 손실을 계산하려면 다양한 사건이 일어날 확률과 각 사건이 일어났을 때의 손실을 함께 알아야 한다. 이번 홍수의 손실 60만으로는 연 보험료나 대출 손실률을 정할 수 없다.</p>
          <p className="leading-8">실제 계약을 살필 때는 현지의 높이와 배수, 위험 지도의 해상도와 시나리오, 보험의 면책 조건과 지급 한도를 확인한다. 여러 곳에서 큰 피해가 동시에 나면 복구 인력과 자재가 모자라 회복이 늦어질 수도 있다.</p>
        </div>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">한 번의 손실과 앞으로 재난이 일어날 확률을 구분했다. 보험과 방재를 달리하면 부담이 어떻게 바뀔까?</p>
        <ReviewPrompts questions={["B에서 보험이 40을 지급할 때 총손실 60 중 소유자가 부담할 몫은 얼마일까? 총손실 자체도 바뀔까? (답: 4절)", "이번 홍수에서 입은 손실 60만으로 한 해의 예상 손실을 정할 수 있을까? (답: 7절)"]} />
      </section>
    </div>
  );
}
