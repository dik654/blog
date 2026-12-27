import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import LedgerTraceViz from "./agrarian-surplus-and-state/viz/LedgerTraceViz";
import RationUnitsViz from "./agrarian-surplus-and-state/viz/RationUnitsViz";
import TabletFacesViz from "./agrarian-surplus-and-state/viz/TabletFacesViz";
import { LIMITS_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC, SOURCE_SPEC } from "./agrarian-surplus-and-state/viz/sections.shorts";
import ThreeCountsViz from "./agrarian-surplus-and-state/viz/ThreeCountsViz";

export default function AgrarianSurplusAndStateArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 남은 곡물보다 누가 세고 나누는가</h2>
        <ShortExplainer spec={OVERVIEW_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">수확이 끝나고 곡물이 남았다고 국가가 곧바로 생기지는 않는다. 남은 곡물은 한곳에 모을 수 있어야 하고 썩기 전에 갈무리해야 한다. 누가 얼마를 냈고 누가 받을지 적어 두는 일도, 그 기록을 따르게 할 권한도 있어야 한다.</p>
          <p className="leading-8">출발점은 기원전 3100~2900년 무렵 남부 메소포타미아의 곡물 장부다. 다만 점토판 한 점에서 국가 전체를 복원하지는 않는다. 1200자루라는 가정 사례로 물건과 장부와 권력이 만나는 조건을 먼저 본 뒤, 원 사료가 실제로 허용하는 주장까지 돌아온다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          잉여의 양만 셀 것이 아니라 저장·기록·배분 권한까지 함께 봐야 한다는 질문이 섰다. 다음은 전체 고리다.
        </p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 수확·저장·기록·배분은 한 고리다</h2>
        <FlowRail title="곡물이 장부와 권한을 거쳐 다시 나가는 길" steps={[
          { actor: "생산한 가구", movement: "수확 일부를 정한 단위로 낸다.", receives: "미래 배분에 대한 기대" },
          { actor: "창고와 기록자", movement: "종류·양·들어온 곳·나갈 곳을 맞춘다.", receives: "재고와 장부" },
          { actor: "배분 조직", movement: "종자·급여·비상 몫과 받을 사람을 정한다.", receives: "사람과 자원을 움직일 권한" },
        ]} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">여러 가구가 밭에서 난 곡물 일부를 내면, 창고 관리자는 종류와 양을 확인해 보관한다. 기록하는 사람은 들어온 양과 나간 양을 표시에 이어 두고, 배분 권한을 가진 조직이 종자와 일하는 사람의 몫, 비상식량, 제의나 교역에 쓸 몫을 정한다.</p>
          <p className="leading-8">고리에서 하나가 빠지면 나머지도 흔들린다. 저장할 수 없으면 긴 시간에 걸친 약속을 만들기 어렵고, 재는 단위가 다르면 장부의 합계를 믿기 어렵다. 기록이 있어도 누가 그것을 고치고 집행하는지 모르면 청구권은 안정되지 않는다.</p>
        </div>
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          곡물이 창고로 들어와 권리와 의무가 되어 나가는 큰 흐름은 여기까지다. 이제 작은 마을 장부에 숫자를 붙여 본다.
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 1200자루를 모아 다음 해까지 나눠 보기</h2>
        <NumericPath title="1200자루를 약속별로 나눈 가정 장부" steps={[
          { label: "들어온 곡물", value: "1200", detail: "100가구 × 12자루" },
          { label: "배정", value: "1150", detail: "종자 100 + 비상 50 + 지급 1000" },
          { label: "장부 잔량", value: "50", detail: "실물 30이면 차이 20" },
        ]} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">100가구가 곡물을 12자루씩 공동 창고에 냈다고 가정하면 1200자루가 들어온다. 다음 철의 종자로 100자루, 가뭄에 대비해 50자루, 건축·운송·경비에 나선 사람의 식량으로 1000자루를 배정하고 나면 장부에 남는 양은 50자루다.</p>
          <p className="leading-8">그런데 창고를 직접 세었더니 1180자루뿐이라면 20자루가 비는 셈이다. 썩었는지, 재는 단위가 달랐는지, 기록을 잘못 썼는지, 누가 가져갔는지는 알 수 없다. 장부는 차이를 드러낼 뿐 원인까지 말해 주지 않는다.</p>
        </div>
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          1200자루의 물리 재고와 각 사람의 몫은 정해 두었으니, 창고와 장부를 서로 다른 대상으로 놓아 볼 차례다.
        </p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 창고 안의 양, 장부 위의 청구권</h2>
        <ThreeCountsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">창고의 1180자루는 물리적인 재고이고, 장부의 1200자루는 지난 거래를 적은 숫자다. 종자 100자루, 비상 50자루, 노동 대가 1000자루를 받을 권리는 앞으로의 배분에 대한 사회적 약속이다.</p>
          <p className="leading-8">약속의 합계 1150에 아직 배정하지 않은 장부 잔량 50을 더해야 장부의 1200과 맞는다. 세 층은 서로 맞아떨어져야 하지만 같은 종류의 대상은 아니다.</p>
          <p className="leading-8">누가 장부를 읽을 수 있고 누가 새 항목을 적는지, 차이가 생기면 누구의 몫부터 줄이는지도 권력의 문제다. 곡물이 남았다는 자연 조건만으로는 이런 결정 규칙이 나오지 않는다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          실물 재고, 기록된 몫, 그것을 바꿀 권한이 세 층으로 갈렸다. 규모가 커지면 왜 장치가 필요해질까?
        </p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 기억만으로는 왜 버티지 못할까</h2>
        <ShortExplainer spec={NEED_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">열 가구가 오늘 모은 것을 저녁에 나눈다면 서로의 기억으로 충분하다. 100가구가 수확기에 낸 곡물을 몇 달 뒤 여러 직무에 지급할 때는 낸 사람과 받는 사람이 다를뿐더러 시점까지 벌어지는 셈이다. 맡은 사람이 바뀌어도 약속을 이어 줄 표시가 필요해진다.</p>
          <p className="leading-8">기록은 거래 비용을 줄이면서 감시 범위도 넓힌다. 누가 미납했는지, 어떤 노동에 얼마를 줄지, 창고의 차이를 누구 책임으로 돌릴지 견줄 수 있게 되기 때문이다. 편리한 계산 장치가 통제 장치로도 쓰이는 지점이 여기다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          기록이 필요해지는 규모와 시간 조건이 확인됐으므로, 경제사에서 쓸 네 이름을 붙일 수 있다.
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 잉여·공납·회계·배분 권한</h2>
        <ShortExplainer spec={NAMES_SPEC} />
        <TermBreakdown title="곡물 장부를 읽는 네 이름" items={[
          { term: "잉여", description: "현재 소비와 다음 생산에 필요한 몫을 빼고 다른 목적에 돌릴 수 있는 생산물이다.", example: "가정한 배정 뒤 남는 50자루가 이것이다.", boundary: "무엇을 필요량으로 볼지에 따라 크기가 달라진다." },
          { term: "공납", description: "가구나 지역이 지배 조직·사원·궁정 등에 정기적으로 내는 생산물이나 노동을 가리킨다.", example: "100가구가 각각 12자루를 내는 규칙이 보기다.", boundary: "자발적 공동 적립과 강제로 걷는 몫을 같은 말로 뭉개지 않는다." },
          { term: "회계", description: "들어오고 나간 물건과 채권·의무를 일정한 분류와 수로 적는 절차다.", example: "1200에서 1150을 빼면 장부 잔량 50이 나온다.", boundary: "장부가 실제 물건과 맞는지는 실사로 확인해야 한다." },
          { term: "배분 권한", description: "누가 어떤 기준으로 저장물을 받을지 정하고 그 결정을 집행하는 힘이다.", example: "종자 100과 노동 대가 1000의 우선순위를 여기서 정한다.", boundary: "효율적인 배분인지와 정당한 배분인지는 따로 판단한다." },
        ]} />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          남은 생산물, 강제될 수 있는 이전, 장부, 최종 결정 권한은 서로 다른 것이다. 이 구분을 들고 1200자루가 권리와 의무로 바뀌는 길을 따라간다.
        </p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 같은 1200자루가 권리와 의무로 바뀌는 길</h2>
        <LedgerTraceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">수확일에는 각 가구의 12자루를 같은 용기로 재고, 기록자가 가구별 납부를 창고 총량 1200에 이어 적는다. 배분이 결정되면 종자 100, 비상 50, 지급 1000이라는 항목이 생긴다. 이 숫자가 있어야 몇 달 뒤의 관리자도 약속을 이어받는다.</p>
          <p className="leading-8">실사에서 1180이 나오면 남은 곡물은 장부 잔량 50이 아니라 실물 잔량 30이다. 20이 왜 비는지 따질 때는 보관 손실, 측정 오차, 기록 오류, 승인되지 않은 반출을 서로 다른 원인으로 갈라야 한다. 원인마다 고칠 장치도 다르기 때문이다.</p>
          <p className="leading-8">이 절차가 되풀이되면 곡물을 낼 사람과 받을 사람, 재는 단위, 책임자의 역할이 표준으로 굳을 수 있다. 하지만 그 표준이 언제 강제력 있는 국가 제도가 되는지는 군사·종교·토지·친족 관계와 다른 사료를 함께 봐야 안다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          한 번의 수확이 측정·기록·배분·감사로 이어지는 경로를 끝까지 돌려 봤다. 실제 점토판은 어디까지 허용할까?
        </p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 기원전 3100~2900년 무렵의 곡물 장부 읽기</h2>
        <ShortExplainer spec={SOURCE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">메트로폴리탄 미술관이 소장한 젬데트 나스르기 점토판에는 원형의 수 표시와 곡물 그림 문자가 있다. 미술관은 보리와 에머밀의 인도와 배분을 기록했을 가능성이 높다고 설명하면서도, 초기 문서에는 동사가 없어 확실하게 해석하기 어렵다고 밝힌다.</p>
          <p className="leading-8">그러니 이 유물은 초기 문자가 경제 정보를 담아 두는 데 쓰였다는 강한 증거이지만, 100가구가 12자루씩 냈다거나 어떤 왕이 세금을 걷었다는 증거는 아니다. 앞의 1200자루 사례도 유물을 번역한 것이 아니라 장부가 맡는 기능을 보이려고 세운 가정이다.</p>
        </div>
        <SourceApplication source="The Met · proto-cuneiform grain account" excerpt="deliveries and distributions of grain" application="들어온 곡물과 나간 곡물을 가르는 장부라고 해석할 수는 있어도, 동사가 없으니 정확한 거래와 행위자는 확정할 수 없다." />
        <CitationBlock source="The Metropolitan Museum of Art, accession 1988.433.2" citeKey={1} href="https://www.metmuseum.org/art/collection/search/327384">기원전 3100~2900년 무렵으로 분류된 행정 장부의 사진, 재료, 수 표시와 해석 경계를 확인했다. 접근번호는 Met Collection API(objectID 327384)의 accessionNumber로 대조했다(확인일 2026-10-09).</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          실제 유물에서 곡물·수 표시는 확인되지만 동사와 제도 전체는 읽히지 않는다는 선을 그었다. 여러 장부의 형식과 대조해 보면 더 분명해진다.
        </p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 장부만으로 국가가 증명될까</h2>
        <TabletFacesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">Salvatore F. Monaco는 Cuneiform Digital Library Journal 논문에서 여러 원시 설형문자 장부를 분석했는데, 앞면에 거래별 곡물 양을 적고 뒷면에 합계를 두는 관행이 거기서 드러난다. 같은 논문은 에머밀 배급 장부(MSVO 3, 75)도 다룬다.</p>
          <p className="leading-8">그 뒷면 한 칸은 1과 2/5 '바리그'(곡물 부피 단위)를 기준값으로 준다. 저자는 이 기준값으로 가중평균을 내면 장부의 다른 값들이 설명된다고 보고, 이 칸을 장부를 푸는 열쇠라고 부른다.</p>
          <p className="leading-8">다만 같은 방식을 쓴 장부가 달리 확인되지 않아, 이 점토판은 정규 행정 문서가 아니라 비정규 서기 연습으로 분류된다.</p>
          <p className="leading-8">이 자료들은 측정 단위와 합계, 항목 분류, 기록자의 훈련이 있었다는 증거다. 하지만 기록한 조직이 마을 공동체인지 사원인지 궁정인지, 얼마나 강제할 수 있었는지는 출토 맥락과 건축·인장·묘지·토지 자료를 함께 봐야 한다.</p>
          <p className="leading-8">출처를 알 수 없는 점토판은 견주어 볼 가치가 있어도 공간과 조직을 복원하는 힘은 약하다.</p>
          <p className="leading-8">장부의 종류와 배급 단위는 더 넓은 자료에서 확인된다. 원시 설형문자를 오래 편집한 로버트 잉글런드(Robert K. Englund)는 우루크의 초기 문서고가 무엇보다 행정 문서로 이루어져 있다고 본다.</p>
          <p className="leading-8">그의 구분에서 한 변 8cm 안팎의 작은 점토판은 영수증·청구·단순 이전 같은 1차 문서이고, 두세 배 크고 칸이 복잡한 점토판은 많은 항목을 모은 2차 문서다.</p>
          <p className="leading-8">그는 수 기호 N1이 고대기 노동자 한 사람의 한 달 배급을 나타낸다고 보고, 성별과 나이로 나눈 노동자 집단을 적은 장부가 50건 안팎 확인된다고 쓴다(Englund, 'Accounting in Proto-Cuneiform', The Oxford Handbook of Cuneiform Culture, 2011, CDLI 공개 PDF, 확인일 2026-10-10).</p>
          <p className="leading-8">N1이 왜 한 달 배급일까? 이야기는 그릇 하나에서 시작한다. 우루크기 유적에서 흔히 나오는 비스듬한 테두리 그릇(beveled-rim bowl)은 평균 약 0.8리터를 담는다.</p>
          <p className="leading-8">잉글런드는 1998년의 긴 장에서 이 그릇이 그림 문자 GAR(뒤의 수메르어 ninda)의 모델이며, 대체로 노동자 한 사람의 하루 곡물 배급을 나타냈다고 본다.</p>
        </div>
        <RationUnitsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">근거는 점토판 MSVO 4, 27이다. 24개월 동안의 GAR 배급을 적은 곡물 양을 24개월 × 30일 = 720일로 나누면 하루에 N1의 1/30이 나온다. 그래서 GAR 곡물 하나는 하루, ‘1N1 GAR 곡물’은 한 달이다.</p>
          <p className="leading-8">(계산) 0.8리터 × 30일이면 한 달 배급은 약 24리터다. 다만 그릇 크기가 0.5~1리터로 흩어져 있어 대략치로만 읽는다.</p>
          <p className="leading-8">성별과 나이로 나눈 장부도 같은 장에 실제 예가 있다. 점토판 W 23999,1은 사람 8명을 여자 쪽 5명(여성 4, 소녀 1)과 남자 쪽 3명(남성 1, 소년 2)으로 나눠 세고 이름을 적는다.</p>
          <p className="leading-8">잉글런드는 이 형식이 가축 장부와 같아서, 인구조사라기보다 관리받는 사람 집단, 어쩌면 노예의 장부에 가깝다고 읽는다.</p>
        </div>
        <SourceApplication source="CDLI · Unusual Accounting Practices" excerpt="listing ... a number of transactions" application="이 논문이 설명하듯 장부는 앞면에 거래를 하나씩 적고 합계를 따로 두었다. 가구별 12자루와 배분 항목까지 적은 장부라면 차이 20의 출처를 좁히기 쉽다는 것은 이 글의 추론이다." />
        <CitationBlock source="Robert K. Englund, Texts from the Late Uruk Period, in J. Bauer, R.K. Englund, M. Krebernik, Mesopotamien: Späturuk-Zeit und Frühdynastische Zeit (OBO 160/1, 1998)" citeKey={3} href="https://doi.org/10.5167/uzh-151545">126쪽: the beveled-rim bowl “served as the model for the pictogram GAR (later Sumerian ninda) and represented in general a worker&apos;s grain ration for one day.” 181쪽: MSVO 4, 27을 근거로 “‘GAR grain’ equals one day, and that ‘1N<sub>1</sub> GAR grain’ equals one month.” 176쪽: W 23999,1의 “a group of five females consists of four women and one girl, a group of three males of one man and 2 boys.” 취리히대 ZORA 공개 PDF의 쪽 이미지로 대조(확인일 2026-10-14).</CitationBlock>
        <CitationBlock source="Salvatore F. Monaco, Cuneiform Digital Library Journal 2005:1" citeKey={2} href="https://cdli.earth/articles/cdlj/2005-1">원시 설형문자의 곡물 거래·수 체계·합계 관행과 출처 불명 자료의 한계를 함께 확인했다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          여러 점토판의 계산 형식은 행정 능력을 보여 주지만, 권력의 정당성과 범위에는 별도 증거가 있어야 한다. 남은 일은 단선적인 인과를 걷어 내는 것이다.
        </p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 잉여가 곧 국가를 만든다는 한 줄 인과는 피한다</h2>
        <ShortExplainer spec={LIMITS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">잉여가 있으면 전문 노동과 장기 사업을 먹여 살릴 여지가 생긴다. 한편 옮기기 어렵고 세기 쉬운 곡물은 걷어서 쌓아 두기 좋은 대상이 될 수 있다. 그렇다고 농업 잉여가 있는 모든 사회가 같은 국가를 만든 것은 아니며, 이동식 재산·목축·교역을 중심으로 다른 조직을 만든 곳도 있다.</p>
          <p className="leading-8">시간 순서가 인과를 저절로 증명하지는 않는다. 농업, 도시화, 문자, 관료 조직이 가까운 시기에 함께 커졌더라도, 어느 하나가 혼자 나머지를 만들었다고 결론 내리려면 비교 사례와 더 촘촘한 연대가 필요하다.</p>
          <p className="leading-8">여기서 확정할 수 있는 것은 물건을 오래 모아 나누는 문제에는 측정·기록·권한이 함께 필요하다는 구조다.</p>
        </div>
        <ReviewPrompts questions={[
          "장부상 50자루인데 실물은 30자루일 때 장부만으로 확정할 수 없는 원인은 무엇일까? (답: 7절)",
          "메트 점토판에서 확인할 수 있는 것과 확인할 수 없는 제도는 각각 무엇일까? (답: 8절)",
          "곡물 잉여가 국가의 충분조건이라고 말할 수 없는 까닭은 무엇일까? (답: 10절)",
        ]} />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          잉여·저장·기록·권력의 관계를 필요조건이나 충분조건으로 오해하지 않을 경계까지 왔다. 아래 질문으로 같은 장부를 다시 읽어 보자.
        </p>
      </section>
    </div>
  );
}
