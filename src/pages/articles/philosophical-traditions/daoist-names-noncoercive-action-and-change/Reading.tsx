import ShortExplainer from "@/components/viz/ShortExplainer";
import { CitationBlock } from "@/components/ui/citation";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import SourceApplication from "../../world-systems/SourceApplication";
import { COMPARE_SPEC, LIMITS_SPEC, SOURCE_SPEC } from "./viz/section-flows.shorts";

const REVIEW = [
  "물을 40·30·30으로 나눠 보내는 선택은 무행동이 아닌데 왜 무위 사례가 될 수 있을까? (답: 3·4절)",
  "이름은 계획을 돕는 동시에 어떤 욕망과 경쟁을 만들 수 있을까? (답: 5·6절)",
  "무위를 현대의 규제 철폐나 방치와 곧바로 같다고 할 수 없는 이유는 무엇일까? (답: 7·10절)",
];

/** 8~10절: 원문 구절, 번역의 갈림길, 넘겨 말하지 않을 범위. */
export default function Reading() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 『도덕경』 1·2·37장의 이름과 무위</h2>
        <ShortExplainer spec={SOURCE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">1장은 말할 수 있는 도는 늘 그대로인 도가 아니고, 이름 붙일 수 있는 이름은 늘 그대로인 이름이 아니라는 말로 시작한다. 2장은 아름다움과 추함, 어려움과 쉬움이 서로를 낳는다고 놓은 뒤 성인의 무위를 말한다.</p>
          <p className="leading-8">37장은 도가 늘 무위이면서도 이루지 않는 것이 없다고 적고(道常無為而無不為), 제후와 왕이 이를 지킬 수 있으면 만물이 스스로 변할 것이라고 잇는다(萬物將自化). 2절에서 말한 ‘스스로 변할 여지’의 원문 근거가 이 구절이다.</p>
          <p className="leading-8">세 장을 함께 놓고 보면 무위는 이름과 욕망이 만든 과도한 조작을 줄이고 사물의 변화를 차지하지 않는 태도와 이어진다. 다만 편집 시기와 판본, 각 장의 층위를 따져야 하므로 한 저자가 완성한 체계처럼 단정할 수는 없다.</p>
        </div>
        <SourceApplication source="Chinese Text Project · Dao De Jing (James Legge 역)" excerpt="The Dao in its regular course does nothing (for the sake of doing it), and so there is nothing which it does not do" application="1·2·37장의 이름·상호 구분·무위를 물 100의 두 개입 방식에 대입한다." />
        <CitationBlock source="Dao De Jing 1, 2, 37, Chinese Text Project" citeKey={1} href="https://ctext.org/dao-de-jing/ens">『도덕경』의 한문 원문, 판본·출토문헌 대조와 James Legge 영어 번역을 제공하는 고전 원문 데이터베이스다. 사이트가 자동 조회를 막아 2026-09-02 Wayback 사본으로 37장 Legge 번역 문장을 2차 확인했다(2026-10-09).</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">작은 개입도 상황에 따라 실패할 수 있다. 그래서 원문의 이름·대립·무위를 하나의 공식으로 뭉치지 않는다.</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 무위를 목적 없는 행동 하나로 고정하기 어려운 이유</h2>
        <ShortExplainer spec={COMPARE_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">무위는 비행동, 비강제적 행동, 애쓰지 않는 행동, 목적을 앞세우지 않는 행동 등으로 옮겨져 왔다. 어떤 해석은 행위자의 의도를 가운데 두고, 다른 해석은 사물에 이름과 가치를 부여하는 판단을 가운데 둔다.</p>
          <p className="leading-8">수문 사례에서도 둘째 선택이 성공했다는 숫자만으로는 무위가 증명되지 않는다. 관리자의 의도와 물길의 조건, 다른 사람에게 넘긴 비용을 봐야 한다. 이 개념은 효율 85라는 결과가 아니라 개입의 성격을 묻는 도구다.</p>
        </div>
        <SourceApplication source="Stanford Encyclopedia of Philosophy · Laozi" excerpt="does not mean total inaction" application="무위를 비행동·비강제·비목적 등 경쟁 번역으로 나누고 수문 사례의 동작 횟수와 개입 성격을 구분한다." />
        <CitationBlock source="Stanford Encyclopedia of Philosophy, Laozi" citeKey={2} href="https://plato.stanford.edu/entries/laozi/">『노자』의 도·덕·자연·무위 해석과 판본·저자 문제를 검토하는 동료 검토 철학 개관이다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">원문의 여러 장은 이어 읽었지만 단일 체계로 만들지는 않았다. 현대 연구가 보여 주는 번역의 갈림길도 그대로 남는다.</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 도가를 ‘자연에 맡기라’나 현대 효율론으로 줄이지 않기</h2>
        <ShortExplainer spec={LIMITS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">『노자』와 『장자』, 황로 사상과 종교 도교는 저자도 시대도 실천도 서로 다르며, 도가라는 이름부터가 후대의 분류다. 수문 사례 하나로 모든 도가 전통의 우주론·수양·정치를 대표할 수는 없다.</p>
          <p className="leading-8">무위를 곧장 시장에 맡기기나 규제 없애기, 관리자가 손을 떼는 일과 같다고 할 수도 없다. 지금의 권력과 이미 굳은 흐름이 누구에게 유리한지부터 확인한 다음, 어떤 개입이 억지이고 어떤 개입이 막힌 흐름을 여는지 따져야 한다.</p>
        </div>
        <ReviewPrompts questions={REVIEW} />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">번역의 경쟁 해석과 수치 사례의 한계까지 확인했다. 위의 질문으로 다른 개입도 검사해 보자.</p>
      </section>
    </>
  );
}
