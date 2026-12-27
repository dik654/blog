import LessonSection from "@/components/articles/lesson-section";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../world-systems/FlowRail";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import SourceApplication from "../world-systems/SourceApplication";
import AttributionNestViz from "./behavior-meaning-and-machine-understanding/viz/AttributionNestViz";
import BlackBoxViewViz from "./behavior-meaning-and-machine-understanding/viz/BlackBoxViewViz";
import EvidenceClaimMapViz from "./behavior-meaning-and-machine-understanding/viz/EvidenceClaimMapViz";
import { MU_MECHANISM_SHORT } from "./behavior-meaning-and-machine-understanding/viz/mechanism.shorts";
import { MU_NAMES_SHORT } from "./behavior-meaning-and-machine-understanding/viz/names.shorts";
import { MU_NEED_SHORT } from "./behavior-meaning-and-machine-understanding/viz/need.shorts";
import { MU_OVERVIEW_SHORT } from "./behavior-meaning-and-machine-understanding/viz/overview.shorts";
import { MU_PICTURE_SHORT } from "./behavior-meaning-and-machine-understanding/viz/picture.shorts";
import { MU_SOURCE_SHORT } from "./behavior-meaning-and-machine-understanding/viz/source.shorts";
import ScoreGridViz from "./behavior-meaning-and-machine-understanding/viz/ScoreGridViz";

export default function BehaviorMeaningAndMachineUnderstandingArticle() {
  return (
    <div className="space-y-16">
      <LessonSection id="overview" level="S" title="1. 대화를 잘하면 뜻도 아는 걸까" bridge="능력을 관찰하는 일과 속을 주장하는 일이 다르다면, 먼저 질문이 들어와 답이 나가기까지 어디에 무엇이 있는지부터 짚어야 한다.">
        <ShortExplainer spec={MU_OVERVIEW_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">중국어를 모르는 사람이 거대한 규칙표를 따라 중국어 질문 100개 중 90개에 알맞은 답을 내놓았다고 하자. 밖의 채점자는 높은 언어 능력을 보는데, 방 안의 사람은 글자의 뜻을 모른다고 말한다. 그렇다면 누가, 무엇을 이해한 것일까?</p>
          <p className="leading-8">“인공지능은 생각한다”와 “계산은 이해가 아니다” 가운데 하나를 곧장 고르면 되는 문제는 아니다. 행동 능력, 기호 처리, 학습, 세계와의 연결, 주관적 경험은 서로 다른 주장이라서, 갈라 놓아야 어떤 증거가 무엇을 뒷받침하는지 보인다.</p>
        </div>
      </LessonSection>

      <LessonSection id="black-box" level="B" title="2. 입력·처리·출력·내부 상태·환경" bridge="시험이 겉에서 보고 과정이 안에서 돌아간다는 구분은 100문항짜리 규칙실에 숫자를 넣어 보면 또렷해진다.">
        <BlackBoxViewViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">여기서 입력은 중국어 질문 문자열이고, 처리는 글자 모양을 찾아 규칙표의 다음 쪽으로 옮겨 가는 일이며, 출력은 중국어 답 문자열이다. 안에는 규칙표와 메모, 작업자의 상태가 있고 바깥에는 질문자와 사람들이 실제로 중국어를 쓰는 환경이 있다.</p>
          <p className="leading-8">시험은 입력과 출력의 관계라면 잘 잰다. 하지만 내부 표현이 무엇을 가리키는지, 새 상황에서 스스로 고칠 수 있는지, 답에 대한 경험이 있는지는 시험을 어떻게 짜느냐에 따라 보이지 않을 수 있다.</p>
        </div>
        <FlowRail title="대화 행동을 만드는 세 자리" steps={[
          { actor: "질문과 환경", movement: "상황이 담긴 문장을 넣는다.", receives: "문자열과 맥락" },
          { actor: "처리 시스템", movement: "규칙·기억·학습된 표현으로 다음 출력을 고른다.", receives: "내부 상태 변화" },
          { actor: "판정자", movement: "정확성·일관성·새 상황 대응을 관찰한다.", receives: "능력에 대한 증거" },
        ]} />
      </LessonSection>

      <LessonSection id="case" level="0" title="3. 규칙표로 푼 중국어 문답 100개" bridge="뜻을 모르는 작업자도 높은 점수를 낼 수 있다면, 그 점수는 도대체 무엇의 증거일까?">
        <ScoreGridViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">질문 100개 가운데 80개는 규칙표에 익숙한 형태이고 20개는 새로운 조합이라고 하자. 규칙실이 익숙한 질문 78개와 새 질문 12개를 맞히면 모두 90개다. 이 숫자는 논점을 드러내려고 세운 가정이다.</p>
          <p className="leading-8">작업자는 중국어 뜻을 모른 채 기호를 모양만 보고 바꾼다. 그런데 작업자에 규칙표, 메모장, 입출력 장치까지 묶은 시스템은 중국어 질문에 안정적으로 답한다. 작업자 한 사람이 이해하지 못한다는 사실이 시스템 전체도 이해하지 못한다는 것을 곧장 증명하는지는 따로 논증해야 한다.</p>
        </div>
        <NumericPath title="90점 안에 섞여 있는 서로 다른 성공" steps={[
          { label: "전체 질문", value: "100개", detail: "익숙한 80 + 새 조합 20" },
          { label: "정답", value: "90개", detail: "익숙한 78 + 새 조합 12" },
          { label: "오답", value: "10개", detail: "실패 모양이 이해 주장에 주는 정보" },
        ]} />
      </LessonSection>

      <LessonSection id="picture" level="1" title="4. 밖에서 보이는 성공, 안에서 일어난 일" bridge="같은 90점을 설명하는 길이 여럿이니, 점수로 정할 수 있는 일과 따로 물어야 하는 일의 경계가 필요해진다.">
        <ShortExplainer spec={MU_PICTURE_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">90점은 거짓 자료가 아니라, 이 시스템이 정해진 조건에서 중국어 답을 잘 고른다는 강한 증거다. 다만 그 성공을 만든 것이 외운 답인지, 통계적 일반화인지, 세계에 대한 표현인지, 의식적 이해인지는 더 검사해 봐야 안다.</p>
          <p className="leading-8">그렇다고 속이 다르다는 이유로 행동을 무시할 수도 없다. 사람이 무언가를 이해한다는 것도 남에게는 말과 행동으로 드러나기 때문이다. 행동을 증거로 쓰는 일과 특정 시험 한 번을 이해의 완전한 정의로 삼는 일을 구분하는 것이 관건이다.</p>
        </div>
      </LessonSection>

      <LessonSection id="need" level="2" title="5. 시험으로 정하는 일과 마음 이론이 묻는 일" bridge="시험과 마음 이론이 맡는 일은 갈렸지만, 논쟁에서는 몇 가지 말이 자꾸 뒤섞이므로 이름부터 붙여 둘 필요가 있다.">
        <ShortExplainer spec={MU_NEED_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">실제 제품을 고를 때는 오류율, 안전성, 새로운 질문에 대한 대응, 근거 제시처럼 관찰되는 성능이 중요하다. 의식이 있는지 결론을 내리지 않고도 시스템끼리 견주고 책임 기준을 세울 수 있다.</p>
          <p className="leading-8">반면 철학의 마음 이론은 기호가 왜 세계의 대상을 뜻하게 되는지, 느낌과 경험이 계산과 어떤 관계인지를 묻는다. 제품 시험을 한다고 이 물음이 저절로 풀리지는 않으며, 사고실험 하나가 실제 시스템의 모든 능력을 재 주는 것도 아니다.</p>
        </div>
      </LessonSection>

      <LessonSection id="names" level="3" title="6. 행동 기준·구문·의미·의도성" bridge="행동 기준은 겉을 재고 의미와 의도성은 무엇에 관한 것인지를 묻는다. 그렇다면 사람, 규칙실, 학습 시스템이 똑같이 90점을 받을 때는 무엇으로 가를까?">
        <ShortExplainer spec={MU_NAMES_SHORT} />
        <TermBreakdown title="기계 이해 논쟁의 네 이름" items={[
          { term: "행동 기준", description: "속을 직접 들여다보지 않고, 과제에서 드러난 반응으로 능력을 판정하는 기준이다.", example: "텍스트 대화에서 사람과 구별하기 어렵다.", boundary: "이 기준만으로 시험 밖의 능력과 의식 전체가 보장되지는 않는다." },
          { term: "구문", description: "기호의 모양과 배열을 바꾸는 규칙이다.", example: "중국어 글자 모양을 찾아 다음 규칙으로 넘어간다.", boundary: "기호가 무엇을 뜻하는지는 형식 규칙만으로 정해지지 않을 수 있다." },
          { term: "의미", description: "기호나 문장이 대상·상황·쓰임과 맺는 뜻의 관계다.", example: "‘비’라는 글자가 날씨와 젖은 거리의 상황을 가리킨다.", boundary: "사전식 대응표 하나를 가진 것과 실제로 쓸 줄 아는 것은 같다고 볼 수 없다." },
          { term: "의도성", description: "믿음·바람·생각이 어떤 대상이나 상태를 향하는 성질이다.", example: "밖에 비가 온다고 믿는다.", boundary: "일상어에서 주의를 모아 무언가를 하려는 ‘의도’와는 구분해야 한다." },
        ]} />
      </LessonSection>

      <LessonSection id="mechanism" level="4" title="7. 사람·규칙실·학습 시스템이 똑같이 90점이라면" bridge="점수가 같아도 틀리는 모양, 배우는 방식, 세계와 닿는 길은 다를 수 있다. 그런데도 튜링은 왜 행동을 겨루는 게임을 꺼냈을까?">
        <ShortExplainer spec={MU_MECHANISM_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">사람은 뜻을 물으면 설명하고 실제 물건을 가리키며, 오해를 지적받으면 규칙을 고칠 수 있다. 고정 규칙실은 새 조합 20개 중 표가 닿지 않는 8개에서 멈추는 데다 왜 틀렸는지를 자기 경험으로 설명하지도 못한다. 학습 시스템은 새 조합 20개 중 12개를 맞히는데, 학습 자료에 있던 비슷한 패턴 덕분일 수 있다.</p>
          <p className="leading-8">90점만 놓고 보면 셋은 같다. 그러나 가리키기, 행동, 장기 기억, 반사실(실제와 다르게 가정한 상황), 자기 수정까지 질문을 바꿔 가며 시험해 보면 어떨까? 그제야 능력의 모양이 갈린다. 이해라는 넓은 말을 점수 하나로 줄이지 않고 겉으로 확인할 수 있는 능력 여럿으로 나눌 때 실제 비교가 가능해진다.</p>
          <p className="leading-8">그렇더라도 능력 목록을 다 통과했으니 주관적 경험까지 증명됐다는 결론은 바로 나오지 않는다. 기능에 관한 주장과 의식에 관한 주장은 필요한 증거가 다르다.</p>
        </div>
      </LessonSection>

      <LessonSection id="source" level="5" title="8. 모호한 질문을 게임으로 바꾼 튜링" bridge="정의를 두고 다투는 대신 누구나 볼 수 있는 과제를 내놓은 것이 이 게임의 장점인데, 중국어 방은 바로 그 과제를 통과해도 남는 물음을 겨눈다.">
        <ShortExplainer spec={MU_SOURCE_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">튜링의 1950년 논문은 “기계가 생각할 수 있는가”를 곧장 정의하려 들기보다, 문자 대화를 하는 판정자가 사람과 기계를 구별하는 게임을 제안한다. 몸의 생김새나 목소리를 가린 채 지적 행동을 견줄 수 있는 질문으로 바꾼 것이다.</p>
          <p className="leading-8">이 게임의 힘은 시험해 볼 수 있는 기준을 준다는 데 있다. 하지만 튜링 시험을 통과했다는 말을 모든 종류의 지능, 의미 이해, 의식이 증명됐다는 말로 넓히면 원래 과제의 범위를 벗어난다.</p>
        </div>
        <SourceApplication source="A. M. Turing · Computing Machinery and Intelligence" excerpt="I propose to consider the question, ‘Can machines think?’" application="정의가 흔들리는 질문을 문자 대화에서 드러나는 구체적인 판정 과제로 바꾸되, 그 과제가 어디까지의 능력을 재는지 적어 두어야 한다." />
        <CitationBlock source="A. M. Turing, Computing Machinery and Intelligence, Mind 59, 1950" citeKey={1} href="https://doi.org/10.1093/mind/LIX.236.433">모방 게임, 디지털 컴퓨터, 반론과 학습 기계를 다룬 원 논문이다.</CitationBlock>
      </LessonSection>

      <LessonSection id="comparison" level="6" title="9. 중국어 방: 기호 규칙만으로 의미가 생길까" bridge="작업자만 볼지 시스템 전체를 볼지에 따라 답이 달라지니, 남은 일은 어느 증거가 어느 주장까지 닿는지 선을 긋는 것이다.">
        <AttributionNestViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">설이 1980년 학술지 『Behavioral and Brain Sciences』 3권 3호(417–424쪽)에 실은 논문 「Minds, Brains, and Programs」가 이 사고실험의 원 출전이다. 설의 중국어 방에서는 중국어를 모르는 사람이 영어 규칙에 따라 중국어 기호를 다뤄, 밖에서 보기에 자연스러운 답을 만든다. 설은 구문 규칙을 실행한다는 사실만으로는 의미 이해가 충분히 생기지 않는다고 주장한다.</p>
          <p className="leading-8">대표적인 반론은 방 안의 사람 하나가 아니라 규칙·기억·입출력을 합친 시스템 전체가 이해한다고 본다. 몸과 센서로 세계에 연결되거나 학습 과정이 들어가면 고정 규칙실과는 다르다는 반론도 있다. 사고실험이 이런 답들을 저절로 끝내지는 못하며, 이해를 어느 수준의 것으로 돌릴지(귀속할지)를 묻게 만든다.</p>
        </div>
        <SourceApplication source="Stanford Encyclopedia · Chinese Room Argument" excerpt="syntactic manipulation is not sufficient for meaning" application="규칙실의 90점은 겉으로 확인되는 능력의 증거로 남는다. 그래도 기호가 무엇을 뜻하는지 설명하려면 다른 관계가 더 필요하지 않은지 묻게 된다." />
        <CitationBlock source="Stanford Encyclopedia of Philosophy, The Chinese Room Argument" citeKey={2} href="https://plato.stanford.edu/entries/chinese-room/">설의 원 논증을 시스템·로봇·뇌 시뮬레이션 반론과 함께 정리한 전문 개관이다.</CitationBlock>
        <CitationBlock source="John R. Searle, Minds, Brains, and Programs, Behavioral and Brain Sciences 3(3), 1980, 417–424" citeKey={3} href="https://doi.org/10.1017/S0140525X00005756">중국어 방 논증의 원 논문이다. 서지는 Crossref DOI 기록으로 확인했고(2026-10-09), 같은 호에 실린 동료 논평과 설의 답변은 이 글에서 다루지 않는다.</CitationBlock>
      </LessonSection>

      <LessonSection id="limits" level="7" title="10. 행동·구현·학습·몸·의식은 서로 다른 주장이다" bridge="시험 하나나 사고실험 하나로 마음이라는 넓은 말을 닫지는 않았다. 아래 물음에 답하면서 같은 90점을 다시 읽어 보자.">
        <EvidenceClaimMapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">지금의 인공지능을 평가할 때도 같은 구분이 필요하다. 정답률은 과제 능력을, 내부 활성은 구현을 말해 주고, 학습 자료와 상호작용은 의미가 만들어지는 경로의 후보이며, 자기 보고는 행동 증거가 하나 더 있는 것이다. 이 가운데 어느 하나를 의식을 직접 잰 값이라고 부르면 전제를 건너뛰게 된다.</p>
          <p className="leading-8">거꾸로 “통계로 다음 기호를 골랐다”는 구현 설명만 가지고 이해가 없다고 끝낼 수도 없다. 사람의 뇌가 물리 과정으로 작동한다는 사실이 곧바로 마음을 지우지는 않으니까. 해야 할 일은 시스템의 수준, 능력의 범위, 실패하는 반례, 세계와의 연결, 의식에 관한 추가 가정을 하나씩 밝히는 것이다.</p>
        </div>
        <ReviewPrompts questions={[
          "중국어 문답 90점이 강하게 보여 주는 능력은 무엇이고, 이 점수만으로는 보여 주지 못하는 상태는 무엇일까? (답: 4·7절)",
          "튜링의 모방 게임과 설의 중국어 방은 질문을 각각 어느 쪽으로 바꿔 놓을까? (답: 8·9절)",
          "방 안 작업자가 이해하지 못하니 시스템 전체도 이해하지 못한다고 결론을 내리려면 어떤 전제가 필요할까? (답: 3·9절)",
        ]} />
      </LessonSection>
    </div>
  );
}
