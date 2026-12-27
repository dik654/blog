import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import SourceApplication from "../../world-systems/SourceApplication";
import { COMPARISON_SHORT, LIMITS_SHORT, SOURCE_SHORT } from "./viz/sections.shorts";

export default function Reading() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 뒤부아의 이중의식은 타고난 분열이 아니라 억압적 환경에서 생긴다</h2>
        <div className="mb-8"><ShortExplainer spec={SOURCE_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            Stanford 철학백과는 이중의식을 백인이 지배하는 사회의 인종적 억압과 평가 때문에 생기는 내적 이중성으로 설명한다. 생물학적 인종에 고정된 심리가 아니라 역사적·사회문화적 조건에서 만들어진 경험이라는 뜻이다.
          </p>
          <p className="leading-8">
            뒤부아는 개인의 느낌만 적지 않고 역사 연구와 통계 조사, 사회 해석을 함께 썼다. 100명 사례에서도 증언과 집단 자료, 제도 기록은 하나가 다른 하나를 대신하지 않고 서로 이어져야 한다.
          </p>
        </div>
        <SourceApplication
          source="Stanford Encyclopedia of Philosophy · Double Consciousness"
          excerpt="a persistent form of consciousness"
          application="이중의식을 생물학적 특성이 아니라 인종화된 억압과 타인의 평가가 만든 경험으로 읽게 된다."
        />
        <CitationBlock source="Stanford Encyclopedia of Philosophy, Double Consciousness" citeKey={1} href="https://plato.stanford.edu/entries/double-consciousness/">
          뒤부아 개념을 둘러싼 역사·해석 논쟁과 사회적 조건을 다루는 대학 편집 참고문헌이다.
        </CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          이 개념은 개인의 병리보다 사회적 관계로 읽어야 한다.
        </p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 파농이 보는 독립 뒤: 식민 폭력은 정치와 문화에 남는다</h2>
        <div className="mb-8"><ShortExplainer spec={COMPARISON_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            Stanford의 식민주의 개관에 따르면 파농은 인종화된 주체성과 식민 폭력, 해방 투쟁과 독립 뒤 통치의 위험을 함께 분석했다. 다만 폭력이 식민 질서의 토대였다는 진단은 모든 폭력을 낭만화하는 주장과 구분해야 한다.
          </p>
          <p className="leading-8">
            정치적으로 독립한다고 교육 언어와 토지 소유, 국제 경제와 엘리트 권력이 저절로 바뀌지는 않는다. 탈식민은 한 번의 사건이라기보다 여러 층에 걸친 긴 과정이다.
          </p>
        </div>
        <SourceApplication
          source="Stanford Encyclopedia of Philosophy · Colonialism"
          excerpt="effects of European colonialism on identity"
          application="파농의 주체 분석과 식민 폭력, 해방과 독립 뒤 통치 문제가 한 과정으로 이어진다."
        />
        <CitationBlock source="Stanford Encyclopedia of Philosophy, Colonialism" citeKey={2} href="https://plato.stanford.edu/entries/colonialism/">
          식민주의의 정당화와 비판, 파농의 탈식민 이론을 역사적으로 설명한다.
        </CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          자기 인식을 분석하던 물음이 여기서는 해방과 국가를 세우는 문제로 넓어진다.
        </p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 뒤부아와 파농은 모든 흑인·식민 경험의 한 목소리가 아니다</h2>
        <div className="mb-8"><ShortExplainer spec={LIMITS_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            뒤부아의 미국과 파농의 카리브·프랑스·알제리는 법과 언어, 계급과 정치 조직이 서로 달랐고 두 사람의 사상도 살아가는 동안 변했다. 이중의식과 식민 주체라는 말이 모든 경험을 자동으로 설명해 주지는 않는다.
          </p>
          <p className="leading-8">
            여성주의와 원주민 철학, 라틴아메리카 해방철학, 아시아·아프리카 각 지역의 반식민 사상과 비판은 따로 따라가야 한다. 이 글이 맡는 것은 보편 규칙이 역사적 배제를 숨기는 한 갈래뿐이다.
          </p>
        </div>
        <ReviewPrompts
          questions={[
            "같은 시험을 본 100명 중 40명의 조건을 따로 기록해야 하는 이유는 무엇일까? (답: 3·7절)",
            "이중의식·식민 주체 형성·탈식민 실천은 각각 어느 층을 설명할까? (답: 6절)",
            "정치 독립 뒤에도 탈식민 과제가 남는 이유는 무엇일까? (답: 9·10절)",
          ]}
        />
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          성별·계급·지역·시기에 따른 내부 차이는 끝까지 남겨 둔다.
        </p>
      </section>
    </>
  );
}
