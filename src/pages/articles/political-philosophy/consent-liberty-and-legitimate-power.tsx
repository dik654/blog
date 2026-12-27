import LessonSection from "@/components/articles/lesson-section";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FiveChecksViz from "./consent-liberty-and-legitimate-power/viz/FiveChecksViz";
import HouseholdVoteViz from "./consent-liberty-and-legitimate-power/viz/HouseholdVoteViz";
import TacitConsentViz from "./consent-liberty-and-legitimate-power/viz/TacitConsentViz";
import { FOUR_SPEC, LOCKE_SPEC, MILL_SPEC, NAME_SPEC, STAY_SPEC, TACIT_SPEC, TOP_SPEC, TWO_SPEC } from "./consent-liberty-and-legitimate-power/viz/sections.shorts";

export default function ConsentLibertyAndLegitimatePowerArticle() {
  return (
    <div className="space-y-16">
      <LessonSection id="overview" level="S" title="1. 규칙이 유익하다고 강제할 권리까지 생기지는 않는다" bridge="좋은 결과와 강제할 자격을 나눴다. 이제 결정이 실제 규칙이 되는 네 자리를 볼 차례다.">
        <ShortExplainer spec={TOP_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">아파트 상가의 야간 영업을 제한하면 소음은 줄 수 있다. 그래도 “조용해지니 옳다”만으로는 충분하지 않은데, 누가 결정했는지, 반대한 사람에게 어떤 부담이 생기는지, 그 부담을 다툴 길이 있는지도 함께 물어야 하기 때문이다.</p>
          <p className="leading-8">정치철학은 완벽한 정부 이름을 고르는 일이 아니라, 여러 사람에게 같은 규칙을 강제할 때 그 힘이 정당한지 검사하는 도구다. 100가구의 표결을 끝까지 따라가면서 동의, 자유, 권리, 해악을 서로 다른 질문으로 써 보자.</p>
        </div>
      </LessonSection>

      <LessonSection id="black-box" level="B" title="2. 결정·적용·이의 제기·수정의 네 자리" bridge="표 한 번보다 긴 제도의 경로를 잡았다. 이번에는 100가구의 이해가 갈리는 작은 사례로 내려간다.">
        <ShortExplainer spec={FOUR_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">규칙은 제안되고 결정된 다음 구체적인 사람에게 적용되며, 잘못되면 고쳐진다. 제안 내용을 미리 알 수 없거나 특정 가구만 투표하지 못했다면 찬성표가 아무리 많아도 절차의 흠은 남는다.</p>
          <p className="leading-8">적용 단계도 따로 봐야 한다. 같은 밤 10시 규칙이 편의점, 약국, 술집에 같은 이유로 필요한지, 위반을 누가 조사하고 어떤 증거로 제재하는지에 따라 실제 자유의 범위가 달라지기 때문이다.</p>
        </div>
        <FlowRail title="결정이 정당한 규칙이 되는 경로" steps={[
          { actor: "구성원", movement: "이유를 듣고 찬반을 표시한다.", receives: "참여와 대표" },
          { actor: "집행 기관", movement: "공개된 기준으로 같은 사례를 처리한다.", receives: "제한된 강제력" },
          { actor: "이의 제기·수정 절차", movement: "오류·차별·과도한 부담을 다시 심사하고, 잘못이 확인되면 규칙이나 적용을 고친다.", receives: "수정 가능한 결정" },
        ]} />
      </LessonSection>

      <LessonSection id="case" level="0" title="3. 100가구의 야간 영업 규칙 표결" bridge="60대 40이라는 결과까지 만들었다. 이제 표의 수와 권리의 문제를 서로 다른 칸에 놓아 보자.">
        <HouseholdVoteViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">100가구가 사는 단지에서 밤 10시 뒤 상가 영업 금지에 60가구가 찬성하고 40가구가 반대한다고 하자. 찬성 가구는 수면 방해를 줄이고 싶어 하는데, 반대 가구 중 15가구는 야간 근무 뒤 식료품과 약을 사야 한다.</p>
          <p className="leading-8">표결 결과가 60대 40이라고 판단이 끝난 것은 아니다. 소음이라는 타인 피해를 줄이는 규칙인지 불쾌하다는 이유로 다른 생활 방식을 막는 규칙인지 가려야 하고, 약국 예외나 방음 같은 덜 제한적인 수단이 있는지도 견줘야 한다.</p>
        </div>
        <NumericPath title="찬성표와 부담받는 사람을 함께 센다" steps={[
          { label: "전체", value: "100가구", detail: "같은 규칙의 적용 대상" },
          { label: "찬성", value: "60가구", detail: "소음 감소를 기대" },
          { label: "반대 40가구 중 야간 생활 의존", value: "15가구", detail: "필요한 예외와 대안 검토" },
        ]} />
      </LessonSection>

      <LessonSection id="picture" level="1" title="4. 찬성표의 수와 영향받는 권리는 따로 놓는다" bridge="집단의 선택과 개인의 보호선을 나눠 놓았다. 둘을 함께 지켜야 하는 까닭이 남았다.">
        <ShortExplainer spec={TWO_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">다수결은 의견이 다른 집단이 한 가지 결정을 내리는 방법이다. 그런데 어떤 권리든 매번 표 수에 따라 없어질 수 있다면, 오늘의 60가구도 다른 사안에서는 보호받지 못하는 40가구가 된다.</p>
          <p className="leading-8">그렇다고 개인 자유만 내세워 공동의 소음과 안전 비용을 모두 남에게 떠넘길 수도 없다. 판단의 핵심은 표결과 권리를 서로 없애는 것이 아니라, 공동 결정을 내릴 권한과 넘지 말아야 할 선을 함께 정하는 데 있다.</p>
        </div>
      </LessonSection>

      <LessonSection id="need" level="2" title="5. 결정은 내려야 하고, 진 사람도 구성원으로 남는다" bridge="한 번 진 사람도 다음 결정을 함께해야 한다는 조건을 확인했다. 이제 표준 이름을 붙일 차례다.">
        <ShortExplainer spec={STAY_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">모두의 만장일치를 기다리다가는 소음 규칙을 정하지 못할 수 있으니 다수결과 대표가 필요하다. 다만 진 쪽이 계속 이유를 요구하고 다음 선거·소송·재심에서 바꿀 수 있어야 공동체가 강제와 복종만으로 굳지 않는다.</p>
          <p className="leading-8">정당한 제도란 모든 사람이 매번 만족하는 상태가 아니다. 결정 권한의 출처, 공개된 이유, 공평한 적용, 기본 권리, 수정 통로를 갖춰서 패배한 사람도 규칙을 자기 공동체의 결정으로 다툴 수 있게 하는 상태에 가깝다.</p>
        </div>
      </LessonSection>

      <LessonSection id="names" level="3" title="6. 동의·정당성·자유·해악 원칙이라는 이름" bridge="강제력을 검사할 네 기준을 갈라놓았다. 같은 60대 40 결과가 제도를 지날 때 무엇이 더 필요한지 따라가 보자.">
        <ShortExplainer spec={NAME_SPEC} />
        <TermBreakdown title="정치적 강제를 읽는 네 이름" items={[
          { term: "통치받는 사람의 동의", description: "권력이 구성원의 수락이나 참여에서 권한을 얻는다는 생각이다.", example: "공개된 규칙 아래 100가구가 대표와 절차를 선택한다.", boundary: "그곳에 산다는 사실만으로 모든 조치에 실제 동의했다고 볼 수는 없다." },
          { term: "정치적 정당성", description: "어떤 기관이 공동 규칙을 만들고 집행할 권리가 있는 상태다.", example: "관리 주체가 위임받은 범위 안에서 소음 규칙을 만든다.", boundary: "정책이 효과적이라는 사실과 같은 말이 아니다." },
          { term: "자유", description: "타인의 자의적인 지배나 부당한 간섭 없이 선택하고 행동할 수 있는 범위다.", example: "야간 생활과 영업을 계획할 수 있다.", boundary: "어떤 공동 부담도 지지 않을 권리를 뜻하지 않는다." },
          { term: "해악 원칙", description: "타인에게 생기는 피해를 막는 일이 강제의 핵심 근거라는 기준이다.", example: "측정 가능한 야간 소음을 줄이는 규칙이다.", boundary: "불쾌감·위험·권리 침해 가운데 무엇이 해악인지 별도 논증이 필요하다." },
        ]} />
      </LessonSection>

      <LessonSection id="mechanism" level="4" title="7. 60대 40은 어떤 길을 거쳐 정당한 규칙이 되는가?" bridge="표결을 권한·이유·비례성·구제 절차와 이었다. 동의가 어디까지 미치는지는 로크의 원문에서 확인한다.">
        <FiveChecksViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">첫째, 관리 주체가 영업 허가를 전면 금지할 권한까지 위임받았는지 본다. 둘째로는 소음 기록과 민원 시간을 공개해 왜 밤 10시인지 설명하고, 셋째로는 전면 금지보다 방음·주류 판매 제한·약국 예외처럼 덜 제한적인 수단을 견준다.</p>
          <p className="leading-8">넷째, 같은 소음을 내는 가게는 같은 기준으로 처리한다. 다섯째, 15가구와 점포가 자료를 내고 재심을 청구할 통로를 둔다. 60표가 결정을 시작하게 한다면, 강제력의 범위는 이 다섯 조건이 정한다.</p>
          <p className="leading-8">이 검사가 정답 공식을 주지는 않는다. 다만 “다수가 원했다”와 “규칙이 정당하다” 사이에 빠진 질문을 드러내 주므로, 서로 다른 자유와 공동 비용을 어디서 조정했는지 설명할 수 있게 된다.</p>
        </div>
      </LessonSection>

      <LessonSection id="source" level="5" title="8. 로크의 동의와 재산 보호를 원문에서 확인하기" bridge="동의에서 권력이 생기고 공공선을 위해 제한된다는 주장을 확인했다. 이제 다수가 어디까지 간섭할 수 있는지 밀의 기준과 견줘 보자.">
        <ShortExplainer spec={LOCKE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">로크의 『통치론』 둘째 논고는 사람이 자유롭고 평등한 상태에서 공동체를 만들며 다수가 그 공동체를 움직인다고 설명한다. 그러면서도 입법 권력은 알려진 법과 공정한 재판을 통해 생명·자유·재산을 지키는 공공선의 범위를 넘어설 수 없다고 제한한다.</p>
          <p className="leading-8">100가구 사례에 대입해 보면 최초의 동의는 “60가구가 원하는 것은 무엇이든 한다”는 백지 위임이 아니다. 공동체를 만든 목적과 정해진 권한, 공개된 법, 재산과 자유의 보호가 표결 결과를 계속 묶는다.</p>
        </div>
        <SourceApplication source="John Locke · Second Treatise §§95–96, 131" excerpt="no one can be ... subjected ... without his own consent" application="100가구의 공동 절차는 권력의 출처가 되지만, 입법 권한은 공공선과 알려진 규칙의 경계를 계속 받는다." />
        <CitationBlock source="John Locke, Second Treatise of Government" citeKey={1} href="https://www.gutenberg.org/files/7370/7370-h/7370-h.htm">동의, 다수의 결정, 알려진 법, 재산 보호와 공공선의 관계를 확인하는 공개 원문이다. 17세기 영국의 범위와 로크 자신의 역사적 한계까지 현대 권리의 완성본으로 일반화하지 않는다.</CitationBlock>
      </LessonSection>

      <LessonSection id="comparison" level="6" title="9. 밀의 해악 원칙이 다시 좁히는 다수의 간섭 범위" bridge="권한의 출처에 더해 간섭의 목적까지 검사했다. 현실의 동의와 불평등이 남기는 문제로 넘어간다.">
        <ShortExplainer spec={MILL_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">밀의 『자유론』은 본인의 삶이 마음에 들지 않는다는 이유보다 타인에게 가는 피해를 막는 일을 강제의 중심 근거로 둔다. 그래서 “밤늦게 영업하는 모습이 싫다”와 “측정 가능한 소음 때문에 잠을 자지 못한다”는 서로 다른 이유가 된다.</p>
          <p className="leading-8">그러나 해악 원칙도 자동 판정기는 아니다. 간접 피해와 위험을 어디까지 셀지, 어린이·정보 부족·감염병처럼 선택 능력과 외부 효과가 얽힌 경우를 어떻게 다룰지는 추가 판단이 필요하다. 15가구의 필요 역시 타인의 수면권과 함께 견줘야 한다.</p>
        </div>
        <SourceApplication source="John Stuart Mill · On Liberty I" excerpt="to prevent harm to others" application="전면 금지의 이유가 타인의 실제 피해인지, 다수가 선호하지 않는 생활 방식에 대한 간섭인지 구분하게 한다." />
        <CitationBlock source="John Stuart Mill, On Liberty" citeKey={2} href="https://www.gutenberg.org/files/34901/34901-h/34901-h.htm">사회적 강제가 허용되는 목적과 사상·생활 방식의 자유를 설명하는 공개 원문이다.</CitationBlock>
      </LessonSection>

      <LessonSection id="limits" level="7" title="10. 실제 동의·불평등·공공재가 단순 표결을 어렵게 만든다" bridge="표 수, 권한, 피해, 대안, 수정 통로를 함께 보는 기준을 세웠다. 아래 질문으로 같은 규칙을 다시 판단해 보자.">
        <ShortExplainer spec={TACIT_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">현대 국가는 태어날 때 실제 계약서에 서명한 사람들만으로 만들어지지 않는다. 이사할 수 있다는 말도 비용·국적·가족 때문에 충분한 동의가 아닐 수 있고, 묵시적 동의를 너무 넓게 잡으면 어떤 권력도 사후에 정당화된다.</p>
        </div>
        <TacitConsentViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">이 비판이 겨냥하는 넓은 기준은 로크 자신의 것이다. 『통치론』 둘째 논고 §119는 명시적 동의와 묵시적 동의를 나눈 뒤, 그 정부 영토의 어느 부분이든 소유하거나 누리는 사람은 묵시적 동의를 한 것이라고 답한다.</p>
          <p className="leading-8">일주일 묵는 숙소나 큰길을 자유롭게 지나가는 일까지 포함되고, 로크의 표현으로는 “the very being of any one within the territories of that government”까지 닿는다. 100가구 사례로 옮기면 동네 길을 한 번 지나간 방문자도 지나가는 동안에는 영업시간 규칙을 따를 의무가 생기는 셈이다(구성원이 되지는 않음, §122). 이렇게 넓으면 동의가 권력을 제한하는 힘을 잃는다.</p>
          <p className="leading-8">돈과 시간의 차이는 참여의 질도 바꾼다. 표는 한 사람에 하나여도 변호사, 언론, 로비, 자료에 접근하는 능력은 저마다 다르기 때문이다. 그래서 정당성은 선거뿐 아니라 기본권, 행정 이유, 독립 심사, 정보 공개, 실제로 쓸 수 있는 이의 절차에서 반복해 확인해야 한다.</p>
        </div>
        <ReviewPrompts questions={[
          "60대 40의 표결만으로 밤 10시 전면 금지를 바로 정당화할 수 없는 이유는 무엇인가? (답: 7절)",
          "로크의 동의 기준과 밀의 해악 기준은 각각 강제력의 어느 부분을 검사하는가? (답: 8·9절)",
          "야간 약국 예외는 다수결을 무시하는 것이 아니라 어떤 조건을 보완하는가? (답: 3·7절)",
        ]} />
      </LessonSection>
    </div>
  );
}
