import ShortExplainer from "@/components/viz/ShortExplainer";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import SourceApplication from "../../world-systems/SourceApplication";
import { CitationBlock } from "@/components/ui/citation";
import { SOURCE_SHORT, COMPARISON_SHORT, LIMITS_SHORT } from "./viz/sections.shorts";

export default function Reading() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. Stanford 개관이 그리는 묵가의 폭</h2>
        <div className="mb-8"><ShortExplainer spec={SOURCE_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            Stanford 철학백과는 묵가가 전국시대에 큰 영향을 끼쳤고, 윤리·정치 이론과 언어·지식 논의, 유추 논증과 기술 탐구를 발전시켰다고 설명한다. 뒷날 유가를 중심에 둔 서술에서 묵가의 비중이 작아졌다는 사실은 이와 따로 구분한다.
          </p>
          <p className="leading-8">
            따라서 예산 100 사례는 겸애라는 한 낱말을 보이는 예일 뿐 묵가 전체를 대표하지 않는다. 전쟁 반대와 절용, 능력에 따른 등용, 정치적 통일이 서로 어떻게 얽히는지 함께 읽어야 한다.
          </p>
        </div>
        <SourceApplication
          source="Stanford Encyclopedia of Philosophy · Mohism"
          excerpt="impartial concern for all"
          application="겸애·전쟁 반대·절용과 정치적 통일의 관계를 예산 100 위에 놓고 따져 볼 수 있다."
        />
        <CitationBlock source="Stanford Encyclopedia of Philosophy, Mohism" citeKey={1} href="https://plato.stanford.edu/entries/mohism/">
          2024년 개정된 항목으로, 묵가의 윤리·정치·논리와 역사적 영향을 개관한다.
        </CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          겸애는 구호 하나보다 훨씬 넓은 논쟁 체계 속에서 읽어야 한다.
        </p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 법 하나로는 모자란 ‘법가’라는 이름</h2>
        <div className="mb-8"><ShortExplainer spec={COMPARISON_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            Stanford 철학백과는 법가라는 번역어가 fa를 법률 하나로 좁힐 수 있다고 경고한다. fa는 표준·모범·규정·방법을 두루 가리킬 수 있는 말이다.
          </p>
          <p className="leading-8">
            한비자는 「정법(定法)」 편에서 상앙의 법(法)과 신불해의 술(術)을 종합·보완하는 사람으로 자처했고, 신도의 세(勢)는 별도의 「난세(難勢)」 편에서 옹호하고 보완했다. 「정법」 원문은 신도를 언급하지 않는다.
          </p>
          <p className="leading-8">
            명확한 기준은 친분에 따른 자의성을 줄일 수 있지만, 군주의 권력을 견제하는 권리 보장과 같은 것은 아니다. 그러니 예산이 정확히 집행됐는지와 통치의 목적이 정당한지는 따로 물어야 한다.
          </p>
        </div>
        <SourceApplication
          source="Stanford Encyclopedia of Philosophy · Legalism in Chinese Philosophy"
          excerpt="standards, models, norms, methods"
          application="fa는 법률 하나가 아니라 행정의 표준·방법·직책 통제로 읽힌다."
        />
        <CitationBlock source="Stanford Encyclopedia of Philosophy, Legalism in Chinese Philosophy" citeKey={2} href="https://plato.stanford.edu/entries/chinese-legalism/">
          전국시대 fa 계열의 역사적 맥락과 ‘법가’라는 후대 분류의 한계를 설명한다.
        </CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          현대의 법치와 전국시대의 행정론은 이렇게 갈라 놓는다.
        </p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 현대의 좌우와 법치로 곧장 옮길 수 없는 까닭</h2>
        <div className="mb-8"><ShortExplainer spec={LIMITS_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            고대 문헌은 여러 세대의 편집과 전승을 거쳤고, 학파 이름에도 후대 목록학의 영향이 묻어 있다. 오늘의 좌우나 복지국가, 법치 개념을 그대로 끼워 넣으면 당시의 전쟁·친족·관료제 문제가 시야에서 빠진다.
          </p>
          <p className="leading-8">
            지금까지 본 것은 경쟁하는 기준들이 정책 장부 하나를 어떻게 달리 읽는지 보여 주는 입구까지다. 제국기 유학과 성리학, 불교와의 상호작용, 한국·일본·베트남에서의 변형을 다루려면 시간축을 따로 잡아야 한다.
          </p>
        </div>
        <ReviewPrompts
          questions={["예산 100을 새로 나눈 계산을 적고, 각 학파는 여기에 무엇을 물을까? (답: 3·7절)", "겸애·의례 수양·행정 표준은 같은 정책을 어떻게 다르게 볼까? (답: 6절)", "fa를 현대 법치와 같게 보면 무엇을 놓칠까? (답: 9·10절)"]}
        />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          후대의 분류와 지금의 정치어가 만드는 거리는 끝까지 남겨 둔다.
        </p>
      </section>
    </>
  );
}
