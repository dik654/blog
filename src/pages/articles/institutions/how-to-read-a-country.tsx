import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { INCOME, SELL, DATA, AREAS, TEST } from "./how-to-read-a-country/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import CountryExplorer from "../world-systems/CountryExplorer";
import { Link } from "react-router-dom";
import BorderFlowViz from "./how-to-read-a-country/viz/BorderFlowViz";
import DecisionLoopViz from "./how-to-read-a-country/viz/DecisionLoopViz";
import FxRevaluationViz from "./how-to-read-a-country/viz/FxRevaluationViz";
import PaymentOrderViz from "./how-to-read-a-country/viz/PaymentOrderViz";
import PowerCostViz from "./how-to-read-a-country/viz/PowerCostViz";
import SevenLedgersViz from "./how-to-read-a-country/viz/SevenLedgersViz";
import StockFlowViz from "./how-to-read-a-country/viz/StockFlowViz";

export default function Article() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">나라의 별명보다 누가 벌고 누가 부담하는지 살핀다</h2>
        <ShortExplainer spec={INCOME} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            어느 나라에서 공장이 잘 돌아간다고 가계의 생활까지 나아졌을까? 물건을 만들 때 외국에서 사 온 부품이 많을 수 있다. 남은 돈이 일부 소유자에게 몰릴 수도 있다. 숫자 하나로 생활 전체를 짐작하면 이런 차이를 놓친다.
          </p>
          <p className="leading-8">
            한 나라의 사정을 파악하려면 무엇부터 물어야 할까? 누가 규칙을 정하고 무엇을 만들어 누구에게 파는지 살핀다. 약속한 돈을 언제 갚아야 하는지, 그 결과 생활과 기대가 어떻게 달라지는지도 따라간다. 뒤에 나오는 탐색기에서 같은 기준으로 실제 국가와 지역의 자료를 비교한다.
          </p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">우선 나라 안팎에서 무엇이 오가는지 보자.</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">사람과 물건과 돈이 국경을 넘고 사람들의 결정이 그 흐름을 바꾼다</h2>
        <BorderFlowViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">국내에는 일하는 사람과 물건을 만드는 곳, 공동 서비스를 정하는 곳이 있다. 외국에는 물건을 사는 고객과 부품을 파는 곳, 돈을 빌려주는 상대가 있다. 사람도 국경을 넘나든다. 이 가운데 한 곳에서 흐름이 막히면 다른 곳은 어떻게 달라질까?</p>
        </div>
        <DecisionLoopViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            규칙을 바꾸면 가게와 가계가 내는 비용이 달라진다. 비용이 달라지면 무엇을 얼마나 만들고 소비할지도 달라진다. 결과를 본 사람들은 어디에 돈을 쓰고 누구에게 표를 줄지 다시 생각한다. 이렇게 한 번 내린 결정의 결과가 다음 결정에 영향을 준다.
          </p>
        </div>

        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">작은 나라 하나를 가정하고 안팎으로 얼마가 오가는지 계산해 보자.</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">수출 100과 수입 부품 60, 갚아야 할 외화 30</h2>
        <StockFlowViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            A국의 한 생산 사슬에서 1년 동안 물건을 만들어 외국에 100만큼 팔았다고 하자(가정). 이 물건에 들어간 외국산 부품에 60을 썼다. 다른 중간 투입은 생략하고 모든 금액은 같은 외화 단위로 적는다. 생산에 참여한 사람들이 나눌 잔액은 40이다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            A국 기업들의 연말 외화 부채 잔액은 30이고 정부는 그해 수입보다 5를 더 썼다고 하자(가정). 30은 한 시점에 남은 빚이고 5는 한 해에 모자란 돈이다. 두 금액에 수출 100을 더해 135의 소득이 생겼다고 할 수 없다.
          </p>
          <p className="leading-8">남은 40 중 얼마가 노동자의 임금이고 얼마가 소유자의 몫인지는 모른다. 부채 30을 다음 주에 갚아야 할지 10년 뒤에 갚아도 될지도 모른다. 네 숫자만으로 답할 수 없는 질문은 다른 장부에서 단서를 찾는다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">수출 100과 부품값 60, 빚 30과 적자 5는 서로 다른 대상을 센다. 먼저 수출한 물건의 대금이 어디로 가는지 따라가 보자.</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">외국 고객이 낸 100 중 60이 부품값으로 나가고 국내에 40이 남는다</h2>
        <ShortExplainer spec={SELL} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">외국 고객이 낸 100 중 60은 외국 부품 판매자 몫이다. 남은 40은 이 생산 사슬에서 일한 사람과 자본을 댄 사람 등이 나눈다. 40 전부가 정부 통장에 들어가거나 가계의 월급이 되지는 않는다.</p>
          <p className="leading-8">빚 30은 따로 적는다. 판매액과 부품값의 차이만으로는 이자를 얼마나 내고 원금 상환에 현금이 얼마나 들지 알 수 없다. 정부가 더 쓴 5도 세금과 지출, 차입 기록에서 다시 확인한다.</p>
        </div>
        <NumericPath title="(가정) 한 생산 사슬의 연간 흐름" steps={[{"label": "외국 고객의 지급", "value": "100", "detail": "같은 외화 단위"}, {"label": "밖에서 산 부품", "value": "−60", "detail": "다른 중간 투입 생략"}, {"label": "안쪽에서 나눌 잔액", "value": "40", "detail": "국가 전체 GDP나 순이익과 구별"}]} />

        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">국내에서 나눌 40과 갚아야 할 30을 나눠 적었다. 한 나라의 사정을 보려면 또 어떤 장부가 필요할까?</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">전력 부족이 생산과 생활, 정치에 미치는 영향</h2>
        <PowerCostViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">공장이 전기를 더 쓰려면 설비와 연료를 확보해야 한다. 누가 시설을 짓고 누가 요금을 정하느냐에 따라 기업의 비용과 가계의 부담이 달라진다. 정부가 전력회사에 모자란 돈을 대 주면 세금이나 차입까지 살펴야 한다. 생산만 봐서는 누가 비용을 떠안는지 놓치기 쉽다.</p>
          <p className="leading-8">
            가게 자리를 고를 때도 나라 전체의 평균으로는 부족하다. 국가 자료에서 방향을 잡은 뒤에는 해당 도시의 교통과 임금, 고객 수요를 확인한다. 이어서 실제 건물의 임대차 조건과 용도, 영업허가를 살핀다. 같은 나라에서도 지역과 계약에 따라 결론이 달라진다.
          </p>
          <p className="leading-8">무엇을 묻느냐에 따라 자료를 읽는 단위도 달라진다. 인구를 볼 때는 사람 수와 나이를, 문화를 살필 때는 가족과 공동체의 약속을 본다. 생산에는 물과 에너지, 재료가 얼마나 들까? 기술로 무엇이 가능한지는 실제 측정과 실험으로 확인한다. 이렇게 물으면 어느 장부에 어떤 정보가 빠졌는지 드러난다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">한 거래가 여러 사람의 비용을 바꿀 때는 어떤 기준으로 기록을 나누면 좋을까?</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">일곱 장부에 따로 적고 한 결정이 어디까지 영향을 미치는지 따라간다</h2>
        <SevenLedgersViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">정치·법, 예산, 생산, 대외 거래, 생활 서비스, 정보, 기대를 여기서는 ‘국가의 일곱 장부’라고 부른다. 질문을 빠뜨리지 않기 위해 정한 분석 틀이며 공식 통계 분류와는 다르다. 장부마다 누가 결정하고 누가 돈을 내고 누가 손실을 부담하는지 적는다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">정치·법에는 누가 규칙을 바꾸고 집행하는지 적는다. 예산에는 정부의 수입과 지출, 빚을 적고 생산에는 노동과 재료를 들여 무엇을 만들었는지 적는다. 전기요금을 예로 들어 보자. 정치·법 장부의 요금 결정은 예산 장부의 보조금으로 이어진다. 보조금은 생산 장부의 발전 비용에, 발전 비용은 가계가 내는 요금에 영향을 준다. 단계마다 누가 정하고 누가 내는지 짚는다.</p>
          <p className="leading-8">
            대외 거래에는 국경을 오가는 물건과 자금을 적는다. 생활 서비스에서는 주거와 의료, 교육과 이동 수단을 실제로 얼마나 이용할 수 있는지 본다. 정보에는 사람들이 무엇을 보고 믿는지, 기대에는 그 믿음 때문에 오늘의 소비와 투자, 투표가 어떻게 달라지는지 적는다. 같은 정의로 나란히 견줄 수 있는지를 ‘비교 가능성’이라고 한다.
          </p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">A국의 네 숫자를 각 장부에 적고 나면 어떤 질문에 더 답해야 할까?</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">국내에 40이 남았는데도 부채 30을 제때 못 갚을 수 있다</h2>
        <PaymentOrderViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">A국의 수출 100에서 수입 부품값 60을 빼면 40이다. 다른 중간 투입은 없다고 가정하고 한 생산 사슬에서 구한 잔액이다. 나라 전체의 생산을 다 센 값도, 세금과 이자까지 뺀 회사의 순이익도 아니다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">이어서 40을 임금과 자본의 몫으로 어떻게 나누는지 확인한다. 소득이 생겨도 입금이 늦으면 곧 돌아오는 부채 30의 만기를 넘길 수 있다. 외화 수출대금이 들어오는 날과 부채를 갚는 날, 지금 가진 현금을 함께 살펴야 한다.</p>
        </div>
        <FxRevaluationViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">외화 1을 사는 데 자국 돈 1이 들다가 1.2가 들게 됐다고 하자(가정). 외화 부채 30을 자국 돈으로 환산하면 30에서 36으로 6만큼 늘어난다. 동시에 외화로 받은 수출액 100과 부품값 60을 환산한 금액도 달라진다. 어떤 회사가 수출했고 어떤 회사가 빚을 졌는지 모르면 국가 합계만으로 순효과를 확정할 수 없다.</p>
          <p className="leading-8">정부 적자 5가 전력 시설에 돈을 쓴 탓인지 다른 지출 때문인지도 확인한다. 시설이 제때 작동하고 사용료가 들어오는지에 따라 이후 비용과 생산이 달라진다. 마지막으로 실제 임금과 가격, 서비스가 처음 기대한 대로 바뀌었는지 본다.</p>
        </div>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">실제 통계에서도 이 구분을 지키려면 어떤 설명을 읽어야 할까?</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">World Bank의 자료 설명으로 A국의 수치를 읽는 법</h2>
        <ShortExplainer spec={DATA} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            여러 나라를 한 화면에서 비교하려면 같은 기준으로 읽을 수 있는 자료가 필요하다. 여러 공식 원자료를 모은 World Bank의 WDI에서 시작해 보자. 한 기관에서 내려받은 자료도 지표마다 정의와 연도가 다를 수 있다.
          </p>
          <p className="leading-8">예를 들어 A국의 100은 연간 총수출이고 30은 연말의 외화 부채 잔액이다. 자료를 가져올 때 지표 이름과 단위, 대상과 기준 연도를 적는다. 기업 부채를 정부 부채로 바꿔 읽거나 현재 달러로 표시한 금액을 물가를 고정한 성장률로 읽지 않도록 한다.</p>
          <p className="leading-8">탐색기에 나오는 1인당 국내총생산은 국내에서 생산한 가치를 인구로 나눈 값이다. 환율이 바뀌면 현재 달러로 표시한 값도 달라진다. 이 값만으로 평균 임금이나 개인이 자유롭게 쓸 수 있는 돈이 얼마인지 알 수 없다.</p>
        </div>

        <SourceApplication source="World Bank · WDI DataBank" excerpt="compiled from officially recognized international sources" application="A국의 100·60·30·5는 비교를 위해 가정한 값이다. WDI에서 가져온 수치가 아니다. 실제로 비교할 때는 수출액과 외채 잔액, 재정수지 각각의 정의와 연도를 찾고 합계의 단위가 같은지 확인한다." />
        <CitationBlock source="World Bank · WDI DataBank" citeKey={1} href="https://databank.worldbank.org/home">WDI의 수집 범위와 원자료 설명. 통계 조회 2026-10-04.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">실제 목록에서 어느 지역을 포함했는지, 각 수치는 언제 측정했는지 살펴보자.</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">250개 국가·지역의 수치에서 범위와 연도를 확인하는 법</h2>
        <ShortExplainer spec={AREAS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            UN M49는 통계에 쓰는 국가·지역 코드 목록이다. 2026-10-04에 확인한 기본 목록 248개를 모두 실었다. 여기에 FAQ에서 통계용 코드를 따로 써도 된다고 설명한 코소보 412와 대만 158을 더했다. 아래 250개는 통계에 쓰는 지역의 수다. 외교상 승인한 국가 수와는 다르다.
          </p>
          <p className="leading-8">World Bank 국가 API에서 집계 지역을 빼면 217개 경제가 남는다. 이 가운데 Channel Islands처럼 UN의 개별 지역 행과 범위가 다른 항목도 있다. 그래서 이 값을 저지섬과 건지섬에 각각 복사하지 않았다. 원자료가 없는 지역에는 빈칸을 두고 그 이유를 표시했다.</p>
          <p className="leading-8">인구와 1인당 생산액, 65세 이상 비중, 전력에 접근할 수 있는 인구를 나란히 살펴보자. 각 값은 2020–2025년 중 가장 최근에 관측한 수치다. 2025년 값과 2023년 값을 보고 같은 해에 두 곳의 차이가 이만큼 났다고 해석할 수 없다. 전력 접근률이 같아도 정전 시간과 산업 요금, 접속 대기 기간은 다를 수 있다.</p>
        </div>
<CountryExplorer />
        <SourceApplication source="UNSD · M49, Countries or Areas와 FAQ" excerpt="for strictly statistical purposes" application="A국을 목록에 대응시킬 때 이름과 함께 통계 지역 코드를 적는다. 탐색기에서는 248개 행에 코소보와 대만 2개 행을 더해 250개를 보여 준다. 주권 승인 여부를 나타내는 목록은 아니다." />
        <CitationBlock source="UNSD · M49, Countries or Areas와 FAQ" citeKey={2} href="https://unstats.un.org/unsd/methodology/m49/">목록 248개, FAQ의 별도 통계 코드 412·158. 확인 2026-10-04.</CitationBlock>
        <CitationBlock source="World Bank · API Basic Call Structures" citeKey={3} href="https://datahelpdesk.worldbank.org/knowledgebase/articles/898581-api-basic-call-structures">네 지표의 2020–2025년 자료에서 국가별로 값이 있는 마지막 해의 수치를 표시한다. 소득 구간과 대륙별 합계는 국가 값에서 뺀다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">어떤 지역의 어느 시점 자료인지 확인했다. 이 숫자가 한 나라에 관한 설명을 뒷받침하는지는 어떻게 판단할까?</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">한 나라에 관한 설명이 틀렸다면 어떤 증거가 나올까?</h2>
        <ShortExplainer spec={TEST} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">“빚이 많아서 외화 위기가 온다”라는 주장을 확인하려면 만기와 통화를 알아야 한다. A국의 부채 30이 곧 만기가 되는지, 지금 쓸 수 있는 외화와 이미 들어오기로 한 돈이 얼마인지 확인한다. 꾸준히 들어오는 같은 통화의 수입으로 빚을 갚을 수 있다면 부채 잔액만으로 위기를 설명하기 어려워진다.</p>
          <p className="leading-8">수출이 늘어난 뒤 집값이 올랐다고 바로 수출이 원인이라고 말할 수는 없다. 같은 시기 금리와 대출 규칙, 주택 공급과 인구 이동도 달라졌는지 비교한다. 수출로 소득을 얻은 사람과 집을 산 사람은 어떻게 이어질까? 어느 쪽이 먼저였는지 알면 원인을 찾기 시작할 수 있다.</p>
          <p className="leading-8">국가 평균이 같아도 소득과 지역, 연령과 법적 지위에 따라 사정은 다르다. 이어지는 글에서는 그 차이를 설명할 단서를 찾는다. 인구와 돌봄은 노동과 소비의 조건을, 문화와 규범은 협력과 갈등을 설명한다. 측정과 인과를 살피면 주장의 근거를 따져 볼 수 있다. 물질과 폐기물을 따라가면 생산의 시작과 끝이 이어진다.</p>
        </div>
<ul className="mt-6 list-disc space-y-3 pl-5 leading-7"><li><Link className="text-sky-700 underline dark:text-sky-300" to="/economics/institutions/population-migration-and-care">인구·이주·돌봄: 사람 수가 노동시간으로 바뀌는 조건</Link></li><li><Link className="text-sky-700 underline dark:text-sky-300" to="/economics/institutions/culture-norms-and-coordination">문화·규범: 서로의 행동을 어떻게 예상하는가</Link></li><li><Link className="text-sky-700 underline dark:text-sky-300" to="/economics/institutions/evidence-measurement-and-causality">측정·인과: 숫자가 주장을 뒷받침하는가</Link></li><li><Link className="text-sky-700 underline dark:text-sky-300" to="/economics/infrastructure/materials-waste-and-circularity">자원·폐기물: 만든 물건이 버려진 뒤의 흐름</Link></li></ul>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">다음에 확인할 장부와 지금의 설명을 뒤집을 만한 자료를 고를 수 있다면 다른 나라를 살펴볼 때도 이 방법을 쓸 수 있다.</p>
        <ReviewPrompts questions={["수출 100과 수입 60의 차이 40만 보고 당장 만기가 돌아오는 외화 부채 30을 갚을 수 있다고 결론 내려도 될까? (답: 7절)", "두 나라의 전력 접근률이 같은데도 공장 운영비가 다를 수 있는 이유는 무엇일까? (답: 9절)", "외화 부채가 많아 위기가 온다는 설명을 반박하려면 어떤 자료부터 확인할까? (답: 10절)"]} />
      </section>
    </div>
  );
}
