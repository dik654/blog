import ExplainedFormula from "@/components/ui/explained-formula";
import CategoricalViz from "./viz/CategoricalViz";
import TargetEncodingCalcViz from "./viz/TargetEncodingCalcViz";

export default function Categorical() {
  return (
    <section id="categorical" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        범주형 인코딩은 이름을 숫자로 바꾸면서 어떤 관계를 허용할지까지 정한다
      </h2>
      <div className="not-prose my-8"><CategoricalViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Bronze·Silver·Gold처럼 진짜 순서가 있는 등급이라면 ordinal encoding을 쓸 수 있지만, 서울·부산·제주를 1·2·3으로 바꾸면 부산이 서울의 두 배라는 가짜 거리가 생긴다.
        </p>
        <p>
          One-hot encoding은 범주마다 독립된 축을 주어 이런 순서를 만들지 않는 대신 sparse column이 category 수만큼 늘어난다. 방법을 고를 때는 관계의 의미, model의 native categorical 처리, memory, 새 ID가 생기는 방식을 함께 본다.
        </p>
        <p>
          Frequency encoding은 label을 직접 쓰지 않지만, 전체 dataset에서 횟수를 세면 validation 분포를 미리 보게 된다. 그래서 frequency mapping은 fold의 training 부분에서만 만든다.
        </p>
        <p>
          Target encoding은 category별 target 평균을 쓰기 때문에 누출 경로가 더 직접적이다. Training row의 label이 자기 피처로 되돌아오지 않도록 out-of-fold나 ordered statistics를 쓰고, validation과 test에는 training mapping만 적용한다.
        </p>
      </div>

      <TargetEncodingCalcViz />

      <ExplainedFormula
        question="Target encoding에서 자기 label을 보지 않으면서 드문 category의 평균을 안정화하려면 어떻게 할까?"
        idea={<>Row i가 속한 fold를 통째로 빼고 같은 category c의 target 합과 count를 구한다. 관측이 적으면 smoothing α를 더해 전체 training 평균 μ 쪽으로 당긴다. 그러면 해당 row의 정답이 곧장 자기 입력이 되는 지름길이 막힌다.</>}
        formula={String.raw`\begin{aligned}
S_i&=\sum_{j\notin k(i)}\mathbf 1[c_j=c_i]y_j,\\
N_i&=\sum_{j\notin k(i)}\mathbf 1[c_j=c_i],\\
\operatorname{TE}^{(-k(i))}(c_i)
&=\frac{S_i+\alpha\mu_{\mathrm{train}}}{N_i+\alpha}.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
S_i&=\underbrace{\sum_{j\notin k(i)}\mathbf 1[c_j=c_i]y_j,}_{\text{같은 category의 target 합}}\\
N_i&=\underbrace{\sum_{j\notin k(i)}\mathbf 1[c_j=c_i],}_{\text{같은 category의 관측 수}}\\
\operatorname{TE}^{(-k(i))}(c_i)
&=\underbrace{\frac{S_i+\alpha\mu_{\mathrm{train}}}{N_i+\alpha}.}_{\text{category 평균을 training 전체 평균 쪽으로 완화}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}S_i=\underbrace{\sum_{j\notin k(i)}\mathbf 1[c_j=c_i]y_j,}_{\text{같은 category의 target 합}}\\[9pt]N_i=\underbrace{\sum_{j\notin k(i)}\mathbf 1[c_j=c_i],}_{\text{같은 category의 관측 수}}\\[9pt]\operatorname{TE}^{(-k(i))}(c_i)\\[8pt]=\underbrace{\frac{S_i+\alpha\mu_{\mathrm{train}}}{N_i+\alpha}.}_{\substack{\text{category 평균을 training}\\[2pt]\text{전체 평균 쪽으로 완화}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\sum_{j\notin k(i)}\mathbf 1[c_j=c_i]y_j`, annotation: ["Row i의 fold를 뺀 뒤 같은 category의 target만 합한다."] },
          { expression: String.raw`\sum_{j\notin k(i)}\mathbf 1[c_j=c_i]`, annotation: ["같은 제외 조건에서 category 관측 수 N_i를 센다."] },
          { expression: String.raw`\frac{S_i+\alpha\mu_{\mathrm{train}}}{N_i+\alpha}`, annotation: ["Target 합에 training 평균 α개를 더하고, 실제 count와 α의 합으로 나눈다."] },
        ]}
        terms={[
          { symbol: "k(i)", name: "row i의 fold", description: "Encoding 통계를 만들 때는 i와 같은 validation fold 전체를 뺀다." },
          { symbol: "1[c_j=c_i]", name: "category indicator", description: "Row j가 i와 같은 category일 때만 1이 된다." },
          { symbol: "y_j", name: "training target", description: "지금 mapping을 fit하는 fold 안에서만 쓰는 target이다." },
          { symbol: "μ_train", name: "global training mean", description: "해당 fold를 뺀 training target의 전체 평균이다." },
          { symbol: "α", name: "smoothing strength", description: "Category count가 작을수록 전체 평균 쪽으로 더 세게 당기는 pseudo-count다." },
          { symbol: "Sᵢ, Nᵢ", name: "excluded-fold sum and count", description: "Row i의 fold를 뺀 같은 category의 target 합과 관측 수다." },
        ]}
        assumptions={["Fold는 실제 evaluation의 시간·entity 경계를 지킨다.", "Validation·test mapping에는 그 split의 target을 쓰지 않는다.", "새 category에는 global mean이나 정해 둔 fallback을 적용한다."]}
        interpretation="Cross-fitting은 같은 row의 label이 되돌아오는 직접 누출을 막아 줄 뿐, 시간 순서를 무시한 fold나 반복 entity가 섞인 fold까지 저절로 고치지는 않는다. Split 설계가 먼저다."
      />


      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <div id="paper-catboost" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
          <p className="text-xs font-bold text-primary">논문 읽기 · Ordered target statistics</p>
          <p className="mt-2 text-sm font-semibold">CatBoost: Unbiased Boosting with Categorical Features</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            CatBoost는 category 통계와 boosting에서 target을 거듭 쓰는 과정이 prediction shift를 낳을 수 있음을 분석하고, permutation의 앞부분만 쓰는 ordered statistics와 ordered boosting을 제안했다. 모든 dataset에서 target encoding이 one-hot보다 낫다는 결론이 아니라, label 기반 피처를 만드는 순서 자체가 학습 알고리즘의 일부라는 근거다.
          </p>
          <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://arxiv.org/abs/1706.09516" target="_blank" rel="noreferrer">원 논문의 prediction shift와 ordered statistics 보기</a>
        </div>

        <h3>새 범주와 드문 범주도 정상 입력이다</h3>
        <p>
          Production에는 학습 때 없던 category가 들어온다. Error로 멈출지, unknown token·전체 평균·other bucket 가운데 어디로 보낼지를 미리 정해 둔다. Rare category를 묶는 count 기준도 training fold에서만 계산해야 하고, 대소문자·공백·ID 재사용 같은 normalization 규칙까지 versioning해야 같은 이름이 train과 serving에서 다른 category가 되는 일을 막는다.
        </p>
        <p>
          Embedding은 범주를 dense vector로 학습해 high cardinality를 다루지만, category 사이에 의미 있는 geometry를 배우려면 관측이 충분하고 ID가 안정적이어야 한다.
        </p>
        <p>
          새 ID가 자주 생기거나 의미가 바뀌는 column에서는 hashing이나 frequency baseline이 더 튼튼할 수 있다. 다만 Hash collision은 서로 다른 category를 같은 bucket에 넣는, 드러내 놓고 감수하는 trade-off로 남는다.
        </p>
      </div>
    </section>
  );
}
