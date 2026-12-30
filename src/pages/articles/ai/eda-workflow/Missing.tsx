import MissingViz from "./viz/MissingViz";
import MissingSliceGridViz from "./viz/MissingSliceGridViz";
import ExplainedFormula from "@/components/ui/explained-formula";

export default function Missing() {
  return (
    <section id="missing" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">결측률보다 왜 비어 있는지를 추적한다</h2>
      <div className="not-prose my-8"><MissingViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          결측값은 그냥 빈칸이 아니라 수집 과정이 낳은 결과다. MCAR은 결측이 관측값과 결측값 어느 쪽과도 무관한 경우, MAR은 관측된 변수로 설명되는 경우, MNAR은 관측되지 않은 값 자체가 결측 확률과 이어진 경우를 가리킨다. heatmap만 보고는 셋 중 어느 것인지 확정할 수 없으니 수집 시스템과 업무 규칙을 함께 확인해야 한다.
        </p>
        <p>
          column별 비율에서 그치지 말고 시간, 장비, 사용자군, label별로 결측 패턴을 나눠 본다. 특정 센서가 없는 장비에서만 비어 있거나 장애 직전에 기록이 끊긴다면 비었다는 사실 자체가 쓸모 있는 신호일 수 있고, 이럴 때는 missing indicator를 별도 피처로 남긴다.
        </p>
      </div>
      <div className="not-prose my-8"><MissingSliceGridViz /></div>
      <ExplainedFormula
        question="전체 결측률 10%는 어떻게 특정 장비의 결측 집중을 숨길 수 있을까?"
        idea={<>결측 indicator를 만들고 전체뿐 아니라 시간·장비·label slice마다 평균을 낸다. 분모가 달라지므로 전체 100/1,000과 특정 장비 80/200은 따로 보고해야 한다.</>}
        formula={String.raw`\begin{aligned}
M_i&=\mathbf{1}[x_i\ \text{is missing}],\\
\hat{p}_{\mathrm{all}}&=\frac{\sum_iM_i}{N}=\frac{100}{1000}=0.10,\\
\hat{p}_{\mathrm{deviceA}}&=\frac{80}{200}=0.40.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
M_i&=\underbrace{\mathbf{1}[x_i\ \text{is missing}],}_{\text{비었으면 1, 관측됐으면 0}}\\
\hat{p}_{\mathrm{all}}&=\underbrace{\frac{\sum_iM_i}{N}=\frac{100}{1000}=0.10,}_{\text{전체 주문의 결측률 10\%}}\\
\hat{p}_{\mathrm{deviceA}}&=\underbrace{\frac{80}{200}=0.40.}_{\text{장비 A 주문의 결측률 40\%}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}M_i=\underbrace{\mathbf{1}[x_i\ \text{is missing}],}_{\text{비었으면 1, 관측됐으면 0}}\\[9pt]\hat{p}_{\mathrm{all}}\\[8pt]=\underbrace{\frac{\sum_iM_i}{N}=\frac{100}{1000}=0.10,}_{\text{전체 주문의 결측률 10\%}}\\[9pt]\hat{p}_{\mathrm{deviceA}}=\underbrace{\frac{80}{200}=0.40.}_{\substack{\text{장비 A 주문의}\\[2pt]\text{결측률 40\%}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\mathbf{1}[x_i\ \text{is missing}]`, annotation: ["주문마다 값이 비어 있으면 1로 바꿔 셀 수 있게 한다."] },
          { expression: String.raw`\frac{100}{1000}=0.10`, annotation: ["전체 1,000건 중 결측이 100건이니 전체 결측률은 10%다."] },
          { expression: String.raw`\frac{80}{200}=0.40`, annotation: ["장비 A의 200건만 분모로 두면 결측 80건, 곧 40%다."] },
        ]}
        terms={[
          { symbol: "M_i", name: "missing indicator", description: "관측 i가 비어 있으면 1, 아니면 0인 진단 변수다." },
          { symbol: "N", name: "reference row count", description: "전체 또는 명시한 slice의 분모다." },
          { symbol: "p̂", name: "observed missing rate", description: "현재 sample에서 관찰한 결측 비율이며 mechanism 자체는 아니다." },
        ]}
        assumptions={[
          "빈 문자열·sentinel·NaN은 같은 schema rule로 먼저 정규화한다.",
          "Row 중복과 denominator를 고정하고 train·validation split별로 따로 계산한다.",
          "비율 차이만으로 MCAR·MAR·MNAR을 확정하지 않고 수집 과정과 관측 변수를 조사한다.",
        ]}
        interpretation="전체 10%만 보면 작아 보여도 장비 A에서는 40%다. 이 차이는 장비·수집 과정과 결측의 연관을 조사할 근거일 뿐 MNAR이라고 단정하는 증거는 아니다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>대체 방법도 validation pipeline 안에서 학습한다</h3>
        <p>
          평균·중앙값 대체, KNN imputation, iterative imputation 가운데 무엇이 맞는지는 결측 메커니즘과 downstream model에 달려 있다. 대체값과 scaler를 전체 데이터에서 계산하면 validation 정보가 training fold로 흘러든다. 그래서 모든 전처리는 fold 안에서 fit하고 validation과 test에는 transform만 적용한다.
        </p>
        <p>
          피처를 제거할지도 “결측률 50%” 같은 일괄 기준으로 정하지 않는다. 적은 관측만으로도 안정적인 신호가 있는지, 수집 시점이 inference에서도 같은지, 유지 비용이 얼마나 드는지를 함께 따진다. LightGBM처럼 missing value를 스스로 처리하는 모델이라면 NaN을 그대로 둔 baseline을 먼저 두고, 임의의 sentinel 값은 실제 값 범위와 충돌하지 않는지 확인한다.
        </p>
      </div>
    </section>
  );
}
