import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import CandidateNarrowingViz from "./reference-context-and-speech-acts/viz/CandidateNarrowingViz";
import FelicityBranchViz from "./reference-context-and-speech-acts/viz/FelicityBranchViz";
import { CASE_SPEC, LAYERS_SPEC, LIMITS_SPEC, NAMES_SPEC, NEED_SPEC, OVERVIEW_SPEC, PICTURE_SPEC, SOURCE_SPEC } from "./reference-context-and-speech-acts/viz/sections.shorts";

export default function ReferenceContextAndSpeechActsArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 은행 앞에서 만나자는 한 문장</h2>
        <ShortExplainer spec={OVERVIEW_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">친구가 ‘은행 앞에서 여섯 시에 만나’라고 보냈다고 하자. 앞에서 대출 이야기를 하고 있었다면 금융기관이 떠오르고, 단풍 구경 이야기였다면 은행나무가 떠오른다. 낱말 모양은 같은데 가리키는 대상이 달라지는 것이다.</p>
          <p className="text-lg leading-8">여기에 ‘내일 10만원을 갚겠습니다’라는 문장을 하나 더 놓아 보자. 미래의 일을 그려 보이는 데서 끝나지 않고, 알맞은 관계와 조건이 갖춰지면 약속이 생긴다. 말은 대상을 가리키고 생각을 전하는 한편, 말하는 행위로 사람 사이의 관계까지 바꾼다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          언어를 낱말과 사전의 짝으로만 보면 이 두 문장은 다 풀리지 않는다. 익숙한 동음이의어 ‘은행’이 실제 장소를 어떻게 가리키는지부터 따라가 보자.
        </p>
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 낱말에서 말의 힘까지 네 층</h2>
        <ShortExplainer spec={LAYERS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">소리나 글자에는 공동체가 익혀 온 쓰임이 있고, 대화하는 장소와 앞 문장, 말하는 이와 듣는 이의 관계가 그 후보를 좁힌다. 듣는 이는 이 단서로 어느 대상을 말하는지 정한 뒤, 질문인지 명령인지 약속인지 경고인지, 곧 무슨 일을 하는 말인지까지 판단한다.</p>
          <p className="leading-8">어느 층에서든 어긋날 수 있다. ‘저기’라고 했는데 손가락 방향이 보이지 않으면 대상이 정해지지 않는다. 권한 없는 손님이 ‘회의를 폐회합니다’라고 말하면 뜻은 알아들어도 폐회는 성립하지 않는다. 알아듣는 것도 성공하는 것도 낱말 뜻 하나로 끝나지 않는 셈이다.</p>
        </div>
        <FlowRail title="표현이 대화 속 행동이 되는 과정" steps={[
          { actor: "낱말과 문장", movement: "공동체가 익힌 후보 의미를 내놓는다.", receives: "해석 가능한 형식과 내용" },
          { actor: "맥락과 청자", movement: "장소·앞 문장·관계를 이용해 대상을 좁힌다.", receives: "실제 지시와 이해" },
          { actor: "말하는 행위", movement: "주장·질문·약속의 조건을 충족하는지 본다.", receives: "기대·의무·제도 상태의 변화" },
        ]} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          한 문장이 낱말, 맥락, 대상, 하는 일의 네 층을 거친다. 이제 사람 수와 금액을 넣어 따로 보자.
        </p>
      </section>

      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 100명의 해석, 10만원의 약속</h2>
        <ShortExplainer spec={CASE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">아무 맥락 없이 ‘은행 앞’을 본 100명 가운데 60명은 금융기관을, 40명은 나무를 떠올렸다고 가정하자. ‘통장 만들고 나오면’이라는 앞 문장을 붙이면 금융기관 쪽 해석이 크게 늘 수 있다. 다수의 첫 연상은 낱말에 영원히 박힌 본질이 아니라 쓰임과 맥락을 보여 주는 자료 하나다.</p>
          <p className="leading-8">이번에는 채무자가 채권자에게 ‘내일 10만원을 갚겠다’고 진지하게 말하고 상대가 알아듣는 장면이다. 여기서는 약속과 기대가 생긴다. 그런데 배우가 무대에서 같은 대사를 읽거나 강도가 억지로 시켜서 말했다면, 글자가 똑같아도 약속이 성립할 조건은 달라진다.</p>
        </div>
        <NumericPath title="은행 해석 100명과 상환 약속 10만원" steps={[
          { label: "맥락 없음", value: "60 : 40", detail: "금융기관과 나무라는 두 후보가 남는다." },
          { label: "앞 문장", value: "통장 이야기", detail: "금융기관이라는 대상을 좁힌다." },
          { label: "발화 내용", value: "10만원 지급", detail: "내일 일어날 행동을 나타낸다." },
          { label: "발화의 힘", value: "약속", detail: "알맞은 조건에서 기대와 의무를 만든다." },
        ]} />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          여기 숫자는 실제 언어 조사 결과가 아니라 맥락이 해석 후보를 움직이는 모양을 보려고 만든 설명용 사례다.
        </p>
      </section>

      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 담긴 내용과 말로 한 일</h2>
        <ShortExplainer spec={PICTURE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">‘내일 10만원을 갚는다’는 내용은 앞으로 있을 지급을 가리킨다. 그런데 말하는 이는 같은 내용을 예상으로 내놓을 수도, 물을 수도, 시키거나 약속할 수도 있다. 말투와 상황, 권한에 따라 그 말이 해내는 일이 달라지기 때문이다.</p>
          <p className="leading-8">거꾸로 표현이 달라도 같은 일을 할 수 있다. ‘창문을 닫아 줄래요?’는 문법으로는 질문이지만 상황에 따라 부탁으로 작동한다. 그래서 문장의 형식, 전달하는 내용, 발화의 힘을 갈라 놓아야 돌려 말하는 것까지 설명할 수 있다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          해석이 몇 대 몇으로 갈리느냐와 약속이 성립하느냐는 서로 다른 물음이다.
        </p>
      </section>

      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 사전 뜻만으로는 왜 모자랄까</h2>
        <ShortExplainer spec={NEED_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">계약서의 ‘영업일’이 어느 달력과 어느 지역을 따르는지, 법정에서 나온 ‘예’가 어떤 물음에 대한 답인지, 온라인에 올린 농담이 누구를 향했는지는 문장 바깥의 자료가 있어야 알 수 있다. 해석은 남의 마음을 멋대로 읽는 일이 아니라 드러나 있는 맥락과 관습을 찾아 가는 일이다.</p>
          <p className="leading-8">말은 권리와 의무도 바꾼다. 약속, 동의, 선고, 임명은 알맞은 사람이 알맞은 절차로 했을 때 현실의 제도 상태를 바꾸어 놓는다. 누가 어떤 자리에서 누구에게 말했는지를 적어 두는 일이 글자를 보관하는 일만큼 중요한 까닭이다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          내용과 행위를 갈라 놓은 구분은 계약과 정치, 일상 대화에서 곧바로 쓰인다.
        </p>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 지시와 기술, 맥락 의미, 발화수반력</h2>
        <ShortExplainer spec={NAMES_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">말이 사람이나 사물, 장소 같은 대상을 가리키는 관계를 ‘지시’라 하고, ‘이 글을 쓴 사람’처럼 성질을 말해 대상을 좁히는 표현을 ‘기술’이라 한다. 여기에 말하는 이와 시간, 장소, 앞뒤 대화가 문장의 실제 해석에 보태는 몫이 있는데 이것이 ‘맥락 의미’다.</p>
          <p className="leading-8">‘발화수반력’은 내용을 말하면서 주장, 질문, 약속, 명령 같은 행위를 해내는 힘이다. ‘비가 온다’는 내용 하나도 그냥 알리는 말일 수 있고, 야외 행사를 미루자는 경고일 수도, 우산을 가져오라고 돌려 하는 부탁일 수도 있다.</p>
        </div>
        <TermBreakdown title="말의 세 층을 나누는 개념" items={[
          { term: "지시와 기술", description: "표현이 대상을 가리키는 방식, 그리고 성질을 말해 그 대상을 좁히는 방식이다.", example: "‘이 글을 쓴 사람’이라는 기술로 한 사람을 찾는다.", boundary: "모든 표현이 머릿속 대상에 붙은 단순한 이름이라는 뜻은 아니다." },
          { term: "맥락 의미", description: "말하는 이와 시간, 장소, 앞뒤 대화가 문장의 실제 해석에 보태는 부분이다.", example: "통장 이야기가 ‘은행’을 금융기관으로 좁힌다.", boundary: "맥락을 핑계로 어떤 해석이든 허용된다는 뜻은 아니다." },
          { term: "발화수반력", description: "내용을 말하면서 주장·질문·약속·명령 같은 일을 해내는 힘이다.", example: "‘내일 갚겠다’가 조건이 맞을 때 약속을 만든다.", boundary: "말만 하면 권한·관계·진정성과 무관하게 제도 효과가 생기는 것은 아니다." },
        ]} />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          가리키기, 맥락 속에서 풀리기, 관계 속에서 일하기라는 세 기능에 이름이 붙었다. 다시 만남과 상환 사례로 돌아간다.
        </p>
      </section>

      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 장소 단서와 관계 규칙이 바꾸는 해석과 의무</h2>
        <CandidateNarrowingViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">지도 링크, 통장 이야기, 도심이라는 장소는 ‘은행’의 후보 가운데 금융기관을 남긴다. 듣는 이는 남은 후보를 견주어 여섯 시에 갈 한 지점을 정한다. 만약 링크가 다른 지점을 가리킨다면 낱말보다 더 구체적인 단서끼리 부딪힌 것이니 되물어야 한다.</p>
          <p className="leading-8">상환 약속에서는 빚을 진 관계, 말하는 이의 의사, 상대의 이해, 실제로 갚을 수 있는 형편이 함께 작동한다. 말한 순간 돈이 건너가지는 않지만 이후의 행동을 평가할 이유가 생긴다. 발화의 효과는 속마음 하나나 사회 규칙 하나에서만 나오지 않는다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          지금까지는 가리킬 곳이 있었다. 가리킬 대상이 아예 없으면 문장은 어떻게 뜻을 가질까?
        </p>
      </section>

      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 없는 대상을 말하는 법: 러셀의 기술 이론</h2>
        <ShortExplainer spec={SOURCE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">러셀은 ‘현재 프랑스 왕’ 같은 기술구가 낯선 이름처럼 대상을 곧바로 붙잡는다고 보지 않았다. ‘현재 프랑스 왕은 대머리다’라는 문장을 존재와 유일성의 조건으로 풀어 놓으면, 그런 왕이 없어도 그 문장이 무엇을 주장하며 왜 거짓인지 설명할 수 있다.</p>
          <p className="leading-8">이 접근은 ‘은행 앞’의 후보를 고르는 맥락 문제와 똑같지는 않다. 기술 이론이 다루는 것은 문장의 논리 구조와 지시 실패이고, 우리 사례가 보여 주는 것은 동음이의어와 상황 단서가 실제 대상을 정해 가는 과정이다.</p>
        </div>
        <SourceApplication source="Bertrand Russell · On Denoting" excerpt="A phrase may be denoting" application="기술구를 단순한 이름으로 보지 않고 문장 전체의 존재·유일성 조건으로 분석하는 까닭이 지시 실패에서 드러난다." />
        <CitationBlock source="Bertrand Russell, On Denoting, Mind 14 (1905)" citeKey={1} href="https://humanum.arts.cuhk.edu.hk/humftp/E-text/Russell/denoting.htm">기술구와 지시 문제를 논리적으로 분석한 러셀의 1905년 논문 공개 본문이다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          가리키기와 문장 분석을 살폈으니, 이제 말이 관계를 바꾸는 쪽으로 옮겨 간다.
        </p>
      </section>

      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 참과 거짓 밖의 성공 조건: 말행위 이론</h2>
        <FelicityBranchViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">약속은 참인 문장을 보고하는 일과 다르다. 알맞게 이루어졌는지, 진지한 의사가 있었는지, 그 뒤에 지켜졌는지를 묻게 되기 때문이다. 결혼 선언이나 판결, 임명처럼 제도가 준 권한이 있어야 하는 발화도 있다. 조건이 맞으면 말이 새로운 사회적 사실을 만든다.</p>
          <p className="leading-8">이 물음을 처음 체계로 세운 사람은 J. L. 오스틴이다. 그는 『How to Do Things with Words』(1962)에서 말행위(말로써 하는 행위)가 적절하게(felicitously) 수행되기 위한 조건을 적고, 실패를 두 종류로 나눴다.</p>
          <p className="leading-8">권한 없는 사람이 배 이름을 선언하면 행위 자체가 성립하지 않는 불발(misfire)이다. 지킬 생각 없이 약속하면 행위는 성립하지만 진지성 기준을 어긴 남용(abuse)이 된다.</p>
          <p className="leading-8">존 설은 『Speech Acts』(1969)로 이 작업을 이어받았다. 이어 「A Taxonomy of Illocutionary Acts」(1975)에서는 오스틴의 분류가 범주를 가르는 원리가 불분명하다고 비판하며 새 분류를 냈다.</p>
          <p className="leading-8">그렇다고 모든 발화를 의식적으로 규칙을 실행하는 일로만 볼 수는 없다. 암시와 비꼼, 은유, 권력의 차이는 글자 그대로의 내용과 실제 효과 사이를 벌려 놓는다. 말행위의 분류는 출발점일 뿐이고, 듣는 이의 해석과 사회적 결과까지 살펴야 한다.</p>
        </div>
        <SourceApplication source="Stanford Encyclopedia of Philosophy · Speech Acts" excerpt="Austin, in How To Do Things With Words, details the conditions that must be met for a given speech act to be performed felicitously" application="상환 문장에 담긴 같은 내용이 주장도 부탁도 약속도 될 수 있고, 저마다 성공 조건이 다르다." />
        <CitationBlock source="Speech Acts, Stanford Encyclopedia of Philosophy" citeKey={2} href="https://plato.stanford.edu/entries/speech-acts/">발화 내용, 발화수반력, 수행적 발화와 성공 조건을 정리한 동료 검토 철학 백과 항목이다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          말이 성립하는 데는 여러 조건이 든다. 남은 것은 이 설명이 어디까지인지 선을 긋는 일이다.
        </p>
      </section>

      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 속마음이나 사전 정의 하나로는 줄일 수 없는 말뜻</h2>
        <ShortExplainer spec={LIMITS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">말하는 이가 자기만 아는 뜻으로 ‘은행’을 썼다면 듣는 이가 그 뜻을 알아야 할 근거가 없다. 반대로 사전에 두 뜻이 있다는 사실만으로는 어느 장소에서 만날지 정해지지 않는다. 함께 쓰는 관행, 문장 구조, 드러난 맥락, 둘 사이의 관계가 같이 있어야 한다.</p>
          <p className="leading-8">지금까지 설명한 것은 말이 대상을 가리키고 행위를 해내는 구조다. 기계가 이런 표현을 맞게 내놓을 때 정말 이해하는 것이냐고 묻는 마음·언어 글과는 물음이 다르다. 행동 기준과 내적 이해를 둘러싼 논쟁을 이어 보려면 그 글로 가면 된다.</p>
        </div>
        <ReviewPrompts questions={[
          "‘은행 앞’이 가리키는 곳을 사전만으로 확정할 수 없는 까닭은 무엇일까? (답: 1·7절)",
          "미래의 지급이라는 내용과 약속이라는 행위는 어떻게 다를까? (답: 4·6절)",
          "러셀의 기술 이론과 일상의 맥락 문제는 왜 똑같지 않을까? (답: 8절)",
        ]} />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          ‘내일 10만원을 갚겠다’를 알아들으려면 낱말과 함께 누가, 누구에게, 어떤 자리에서 말했는지를 봐야 한다.
        </p>
      </section>
    </div>
  );
}
