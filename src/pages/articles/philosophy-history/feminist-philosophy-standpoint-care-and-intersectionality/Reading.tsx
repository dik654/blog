import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import SourceApplication from "../../world-systems/SourceApplication";
import { COMPARISON_SHORT, LIMITS_SHORT, SOURCE_SHORT } from "./viz/sections.shorts";

export default function Reading() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 여성을 더하는 데서 멈추지 않는 철학</h2>
        <div className="mb-8"><ShortExplainer spec={SOURCE_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            Stanford 철학백과의 페미니즘 철학 개관은 역사와 접근 방법, 기존 철학 분야에 대한 개입, 이 분야 고유의 주제를 함께 다룬다. 윤리와 인식론에서 형이상학과 언어철학에 이르기까지, 기본 개념이 누구의 관점을 보편으로 삼았는지를 따져 묻는다.
          </p>
          <p className="leading-8">
            페미니즘이라는 이름 아래에는 자유주의·급진·사회주의 관점이 있고 흑인·탈식민 관점과 퀴어·장애 관점도 있어 그 사이의 이견이 함께 담긴다. 이 목록이 보여 주는 것은 합의된 하나의 교리라기보다 무엇이 배제됐는가를 놓고 이어진 논쟁이다.
          </p>
        </div>
        <SourceApplication
          source="Stanford Encyclopedia of Philosophy · Feminist Philosophy"
          excerpt="interventions in philosophy"
          application="페미니즘 철학은 기존 정전에 여성을 추가하는 목록보다 지식·윤리·형이상학의 전제를 고치는 작업으로 읽힌다."
        />
        <CitationBlock source="Stanford Encyclopedia of Philosophy, Feminist Philosophy" citeKey={1} href="https://plato.stanford.edu/archives/sum2021/entries/feminist-philosophy/">
          페미니즘 철학의 역사·방법·분야별 개입과 주제를 안내하는 학술 개관이다.
        </CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          바뀐 것은 다루는 대상만이 아니라 철학의 질문과 방법 자체다.
        </p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 단일 축의 법과 통계가 놓친 흑인 여성</h2>
        <div className="mb-8"><ShortExplainer spec={COMPARISON_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            교차성은 단일 축 법의 문제를 비판하면서 발전했다. 그 법에서는 흑인 여성이 인종 차별을 주장하면 흑인 남성이 받은 대우에 견주어 판단했고, 성차별을 주장하면 백인 여성이 받은 대우에 견주었다. 어느 비교 집단에도 맞지 않으면 그 사람만 겪는 차별은 사라질 수밖에 없었던 것이다.
          </p>
          <p className="leading-8">
            교차성이라는 말은 오늘날 널리 쓰이지만 논쟁이 끝난 것은 아니다. 범위를 어디까지 잡을지, 개인의 경험과 거시 제도를 어떻게 이을지, 억압과 특권을 함께 볼 것인지를 두고도 의견이 갈리니, 용어가 성공했다고 비판까지 마무리된 셈은 아니다.
          </p>
        </div>
        <SourceApplication
          source="Stanford Encyclopedia of Philosophy · Feminist Perspectives on Power"
          excerpt="single-axis frameworks"
          application="교차성은 정체성을 나열하는 말이 아니라 단일 축 법과 제도가 만든 구체적 누락을 찾는 도구가 된다."
        />
        <CitationBlock source="Stanford Encyclopedia of Philosophy, Feminist Perspectives on Power" citeKey={2} href="https://plato.stanford.edu/entries/feminist-power/">
          권력·지배·교차성의 계보, 쓰임과 내부 비판을 다루는 학술 개관이다.
        </CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          여러 정체성을 늘어놓는 표어보다 제도가 어디서 실패했는지를 봐야 한다.
        </p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 서구 여성의 역사 하나도, 만능 틀도 아니다</h2>
        <div className="mb-8"><ShortExplainer spec={LIMITS_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            서구의 참정권과 대학 제도를 중심으로 연표를 짜면 식민지 여성, 원주민·흑인·라틴계 여성, 아시아·아프리카의 사상과 운동은 뒤늦게 덧붙인 항목이 되기 쉽다. 같은 용어라도 나라마다 다른 법과 노동·가족 제도 속에서는 다르게 작동한다.
          </p>
          <p className="leading-8">
            승진 100명 사례는 교차 분석의 입구일 뿐이며, 개인을 범주의 조합에 가두지 않는다. 실제로 판정하려면 충분한 표본과 당사자의 서술, 비교할 수 있는 업무 기록, 이의를 제기할 절차가 있어야 한다.
          </p>
        </div>
        <ReviewPrompts
          questions={[
            "여성 20%와 남성 30%의 차이가 원인 설명이 아닌 이유는 무엇일까? (답: 2·3절)",
            "입장 인식론은 관점이 저절로 진리가 된다는 주장과 어떻게 다를까? (답: 5·6절)",
            "교차성이 단일 축 법과 통계에서 찾아내는 누락은 무엇일까? (답: 7·9절)",
          ]}
        />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          지역·인종·계급·성별 정체성의 내부 차이와 자료의 경계는 마지막까지 남겨 둔다.
        </p>
      </section>
    </>
  );
}
