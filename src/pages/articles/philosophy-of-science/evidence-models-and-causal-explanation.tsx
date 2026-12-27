import LessonSection from "@/components/articles/lesson-section";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import DrainageEstimateViz from "./evidence-models-and-causal-explanation/viz/DrainageEstimateViz";
import FlagpoleAsymmetryViz from "./evidence-models-and-causal-explanation/viz/FlagpoleAsymmetryViz";
import HundredDaysViz from "./evidence-models-and-causal-explanation/viz/HundredDaysViz";
import TwoModelsViz from "./evidence-models-and-causal-explanation/viz/TwoModelsViz";
import {
  ACT_SPEC,
  COMPARE_SPEC,
  LIMITS_SPEC,
  NAMES_SPEC,
  NEED_SPEC,
  OPENING_SPEC,
} from "./evidence-models-and-causal-explanation/viz/sections.shorts";

export default function EvidenceModelsAndCausalExplanationArticle() {
  return (
    <div className="space-y-16">
      <LessonSection id="overview" level="S" title="1. 많이 맞히면 원인을 안 것일까" bridge="예측이 맞는 것과 원인을 설명하는 것은 다른 일이다. 그 사이를 잇는 길을 관측에서 개입까지 따라가 보자.">
        <ShortExplainer spec={OPENING_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">비 오는 날에는 우산 판매와 교통사고가 함께 늘 수 있다. 우산 판매량만 보고도 사고가 많은 날을 맞힐 수 있지만, 그렇다고 우산을 못 팔게 하면 사고가 줄어드는 것은 아니다. 함께 움직인다는 기록과 무엇을 바꾸면 결과가 달라진다는 주장은 서로 다른 말이다.</p>
          <p className="leading-8">과학철학은 과학을 바깥에서 채점하는 말놀이가 아니라, 관측·모형·예측·원인·설명이 각각 어떤 증거를 요구하는지 묻는 일이다. 여기서는 100일의 날씨 기록을 놓고, 예측에 좋은 표지와 원인을 어떻게 가르는지 따라가 본다.</p>
        </div>
      </LessonSection>

      <LessonSection id="black-box" level="B" title="2. 관측·모형·예측·개입의 연결" bridge="기록을 모으는 데서 행동을 정하는 데까지 하는 일이 서로 다르다. 숫자를 붙이면 같은 상관에서 두 모형이 나온다.">
        <FlowRail title="기록에서 인과 설명까지" steps={[
          { actor: "관측", movement: "비·판매·사고를 같은 날짜 기준으로 적는다.", receives: "비교할 수 있는 자료" },
          { actor: "모형", movement: "함께 변하는 관계와 가능한 원인 경로를 그린다.", receives: "예측과 반례" },
          { actor: "개입", movement: "판매가 아니라 노면·속도를 바꿨을 때 사고가 달라지는지 본다.", receives: "정책에 쓸 설명" },
        ]} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">관측은 정해진 방법으로 얻은 기록이고, 모형은 그 기록에서 중요한 관계만 남긴 표현이다. 보지 않은 날의 결과를 맞히면 예측이라 부르는데, 개입은 한 값을 일부러 바꿨을 때 다른 값이 어떻게 달라지는지를 묻는다는 점에서 예측과 다르다.</p>
          <p className="leading-8">잘 맞히는 모형이 언제나 원인 모형인 것은 아니다. 사고가 날 가능성을 빨리 경보하려는 목적이라면 우산 판매량도 쓸모가 있겠지만, 사고를 줄일 정책을 고를 때는 비·시야·노면·운전 행동이 이어지는 경로를 알아야 한다.</p>
        </div>
      </LessonSection>

      <LessonSection id="case" level="0" title="3. 우산 판매와 사고, 100일의 기록" bridge="우산 판매는 훌륭한 신호이면서도 원인 후보로는 약할 수 있다. 이제 뒤에 숨은 비를 그림 밖으로 꺼내 보자.">
        <HundredDaysViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">100일 가운데 비가 온 날이 40일이라고 하자. 우산이 많이 팔린 날은 42일이고 그중 36일에 비가 왔으며, 사고가 난 25일 가운데 20일은 비 오는 날이었다. 모두 설명을 위해 가정한 숫자다.</p>
          <p className="leading-8">우산이 많이 팔린 42일 중 18일에 사고가 났는데 적게 팔린 58일에서는 7일뿐이라면, 두 기록은 강하게 함께 움직인다. 하지만 비가 우산 구매를 늘리는 동시에 노면을 미끄럽게 만들었다는 경로로도 이 상관은 설명될 수 있다.</p>
        </div>
        <NumericPath title="함께 늘어난 두 값 뒤의 비" steps={[
          { label: "관측 기간", value: "100일", detail: "비 40일" },
          { label: "우산 판매 많음", value: "42일", detail: "그중 사고 18일" },
          { label: "전체 사고", value: "25일", detail: "그중 비 오는 날 20일" },
        ]} />
      </LessonSection>

      <LessonSection id="picture" level="1" title="4. 비와 우산 판매는 왜 함께 움직일까" bridge="공통 원인과 결과를 화살표로 나눠 놓았다. 그렇다면 설명이 예측보다 더 필요해지는 때는 언제일까?">
        <TwoModelsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">첫 모형은 ‘우산 판매 → 사고’로 그리고, 둘째 모형은 ‘비 → 우산 판매’와 ‘비 → 시야·노면 → 사고’로 그린다. 둘 다 관측된 상관과 맞을 수 있다. 갈라지는 곳은 우산 판매를 줄였을 때 무엇이 일어난다고 예측하느냐다.</p>
          <p className="leading-8">비 오는 날 우산 가게를 닫아 봐야 사고 원인에는 거의 손대지 못한다. 반면 배수, 조명, 제한 속도를 바꾸는 개입은 원인 후보 경로를 직접 건드린다. 화살표의 방향은 숫자 표만 본다고 저절로 정해지지 않아서 시간 순서와 배경 지식, 실험이 필요하다.</p>
        </div>
      </LessonSection>

      <LessonSection id="need" level="2" title="5. 무엇을 바꿔야 할지 알려 주는 설명" bridge="정확한 경보와 효과 있는 개입은 목적이 다르다. 각 역할에 이름을 붙여 두자.">
        <ShortExplainer spec={NEED_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">내일의 사고 위험을 알려 주는 서비스라면 우산 판매 신호를 써도 된다. 다만 온라인 배송으로 판매 시점이 바뀌면 신호가 깨질 수 있는데, 비와 노면이라는 경로를 알고 있으면 어떤 환경 변화에서 예측이 무너질지 더 잘 내다볼 수 있다.</p>
          <p className="leading-8">설명은 사실 목록에 덧붙이는 이야기 장식이 아니다. 어떤 변화에도 관계가 남는지, 어느 값을 건드리면 결과가 달라지는지, 실패했을 때 어느 가정을 고쳐야 하는지를 보여 주는 것이 설명의 몫이다.</p>
        </div>
      </LessonSection>

      <LessonSection id="names" level="3" title="6. 증거·모형·상관·인과 설명" bridge="관측한 것과 모형이 덧붙인 것은 따로다. 같은 자료에서 우산 판매 금지와 노면 개선의 결과를 견줘 보자.">
        <ShortExplainer spec={NAMES_SPEC} />
        <TermBreakdown title="과학적 주장의 네 층" items={[
          { term: "경험적 증거", description: "관찰·측정·실험으로 얻어 주장을 지지하거나 약하게 만드는 기록이다.", example: "100일의 비·판매·사고 기록이 여기에 든다.", boundary: "자료는 수집 방법과 비교 기준을 떠나 스스로 말하지 않는다." },
          { term: "과학적 모형", description: "대상의 일부 관계를 목적에 맞게 단순화한 표현이다.", example: "비가 노면을 거쳐 사고 위험을 높인다는 화살표를 들 수 있다.", boundary: "대상과 똑같은 복사본이 아니므로 생략 범위를 밝혀야 한다." },
          { term: "상관", description: "두 값이 자료에서 함께 변하는 정도다.", example: "우산 판매가 많은 날의 사고 비율이 더 높다.", boundary: "방향과 공통 원인을 혼자 정하지 못한다." },
          { term: "인과 설명", description: "원인의 변화가 어떤 경로로 결과를 바꾸는지 보이는 설명이다.", example: "비가 시야와 마찰을 바꿔 사고 위험을 높인다.", boundary: "개입할 수 있는 원인만이 과학적 설명의 전부라는 뜻은 아니다." },
        ]} />
      </LessonSection>

      <LessonSection id="mechanism" level="4" title="7. 판매를 줄일 때와 비를 막을 때" bridge="같은 상관에서 개입마다 다른 결과가 예측된다. 그런데 법칙에 꼭 맞는 설명도 방향을 놓칠 수 있다.">
        <ShortExplainer spec={ACT_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">우산 판매가 많은 날의 사고 확률은 18/42≈43%, 적은 날은 7/58≈12%다. 경보에는 쓸모 있는 차이다. 그러나 42일의 판매를 모두 0으로 만드는 개입을 해도 비 오는 40일과 젖은 노면은 남으므로, 사고 난 25일이 같은 비율로 줄어든다고 볼 근거는 없다.</p>
        </div>
        <DrainageEstimateViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">이번에는 비 오는 날 사고가 난 20일 가운데 절반이 미끄러운 노면 경로를 거친다는 증거가 더 있다고 하자. 배수 개선이 그 경로를 절반 줄인다면 사고 난 날의 기대 감소는 약 5일인데, 이 계산은 개입이 운전량을 바꾸지 않는다는 가정도 두고 있다.</p>
          <p className="leading-8">인과 계산은 이렇게 상관표보다 많은 가정을 요구한다. 대신 어떤 조치가 왜 효과를 낼지 말해 주고, 효과가 없을 때 노면 경로·운전량·측정 오류 가운데 무엇을 다시 볼지도 알려 준다.</p>
        </div>
      </LessonSection>

      <LessonSection id="source" level="5" title="8. 법칙만으로는 설명의 방향을 고르지 못한다" bridge="참인 규칙에 현상을 넣는다고 설명이 끝나지는 않는다. 현대 논의는 개입과 모형의 목적을 함께 본다.">
        <FlagpoleAsymmetryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">20세기 과학 설명의 연역·법칙 모형은 초기 조건과 일반 법칙에서 현상을 논리적으로 이끌어 내려 했다. 깃대 높이와 태양 각도, 빛의 직진 법칙이 있으면 그림자 길이가 나온다. 그런데 같은 법칙과 그림자 길이로 깃대 높이도 이끌어 낼 수 있다.</p>
          <p className="leading-8">앞의 도출은 설명처럼 보이지만 뒤의 도출은 깃대 높이를 설명하지 못한다. 깃대가 그림자를 만드는 것이지 그림자가 깃대를 만드는 것은 아니기 때문이다. 논리적 도출만으로는 설명의 방향을 고르기 어렵다는 뜻이다.</p>
          <p className="leading-8">이 반례는 보통 실뱅 브롬버거(Sylvain Bromberger)의 것으로 불린다. 웨슬리 새먼은 「Four Decades of Scientific Explanation」(1989, Minnesota Studies in the Philosophy of Science 13권) 47쪽에서 이를 “Bromberger's flagpole example”이라는 이름으로 소개하고, 원인이 결과를 설명할 뿐 그 반대는 아니라는 진단을 붙였다. 브롬버거가 1960년대에 쓴 원 논문들(1962·1963·1966)은 이 글에서 직접 열어 보지 않았다.</p>
          <p className="leading-8">우산 사례에서도 “판매가 많으면 사고가 많다”는 규칙에 오늘 판매량을 넣으면 사고를 맞힐 수 있다. 그래도 사고가 왜 났는지를 말하려면 비와 노면의 경로가 있어야 한다. 참이고 예측력까지 있는 문장이라도 질문에 관련된 원인이 빠지면 설명은 얕아질 수 있다.</p>
        </div>
        <SourceApplication source="Stanford Encyclopedia · 20th Century Theories of Scientific Explanation" excerpt="true, accurate, supported by evidence, and so on and yet unexplanatory" application="우산 판매 규칙이 자료와 맞고 예측에 성공해도, 사고를 줄일 원인 경로를 주지 않으면 인과 설명은 아니다." />
        <CitationBlock source="Stanford Encyclopedia of Philosophy, 20th Century Theories of Scientific Explanation" citeKey={1} href="https://plato.stanford.edu/entries/scientific-explanation-20th/">법칙 모형, 통계적 관련성, 인과·통합·실용적 설명이 서로 어떤 문제를 푸는지 정리한 전문 개관이다. 옛 항목 “Scientific Explanation”은 은퇴(Document Retired)하고 이 제목으로 다시 발행됐다(2026-10-09 확인).</CitationBlock>
      </LessonSection>

      <LessonSection id="comparison" level="6" title="9. 목적에 따라 달라지는 좋은 설명" bridge="원인 설명도 모든 곳에 통하는 하나의 형식은 아니다. 실험하기 어려운 대상과 여러 설명 수준은 어떻게 다뤄야 할까?">
        <ShortExplainer spec={COMPARE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">개입주의 설명은 원인 후보를 바꿨을 때 결과가 어떻게 달라지는지 묻는다. 우산 판매량만 바꾸는 경우와 배수를 바꾸는 경우를 가려내기에 좋은 방법이며, 여러 현실적인 개입 아래에서도 관계가 안정적으로 유지되는지가 핵심이다.</p>
          <p className="leading-8">그렇다고 모든 설명이 원인을 조작하는 것은 아니다. 행성 궤도, 진화 역사, 수학적 대칭, 통계역학처럼 실제 개입이 불가능하거나 구조적 제약이 답의 중심인 경우가 있다. 어떤 단순화가 좋은지는 예측·인과·통합·이해 가운데 무엇이 목적이냐에 따라 달라진다.</p>
        </div>
        <SourceApplication source="Stanford Encyclopedia · Causal Approaches" excerpt="invariant under at least some interventions" application="판매 장소가 바뀌어도 비→노면→사고 관계가 유지되는지 물으면, 단순한 판매 신호보다 옮겨 쓸 수 있는 설명인지 검사할 수 있다." />
        <CitationBlock source="Stanford Encyclopedia of Philosophy, Causal Approaches to Scientific Explanation" citeKey={2} href="https://plato.stanford.edu/entries/causal-explanation-science/">기제·개입·설명 깊이와 비인과 설명의 경계를 다루는 개관이다.</CitationBlock>
      </LessonSection>

      <LessonSection id="limits" level="7" title="10. 실험할 수 없는 대상, 여러 수준의 설명" bridge="증거가 어디서 왔고 모형이 무엇을 위한 것인지 밝힌 뒤, 경쟁하는 설명은 개입 질문으로 가른다. 아래 물음으로 다시 확인해 보자.">
        <ShortExplainer spec={LIMITS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">관측 자료에서는 재지 않은 운전량이나 행사 일정이 비와 사고의 관계를 바꿔 놓을 수 있고, 무작위 실험에도 순응 실패와 다른 지역 일반화라는 문제가 남는다. 그래서 “실험했다”는 말보다 무엇을 무작위로 나눴고 어떤 결과를 얼마나 오래 쟀는지가 중요하다.</p>
          <p className="leading-8">한 현상에 여러 수준의 설명이 함께 필요할 때도 있다. 사고는 타이어 마찰, 운전자 판단, 도로 설계, 단속 제도로 설명되는데, 어느 하나가 참이라고 다른 설명이 사라지지는 않는다. 질문과 바꿀 수 있는 수단에 맞춰 수준을 고르면 된다.</p>
        </div>
        <ReviewPrompts questions={[
          "우산 판매가 많은 날의 사고 확률 43%가 판매 금지 정책의 효과를 뜻하지 않는 이유는 무엇일까? (답: 7절)",
          "참이고 예측력 있는 법칙도 설명이 아닐 수 있다는 비대칭 문제란 무엇일까? (답: 8절)",
          "배수 개선이 사고 난 날을 약 5일 줄인다는 계산에는 어떤 가정이 더 들어갈까? (답: 7절)",
        ]} />
      </LessonSection>
    </div>
  );
}
