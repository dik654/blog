import ExplainedFormula from "@/components/ui/explained-formula";
import TailSelectionViz from "./viz/TailSelectionViz";
import AggregationContractViz from "./viz/AggregationContractViz";
import EcodScoreWalkViz from "./viz/EcodScoreWalkViz";

export default function Algorithm() {
  return (
    <section id="algorithm" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">작은 tail probability를 더하기 쉬운 evidence로 바꾼다</h2>

      <EcodScoreWalkViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          분포 끝의 sample은 한쪽 ECDF가 작다. ECOD는 그 값에 negative log를 적용해 작은 probability를 큰 contribution으로 뒤집는다. 0.5는
          약 0.69, 0.01은 약 4.61이 되므로 훨씬 드문 관측일수록 합산 결과를 더 크게 끌어올린다. 그렇게 나온 값은 row 사이의 outlyingness를 비교하는
          score이며 calibrated probability로 읽으면 안 된다.
        </p>
      </div>

      <ExplainedFormula
        question="각 feature의 tail rarity를 왜 −log score로 바꿀까?"
        idea={<>Independence를 가정하면 feature별 tail probability는 곱하면 된다. 여기에 log를 취하면 곱이 합으로 바뀌는데, 앞에 minus까지 붙이면 probability가 작을수록 anomaly contribution이 커진다.</>}
        formula={String.raw`\begin{aligned}U_{L,ij}&=-\log \widehat F_{j,L}(X_{ij})\\U_{R,ij}&=-\log \widehat F_{j,R}(X_{ij})\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}U_{L,ij}&=-\log \underbrace{\widehat F_{j,L}(X_{ij})}_{\text{이 값 이하일 비율}}\\U_{R,ij}&=-\log \underbrace{\widehat F_{j,R}(X_{ij})}_{\text{이 값 이상일 비율}}\end{aligned}`}
        operations={[
          { expression: String.raw`-\log \widehat F_{j,L}(X_{ij})`, annotation: ["feature j에서 작은 쪽 tail이 드물수록","작은 ECDF가 큰 점수로 뒤집힌다","0.5→약 0.69, 0.01→약 4.61"] },
          { expression: String.raw`-\log \widehat F_{j,R}(X_{ij})`, annotation: ["큰 쪽 tail은 right ECDF로 같은 변환","log라서 feature별 tail 확률의 곱이","row score에서는 합으로 더해진다"] },
        ]}
        terms={[
          { symbol: "i,j", name: "row and feature", description: "평가 중인 row i와 그 안의 feature j를 가리킨다." },
          { symbol: "U_{L,ij}", name: "left contribution", description: "작은 값이 얼마나 드문지 나타내는 nonnegative score." },
          { symbol: "U_{R,ij}", name: "right contribution", description: "큰 값이 얼마나 드문지 나타내는 nonnegative score." },
          { symbol: "-\\log", name: "surprisal transform", description: "곱셈을 덧셈으로 바꾸고 rare event를 큰 값으로 보낸다." },
        ]}
        assumptions={["Feature별 tail probability를 결합할 때는 independence approximation을 쓴다.", "Score의 절댓값은 reference sample 수와 feature 수에 따라 달라지니 다른 dataset 사이에서 그대로 비교하지 않는다."]}
        interpretation="한 feature의 contribution을 읽으면 어떤 열이 score를 높였는지는 말할 수 있다. 그렇다고 correlation이나 원인까지 설명하는 feature attribution은 아니다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>Skewness는 feature마다 우선할 tail을 고른다</h3>
        <p>
          모든 열에서 왼쪽만 보거나 오른쪽만 보면 방향이 다른 anomaly를 놓친다. 원 논문은 sample skewness가 음수인 feature에서는 왼쪽, 0 이상이면 오른쪽
          contribution을 골라 automatic score를 만든다. 다만 skewness가 0에 가깝거나 극단값 하나에 흔들리면 방향 근거가 약해질 수 있으므로
          left·right contribution도 함께 진단한다.
        </p>
      </div>

      <ExplainedFormula
        question="분포가 어느 방향으로 길게 늘어졌는지 어떻게 한 숫자로 정할까?"
        idea={<>평균에서 떨어진 거리를 세제곱하면 방향 부호가 살아남는다. 이 값을 표준편차의 세제곱 scale로 나누면 feature 단위에 덜 민감한 skewness coefficient가 된다.</>}
        formula={String.raw`\gamma_j=\frac{\frac1n\sum_{r=1}^{n}(X_{rj}-\bar X_j)^3}{\left[\frac1{n-1}\sum_{r=1}^{n}(X_{rj}-\bar X_j)^2\right]^{3/2}}`}
        annotatedFormula={String.raw`\gamma_j=\underbrace{\frac{\frac1n\sum_{r=1}^{n}(X_{rj}-\bar X_j)^3}{\left[\frac1{n-1}\sum_{r=1}^{n}(X_{rj}-\bar X_j)^2\right]^{3/2}}}_{\text{부호 있는 3차 모멘트 / 표준편차}^3}`} mobileFormula={String.raw`\begin{gathered}\gamma_j=\\[8pt]\underbrace{\frac{\frac1n\sum_{r=1}^{n}(X_{rj}-\bar X_j)^3}{\left[\frac1{n-1}\sum_{r=1}^{n}(X_{rj}-\bar X_j)^2\right]^{3/2}}}_{\text{부호 있는 3차 모멘트 / 표준편차}^3}\end{gathered}`}
        operations={[
          { expression: String.raw`\frac{\frac1n\sum_{r=1}^{n}(X_{rj}-\bar X_j)^3}{\left[\frac1{n-1}{\sum_{r=1}^{n}}(X_{rj}-\bar X_j)^2\right]^{3/2}}`, annotation: ["평균에서 떨어진 거리를 세제곱해 tail 방향을 남긴다.", "표준편차의 세제곱으로 나눠 feature 단위를 없앤다."] },
        ]}
        terms={[
          { symbol: "\\bar X_j", name: "feature mean", description: "Feature j의 reference sample 평균." },
          { symbol: "\\gamma_j", name: "sample skewness", description: "음수면 왼쪽, 양수면 오른쪽 tail이 상대적으로 길다는 신호." },
          { symbol: "(X-\\bar X)^3", name: "signed third moment", description: "평균에서 먼 관측에 큰 weight를 주면서 방향을 보존한다." },
          { symbol: "[\\cdot]^{3/2}", name: "scale normalization", description: "분산을 표준편차의 세제곱 단위로 바꿔 분자와 맞춘다." },
        ]}
        assumptions={["원 논문이 제시한 sample coefficient로, library의 scipy.stats.skew 기본 보정과 정확히 같은 식이라고 가정하지 않는다.", "Heavy tail이나 작은 sample에서는 skewness 부호가 불안정할 수 있다."]}
        interpretation="Skewness는 tail 방향을 고르는 heuristic이다. 관측값이 anomaly일 확률을 추정하는 calibration model은 아니다."
      />

      <TailSelectionViz />

      <ExplainedFormula
        question="원 ECOD 논문은 feature contribution을 row score로 어떻게 합칠까?"
        idea={<>왼쪽만 합친 score, 오른쪽만 합친 score, skewness로 feature별 방향을 고른 score를 따로 만든 뒤, row 수준에서 가장 극단적인 하나를 고른다.</>}
        formula={String.raw`\begin{aligned}O_L(i)&=\sum_j U_{L,ij}\\O_R(i)&=\sum_j U_{R,ij}\\O_A(i)&=\sum_j U_{S,ij}\\O_i^{\mathrm{paper}}&=\max\{O_L(i),O_R(i),O_A(i)\}\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}O_L(i)&=\underbrace{\sum_j U_{L,ij}}_{\text{모든 feature의 왼쪽 tail 합}}\\O_R(i)&=\underbrace{\sum_j U_{R,ij}}_{\text{모든 feature의 오른쪽 tail 합}}\\O_A(i)&=\underbrace{\sum_j U_{S,ij}}_{\text{feature별 선택 tail 합}}\\O_i^{\mathrm{paper}}&=\underbrace{\max\{O_L(i),O_R(i),O_A(i)\}}_{\text{세 row score 중 최댓값}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}O_L(i)=\underbrace{\sum_j U_{L,ij}}_{\substack{\text{모든 feature의}\\[2pt]\text{왼쪽 tail 합}}}\\[9pt]O_R(i)=\underbrace{\sum_j U_{R,ij}}_{\substack{\text{모든 feature의}\\[2pt]\text{오른쪽 tail 합}}}\\[9pt]O_A(i)=\underbrace{\sum_j U_{S,ij}}_{\text{feature별 선택 tail 합}}\\[9pt]O_i^{\mathrm{paper}}\\[8pt]=\underbrace{\max\{O_L(i),O_R(i),O_A(i)\}}_{\text{세 row score 중 최댓값}}\end{gathered}`}
        operations={[
          { expression: String.raw`\sum_j U_{L,ij}`, annotation: ["Row i의 모든 feature에서 왼쪽 tail contribution을 더한다."] },
          { expression: String.raw`\sum_j U_{R,ij}`, annotation: ["같은 row에서 오른쪽 tail contribution만 더한다."] },
          { expression: String.raw`\sum_j U_{S,ij}`, annotation: ["각 feature의 skewness가 고른 방향의 contribution을 더한다."] },
          { expression: String.raw`\max\{O_L(i),O_R(i),O_A(i)\}`, annotation: ["세 합 가운데 가장 큰 값을 논문의 최종 row score로 택한다."] },
        ]}
        terms={[
          { symbol: "O_L,O_R", name: "one-direction scores", description: "모든 feature에서 같은 tail 방향의 contribution을 합친 두 후보." },
          { symbol: "O_A", name: "automatic score", description: "Feature마다 skewness 부호로 고른 tail contribution의 합." },
          { symbol: "U_{S,ij}", name: "selected tail", description: "γj가 음수면 UL,ij, 0 이상이면 UR,ij를 선택한 contribution." },
          { symbol: "O_i^{\\mathrm{paper}}", name: "paper score", description: "세 row-level 후보 가운데 가장 큰 최종 outlier score." },
          { symbol: "\\max", name: "robust fallback", description: "Skewness 선택이 놓칠 수 있는 all-left·all-right 패턴도 후보로 남긴다." },
        ]}
        assumptions={["차원별 probability를 독립으로 보고 log contribution을 더한다.", "Feature 수가 늘거나 같은 signal을 표현한 correlated feature를 복제하면 score가 커질 수 있다."]}
        interpretation="원 논문의 max는 합산이 끝난 뒤 한 번 적용된다. 현재 PyOD 구현은 이 순서가 다르므로 재현할 때는 식을 명시해야 한다."
      />

      <AggregationContractViz />

      <ExplainedFormula
        question="현재 PyOD 3.6.4 소스가 실제로 반환하는 score는 무엇인가?"
        idea={<>소스는 feature마다 left·right·skew-selected contribution의 최댓값부터 고른 다음, 그 결과를 feature 축으로 합산한다.</>}
        formula={String.raw`O_i^{\mathrm{PyOD}}=\sum_j\max\left\{U_{L,ij},U_{R,ij},U_{S,ij}\right\}`}
        annotatedFormula={String.raw`O_i^{\mathrm{PyOD}}=\underbrace{\sum_j\max\left\{U_{L,ij},U_{R,ij},U_{S,ij}\right\}}_{\text{feature별 최댓값을 먼저 고른 뒤 합산}}`} mobileFormula={String.raw`\begin{gathered}O_i^{\mathrm{PyOD}}=\\[8pt]\underbrace{\sum_j\max\left\{U_{L,ij},U_{R,ij},U_{S,ij}\right\}}_{\substack{\text{feature별 최댓값을}\\[2pt]\text{먼저 고른 뒤 합산}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\max\left\{U_{L,ij},U_{R,ij},U_{S,ij}\right\}`, annotation: ["Feature j 안에서 left, right, skew-selected 중 최댓값을 먼저 고른다."] },
          { expression: String.raw`\sum_j`, annotation: ["그 feature별 최댓값을 더해 PyOD의 row score를 만든다."] },
        ]}
        terms={[
          { symbol: "U_{S,ij}", name: "skew-selected contribution", description: "Skewness 부호에 따라 left 또는 right에서 가져온 feature score." },
          { symbol: "\\max\\{\\cdot\\}", name: "feature-level selection", description: "각 feature에서 contribution을 먼저 선택한다." },
          { symbol: "\\sum_j", name: "aggregation", description: "선택된 feature contribution을 row별로 더한다." },
        ]}
        assumptions={["2026-08-12에 확인한 PyOD 3.6.4 공식 source의 decision_function 경로를 기준으로 한다.", "Package version이 바뀌면 source와 golden score를 다시 확인해야 한다."]}
        interpretation="sum(max)와 max(sum)는 일반적으로 같지 않아서 논문 score와 PyOD score의 순위가 달라질 수 있다. 논문 재현용 구현과 운영 library 결과를 같은 것으로 기록하면 안 된다."
      />

      <div id="paper-ecod" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">논문 읽기 · ECOD 원 방법</p>
        <p className="mt-2 text-sm font-semibold">ECOD: Unsupervised Outlier Detection Using Empirical CDFs</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Li 등은 label 없이 feature별 empirical tail probability를 계산한 뒤
          negative log와 skewness correction을 적용하고, 그 contribution을
          row 단위로 모아 global outlier ranking을 만든다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          논문의 비교는 선정한 tabular benchmark와 원문의 aggregation 식을
          전제로 한다. Feature dependence를 정확히 모델링한다거나 score를 실제
          anomaly probability로 calibration한다는 뜻은 아니다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://arxiv.org/abs/2201.00382" target="_blank" rel="noreferrer">원 논문의 score·복잡도·실험 범위 보기</a>
      </div>
    </section>
  );
}
