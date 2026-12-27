import TermBreakdown from "@/components/articles/term-breakdown";
import ShortExplainer from "@/components/viz/ShortExplainer";
import GateFeedbackViz from "./viz/GateFeedbackViz";
import { NAMES_SPEC, NEED_SPEC } from "./viz/section-flows.shorts";

const TERMS = [
  { term: "도(道)", description: "만물이 생기고 변하는 길과 흐름을 가리키며, 하나의 고정된 대상 이름으로는 다 담기 어려운 개념이다.", example: "물·흙·논이 서로 반응하는 실제 흐름을 먼저 본다.", boundary: "서양 철학의 실체나 자연 법칙 하나와 곧바로 같은 말로 놓을 수 없다." },
  { term: "이름의 구분", description: "이름이 차이를 만들어 소통과 행동을 가능하게 하면서 반대편·욕망·경쟁도 함께 만드는 작용이다.", example: "최대 개방을 성공이라고 부르면 실제 도달량 60을 놓칠 수 있다.", boundary: "모든 이름을 버리거나 참·거짓 판단을 포기하라는 뜻은 아니다." },
  { term: "무위(無為)", description: "사물의 흐름을 자기 욕망과 고정된 목적에 맞춰 억지로 조작하는 행위를 줄이는 태도다.", example: "40·30·30으로 물을 보내며 매번 다음 수문 폭을 바꾼다.", boundary: "아무것도 하지 않기, 책임 회피, 작은 행동만 하기와는 다르다." },
  { term: "자연(自然)", description: "글자 그대로 ‘스스로 그러함’이며 무위와 짝을 이루는 말이다. Stanford 철학백과 Laozi 항목은 흔히 ‘naturalness’나 ‘spontaneity’로 옮긴다고 정리한다.", example: "수문을 최대로 열기 전에 물이 지형을 따라 스스로 찾는 흐름부터 살핀다.", boundary: "오늘의 ‘자연환경’이나 사람 손이 전혀 닿지 않은 야생만 가리키는 말로 좁힐 수 없다." },
];

/** 5~7절: 이름이 만드는 욕망, 세 개념, 되먹임을 받는 개입. */
export default function Naming() {
  return (
    <>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 좋고 나쁨의 이름은 욕망과 경쟁도 만든다</h2>
        <ShortExplainer spec={NEED_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">이름이 없으면 소통도 계획도 어렵다. 그러나 어떤 상태를 성공이라고 고정해 두면 모두가 그 지표를 쫓게 된다. 아름다움을 세우면 추함이 생기고, 높은 지위를 귀하게 만들면 그 자리를 차지하려는 경쟁도 커진다.</p>
          <p className="leading-8">도가 문헌이 시험하는 것은 이름을 통째로 버리라는 단순한 처방보다 이름이 만든 구분에 붙들리지 않는 태도다. 수문 사례에 대면, 최대 개방이라는 목표의 이름을 실제 도달량과 혼동하지 않는 일이 된다.</p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">개입의 방향이 이름과 욕망에서 시작될 수 있다면, 이를 말하는 개념 셋을 나눠 붙여 볼 차례다.</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 도·이름의 구분·무위</h2>
        <ShortExplainer spec={NAMES_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">도(道)는 만물이 생기고 변하는 길과 그 흐름을 가리키는데, 고정된 대상 이름 하나로는 다 담기 어렵다. 이름의 구분은 차이를 만들고 행동을 조직하면서 욕망과 대립까지 만드는 셈이다. 무위는 사물의 흐름을 자기 목적에 맞춰 억지로 조작하는 행위를 줄이는 태도다.</p>
          <p className="leading-8">도를 서양 철학의 실체 하나로, 이름을 언제나 거짓인 것으로, 무위를 행동하지 않음으로 하나씩 맞바꾸면 셋 사이의 관계가 끊긴다. 이름을 쓰되 그 한계를 알고, 행동하되 변화를 소유하지 않는 한 묶음으로 읽어야 한다.</p>
        </div>
        <TermBreakdown title="도가의 개입 문제를 읽는 네 개념" items={TERMS} />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">말과 목표는 필요하면서도 현실을 가릴 수 있다. 이 긴장을 안고 세 개념을 물길의 한 과정에 대입해 보자.</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 작은 개입과 되먹임이 100의 물을 살리는 경로</h2>
        <GateFeedbackViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">관리자는 먼저 40을 보내 흙의 침식과 논의 흡수를 살피고, 다음 30을 보낼 때는 수문 폭을 줄인다. 마지막 30이 갈 곳은 물이 덜 간 논이다. 계획은 있지만 단계마다 관찰한 것이 다음 결정을 바꾼다.</p>
          <p className="leading-8">이 방법이 언제나 옳은 것은 아니다. 댐 붕괴처럼 당장 큰 조치가 필요한 때가 있고, 관리자가 무위라는 말로 방치를 정당화할 수도 있다. 억지 개입을 줄이라는 주장은 행동하지 않은 사람의 책임과 결과까지 함께 검사해야 한다.</p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">여기서 무위는 작은 동작 그 자체가 아니라 되먹임을 받는 태도로 좁혀진다. 근거는 『도덕경』의 서로 떨어진 장을 함께 읽어 확인한다.</p>
      </section>
    </>
  );
}
