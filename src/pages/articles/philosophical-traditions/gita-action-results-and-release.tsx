import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import FourClausesViz from "./gita-action-results-and-release/viz/FourClausesViz";
import NoExitByStoppingViz from "./gita-action-results-and-release/viz/NoExitByStoppingViz";
import TwoLedgersViz from "./gita-action-results-and-release/viz/TwoLedgersViz";
import TwoPathsViz from "./gita-action-results-and-release/viz/TwoPathsViz";
import {
  GITA_CASE,
  GITA_COMPARISON,
  GITA_LIMITS,
  GITA_NAMES,
  GITA_OVERVIEW,
  GITA_PICTURE,
} from "./gita-action-results-and-release/viz/section-flows.shorts";

export default function GitaActionResultsAndReleaseArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 수확을 다 가질 수 없는 농부의 선택</h2>
        <ShortExplainer spec={GITA_OVERVIEW} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">농부는 씨앗을 고르고 물길을 손보며 제때 일할 수 있지만, 비의 양과 병충해, 이웃의 수로 관리, 시장 가격까지 혼자 정하지는 못한다. 수확을 원하지 않는다면 농사를 지을 이유가 없는데, 그렇다고 수확 전부를 자기 의지의 산물로 볼 수도 없다.</p>
          <p className="text-lg leading-8">『바가바드 기타』는 전쟁을 앞두고 싸우기를 거부하는 아르주나가 크리슈나와 나누는 대화다. 행위의 결과를 소유하려는 집착은 줄이되 행위 자체는 왜 버리지 말아야 할까? 자기 처지의 의무와 해탈의 길은 어떻게 함께 생각할 수 있을까?</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          결과를 신경 쓰지 말라는 표어에서 출발하지 않고, 해야 할 일과 통제할 수 없는 결과가 함께 있는 밭에서 출발했다.
        </p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 의무·행위·결과·집착, 네 흐름</h2>
        <TwoPathsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">사람은 관계와 삶의 단계 속에서 해야 한다고 여기는 일을 만난다. 행동하면 바깥에 결과가 생기고, 그 결과를 반드시 내 뜻대로 만들어 내 몫으로 가져야 한다는 기대도 함께 생기는데, 기대가 무너지면 행동을 포기하거나 다른 사람을 수단으로 다루기 쉽다.</p>
          <p className="leading-8">카르마 요가는 필요한 행위를 하면서도 결과를 자아의 보상으로 붙잡지 않는 훈련이다. 결과를 예측하고 준비하는 일은 계속하되, 성공을 온전히 내 공로로 소유하거나 실패를 곧 나의 전부로 만드는 태도는 내려놓는다.</p>
        </div>
        <FlowRail title="행위와 결과의 소유를 나누는 세 흐름" steps={[
          { actor: "행위자", movement: "자기 처지에서 해야 할 일을 판단하고 준비한다.", receives: "행동할 이유와 책임" },
          { actor: "여러 조건", movement: "내 노력이 날씨·타인·환경과 만나 결과를 만든다.", receives: "완전히 소유할 수 없는 결과" },
          { actor: "카르마 요가", movement: "행위는 계속하되 열매를 자아의 보상으로 붙잡지 않는다.", receives: "집착을 줄인 지속적 행위" },
        ]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          농부가 할 수 있는 일과 혼자 정할 수 없는 조건을 갈라 놓고, 행위가 결과와 마음에 남기는 두 경로를 따라갔다.
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 수확 100에서 내가 조절하는 몫은 얼마일까</h2>
        <ShortExplainer spec={GITA_CASE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">설명을 위해 수확 결과를 만드는 조건 100을 밭 준비 35, 파종·물 관리 같은 지금의 행위 25, 날씨·토양 20, 다른 사람과 시장의 조건 20으로 나눠 보자. 앞의 60은 농부가 크게 바꿀 수 있지만 뒤의 40은 영향만 줄 뿐 혼자 결정하지 못한다.</p>
          <p className="leading-8">이 숫자는 농업 연구의 측정값도, 각 조건의 실제 비율도 아니다. 결과가 여러 조건이 만나 생긴다는 점을 보려는 사고 도구일 뿐이다. 농부는 60을 제대로 해내고 40에 대비하지만, 수확 100 전체를 자기 통제나 도덕적 자격의 증거로 소유하지 않는다.</p>
        </div>
        <NumericPath title="수확을 만드는 조건 100" steps={[
          { label: "밭 준비", value: "35", detail: "씨앗·도구·물길" },
          { label: "현재 행위", value: "25", detail: "파종·관리·대응" },
          { label: "날씨와 토양", value: "20", detail: "혼자 정할 수 없는 자연 조건" },
          { label: "타인과 시장", value: "20", detail: "공동 수로·가격·유통" },
        ]} />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          행위와 결과 집착을 말로만 가르지 않으려고 수확을 만드는 조건 100을 임시 장부에 적었다.
        </p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 결과를 놓는 것과 무시하는 것</h2>
        <ShortExplainer spec={GITA_PICTURE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">첫 농부는 결과에 집착하지 않는다며 물길도 확인하지 않는다. 둘째 농부는 날씨 자료를 보고 물길을 손보며 이웃과 사용 시간을 맞추지만, 폭우로 실패해도 모든 것을 자기 존재의 실패로 묶지는 않는다. 둘째 쪽이 결과를 더 진지하게 다루면서 덜 매일 수 있는 셈이다.</p>
          <p className="leading-8">그러니 무집착은 목적·결과·피해를 보지 않는 무관심이 아니다. 결과를 얻으려고 수단을 가리지 않거나, 아직 오지 않은 보상 때문에 지금의 올바른 행위를 망치는 연결을 끊는 태도에 가깝다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          통제 범위를 60과 40으로 나눈 뒤, 무집착이라는 같은 말 아래 숨을 수 있는 두 행동을 갈랐다.
        </p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 업의 사슬 앞에서 포기 말고 다른 길</h2>
        <NoExitByStoppingViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">살아 있는 동안 먹고 돌보고 말하고 선택하는 일을 완전히 멈출 수는 없다. 행동을 피하려는 선택도 가족·공동체와 자기 마음에 결과를 남긴다.</p>
          <p className="leading-8">제목의 업(카르마)의 사슬은 이렇게 행위가 결과를 남기고 그 결과가 다시 행위를 부르는 이어짐을 가리킨다. 그래서 『기타』는 행위와 무행동을 단순히 선과 악으로 나누지 않는다.</p>
          <p className="leading-8">문제는 행위 그 자체만이 아니라, 그 행위를 내가 보상받아야 할 성취로 붙잡는 동기와 동일시에 있다. 맡은 일을 공동 질서와 더 큰 목적에 바치며 수행하면 결과를 독점하려는 집착을 줄이면서도 책임 있는 행동을 계속할 수 있다는 길을 제시한다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          무관심과 무집착을 가른 다음, 아무것도 하지 않는 선택만으로는 행위의 문제를 벗어나기 어려운 까닭을 살폈다.
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 다르마·카르마 요가·결과 집착이라는 이름</h2>
        <ShortExplainer spec={GITA_NAMES} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">다르마는 개인의 기분과 별개로 질서·관계·처지에서 요구되는 올바른 행위와 의무를 폭넓게 가리키는 말이다. 카르마 요가는 행위의 결과를 자기 보상으로 붙잡지 않고 행위를 수행하는 길이며, 결과 집착은 특정 성과를 반드시 내 뜻과 소유로 만들어야 한다는 매임이다.</p>
          <p className="leading-8">다르마는 오늘의 직무 기술서와 정확히 같지 않고, 카르마도 흔히 말하는 운명과 같지 않다. 세 개념의 뜻은 인도 사상 안에서도 문헌과 학파에 따라 달라지므로, 여기서는 『기타』 2·3장의 행위 문제를 읽는 최소 구분으로만 쓴다.</p>
          <p className="leading-8">제목의 해탈(mokṣa)은 행위와 그 결과가 다시 행위를 낳는 되풀이(윤회)에서 풀려나는 궁극 목표를 가리킨다.</p>
        </div>
        <TermBreakdown title="『기타』의 행위 문제를 읽는 세 개념" items={[
          { term: "다르마", description: "질서·관계·삶의 처지에서 요구되는 올바른 행위와 의무를 폭넓게 가리키는 말이다.", example: "농부가 밭과 공동 수로를 돌보고 약속한 몫을 지킨다.", boundary: "현재 조직의 직무나 태어난 신분에 무조건 복종하라는 말로 고정할 수 없다." },
          { term: "카르마 요가", description: "행위의 열매를 자기 보상으로 붙잡지 않으면서 필요한 행위를 수행하는 길이다.", example: "통제할 수 있는 60을 돌보고 나머지 40이 불확실해도 책임 있게 행동한다.", boundary: "결과를 예측·평가하거나 잘못된 행동을 고치지 않아도 된다는 뜻이 아니다." },
          { term: "결과 집착", description: "특정 결과를 반드시 내 뜻대로 만들고 내 공로·보상으로 소유해야 한다는 매임이다.", example: "흉작을 자기 존재의 완전한 실패로 여기거나 수확을 위해 이웃의 물을 빼앗는다.", boundary: "목표를 세우고 성과를 확인하는 모든 활동을 집착이라고 부르지는 않는다." },
        ]} />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          행위를 피하지 않으면서 집착을 줄이는 문제를 본 다음, 서로 다른 세 말을 수확 장부에 붙였다.
        </p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 조건은 100으로 나누고 태도는 따로 본다</h2>
        <TwoLedgersViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">농부가 밭 준비 35와 현재 행위 25를 성실히 해내면 기대 수확은 달라질 수 있다. 날씨·토양 20과 타인·시장 20은 자기 뜻대로 만들 수 없다는 점까지 인정하면, 불확실하다는 이유로 행동을 미루거나 실패를 숨길 까닭이 줄어든다.</p>
          <p className="leading-8">태도는 결과와 따로 붙는 장식이 아니어서, 성과 독점에 매이면 과도한 농약이나 수로 독점, 기록 조작을 택할 수 있다. 행위를 더 큰 질서에 놓으면 수단과 다른 사람에게 생기는 비용도 판단에 들어온다. 다만 이런 효과는 자동으로 보장되지 않으니 행동과 피해를 따로 확인해야 한다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          용어를 붙인 뒤 농부가 실제로 무엇을 바꾸는지 다시 따라가며 바깥 결과와 안쪽 집착, 두 장부를 함께 봤다.
        </p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 『바가바드 기타』 2.47, 행위와 결과를 함께 읽기</h2>
        <FourClausesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">2.47은 권한(adhikāra)은 행위에만 있고 행위의 열매(phala)에는 결코 없다고 말한다. 이어서 열매를 행위의 동기(hetu)로 삼지 말고 무행동(akarman)에 대한 집착(saṅga)도 두지 말라고 한다. 네 부분을 함께 읽어야 결과를 포기하라는 말이 행동 포기로 뒤집히지 않는다.</p>
          <p className="leading-8">이 구절을 농부에게 대입하면, 준비와 파종은 해야 하지만 수확 전체를 소유 가능한 보상으로 보지는 않는다는 뜻이 된다. ‘권한’, ‘열매’, ‘동기’의 설명은 번역과 주석 전통에 따라 달라지므로 한국어 문장 하나만으로 교리를 확정하지 않는다.</p>
        </div>
        <SourceApplication
          source="Gita Supersite · Bhagavad Gita 2.47 (Sivananda 영어 단어 풀이)"
          excerpt="मा not, फलेषु in the fruits, कदाचन at any time, मा not, कर्मफलहेतुः भूः let not the fruits of action be thy motive"
          application="행위·열매·동기·무행동에 관한 네 지시를 수확 조건 100의 사례에 함께 대어 읽게 된다."
        />
        <CitationBlock source="Bhagavad Gita 2.47, Gita Supersite, IIT Kanpur" citeKey={1} href="https://www.gitasupersite.in/read/srimad/2/47">산스크리트 원문과 여러 번역·주석을 나란히 확인할 수 있는 IIT Kanpur의 문헌 프로젝트다. 영어는 Sivananda 주석의 낱말 풀이로 나온다. 옛 /dv/bhagavadgita/2.47 경로는 구절 없이 빈 화면이라 /read/srimad/2/47로 바꿨다(2026-10-09 확인).</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          바깥 결과와 태도가 서로 영향을 주는 경로를 본 뒤, 널리 인용되는 구절이 실제로 무엇을 함께 말하는지 확인했다.
        </p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 3.19가 다시 말하는, 집착 없는 행위</h2>
        <ShortExplainer spec={GITA_COMPARISON} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">3.19는 집착 없이 해야 할 행위를 계속 수행하라고 하면서, 그렇게 행하는 사람은 지고(至高, param)에 이른다고 덧붙인다. 주석 전통은 이 지고를 해탈로 읽는다. 전쟁 직전 한 번의 결단만이 아니라 반복되는 행위의 태도를 문제 삼는 대목이다.</p>
          <p className="leading-8">그렇다고 아르주나의 전쟁과 계층적 의무라는 서사 맥락이 사라지지는 않는다. 후대 주석가들은 지식·헌신·행위의 관계와 해탈에 이르는 길을 서로 다르게 설명했으므로, 2.47과 3.19를 현대인의 생산성 문구 하나로 합치면 이 논쟁을 잃는다.</p>
        </div>
        <SourceApplication
          source="Gita Supersite · Bhagavad Gita 3.19 (산스크리트 원문)"
          excerpt="तस्मादसक्तः सततं कार्यं कर्म समाचर"
          application="집착을 줄이는 일이 무행동이 아니라, 해야 할 행위(kāryaṁ karma)를 집착 없이(asaktaḥ) 늘(satatam) 반복해 수행하는 길이라는 점이 드러난다."
        />
        <CitationBlock source="Bhagavad Gita 3.19, Gita Supersite, IIT Kanpur" citeKey={2} href="https://www.gitasupersite.in/read/srimad/3/19">3장의 행위 요가 문맥과 여러 전통의 주석을 함께 비교할 수 있는 원문 페이지다. 옛 /dv/bhagavadgita/3.19 경로는 구절 없이 빈 화면이라 /read/srimad/3/19로 바꿨다(2026-10-09 확인).</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          2.47의 네 부분을 함께 읽은 다음, 그 원리가 3장에서 일상적·사회적 행위로 어떻게 이어지는지 봤다.
        </p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 책임 회피와 무조건 복종에는 쓸 수 없는 말</h2>
        <ShortExplainer spec={GITA_LIMITS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">피해를 예상할 수 있는데도 결과는 내 몫이 아니라며 외면하면, 그것은 무집착이 아니라 책임 회피다. 무엇이 다르마인지 누가 정하는지, 역할 자체가 부당하지는 않은지, 행위가 다른 사람에게 어떤 피해를 주는지는 계속 따져야 한다.</p>
          <p className="leading-8">『기타』는 힌두 전통 안에서도 베단타·박티와 정치적 해석을 거치며 다르게 읽혔다. 그러니 여기서 설명한 것은 행위에 참여하면서 결과를 소유하려는 집착을 어떻게 줄일지라는 한 문제일 뿐, 모든 인도 철학이나 힌두교의 대표 답을 세우지는 않는다.</p>
        </div>
        <ReviewPrompts questions={[
          "수확 조건 100에서 농부가 크게 바꿀 수 있는 60과 혼자 정할 수 없는 40은 각각 무엇일까? (답: 3절)",
          "결과를 놓는 태도와 결과를 무시하는 태도는 실제 행동에서 어떻게 다를까? (답: 4·7절)",
          "2.47을 무행동의 권고로 읽으면 어떤 문장이 빠지며, 3.19는 무엇을 보완할까? (답: 8·9절)",
        ]} />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          행위와 무행동, 주석의 차이를 확인한 끝에 이 가르침으로 정당화할 수 없는 것을 분명히 했다.
        </p>
      </section>
    </div>
  );
}
