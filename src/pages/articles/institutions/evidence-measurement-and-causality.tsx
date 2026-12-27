import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "../world-systems/NumericPath";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CHANGE, DATA, CAUSE } from "./evidence-measurement-and-causality/viz/sectionHeads.shorts";
import SourceApplication from "../world-systems/SourceApplication";
import AssignmentCellsViz from "./evidence-measurement-and-causality/viz/AssignmentCellsViz";
import DiffGapViz from "./evidence-measurement-and-causality/viz/DiffGapViz";
import AfterAssignmentViz from "./evidence-measurement-and-causality/viz/AfterAssignmentViz";
import ConfounderForkViz from "./evidence-measurement-and-causality/viz/ConfounderForkViz";
import MeanScatterViz from "./evidence-measurement-and-causality/viz/MeanScatterViz";
import MeterSplitViz from "./evidence-measurement-and-causality/viz/MeterSplitViz";
import ParallelCheckViz from "./evidence-measurement-and-causality/viz/ParallelCheckViz";
import PipelineFaultViz from "./evidence-measurement-and-causality/viz/PipelineFaultViz";
import RepeatScaleViz from "./evidence-measurement-and-causality/viz/RepeatScaleViz";
import SameOneViz from "./evidence-measurement-and-causality/viz/SameOneViz";

export default function Article() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">전기 사용량이 10에서 8로 줄면 장치 덕분일까?</h2>
        <ShortExplainer spec={CHANGE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            전기를 아껴 준다는 장치를 달았더니 사용량이 10에서 8로 줄었다. 장치가 도움이 됐을 수 있다. 날씨가 바뀌었거나 집을 비운 시간이 길어졌을 수도 있다. 줄어든 양을 확인한 다음에는 무엇 때문에 줄었는지 비교해 봐야 한다.
          </p>
          <p className="leading-8">제대로 쟀을까? 비교할 대상을 잘 골랐을까? 그 결과를 다른 곳에도 적용할 수 있을까? 과학 논문과 정책 통계, 상품의 성능을 설명하는 숫자를 볼 때 차례로 던질 수 있는 세 질문이다.</p>
        </div>

        <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">집에서 쓴 전기를 재고 장치가 얼마나 절약해 줬는지 말하기까지 어떤 판단을 거칠까?</p>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">어느 집에서 어떻게 재고 무엇과 비교할까?</h2>
        <PipelineFaultViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">집에서 전기를 어떻게 쓰는지 관찰해 수치로 기록한다. 비교할 집과 기간을 정한 뒤 사용량 차이를 구한다. 그 차이가 장치 때문에 생겼는지, 다른 집에도 결과를 적용할 수 있는지 판단하는 일은 그다음이다.</p>
          <p className="leading-8">처음에 특정한 집만 모았다면 결과를 적용할 범위가 좁아진다. 재는 방법만 바꿔도 기록한 숫자가 달라질 수 있다. 나중에 계산을 정확히 해도 앞에서 생긴 문제는 남는다.</p>
        </div>

        <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">20가구를 두 집단으로 나눠 한쪽에만 장치를 달았다고 가정해 보자.</p>
      </section>
      <section id="case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">A와 B 각각 10가구의 하루 평균 사용량은 처음에 10kWh로 같았다</h2>
        <ShortExplainer spec={DATA} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">A와 B에 각각 10가구가 있다고 하자(가정). 같은 기간 두 집단의 가구당 하루 평균 전력 사용량은 모두 10kWh다. A에만 장치를 설치한 뒤 A는 8kWh, B는 9kWh가 됐다. 계절과 계기, 관측 기간을 기록한다. 이 값은 실제 연구 결과가 아니다.</p>
          <p className="leading-8">A는 2kWh, B는 1kWh 줄었다. A에서 20% 줄어든 것을 전부 장치 덕분이라고 하려면 장치를 달지 않은 B에서도 1kWh 줄어든 이유를 설명해야 한다. 집집마다 얼마를 썼는지와 변동성은 아직 주어지지 않았다.</p>
        </div>

        <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">두 집단의 사용량이 같은 단위로 얼마나 달라졌는지 구했다. 두 변화의 차이는 얼마일까?</p>
      </section>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">A의 변화에서 B의 변화를 한 번 더 뺀다</h2>
        <DiffGapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">A의 변화는 8−10=−2이고 B의 변화는 9−10=−1이다. 두 변화의 차이는 −2−(−1)=−1kWh/가구·일이다. 이 계산에서 음수는 A의 사용량이 더 줄었다는 뜻이다.</p>
          <p className="leading-8">A가 장치를 달지 않았다면 B처럼 1만큼 줄었을까? 그래야 추가로 줄어든 1을 장치의 효과로 해석할 수 있다. 그림에서 마지막에 구한 값은 뺄셈의 결과다. 현실에서도 이 조건이 맞는지는 별도의 근거가 필요하다.</p>
        </div>
        <NumericPath title="(가정) 두 집단의 변화 차이" steps={[{"label": "A의 변화", "value": "−2kWh", "detail": "8−10"}, {"label": "B의 변화", "value": "−1kWh", "detail": "9−10"}, {"label": "두 변화의 차이", "value": "−1kWh", "detail": "동일 추세 가정은 별도"}]} />

        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">뺄셈이 맞아도 비교가 어긋나는 경우를 살펴보자.</p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">계기와 집의 특성, 같은 시기에 일어난 변화가 비교에 미치는 영향</h2>
        <ShortExplainer spec={CAUSE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            같은 물건을 여러 번 재도 계기가 항상 높게 표시하면 틀린 값이 반복된다. 정확한 계기를 써도 서로 다른 기간을 비교하면 날씨나 집에 머문 시간이 달라서 생긴 차이가 섞일 수 있다. 무엇을 같은 조건으로 유지했는지 먼저 적는 이유다.
          </p>
          <p className="leading-8">장치를 원하는 집만 A에 모았다면 원래 절약에 적극적이던 사람들이 많을 수 있다. 장치를 달 때 실내 온도도 바꾸었다면 두 원인이 겹친다. 추가로 줄어든 1을 한 가지 원인으로 설명하려면 이런 차이를 줄이거나 그 영향을 밝혀야 한다.</p>
          <p className="leading-8">비교 집단을 두면 장치를 달지 않아도 생기는 변화를 살필 수 있다. 다만 두 집단에 다른 영향을 준 일이 있다면 같은 1을 빼는 것만으로는 부족하다. 돈이 적게 들고 계산이 쉽다고 좋은 비교가 되는 것은 아니다.</p>
        </div>

        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">잘못 잰 값과 잘못 고른 비교 대상을 구별하는 데 쓰는 용어를 알아보자.</p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">반복성과 반사실, 교란은 어떤 문제를 가리킬까?</h2>
        <ConfounderForkViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">같은 조건에서 여러 번 잰 값이 서로 가까운 성질을 반복성이라고 한다. 측정 결과의 불확실성을 따질 때는 반복할 때마다 달라지는 정도와 함께 교정과 환경, 측정 방법에 관한 정보도 본다. 화면에 0.1kWh 단위로 표시된다고 전체 불확실성이 ±0.1kWh라고 단정할 수는 없다.</p>
          <p className="leading-8">A가 장치를 달지 않았다면 어떤 결과가 나왔을까? 이렇게 실제와 다른 조건에서 얻었을 결과를 반사실이라고 한다. 같은 집에서 같은 시각에 설치와 미설치를 모두 관찰할 수 없으므로 다른 집단이나 실험 설계로 추정한다.</p>
          <p className="leading-8">절약 성향은 장치를 선택하는 일과 전기를 쓰는 양에 모두 영향을 줄 수 있다. 이런 요인 때문에 원인이 뒤섞이는 현상을 교란이라고 한다. 측정 오류와 교란, 우연한 표본 차이는 서로 다른 문제라서 한 가지 절차로 모두 해결할 수 없다.</p>
        </div>

        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">처음에 본 A의 10→8과 B의 10→9에서 장치의 효과를 구하려면 어떤 가정을 해야 할까?</p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">추가로 줄어든 1을 장치 효과로 해석하는 조건</h2>
        <ParallelCheckViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">같은 단위로 비교하면 A는 2, B는 1 줄었다. 장치가 없었다면 A도 B와 같은 추세를 따랐으리라고 가정하면 더 줄어든 1을 장치와 연결할 수 있다. 설치 전 여러 기간의 움직임과 측정 조건이 이 가정을 검토할 단서다. 과거가 비슷했어도 앞으로 같으리라는 보장은 없다.</p>
          <p className="leading-8">두 집단이 전후에 얼마나 달라졌는지 각각 구하고 그 차이를 빼는 계산, 곧 −2 − (−1) = −1을 이중차분(difference-in-differences)이라고 한다. 개입이 없었다면 A도 B와 같은 추세를 따랐으리라는 가정은 평행 추세(parallel trends) 가정이다. 문헌과 교과서에서 같은 설계를 찾을 때 쓰는 이름이다.</p>
          <SameOneViz />
          <p className="leading-8">A에서만 집을 비우는 시간이 길어졌다면 더 줄어든 양에 그 영향이 섞인다. B에서 줄어든 1을 정확히 빼도 장치 효과라고 해석하기 어렵다. 집에 머문 시간을 관측하고 비교 대상을 더 알맞게 고르거나 새 실험을 설계해야 한다.</p>
          <p className="leading-8">
            A에서 쓰는 장치 사용법이 B에도 퍼지거나 B가 다른 절약 장치를 달아도 비교 조건이 바뀐다. 누가 어떤 개입을 받았는지 기록해야 하는 이유다. 다른 사람도 같은 계산을 재현할 수 있게 하고 원인을 해석할 때 쓴 가정은 따로 공개한다.
          </p>
        </div>

        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">계산해서 얻은 1을 원인 효과 1로 해석하려면 근거가 더 필요하다. 먼저 사용량을 잰 조건부터 확인해 보자.</p>
      </section>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">NIST의 반복 측정 조건으로 계기 기록을 확인한다</h2>
        <RepeatScaleViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">같은 대상을 같은 조건에서 세 번 재어 8.0·8.1·7.9kWh를 얻었다면 평균은 8.0kWh다(가정). 값이 서로 가까워도 실제 사용량이 정확히 8.0이라고 단정할 수 없다. 기준 계기와 비교하고 측정 절차를 확인해야 한다.</p>
          <p className="leading-8">NIST TN1297은 반복성을 설명하면서 방법과 관찰자, 계기, 장소, 짧은 반복 기간 등 조건을 명시한다. 이 조건을 보면 원인을 따지는 데 쓸 숫자를 어떻게 얻었는지 확인할 수 있다. 여러 날의 실제 사용량 차이와 같은 대상을 반복해 잰 값의 차이는 구별해야 한다.</p>
          <MeterSplitViz />
          <p className="leading-8">A에서만 계기를 바꾼 뒤 0.5kWh 낮게 기록됐다고 하자(가정). 더 줄어든 1 중 0.5는 측정 방법이 바뀐 결과일 수 있다. 교정 정보로 영향을 확인한 뒤 계산해야 한다. 나머지 0.5를 장치와 연결하려면 같은 시기에 다른 변화가 없었는지도 따로 검토한다.</p>
        </div>

        <SourceApplication source="NIST · TN1297 Appendix D1, §D.1.1.2" excerpt="the same measuring instrument, used under the same conditions" application="A의 8.0·8.1·7.9를 비교하기 전에 대상과 시간 구간, 계기와 방법이 같았는지 본다. 나중에 계기를 바꿔 0.5 낮게 기록됐다면 장치 효과를 계산하기 전에 그 영향을 확인해야 한다." />
        <CitationBlock source="NIST · TN1297 Appendix D1, §D.1.1.2" citeKey={1} href="https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-d1-terminology">반복성을 판단하는 측정 조건과 정확도, 오차, 불확실성을 구분한다. 계기 교체는 설명을 위해 가정한 사례다.</CitationBlock>
        <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">계기를 같은 조건으로 맞춘 뒤에도 집을 두 집단으로 어떻게 나눴는지 살펴야 한다.</p>
      </section>
      <section id="comparison" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">무작위 배정은 이미 참여한 가구 중 누가 장치를 쓸지 정한다</h2>
        <AssignmentCellsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">ICH E9는 임상시험 설계에서 무작위 배정을 설명한다. 여기서는 비교 원리를 전력 장치를 다룬 가상의 실험에 적용한다. 20가구를 모집한 뒤 미리 정한 무작위 절차로 A와 B에 10가구씩 배정하면 참가자의 선택이나 담당자의 선호가 배정을 좌우하지 않게 할 수 있다.</p>
          <p className="leading-8">배정은 이미 모인 20가구를 어떻게 나눌지 정하는 절차다. 전국에서 어느 집이 이 20가구에 들어갈지 정하는 표본 추출과는 다르다. 무작위로 배정했어도 이들이 전국의 모든 가구를 대표한다는 보장은 없다.</p>
          <AfterAssignmentViz />
          <p className="leading-8">집단이 작으면 우연히 차이가 날 수 있다. 배정 뒤에 가구가 빠지거나 측정값이 누락되기도 한다. 어떤 결과를 분석할지 미리 정하고 누가 빠졌는지도 기록해야 한다. 나중에 결과가 잘 나온 가구만 골라 평균을 다시 내면 처음의 비교 근거가 달라진다.</p>
        </div>

        <SourceApplication source="ICH · E9 Statistical Principles, §2.3.2 Randomisation" excerpt="Randomisation introduces a deliberate element of chance" application="이미 모집한 20가구를 10가구씩 나눌 때 장치를 원하는 집이 A를 고르게 두지 않고 미리 정한 무작위 절차를 쓴다. 집단 사이의 차이를 줄이는 근거가 되지만 매번 두 집단이 완전히 같아지거나 전국을 대표한다는 보장은 없다." />
        <CitationBlock source="ICH · E9 Statistical Principles, §2.3.2 Randomisation" citeKey={2} href="https://database.ich.org/sites/default/files/E9_Guideline.pdf">임상시험 설계의 무작위 배정 원칙을 전력 실험의 비교 방법에 적용했다. 의학적 효과를 주장하지 않는다.</CitationBlock>
        <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">배정과 표본 추출, 중도 탈락의 차이를 구별했다면 어디까지 결과를 발표할 수 있을까?</p>
      </section>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">효과의 크기와 불확실성, 적용 범위를 함께 밝힌다</h2>
        <MeanScatterViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">이 사례에서 확실히 계산한 값은 두 평균 변화의 차이인 −1kWh/가구·일이다. 개별 관측값과 변동성, 표본의 의존 구조가 없어 이 차이의 통계적 불확실성은 계산할 수 없다. 평균이 다르다는 사실만으로 우연을 배제할 수는 없다.</p>
          <p className="leading-8">20가구를 짧은 기간 관찰한 결과가 공장이나 다른 계절, 다른 요금 체계에서도 같을지는 따로 확인해야 한다. 실제로 장치를 쓸지 결정하려면 설치 비용과 유지에 드는 돈, 행동 변화도 비교한다. 효과가 있어도 비용보다 이득이 큰지는 다른 질문이다.</p>
          <p className="leading-8">
            질문과 주요 지표, 관측 기간과 분석 계획을 먼저 정한다. 중도에 빠진 사례와 불리한 결과도 함께 공개한다. 다른 연구자가 다른 자료로도 같은 방법을 확인할 수 있어야 한다. 새 결과가 다르면 대상이나 조건이 달라서인지 살핀다.
          </p>
        </div>

        <CitationBlock source="ICH · E8(R1), §5.5·§5.6" citeKey={3} href="https://database.ich.org/sites/default/files/E8-R1_Guideline_Step4_2022_0204%20%281%29.pdf">§5.5 Methods to Reduce Bias에 따르면 무작위 배정은 배정 당시의 차이를 다룬다. 연구 도중 생긴 차이에 따른 편향까지 막을 수는 없다. §5.6은 가정이 결과에 미치는 영향을 살피는 민감도 분석을 미리 계획하도록 한다. 배정 뒤의 탈락과 측정, 분석 방식의 차이도 해석에 영향을 준다는 설계 원칙이다(2026-10-09 절 번호 재확인).</CitationBlock>
        <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-300">근거를 따질 때는 어떻게 재고 비교했으며 어디까지 결과를 적용할 수 있는지 묻는다. 세 질문으로 확인해 보자.</p>
        <ReviewPrompts questions={["A에서만 계기를 바꿨다면 추가로 줄어든 1을 그대로 장치 효과라고 할 수 있을까? (답: 8절)", "참가자를 무작위로 두 집단에 배정하면 전국의 모든 집을 대표할 수 있을까? (답: 9절)", "표본 평균만 있고 개별 관측값이 없으면 무엇을 아직 계산할 수 없을까? (답: 10절)"]} />
      </section>
    </div>
  );
}
