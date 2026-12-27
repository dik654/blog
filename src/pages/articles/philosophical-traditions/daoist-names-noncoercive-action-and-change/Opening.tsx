import ShortExplainer from "@/components/viz/ShortExplainer";
import FlowRail from "../../world-systems/FlowRail";
import NumericPath from "../../world-systems/NumericPath";
import WaterSplitViz from "./viz/WaterSplitViz";
import { ACTION_SPEC, LINKS_SPEC, OVERVIEW_SPEC } from "./viz/section-flows.shorts";

const FLOW = [
  { actor: "이름과 기준", movement: "성공·좋음·소유의 경계를 만든다.", receives: "계획할 언어와 경쟁 욕망" },
  { actor: "행위자", movement: "정한 목표를 물길과 사람에게 적용한다.", receives: "도달량과 예상 밖의 손실" },
  { actor: "사물의 변화", movement: "흙·물·논의 반응으로 다음 행동을 되돌린다.", receives: "스스로 변할 여지 또는 더 큰 강제" },
];

const CASE = [
  { label: "첫 선택: 한 번에 개방", value: "100", detail: "정한 속도를 그대로 강요" },
  { label: "첫 선택: 넘침·고임", value: "40 손실", detail: "25 넘침 + 15 앞 논 고임" },
  { label: "첫 선택: 실제 도달", value: "60", detail: "첫 선택의 작물 도달량" },
  { label: "둘째 선택: 나눠 조정", value: "85 도달", detail: "60에서 이어지는 값이 아니라 같은 물 100을 40·30·30으로 나눠 보내며 매번 수문을 조정한 결과(손실 15)" },
];

/** 1~4절: 수문 사례를 꺼내고 행동의 양과 개입의 성격을 가른다. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 물을 더 밀수록 논에 덜 닿는 수문</h2>
        <ShortExplainer spec={OVERVIEW_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">저수지의 물 100단위를 아래 논으로 보내야 한다. 수문을 한 번에 끝까지 열면 흙이 무너지고 앞 논에 물이 몰려, 작물에 닿는 물은 60에 그친다. 조금씩 열어 흐름을 확인하면 85가 여러 논에 닿는다고 가정해 보자.</p>
          <p className="text-lg leading-8">더 세게 한다고 늘 결과가 더 좋아지지는 않는다. 『도덕경』의 무위(無為)는 이런 차이를 생각하게 하지만, 아무것도 하지 말라는 명령으로 줄일 수는 없다. 무엇에 이름을 붙이고 욕망하며 억지로 붙잡을 때 흐름이 어떻게 달라지는지까지 함께 봐야 한다.</p>
        </div>
        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">무위를 게으름으로 옮기기 전에, 과한 개입이 흐름을 망치는 사례부터 본다.</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 이름·욕망·개입, 그리고 스스로 변함</h2>
        <ShortExplainer spec={LINKS_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">이름이 있어야 세상을 나누고 비교할 수 있는데, 아름다움·성공·소유 같은 이름은 그 반대편과 경쟁 욕망까지 함께 만든다. 통치자가 원하는 상태를 세밀하게 정해 놓고 밀어붙일수록 현지에서 일어나는 변화와 되먹임은 놓치기 쉽다.</p>
          <p className="leading-8">무위는 행위를 통째로 부정하는 말이라기보다, 자기 목적을 사물에 과하게 강요하는 행위를 경계하는 말로 읽을 수 있다. 자연스러움 역시 손대지 않은 야생만 가리키는 것이 아니라 사물과 사람이 조건에 맞게 스스로 변할 여지를 뜻한다.</p>
        </div>
        <FlowRail title="이름에서 개입으로 가는 세 흐름" steps={FLOW} />
        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">물음은 이제 행동의 양이 아니라 개입의 성격으로 옮겨 간다. 물 100이 지나는 두 경로를 나눠 보자.</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 물 100단위, 한 번에 밀까 나눠 보낼까</h2>
        <WaterSplitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">첫 선택은 물 100을 한 번에 보내는 것이다. 25가 둑 밖으로 넘고 15가 앞 논에 고여, 작물 뿌리에는 60이 닿는다. 둘째 선택은 40·30·30으로 나눠 보내며 매번 수문을 조정하는데, 손실은 15로 줄고 85가 도달한다.</p>
          <p className="leading-8">이 숫자는 실제 수리 공학의 측정값이 아니라 억지 개입과 되먹임의 차이를 보려고 세운 예다. 둘째 선택도 분명히 행동한다. 수문을 만들고 열고 지켜본다. 다만 처음 정한 속도를 현실에 끝까지 강요하지 않을 뿐이다.</p>
        </div>
        <NumericPath title="물 100을 보내는 두 방식" steps={CASE} />
        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">이름과 목적이 개입을 키우는 경로를 앞에서 봤다면, 이번에는 같은 100이 실제로 어디에 닿는지 세었다.</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 행동의 양보다 흐름을 거스르는 힘</h2>
        <ShortExplainer spec={ACTION_SPEC} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">수문을 한 번에 여는 쪽은 짧은 시간에 큰 동작을 하고, 나눠 여는 쪽은 작은 동작을 여러 번 한다. 동작 횟수만 세면 오히려 둘째가 더 많이 행동한 셈이다. 무위의 핵심을 동작량으로 잡으면 이 차이를 설명할 길이 없다.</p>
          <p className="leading-8">갈림길은 물길을 하나의 명령에 굴복시킬지, 물의 속도·흙의 상태·아래 논의 흡수에 맞춰 조정할지에 있다. 목적과 소유를 과하게 붙드는 행위가 줄어들수록 대상에서 일어나는 변화가 다음 행동을 이끌 수 있다.</p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">무위는 무행동과 다르다. 그렇다면 행동의 목표와 욕망은 이름에서 어떻게 만들어질까?</p>
      </section>
    </>
  );
}
