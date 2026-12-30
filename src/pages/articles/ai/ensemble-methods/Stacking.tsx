import ExplainedFormula from "@/components/ui/explained-formula";
import StackingViz from "./viz/StackingViz";
import OofFoldFillViz from "./viz/OofFoldFillViz";

export default function Stacking() {
  return (
    <section id="stacking" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Stacking은 처음 보는 행의 prediction으로 배운다</h2>
      <OofFoldFillViz />
      <div className="prose max-w-none prose-neutral dark:prose-invert">
        <p>
          base model은 row i가 속한 fold를 빼고 학습한다. 그러면 training row i마다 그 model이 낸 prediction이 생기고, model이 M개라면 이
          값들이 n×M OOF matrix Z가 된다. meta-model은 이 Z를 보고 target을 배운다.
        </p>
        <p>
          base model의 training prediction을 넣으면 외워서 생긴 자신감과 진짜 일반화 신호를 가려낼 수 없다. 그래서
          meta-model 입력에는 해당 row를 학습하지 않은 model의 prediction만 넣는다.
        </p>
        <p>
          test path도 training path에 맞춘다. 흔히 각 fold base model이 test에 낸 prediction을 model별로 평균해 M개 feature를
          만들고, 같은 class order·transform으로 meta-model에 넣는다. full-data base model 하나를 따로 fit해 쓸 수도 있지만 OOF
          meta-training feature와 분포가 달라지는 만큼 그 선택은 따로 검증해야 한다.
        </p>
      </div>

      <ExplainedFormula
        question="meta-model이 보는 OOF feature 한 칸은 어느 base model에서 나와야 할까?"
        idea={<>row i가 속한 fold k(i)를 학습에서 뺀 base model m의 prediction만 Z의 i,m 칸에 넣는다. 그다음 meta-model h를 Z와 target으로 학습한다.</>}
        formula={String.raw`\begin{aligned}
          Z_{im}&=f_m^{(-k(i))}(x_i) \\
          \widehat R(h)&=\frac1n\sum_{i=1}^{n}\ell(h(Z_{i,:}),y_i) \\
          \widehat h&=\arg\min_h\widehat R(h)
        \end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
          Z_{im}&=\underbrace{f_m^{(-k(i))}(x_i)}_{\text{row i를 보지 않은 model m의 prediction}} \\
          \widehat R(h)&=\underbrace{\frac1n\sum_{i=1}^{n}\ell(h(Z_{i,:}),y_i)}_{\text{OOF meta-feature의 평균 loss}} \\
          \widehat h&=\underbrace{\arg\min_h\widehat R(h)}_{\text{그 OOF loss가 가장 작은 combiner}}
        \end{aligned}`} mobileFormula={String.raw`\begin{gathered}Z_{im}=\underbrace{f_m^{(-k(i))}(x_i)}_{\substack{\text{row i를 보지 않은}\\[2pt]\text{model m의 prediction}}}\\[9pt]\widehat R(h)=\underbrace{\frac1n\sum_{i=1}^{n}\ell(h(Z_{i,:}),y_i)}_{\substack{\text{OOF meta-feature의}\\[2pt]\text{평균 loss}}}\\[9pt]\widehat h=\underbrace{\arg\min_h\widehat R(h)}_{\substack{\text{그 OOF loss가}\\[2pt]\text{가장 작은 combiner}}}\end{gathered}`}
        operations={[
          { expression: String.raw`f_m^{(-k(i))}(x_i)`, annotation: ["fold k(i)를 뺀 model만 row i를 예측해 Z의 한 칸을 채운다."] },
          { expression: String.raw`\frac1n\sum_{i=1}^{n}\ell(h(Z_{i,:}),y_i)`, annotation: ["row마다의 unseen prediction 묶음으로 combiner loss를 계산해 평균낸다."] },
          { expression: String.raw`\arg\min_h\widehat R(h)`, annotation: ["선언해 둔 combiner 후보 가운데 OOF 평균 loss가 가장 작은 h를 고른다."] },
        ]}
        terms={[
          { symbol: "k(i)", name: "row fold", description: "row i가 validation 노릇을 맡은 fold 번호." },
          { symbol: "f_m^(-k(i))", name: "cross-fitted base model", description: "fold k(i)의 row를 전부 빼고 학습한 m번째 base procedure." },
          { symbol: "Z_i,:", name: "OOF meta-feature row", description: "row i에 대해 모든 base model이 낸 unseen prediction." },
          { symbol: "h", name: "meta-model", description: "OOF prediction의 pattern에서 최종 prediction을 배우는 결합기." },
        ]}
        assumptions={[
          "모든 base prediction은 같은 fold manifest와 row order를 쓰거나 ID join으로 정확히 맞춘다.",
          "base model별 feature preprocessing도 해당 fold의 train data 안에서 fit한다.",
          "meta-model의 복잡도와 feature 수는 OOF sample 수에 맞추고, gain은 nested/outer evaluation에서 확인한다.",
        ]}
        interpretation="Z의 각 칸은 target y_i를 학습에 쓰지 않은 predictor의 값이다. 이 조건이 깨지면 meta-model은 base model의 in-sample 과신을 배운다."
      />

      <ExplainedFormula
        question="Super Learner가 ‘oracle만큼 좋다’는 말은 어떤 비교를 뜻하고, 무엇은 보장하지 않을까?"
        idea={<>cross-validated risk로 결합 계수 α를 고른 다음, 같은 결합 family 안에서 true risk가 가장 작은 oracle α*와의 excess risk가 표본이 커질수록 사라지는지를 견준다.</>}
        formula={String.raw`\begin{aligned}
          \widehat\alpha
          &=\arg\min_{\alpha\in\mathcal A_n}
            \widehat R_{\mathrm{CV}}(h_\alpha) \\
          R_n^*&=\inf_{\alpha\in\mathcal A_n}R(h_\alpha) \\
          R(h_{\widehat\alpha})-R_n^*&\xrightarrow[n\to\infty]{}0
        \end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
          \widehat\alpha
          &=\underbrace{\arg\min_{\alpha\in\mathcal A_n}
            \widehat R_{\mathrm{CV}}(h_\alpha)}_{\text{CV risk가 가장 작은 결합}} \\
          R_n^*&=\underbrace{\inf_{\alpha\in\mathcal A_n}R(h_\alpha)}_{\text{같은 family 안의 최소 population risk}} \\
          \underbrace{R(h_{\widehat\alpha})-R_n^*}_{\text{선택한 결합의 excess risk}}&\xrightarrow[n\to\infty]{}0
        \end{aligned}`} mobileFormula={String.raw`\begin{gathered}\widehat\alpha =\underbrace{\arg\min_{\alpha\in\mathcal A_n} \widehat R_{\mathrm{CV}}(h_\alpha)}_{\text{CV risk가 가장 작은 결합}}\\[9pt]R_n^*=\underbrace{\inf_{\alpha\in\mathcal A_n}R(h_\alpha)}_{\substack{\text{같은 family 안의}\\[2pt]\text{최소 population risk}}}\\[9pt]\underbrace{R(h_{\widehat\alpha})-R_n^*}_{\text{선택한 결합의 excess risk}}\\[8pt]\xrightarrow[n\to\infty]{}0\end{gathered}`}
        operations={[
          { expression: String.raw`\arg\min_{\alpha\in\mathcal A_n}
            \widehat R_{\mathrm{CV}}(h_\alpha)`, annotation: ["허용한 A_n 안에서 CV risk가 가장 작은 결합 계수 α를 고른다."] },
          { expression: String.raw`\inf_{\alpha\in\mathcal A_n}R(h_\alpha)`, annotation: ["같은 A_n 안에서 population risk가 가장 작은 값을 oracle 기준으로 삼는다."] },
          { expression: String.raw`R(h_{\widehat\alpha})-R_n^*`, annotation: ["CV로 고른 결합과 family 안 oracle의 true risk 차이가 사라지는지 견준다."] },
        ]}
        terms={[
          { symbol: "A_n", name: "candidate combination family", description: "base library를 섞는 허용된 coefficient·meta-model family. 표본 크기에 따라 달라질 수 있다." },
          { symbol: "alpha-hat", name: "CV-selected combination", description: "V-fold cross-validated risk가 가장 작은 결합 설정." },
          { symbol: "R", name: "population risk", description: "새 deployment sample에서 같은 loss로 잰 기대 오류." },
          { symbol: "R_n^*", name: "oracle risk", description: "표본 크기 n에서 선언한 combination family 안의 가장 작은 population risk." },
          { symbol: "oracle", name: "best in the declared family", description: "세상의 모든 predictor가 아니라 A_n 안에서 population risk가 가장 작은 결합." },
        ]}
        assumptions={[
          "논문의 bounded outcome/prediction·loss·library growth, cross-validation construction 같은 regularity 조건 안에서의 asymptotic 주장이다.",
          "finite sample에서 selected ensemble이 매번 best single model보다 낫다는 보장은 아니다.",
          "candidate library·meta-family·data distribution이 달라지면 oracle 자체와 수렴 조건도 달라진다.",
        ]}
        interpretation="oracle 결과는 올바른 cross-fitting과 충분한 표본이 있으면 선택 비용이 family 안의 최선에 견줘 작아진다는 뜻이다. 나쁜 library 바깥의 좋은 모델을 찾아 주지도, 작은 데이터의 overfit을 없애 주지도 않는다."
      />

      <div className="not-prose my-8"><StackingViz /></div>

      <div className="prose max-w-none prose-neutral dark:prose-invert">
        <h3>training path와 serving path는 meta-feature의 뜻이 같아야 한다</h3>
        <p>
          학습 때는 row가 빠진 fold model의 OOF prediction으로 Z를 만들고, test 때는 각 fold model의 prediction을 base model별로
          모은다. full-data refit 하나로 대신하려면 그 prediction 분포가 OOF feature와 달라질 수 있다는 점을 별도 outer test에서 확인해야 한다.
        </p>
        <p>
          unit test에는 fold manifest와 row checksum, class order, inverse transform, model별 aggregation rule을 넣는다. 전처리부터
          meta-model 입력까지 train과 serving의 column 수, 순서, 단위도 견준다.
        </p>
        <p>
          meta gain은 이 경로 전체를 고정한 nested evaluation이나 untouched outer evaluation에서 판단한다.
        </p>
        <h3>oracle 결과의 증명 아이디어와 작은 표본의 반례</h3>
        <p>
          허용한 family 전체에서 cross-validated risk와 population risk의 차이가 고르게 작다고 해 보자. 그러면 CV risk를 가장 낮춘 조합의 true risk도
          같은 family의 oracle risk에서 그 최대 오차 이상으로 크게 벗어나기 어렵다.
        </p>
        <p>
          다만 이 논리에는 bounded loss와 prediction, 알맞은 fold 구성, 표본보다 너무 빨리 커지지 않는 library 같은 조건이 붙는다.
        </p>
        <p>
          작은 데이터에서 수천 개의 meta 후보를 같은 OOF score로 거듭 고르거나 in-sample prediction을 섞으면, 우연한 최소값과 과신을 고를 수 있다.
          finite sample에서는 단일 모델보다 나빠질 수 있고 asymptotic theorem이 그것을 막아 주지 않는다.
        </p>
      </div>

      <div id="paper-stacked-generalization" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">원 논문 · Stacked Generalization</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          원래의 generalizer들은 학습 데이터 일부로 훈련해 남은 부분을 예측한다. 그 결과를 second-level generalizer의 입력으로 써서 base의 편향을
          배운다는 것이 핵심 아이디어다. 오늘날의 고정된 library API 하나를 제안한 논문은 아니며, NETtalk를 비롯한 당시의 실험과 이론적 동기 범위 안에서 읽어야 한다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://doi.org/10.1016/S0893-6080(05)80023-1" target="_blank" rel="noreferrer">논문 정보와 원문 경로 보기</a>
      </div>

      <div id="paper-super-learner" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">이론 확장 · Super Learner</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Super Learner는 V-fold cross-validated risk로 candidate learner의 결합을 배우고, 명시한 boundedness·library
          growth 같은 조건에서 oracle selector와 견주는 asymptotic 결과를 내놓는다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          이 결과가 아무 모델이나 stack하면 단일 최고 모델보다 늘 낫다는 finite-sample 보장은 아니다. meta-family, loss,
          cross-validation 조건도 theorem의 일부다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://biostats.bepress.com/ucbbiostat/paper222/" target="_blank" rel="noreferrer">논문의 oracle 조건과 알고리즘 보기</a>
      </div>

      <div id="standard-sklearn-stacking" className="not-prose my-8 scroll-mt-24 border-l border-border pl-4">
        <p className="text-xs font-bold text-foreground">공식 문서 · scikit-learn StackingClassifier</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          현재 API 설명에 따르면 final estimator는 base estimator의 cross-validated prediction으로 학습하고, base estimator 자체는 full
          X에서 다시 fit한다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          <code>cv="prefit"</code>에서 같은 training data의 prediction으로 final estimator를 학습하면 overfitting 위험이 크다. 설치한
          version과 data lineage를 함께 확인한다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.StackingClassifier.html" target="_blank" rel="noreferrer">현재 API semantics 보기</a>
      </div>
    </section>
  );
}
