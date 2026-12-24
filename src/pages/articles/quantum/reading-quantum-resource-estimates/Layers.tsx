import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RESOURCE_LAYERS_SHORT } from "./viz/layers.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(layers) → 3(walk). 숫자는 ../reading-quantum-resource-estimates.tsx 머리 주석(2026-12 기준 논문 보고값). */
export default function Layers() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 헤드라인의 큐비트 수는 어느 층의 숫자인지부터 물어야 합니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            뉴스에서 RSA-2048을 풀려면 큐비트가 2,000만 개라고 하더니 어느 날은 100만 개 미만, 또 어느 날은 10만 개 미만이라고 합니다. 2019년의 2,000만에서 2026년 초의 10만 미만(저자 주장)까지 7년 사이 200배 가까이 내려갔고, 모두 같은 문제를 푸는 Shor 알고리즘의 추정입니다. 이 글은 이런 숫자를 받았을 때 무엇을 물어야 하는지를 다룹니다.
          </p>
          <p className="leading-7">
            답의 절반은 위험 글이 이미 정리했습니다. <Link to="/cs/crypto/quantum-computing-and-cryptographic-risk#comparison">9절</Link>이 논리 자원과 물리 장치를 구분하는 이유와 한 문장 비교의 위험을 다루고, <Link to="/cs/quantum/shor-algorithm-circuit-and-cost#estimates">Shor 글</Link>이 Toffoli 수를 표로 모았습니다. 이 글은 그 위에서 추정서를 층별로 읽는 법, 하나를 손으로 따라가는 법, 변천을 읽는 법에 집중합니다.
          </p>
          <p className="leading-7">
            먼저 <Link to="/cs/quantum/quantum-error-correction-surface-code">표면 부호 글</Link>의 거리와 Λ를, <Link to="/cs/quantum/fault-tolerant-gates-magic-states-decoders">부호 위의 게이트 글</Link>의 공장과 반응 시간을 읽었다고 가정합니다. 이 글은 날짜에 민감해 2026-12 기준이고, 갱신하기 쉽게 변천 표를 따로 떼었습니다.
          </p>
        </div>
        <ContentBoundary article="reading-quantum-resource-estimates" />
      </section>

      <section id="layers" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 추정서는 알고리즘, 오류 정정, 하드웨어 가정의 세 층으로 읽습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            첫째 층은 알고리즘입니다. 논리 큐비트가 몇 개 필요하고 Toffoli를 몇 개 쓰는지가 나오고, 하드웨어와 무관합니다. 둘째 층은 오류 정정으로 부호와 거리, 공장 수, 패치 배치를 정해 논리 큐비트를 물리 큐비트로, Toffoli를 시간으로 바꿉니다. 셋째 층은 하드웨어 가정으로 물리 오류율, 주기 시간, 반응 시간, 연결 방식입니다.
          </p>
          <p className="leading-7">
            이 구분이 필요한 이유는 층마다 틀릴 수 있는 방식이 다르기 때문입니다. 첫째 층은 계산으로 검증되고, 둘째 층은 시뮬레이션과 설계에 기대며, 셋째 층은 아직 존재하지 않는 장치의 사양입니다. 같은 헤드라인 숫자도 어느 층에서 줄어든 것인지에 따라 믿는 정도가 달라집니다.
          </p>
          <p className="leading-7">
            2019년, 2025년, 2026년의 주요 RSA 추정서가 공통으로 쓴 셋째 층은 물리 오류 0.1%, 주기 1 마이크로초, 반응 10 마이크로초, 평면 이웃 연결입니다. 초록에 적힌 값을 직접 확인했습니다. 지금 장치보다 조금 나은 초전도 방식의 사양을 100만 배 규모로 키운 것입니다.
          </p>
        </div>
        <ShortExplainer spec={RESOURCE_LAYERS_SHORT} />
      </section>

      <section id="walk" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 2025년 추정서의 897,864를 손으로 따라가 봅니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            이 추정서의 구조는 단순합니다. 입력 레지스터 1,280개는 계산 동안 대부분 기다리므로 쉬는 큐비트를 묶어 저장하는 방식으로 개당 약 430개에 넣고, 계산에 쓰는 131개는 일반 패치로 개당 1,352개를 쓰며, 계산과 공장 구역은 7×18패치로 잡습니다. 거리 25는 주기당 10⁻¹⁵를 맞추는 값입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 물리 큐비트 897,864"
          question="논리 큐비트와 패치 구성에서 물리 큐비트 합계가 어떻게 나오나요?"
          scope="2025년 추정서 본문에서 읽은 값입니다. 일반 패치는 2×(25+1)²=1,352개이고, 쉬는 큐비트는 묶어 저장하는 방식에서 430개입니다."
          steps={[
            {
              label: "쉬는 입력",
              expression: "1,280 × 430",
              result: "550,400",
              reason: "계산 중 거의 건드리지 않는 입력 레지스터를 압축해 저장합니다. 이 구역이 합계의 61%입니다.",
            },
            {
              label: "활성 논리 큐비트",
              expression: "131 × 1,352",
              result: "177,112",
              reason: "일반 패치로 계속 연산하는 큐비트 131개입니다.",
            },
            {
              label: "계산·공장 구역",
              expression: "7 × 18 = 126패치, 126 × 1,352",
              result: "170,352",
              reason: "격자 수술과 매직 상태 공급이 일어나는 구역입니다.",
            },
            {
              label: "합계",
              expression: "550,400 + 177,112 + 170,352",
              result: "897,864",
              reason: "논리 큐비트는 1,280 + 131 + 126 = 1,537개이므로 평균 물리 584개입니다. 논문은 이 값을 100만 미만이라고 적었습니다.",
            },
          ]}
          conclusion="합계의 절반 넘게는 쉬고 있는 입력이 차지하고 계산하는 큐비트는 일부입니다."
          caveats={["본문은 활성 논리 큐비트의 최댓값을 1,409개라고 적은 곳이 있고, 표에는 1,399개가 적혀 있으며 이 글은 둘의 차이를 설명한 문장을 읽지 못했습니다. 위 1,537은 쉬는 패치와 공장 구역까지 센 값입니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            2025년 추정서의 논리 큐비트는 표 5가 1,399, 본문 합계가 1,537(활성 최댓값 1,409)이며, 이 글은 쉬는 패치까지 센 1,537을 씁니다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            시간도 같은 방식으로 따라갑니다. 논문은 한 번 실행이 약 12.07시간이고 기대 실행 횟수가 9.2번이며 총 시간은 4.96일이라고 적었습니다. 12.07시간에 9.2를 곱하면 약 111시간, 곧 4.6일이라 논문의 값과 정확히 맞지 않는데 이 차이를 풀이한 문장은 읽은 범위에 없습니다. 이 글은 논문의 4.96일을 씁니다.
          </p>
        </div>
      </section>
    </>
  );
}
