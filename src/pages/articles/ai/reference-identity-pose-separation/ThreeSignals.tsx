import { REF_THREE } from "./viz/sections.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

export default function ThreeSignals() {
  return (
    <section id="three-signals" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">세 신호가 저마다 다른 것을 맡아야 네 각도가 나온다</h2>
        <ShortExplainer spec={REF_THREE} />
      <div className={PROSE}>
        <p className="text-lg leading-8">
          앞의 두 절에서 하나씩 덜어 냈다. 참조 잠재는 자세까지 붙잡을 수 있으니 정체성 전달에서 빼고, 관절 좌표는 방향을 표현하지 못할 수 있으니 방향 전달에서 뺀다. 남는 조합은 관절 좌표가 몸의 배치를, 시점 문구가 향하는 방향을, 어텐션 주입이 정체성을 맡는 분업이다.
        </p>
        <p className="leading-7">
          세 신호는 서로 다른 경로로 들어가므로 원리상 겹치지 않는다. 정체성은 기하를 건드리지 않고, 자세 조건은 인물이 누구인지 모른다. IP-Adapter가 텍스트와 이미지를 분리된 어텐션으로, ControlNet이 공간 조건을 별도 가지로 붙이는 설계도 이 분업과 같은 방향이다.
        </p>
        <p className="leading-7">
          다만 분업이 실제로 성립하는지는 구성마다 다르니 제거 실험으로 확인한다. 신호가 셋이면 켜고 끄는 조합은 2의 3제곱, 곧 8가지다. 전부 돌리지 않아도 전체 구성과 하나씩 뺀 구성을 비교하면 신호마다의 몫이 보인다.
        </p>
      </div>

      <CalculationWalkthrough
        title="계산 장부 · 제거 실험에 드는 이미지 수"
        question="세 신호를 하나씩 빼 보는 실험에는 이미지가 몇 장 필요할까?"
        scope="모두 설명용 가정이다. 각도 4개, 인물 5명, 시드 20개로 놓았다."
        steps={[
          { label: "조건 수", expression: "전체 1 + 하나씩 뺀 3", result: "4가지 (가정)", reason: "전체 구성과 신호를 하나씩 뺀 구성만 비교한다." },
          { label: "조건당 이미지", expression: "4 × 5 × 20", result: "400장 (가정)", reason: "각도·인물·시드를 곱한 값이며, 시드를 늘려야 시드 간 변동을 믿을 수 있다." },
          { label: "합계", expression: "4 × 400", result: "1,600장 (가정)", reason: "세기와 구간까지 훑으면 격자 칸마다 400장이 더 들어서 비용이 빠르게 늘어난다." },
        ]}
        conclusion="한 번에 신호 하나만 바꾸는 설계라야 신호마다의 몫이 분리되는데, 그 대가가 이미지 수다."
        caveats={["인물·시드 수는 가정이며, 필요한 표본 크기는 지표의 변동을 보고 정한다."]}
      />

      <div className={PROSE}>
        <h3 className="mt-8 text-xl font-semibold">각 신호를 뺐을 때 기대하는 모양</h3>
        <p className="leading-7">
          관절 좌표를 빼면 몸의 배치가 요청대로 따라오지 않고, 시점 문구를 빼면 앞뒤를 정하지 못하고, 어텐션 주입을 빼면 매번 다른 인물이 나올 것으로 본다. 셋 다 가설이며, 실제로 그렇게 무너지는지가 제거 실험의 결과다.
        </p>
        <p className="leading-7">
          후면 판정에서는 얼굴 검출 실패를 성공으로 읽는 규칙을 먼저 정해 둔다. 검출 실패와 낮은 유사도의 구분은{" "}
          <Link to="/cs/ai/generative-measurement-controls#identity-metric">계측기 검증</Link>에서 다룬다.
        </p>
      </div>
    </section>
  );
}
