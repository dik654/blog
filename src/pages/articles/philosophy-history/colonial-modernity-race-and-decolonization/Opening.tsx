import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../../world-systems/FlowRail";
import NumericPath from "../../world-systems/NumericPath";
import { BLACK_BOX_SHORT, CASE_SHORT, OVERVIEW_SHORT } from "./viz/sections.shorts";

export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 같은 지원서 100장, 기준을 누가 만들었느냐에 따라 다르게 읽힌다</h2>
        <div className="mb-8"><ShortExplainer spec={OVERVIEW_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            어느 학교가 지원서 100장을 같은 시험 점수로 심사한다고 해 보자. 그런데 40명은 분리된 학교와 언어 차별, 낮은 교육 투자 탓에 같은 준비 기회를 얻지 못했고, 평가자는 그런 조건을 능력 부족으로 읽을 수 있다.
          </p>
          <p className="text-lg leading-8">
            19~20세기의 인종·식민 철학은 추상적 인간과 보편 규칙이 누구의 경험을 기준으로 삼았는지 물었다. 뒤부아는 『흑인의 영혼(The Souls of Black Folk)』(1903)에서 인종화된 사회에서 자신을 타인의 시선으로 보는 이중의식을 분석했고, 파농은 『검은 피부, 하얀 가면』(1952)과 『대지의 저주받은 사람들』(1961)에서 식민 언어와 폭력, 욕망이 주체를 만드는 과정을 파고들었다.
          </p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          형식으로는 같은 대우와 역사적으로 다른 조건이 이 한 사례 안에 함께 놓인다.
        </p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 제도·타인의 시선·자기 이해·집단 행동</h2>
        <div className="mb-8"><ShortExplainer spec={BLACK_BOX_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            법과 학교, 주거와 노동시장의 제도는 자원과 이동 경로를 다르게 만들고, 지배 집단의 언어와 이미지는 누구를 정상이고 유능하며 문명적이라고 볼지 정한다. 사람은 그 시선을 예상하면서 자기 행동과 목표를 바꾸기도 한다.
          </p>
          <p className="leading-8">
            그렇다고 억압받는 사람이 수동적인 결과물에 머무는 것은 아니다. 이중의 시선에서 지배 질서의 모순을 읽어 내고, 연구와 문화, 조직과 해방 투쟁으로 자기 이해와 제도를 바꾸려 한다.
          </p>
        </div>
        <FlowRail
          title="보편 규칙 속 배제를 찾는 순서"
          steps={[
            { actor: "제도", movement: "교육·언어·주거·고용의 조건을 다르게 만든다.", receives: "100명의 다른 출발점" },
            { actor: "시선과 자기 이해", movement: "평가를 예상하며 행동과 목표를 조정한다.", receives: "이중의식과 식민 주체" },
            { actor: "탈식민 실천", movement: "자료·문화·조직과 제도를 함께 바꾼다.", receives: "새 기준과 남은 권력" },
          ]}
        />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          그래서 차별은 개인 마음속 편견 하나로 줄일 수 없다.
        </p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 100명 중 40명의 준비 조건을 지우면 같은 시험도 다른 비용을 숨긴다</h2>
        <div className="mb-8"><ShortExplainer spec={CASE_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            100명 모두 같은 시험을 치르지만 40명은 낮은 교육 투자와 언어 차별을 겪었다고 가정하자. 합격선 하나만 보면 100명에게 같은 규칙을 적용한 셈인데, 준비 자원과 평가 언어는 같지 않았다.
          </p>
          <p className="leading-8">
            그렇다고 40명을 하나의 경험으로 묶거나 결과를 미리 정해 둘 수도 없다. 개인별 점수와 선택, 집단별 제도 조건, 평가 기준의 타당성은 저마다 다른 자료로 확인해야 한다.
          </p>
        </div>
        <NumericPath
          title="같은 시험을 보는 100명의 다른 조건"
          steps={[
            { label: "전체 지원", value: "100명", detail: "같은 시험과 합격선을 적용한다." },
            { label: "불리한 조건", value: "40명", detail: "교육 투자·언어 차별을 겪었다고 가정한다." },
            { label: "형식 규칙", value: "1개", detail: "똑같이 적용해도 조건 차이는 사라지지 않는다." },
            { label: "검사 자료", value: "개인+집단+제도", detail: "점수·기회·결과와 증언을 잇는다." },
          ]}
        />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          형식이 똑같다는 것과 실제 조건이 똑같다는 것은 숫자로 따로 적어야 한다.
        </p>
      </section>
    </>
  );
}
