import ExplainedFormula from "@/components/ui/explained-formula";
import SelectionViz from "./viz/SelectionViz";

export default function Selection() {
  return (
    <section id="selection" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        피처 선택은 중요도 순위표가 아니라 다시 학습해 확인한 제거 결정이다
      </h2>
      <div className="not-prose my-8"><SelectionViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          피처를 줄이는 목적은 validation 점수에만 있지 않다. Online lookup latency, memory, source 장애 범위, drift 감시 비용도 함께 줄일 수 있다. 상수·중복·예측 시점에 계산할 수 없는 피처는 계약 검사로 먼저 걷어 내고, label을 보는 selection은 model tuning처럼 cross-validation의 training fold 안에서 한다.
        </p>
        <p>
          Model importance, permutation importance, SHAP은 서로 다른 질문에 답한다. Split gain은 지금의 tree가 그 피처를 얼마나 썼는지를, permutation은 대응 관계를 깨뜨렸을 때 지금 model의 validation 성능이 얼마나 변하는지를, SHAP은 고른 background와 model 아래에서 예측 한 건을 어떻게 배분할지를 보여 준다. 어느 것도 인과관계를 저절로 증명하지는 않는다.
        </p>
      </div>

      <ExplainedFormula
        question="Permutation importance는 무엇을 측정하며, 상관된 피처에서 왜 작아질 수 있을까?"
        idea={<>Validation에서 j번째 column만 무작위로 섞어 그 피처가 target·다른 피처와 맺던 대응을 끊고, loss가 얼마나 늘어나는지를 본다. 같은 정보를 담은 column이 따로 남아 있으면 model이 그쪽을 대신 쓰므로 개별 중요도가 작게 나올 수 있다.</>}
        formula={String.raw`\begin{aligned}
L_0&=L\!\left(f(X),y\right),\\
L_j^{\pi}&=L\!\left(f(X_{-j},X_j^{\pi}),y\right),\\
I_j&=\mathbb E_{\pi}\!\left[L_j^{\pi}-L_0\right].
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
L_0&=\underbrace{L\!\left(f(X),y\right)}_{\text{원래 validation loss}},\\
L_j^{\pi}&=\underbrace{L\!\left(f(X_{-j},X_j^{\pi}),y\right)}_{\text{feature j의 대응만 섞은 loss}},\\
I_j&=\underbrace{\mathbb E_{\pi}\!\left[L_j^{\pi}-L_0\right]}_{\text{여러 shuffle에서 평균한 loss 증가}}.
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}L_0=\underbrace{L\!\left(f(X),y\right)}_{\text{원래 validation loss}},\\[9pt]L_j^{\pi}=\underbrace{L\!\left(f(X_{-j},X_j^{\pi}),y\right)}_{\text{feature j의 대응만 섞은 loss}},\\[9pt]I_j=\underbrace{\mathbb E_{\pi}\!\left[L_j^{\pi}-L_0\right]}_{\substack{\text{여러 shuffle에서}\\[2pt]\text{평균한 loss 증가}}}.\end{gathered}`}
        operations={[
          { expression: String.raw`L\!\left(f(X),y\right)`, annotation: ["원래의 validation feature와 target으로 비교 기준 loss를 구한다."] },
          { expression: String.raw`L\!\left(f(X_{-j},X_j^{\pi}),y\right)`, annotation: ["Column j의 row 대응만 섞고 같은 model로 loss를 다시 구한다."] },
          { expression: String.raw`\mathbb E_{\pi}\!\left[L_j^{\pi}-L_0\right]`, annotation: ["Shuffle 뒤에 늘어난 loss를 여러 permutation에서 평균해 noise를 줄인다."] },
        ]}
        terms={[
          { symbol: "X_j^π", name: "permuted feature", description: "j번째 validation column의 row 순서를 random permutation π로 바꾼 것이다." },
          { symbol: "X_−j", name: "remaining features", description: "섞지 않고 그대로 둔 나머지 validation column이다." },
          { symbol: "L", name: "evaluation loss", description: "Task와 운영 목표에 맞춰 고정한 validation metric 또는 loss다." },
          { symbol: "E_π", name: "permutation average", description: "Random shuffle 한 번의 noise를 줄이려고 여러 permutation 결과를 평균한다." },
        ]}
        assumptions={["평가 row는 training과 feature selection에 쓰지 않은 validation data다.", "Permutation은 해당 column의 marginal distribution을 그대로 두고 대응 관계만 깨뜨린다.", "상관·group·time structure가 강하면 group permutation이나 알맞은 block shuffle을 검토한다."]}
        interpretation="I_j는 지금의 model과 feature set에서 j가 보태는 예측 정보를 진단하는 값이다. 인과 효과나 데이터 자체의 영구적인 가치를 뜻하지는 않는다."
      />


      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <div id="paper-feature-selection" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
          <p className="text-xs font-bold text-primary">논문 읽기 · 선택 목표와 검증</p>
          <p className="mt-2 text-sm font-semibold">An Introduction to Variable and Feature Selection</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Guyon과 Elisseeff는 selection의 목표를 예측 성능, 더 빠르고 값싼 predictor, 데이터 생성 과정의 이해로 나누고 ranking·subset selection·feature construction의 조건을 정리했다. 개별 ranking이 최적 subset을 보장한다거나 골라낸 피처가 causal variable이라는 결론은 아니다.
          </p>
          <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://www.jmlr.org/papers/v3/guyon03a.html" target="_blank" rel="noreferrer">원 논문의 selection checklist와 평가 범위 보기</a>
        </div>

        <h3>중요도는 후보를 만들 뿐이고 결정은 ablation이 내린다</h3>
        <p>
          Boruta는 random shadow feature와 견주어 관련 피처를 넓게 찾는 all-relevant 접근이고, RFE는 estimator를 거듭 학습하며 정한 크기의 subset을 찾는다. 목적과 계산 비용이 다르므로 여러 방법의 다수결을 정답처럼 쓰지 않는다. 후보를 뺀 model을 같은 fold와 seed에서 다시 학습해 평균 metric·fold 분산·worst-group 성능·latency·수집 비용을 함께 비교한다.
        </p>

        <h3>마지막 검사는 training-serving parity다</h3>
        <p>
          Offline notebook과 online service가 이름이 같은 피처를 서로 다른 SQL, timezone, default value, library version으로 계산하면 training-serving skew가 생긴다.
        </p>
        <p>
          대표 entity와 cutoff를 고정한 golden fixture에서 batch와 online 결과의 값, dtype, freshness를 비교하고, feature definition version은 model artifact와 함께 배포한다.
        </p>
        <p>
          Missing rate, unknown rate, freshness, distribution drift를 운영 지표로 감시해야 selection으로 얻은 이득이 production에서도 유지된다.
        </p>
      </div>
    </section>
  );
}
