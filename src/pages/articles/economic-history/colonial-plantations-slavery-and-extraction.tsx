import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import AbolitionTimelineViz from "./colonial-plantations-slavery-and-extraction/viz/AbolitionTimelineViz";
import LedgerBoundaryViz from "./colonial-plantations-slavery-and-extraction/viz/LedgerBoundaryViz";
import { COMPARISON_SPEC, LIMITS_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC, PICTURE_SPEC } from "./colonial-plantations-slavery-and-extraction/viz/sections.shorts";
import TwoSidesFlowViz from "./colonial-plantations-slavery-and-extraction/viz/TwoSidesFlowViz";
import VoyageEstimateViz from "./colonial-plantations-slavery-and-extraction/viz/VoyageEstimateViz";

export default function ColonialPlantationsSlaveryAndExtractionArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 수출액이 늘면 주민도 잘살게 될까</h2>
        <ShortExplainer spec={OVERVIEW_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">설탕과 면화를 더 많이 실어 낼수록 항구의 장부와 제국의 세수는 불어난다. 하지만 생산지가 강제로 빼앗은 땅이고 일하는 사람이 소유물로 취급됐다면, 수출액이 아무리 높아도 그 사회 구성원이 번영했다는 뜻은 되지 않는다.</p>
          <p className="leading-8">16세기 이후 대서양 상품망은 유럽의 금융과 제조, 아프리카의 강제 이주, 아메리카의 토지와 플랜테이션을 하나로 이었다. 설명용으로 잡은 설탕 매출 100단위를 따라가면 무엇이 시장 장부에 비용으로 적혔고 어떤 권리와 생명의 손실이 장부 밖으로 밀려났는지를 함께 볼 수 있다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          교역량이 느는 일과 생활이 나아지는 일은 따로 물어야 한다. 그러려면 상품 한 단위 뒤에 있는 토지·노동·권력부터 이어 봐야 한다.
        </p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 토지부터 권력까지 한 장부에</h2>
        <FlowRail title="식민 상품 한 단위가 만들어지는 경로" steps={[
          { actor: "식민 권력과 토지", movement: "토지·무역·노동 규칙을 정하고 강제한다.", receives: "세금과 통제" },
          { actor: "플랜테이션과 강제 노동", movement: "설탕·면화 같은 상품을 만든다.", receives: "생존 배급과 폭력적 통제" },
          { actor: "상인·금융·제조", movement: "운송·보험·가공·판매로 시장을 잇는다.", receives: "수수료·이자·이윤" },
        ]} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">식민 국가는 토지 권리와 무역 규칙을 바꾼 뒤 군사·사법 권력으로 밀어붙인다. 배와 보험, 신용은 상인과 금융업자가 대고, 플랜테이션은 강제 노동으로 만든 상품을 제국 시장에 내다 판다.</p>
          <p className="leading-8">돈의 흐름만 그리면 폭력이 생산 조건이었다는 사실이 지워진다. 누가 이동할 자유와 가족 관계, 몸의 안전, 생산물에 대한 권리를 잃었는지 칸을 따로 두고 적어야 수익이 어디서 나왔는지 보인다.</p>
        </div>
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          시장 가격 하나가 서로 다른 다섯 관계를 가릴 수 있다. 그 관계가 어디서 갈리는지 판매액 100을 나눠 보자.
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 설탕 판매액 100을 네 몫으로</h2>
        <LedgerBoundaryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">설탕 판매액이 100이라고 하자. 운송·정제·보험에 35, 도구와 최소한의 식량에 10, 제국 세금에 10이 들면 소유주에게 남는 몫, 곧 잔여는 45다. 실제 역사의 평균은 아니고 장부의 경계가 어디인지 보려고 둔 가정이다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">이 장부에서 노예로 만든 사람의 임금 청구는 0이다. 이동의 자유를 빼앗기고 가족이 갈라지고 폭력에 시달리다 일찍 죽어도 비용 항목에는 잡히지 않는다. 소유주의 45는 생산성이 높아서만 남은 돈이 아니라, 어떤 청구권을 인정하지 않았느냐에 따라서도 불어난 몫이다.</p>
        </div>
        <NumericPath title="판매액 100 중 장부에 잡힌 몫" steps={[
          { label: "설탕 판매", value: "100", detail: "시장에 기록된 금액" },
          { label: "기록된 비용·세금", value: "55", detail: "운송 35 + 도구·식량 10 + 세금 10" },
          { label: "소유주 잔여", value: "45", detail: "무임금 강제 노동과 권리 손실은 별도" },
        ]} />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          장부에 적힌 100 바깥에 금액 없는 손실이 남았다. 가격이 비용을 모두 담는다는 가정부터 따져 볼 차례다.
        </p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 가격에 잡힌 비용, 떠넘겨진 손실</h2>
        <ShortExplainer spec={PICTURE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">회계는 주기로 약속한 돈은 잘 적는다. 그러나 법이 사람을 재산으로 취급하면 그 사람이 잃은 권리는 소유주가 갚을 빚으로 적히지 않는다. 그러니 옛 이윤율을 읽을 때는 당시 장부가 얼마나 정확한지와 함께 그 장부가 어디까지를 권리로 인정했는지도 봐야 한다.</p>
          <p className="leading-8">가격이 매겨졌다고 해서 거래가 자발적이었다는 증거가 되지는 않는다. 토지를 몰수하고 인두세를 매기고 통행을 막고 폭력을 휘두르면 사람들을 특정 작물과 노동으로 몰아넣을 수 있다. 가격과 강제력은 서로를 밀어내는 설명이 아니라 한 생산 체제 안에서 함께 움직인다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          높은 이윤이 누구의 비용을 빼고 계산됐는지 드러났다. 그렇다면 강제력은 왜 생산 방식의 일부였을까?
        </p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 강제력은 이윤을 만든 생산 조건이었다</h2>
        <ShortExplainer spec={NEED_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">일하는 사람이 떠날 수 있고 임금을 흥정할 수 있다면 소유주는 더 높은 비용과 안전 조건을 떠안아야 한다. 떠날 자유를 막아 버리면 장부의 임금은 낮아지고 소유주의 잔여는 커진다. 폭력의 위협이 비용표를 바꾼 셈이다.</p>
          <p className="leading-8">어디에 얼마에 팔지도 제국의 독점 무역과 보호 관세가 정해 주었다. 먼 거래의 위험은 금융과 보험이 나눠 졌지만, 노예로 만든 사람은 위험을 덜어 주는 계약의 당사자가 될 수 없었다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          강제는 시장 바깥의 사건이 아니라 비용 구조 안에서 작동한 힘이다. 이런 제도들은 각각 무엇이라 부를까?
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 헷갈리기 쉬운 네 이름</h2>
        <ShortExplainer spec={NAMES_SPEC} />
        <TermBreakdown title="식민 상품망을 읽는 네 이름" items={[
          { term: "플랜테이션", description: "넓은 땅에서 수출용 작물을 대규모로 기르는 농업 조직이다.", example: "설탕·면화·커피를 제국 시장에 보낸다.", boundary: "대규모 농장이라고 노동 제도와 정치 구조가 모두 같은 것은 아니다." },
          { term: "노예제", description: "사람을 남의 재산이자 강제 노동의 대상으로 삼아 법과 사회가 지배하는 제도다.", example: "옮겨 다니고 가족을 이루고 일을 거절할 권리를 빼앗는다.", boundary: "임금이 낮은 노동 일반과 같지 않고, 법적 형태는 시대와 지역마다 다르다." },
          { term: "식민 수탈", description: "정치적 지배를 지렛대 삼아 토지·노동·세금·교역의 이익을 지배 중심으로 옮기는 과정이다.", example: "현지 생산물을 독점 가격과 세금으로 빼낸다.", boundary: "식민지에 쓴 돈과 기반 시설까지 모두 같은 방식의 이전으로 셀 수는 없다." },
          { term: "세계 상품망", description: "원료를 만드는 일부터 운송·가공·금융·판매까지 여러 지역의 조직이 이어진 관계다.", example: "설탕 한 봉지가 플랜테이션·배·정제소·상점을 잇는다.", boundary: "이어져 있다고 가치와 권력이 공평하게 나뉘는 것은 아니다." },
        ]} />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          생산 조직, 법적 지위, 가치 이전, 연결망은 서로 다른 말이다. 이제 100이 대서양 양쪽에 무엇을 남겼는지 따라간다.
        </p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 같은 100이 대서양 양쪽에 다르게 남는 길</h2>
        <TwoSidesFlowViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">판매액 100 가운데 35는 운송과 보험, 정제를 맡은 조직의 수입이 된다. 도구와 최소한의 식량에 쓴 10은 생산을 이어 가는 데 다시 들어간다. 세금 10은 제국 재정으로 가고 남은 45는 소유주가 다시 투자할 수 있으니, 거래 하나가 여러 지역의 자본 축적을 잇는다.</p>
          <p className="leading-8">반대편에는 무임금 노동과 인구 손실, 토지 집중, 한두 수출품에 기대는 경제가 남는데, 판매액을 아무리 더해도 이런 것은 저절로 빠지지 않는다. 그래서 누가 자산과 기술을 쌓았고 누가 위험과 단일 작물 의존을 떠안았는지를 따로 뒤쫓아야 한다.</p>
          <p className="leading-8">한 상품의 이익이 산업화 전체를 혼자 일으켰다고 말하려면 그 규모와 대체 경로부터 계산해야 한다. 그렇다고 강제 노동에서 나온 부가 특정 지역의 제조·부동산·금융으로 흘러든 길을 지워 버리면, 산업화를 순수한 국내 혁신으로만 설명하는 것도 성립하지 않는다.</p>
          <p className="leading-8">이 저울질을 두고는 이름이 붙은 오래된 논쟁이 있다. 에릭 윌리엄스는 『자본주의와 노예제(Capitalism and Slavery)』(1944)에서 노예제와 노예무역의 이윤이 영국 산업화에 기여했다고 주장했는데, 이것이 윌리엄스 테제로 불린다.</p>
          <p className="leading-8">스탠리 엥거먼은 「노예무역과 18세기 영국의 자본 형성: 윌리엄스 테제에 대한 논평」(Business History Review 46(4), 1972)에서 노예무역 이윤을 영국 자본 형성과 견주며 테제를 따졌다.</p>
          <p className="leading-8">조지프 이니코리의 『아프리카인과 잉글랜드 산업혁명』(Cambridge University Press, 2002)은 대서양 경제와 아프리카인의 노동이 산업혁명으로 이어진 경로를 다시 강조했다. 위에서 말한 '규모와 대체 경로 계산'은 이 논쟁에서 각 쪽이 내놓는 계산을 가리킨다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          판매액 하나가 금융·산업 투자로도, 강제 노동의 손실로도 이어진다. 그 규모를 말해 줄 항해 기록은 어디까지 믿을 수 있을까?
        </p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 항해 기록이 세는 수, 세지 못하는 삶</h2>
        <VoyageEstimateViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">SlaveVoyages는 선박이 출발하고 도착한 항구, 항해 연도, 배에 태워진 사람과 도착한 사람의 수를 모아 대서양 노예 무역을 복원한다. 기록이 없는 항해나 위치가 불완전한 항해는 별도의 추정 자료와 방법 문서로 다룬다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">기록값과 추정값은 숫자부터 다르다. 이 데이터베이스를 지원한 미국 국립인문재단(NEH)의 소개에 따르면, 기록으로 남은 항해는 57개 기여자의 자료에서 모은 34,948건이다.</p>
          <p className="leading-8">사이트의 추정(Estimates) 페이지는 기록에 빠진 항해까지 보정해서, 아프리카를 떠나 아메리카로 끌려간 사람을 약 1,252만 명, 주로 아메리카에 내린 사람을 약 1,070만 명으로 본다. 두 추정치의 차이인 약 180만 명이 대서양을 건너다 숨진 사람의 규모다. NEH 소개는 이 생존자 수의 기간을 1526~1866년으로 적는다.</p>
          <p className="leading-8">무역의 규모와 이동 경로, 항해 중 사망을 세는 데는 이 자료가 강하다. 다만 노예로 만든 사람 하나하나의 삶까지 담지는 못한다. 항구 장부는 거래하는 쪽이 남긴 기록이라서, 당사자의 구술과 재판 기록, 편지, 발굴 자료를 함께 읽어야 한다.</p>
        </div>
        <SourceApplication source="SlaveVoyages · Database methodology" excerpt="inferring information about both places of trade and numbers" application="기록된 항해와 추정한 전체 규모를 구분해 두어야 빠진 것을 숨기지 않고 경로와 수량을 견줄 수 있다." />
        <CitationBlock source="David Eltis, The Trans-Atlantic Slave Trade Database: Methodology (SlaveVoyages)" citeKey={1} href="https://legacy.slavevoyages.org/blog/methodology-trans-atlantic">자료 파일과 코드북, 전체 규모를 추정하는 보완 자료가 각각 무슨 일을 하는지 설명하고 승선 12,520,000명·하선 1,070만 명이라는 추정을 밝힌다. 원 주소(slavevoyages.org/blog/the-transatlantic-slave-trade-database/163)는 자바스크립트 없이는 본문이 보이지 않아 같은 에세이의 정적 사본을 연결했다(확인일 2026-10-09). 항해 건수 34,948건은 NEH 프로젝트 소개(neh.gov/project/transatlantic-slave-trade-database)에서 확인했다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          배 한 척씩의 기록과 전체 추정치는 다른 수다. 장기 영향을 다룬 연구와 나란히 놓아 본다.
        </p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 노예 무역과 상품 특화가 남긴 긴 흔적</h2>
        <ShortExplainer spec={COMPARISON_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">Nunn과 Wantchekon은 노예 습격에 노출된 정도와 오늘날의 낮은 신뢰 사이의 관계를 개인 조사와 역사 자료로 분석한다. 식별 방법을 여러 가지 쓰지만, 그 긴 시간 동안에는 식민 통치·국경·전쟁·정책도 함께 결과에 섞였으니 정해진 운명처럼 읽어서는 안 된다.</p>
          <p className="leading-8">Frankema·Williamson·Woltjer의 분석에서는 19세기에 아프리카 상품의 값이 오르고 수출이 늘면서 식민 쟁탈의 경제적 조건이 바뀌었고, 식민 통치 뒤에는 1차 상품 특화가 더 깊어졌다. 수출이 자라는 것과 생산 구조가 약해지는 것이 동시에 일어날 수 있다는 이야기다.</p>
        </div>
        <CitationBlock source="Nathan Nunn & Leonard Wantchekon, AER 2011" citeKey={2} href="https://www.aeaweb.org/articles?id=10.1257/aer.101.7.3221">노예 무역 노출과 신뢰의 장기 관계를 자료와 식별 전략으로 검토한다.</CitationBlock>
        <CitationBlock source="Frankema, Williamson & Woltjer, NBER 21213" citeKey={3} href="https://www.nber.org/papers/w21213">19세기 아프리카 상품 교역과 식민 통치 전후의 수출 특화를 수량 자료로 분석한다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          지금의 차이를 과거 하나로 곧장 설명하지 않으면서도 긴 경로는 확인할 수 있다. 남은 일은 지역을 넘어 일반화할 수 있는 범위를 긋는 것이다.
        </p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 대서양 모형 하나를 모든 강제 노동에 씌우지 않는다</h2>
        <ShortExplainer spec={LIMITS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">스페인·포르투갈·영국·프랑스·네덜란드 제국은 법과 상품, 시기, 현지 정치가 서로 달랐다. 인도양 노예 무역이나 아시아의 강제 재배, 아프리카의 조세 노동도 대서양 플랜테이션과 같은 도식 하나로는 설명되지 않는다.</p>
          <p className="leading-8">6절의 '노예제'가 다른 강제 노동과 어떻게 다른지는 법령 원문에서 드러난다. 영국 1833년 노예제폐지법 전문은 식민지에서 '노예로 붙들린' 사람들을 해방하되, '그동안 그 노예의 노무를 받을 자격이 있던 사람들'에게 '그 노무에 대한 권리를 빼앗겨 입을 손실'을 보상한다고 적는다.</p>
          <p className="leading-8">같은 법은 24조에서 그 재원으로 2천만 파운드를 정한다. 사람에 대한 권리가 보상받는 재산이었다는 뜻이다(legislation.gov.uk 제정본, 확인일 2026-10-10).</p>
          <p className="leading-8">영국령 인도의 1883년 이민법(Act XXI of 1883)은 결이 다르다. 여기서 '이민'은 '인도 밖 어느 나라에서 고용되어 노동하기로 하는 계약 아래' 배로 떠나는 것을 말한다. 36조는 모든 이민 계약서 뒷면에 '노무의 성격·기간·조건과 보수'를 적게 했고, 규칙에 딸린 계약 서식에는 '복무 기간'과 '귀환 여비에 관한 조건' 칸이 있다(1898년 캘커타 정부인쇄소 판, 확인일 2026-10-10).</p>
          <p className="leading-8">기간 계약 노동(indenture, 인덴처)은 사람을 소유하는 제도가 아니라 기간과 귀환 조항을 둔 계약이었다. 다만 그 조건을 누가 정했고 기간 중에 벗어나면 어떻게 다뤘는지는 이 글에서 원문으로 확인하지 않았다.</p>
        </div>
        <AbolitionTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">장부 밖으로 밀려난 청구권이 폐지 뒤에 어떻게 처리됐는지는 아이티가 분명하게 보여 준다. 노예 반란 끝에 독립한 아이티에 프랑스 국왕 샤를 10세는 1825년 칙령으로 독립을 인정하는 대가 1억 5천만 프랑을 요구했고, 남은 액수는 1838년 개정으로 6천만 프랑이 됐다.</p>
          <p className="leading-8">배상금에다 그것을 갚으려고 빌린 차입금과 이자까지 합친 1억 1,200만 프랑을 갚는 데는 1838년 개정 뒤로도 50년이 더 걸렸다.</p>
          <p className="leading-8">뉴욕타임스가 2022년 공개한 상환 자료 정리(nytimes/haiti-debt)에 따르면 배상금은 1878년에 마지막으로 냈고 차입금 상환은 1887년(남은 소액 이자·연체료는 이듬해)에 끝나, 둘을 합친 "이중 부채"를 다 갚은 것은 1888년이다.</p>
          <p className="leading-8">돈은 노예로 일한 사람이 아니라 옛 소유주 쪽으로 갔다. 어떤 청구권을 인정하지 않느냐에 따라 소유주의 잔여가 커진다는 이 글의 주장이 폐지 뒤에도 이어진 실례다.</p>
          <p className="leading-8">영국도 소유주에게 돈을 줬다. 영국 국립기록원 안내에 따르면 노예무역 폐지법은 1807년 3월 25일 통과돼 그해 5월 1일부터 아프리카 해안의 노예 거래를 금지했다.</p>
          <p className="leading-8">노예제 자체는 1833년 노예제폐지법(Slavery Abolition Act 1833)에 따라 1834년 8월 1일 폐지됐지만, 도제(apprenticeship) 제도가 남아 많은 사람에게 강제 노동은 적어도 1838년까지 이어졌다. 국립기록원은 폐지 뒤 법률이 식민지 농장주에게 2천만 파운드를 보상금으로 줬다고 적는다(확인일 2026-10-09).</p>
          <p className="leading-8">다른 나라는 폐지 날짜를 언제로 남겼을까? 각국 법령을 보면 프랑스는 1848년 4월 27일 법령(décret)으로, 각 식민지에 공포된 지 두 달 뒤 노예제를 완전히 폐지하게 했다. 미국은 1865년 1월 31일 의회를 통과해 12월 6일 비준된 수정헌법 제13조로, 브라질은 1888년 5월 13일 법률 제3.353호로 노예제를 끝냈다. 다만 프랑스·미국·브라질이 소유주에게 보상했는지까지는 이 글에서 따로 확인하지 않은 일이다.</p>
          <p className="leading-8">노예로 만든 사람과 식민지 주민은 가만히 있는 숫자가 아니었다. 달아나고 반란을 일으키고 흥정하고 스스로 먹을 것을 길러 내고 지식을 지키며 체제를 바꿨다. 지배자가 남긴 장부의 계산을 복원하는 경제사라면, 그 장부가 지운 행위자와 권리도 다시 넣어야 한다.</p>
        </div>
        <ReviewPrompts questions={[
          "설탕 매출 100에서 소유주 잔여 45가 커진 까닭을 생산성만으로 설명할 수 없는 것은 왜일까? (답: 3·4절)",
          "항해 데이터의 기록값과 전체 무역 추정치는 왜 구분해야 할까? (답: 8절)",
          "수출이 늘었다는 주장과 생산지 주민의 생활이 나아졌다는 주장은 어떤 경로에서 갈라질까? (답: 7·9절)",
        ]} />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          시장 장부와 권리 장부를 함께 읽는 기준이 섰다. 아래 질문으로 판매액 100을 다시 읽어 보자.
        </p>
      </section>
    </div>
  );
}
