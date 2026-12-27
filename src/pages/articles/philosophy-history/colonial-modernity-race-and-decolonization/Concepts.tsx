import TermBreakdown from "@/components/articles/term-breakdown";
import ShortExplainer from "@/components/viz/ShortExplainer";
import SelectionLoopViz from "./viz/SelectionLoopViz";
import { NAMES_SHORT, NEED_SHORT, PICTURE_SHORT } from "./viz/sections.shorts";

export default function Concepts() {
  return (
    <>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 노예제 폐지 뒤의 인종 질서와 식민 통치, 달라진 철학의 대상</h2>
        <div className="mb-8"><ShortExplainer spec={PICTURE_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            뒤부아는 미국에서 노예제가 끝난 뒤에도 분리와 폭력, 정치적 박탈이 흑인의 삶과 자기 인식을 만드는 현실을 역사·통계·사회학과 철학으로 분석했다. 자유를 법적 지위만으로 재기 어려운 까닭이 여기에 있다.
          </p>
          <p className="leading-8">
            파농은 프랑스 식민 체제와 알제리 해방 투쟁 속에서 인종화된 몸과 언어, 정신의학과 폭력을 하나로 이었다. 식민 지배는 영토를 다스리는 데 그치지 않고 사람이 자신과 타인을 보는 범주까지 만든다.
          </p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          자유를 선언하는 일과 실제 생활 조건 사이에는 간격이 남는다.
        </p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 억압의 경험을 개인의 낮은 자존감으로 치료하면 제도가 남는다</h2>
        <div className="mb-8"><ShortExplainer spec={NEED_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            지배 집단의 평가를 거듭 예상하다 보면 자기 검열과 갈라진 충성, 불확실성이 생길 수 있다. 상담과 개인의 회복은 필요하지만, 학교 분리와 고용 차별, 국가 폭력이 그대로라면 원인은 계속 작동한다.
          </p>
          <p className="leading-8">
            거꾸로 모든 개인 경험을 구조가 완전히 결정한다고 말하면 저항과 창조, 연대와 내부의 차이가 사라진다. 제약과 행위자성은 같은 시간줄에 놓고 보아야 한다.
          </p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          마음의 상처는 사회적 원인과 이어 보되 둘을 같은 것으로 만들지는 않는다.
        </p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 이중의식·식민 주체 형성·탈식민 실천, 세 이름</h2>
        <div className="mb-8"><ShortExplainer spec={NAMES_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            이중의식은 인종화된 사람이 자기 경험을, 그리고 지배 사회가 자신을 낮춰 보는 시선을 함께 의식하면서 생기는 긴장이다. 식민 주체 형성은 언어·교육·법·폭력과 욕망이 피지배자를 열등한 타자로 만들고 그 시각이 자기 이해에까지 스며드는 과정을 가리킨다.
          </p>
          <p className="leading-8">
            탈식민 실천은 독립 국기와 정부를 세우는 일에 더해 지식·문화·경제·심리와 제도의 위계를 바꾸려는 행동이다. 세 개념은 차례로 개인의 경험, 지배 구조, 변화의 실천에 중심을 둔다.
          </p>
        </div>
        <TermBreakdown
          title="식민 근대의 주체를 읽는 세 개념"
          items={[
            { term: "이중의식", description: "자기 경험과, 지배 사회가 자신을 낮춰 보는 시선을 함께 의식하며 생기는 긴장이다.", example: "지원자가 자기 능력과 평가자의 인종화된 기대를 동시에 계산한다.", boundary: "인종 집단에 타고난 심리나 개인 질환이 아니다." },
            { term: "식민 주체 형성", description: "언어·교육·법·폭력과 욕망이 피지배자를 열등한 타자로 만들고 자기 이해에 스며드는 과정이다.", example: "지배 언어의 억양을 능력과 문명의 기준으로 쓴다.", boundary: "피지배자의 행동과 저항이 완전히 사라진다는 뜻은 아니다." },
            { term: "탈식민 실천", description: "정치 독립과 함께 지식·문화·경제·심리와 제도의 위계를 바꾸려는 행동이다.", example: "시험 기준과 교육 투자, 평가 권한을 함께 고친다.", boundary: "국가 독립 한 번으로 끝나는 사건이 아니다." },
          ]}
        />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          느낌의 층, 권력이 작동하는 과정, 함께 바꾸는 층을 나눠 읽는 것이다.
        </p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 지원서에서 만들어진 시선이 다시 제도로 돌아가는 길</h2>
        <div className="mb-8"><SelectionLoopViz /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            평가자는 특정한 억양과 학교를 능력의 신호로 읽고, 40명이 처한 조건을 개인의 부족 탓으로 돌릴 수 있다. 탈락이 다시 좋은 교육과 직업에 닿을 길을 좁히면 다음 지원 집단의 자원 격차는 커진다.
          </p>
          <p className="leading-8">
            지원자는 지배 기준에 맞춰 말하거나 그 기준을 비판하는 이중 전략을 쓸 수 있다. 학교는 점수의 예측력, 집단별 기회와 결과, 편견 신고와 당사자 증언을 함께 보고 기준과 투자를 고쳐야 한다.
          </p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          100명 사례의 결과가 다음 출발 조건으로 되돌아오는 고리다.
        </p>
      </section>
    </>
  );
}
