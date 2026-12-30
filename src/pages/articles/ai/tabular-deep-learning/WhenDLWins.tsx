import ExplainedFormula from "@/components/ui/explained-formula";
import WhenDLWinsViz from "./viz/WhenDLWinsViz";
import ErrorCorrelationViz from "./viz/ErrorCorrelationViz";

export default function WhenDLWins() {
  return (
    <section
      id="when-dl-wins"
      data-teach-level="3"
      className="mb-16 scroll-mt-20"
    >
      <h2 className="mb-6 text-2xl font-bold">
        딥러닝을 고를지는 row 수 임계값보다 더 배울 구조가 있느냐로 판단한다
      </h2>
      <div className="not-prose my-8">
        <WhenDLWinsViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          “10만 row 이상이면 딥러닝” 같은 경계는 dataset과 validation budget이 바뀌면 유지되지 않는다. 중간 규모의 전형적인 표에서는 GBDT가 irregular decision boundary와 중요하지 않은 feature에 강해 baseline으로 버티는 경우가 많다. neural model은 optimization과 preprocessing에 더 민감한 편이다.
        </p>
        <p>
          거꾸로 vocabulary가 안정적인 고 cardinality category의 embedding을 재사용하거나, image·text·event sequence와 end-to-end로 잇거나, 같은 schema의 unlabeled row가 많아 pretraining할 수 있다면 neural representation을 시험해 볼 이유가 생긴다. 다만 그렇게 얻는 것은 시험해 볼 후보 하나일 뿐이고, 이기는지는 그다음 문제다.
        </p>
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>선택 순서</h3>
        <ol>
          <li>
            CatBoost·LightGBM과 simple MLP/ResNet으로 비용에 견줄 baseline을 만든다.
          </li>
          <li>
            Embedding·attention·pretraining이 풀어야 할 representation 병목을 구체적으로 적는다.
          </li>
          <li>
            같은 fold·trial budget에서 여러 seed, worst group, calibration을 비교한다.
          </li>
          <li>
            Training cost, peak memory, latency와 train-serving preprocessing까지 판정에 넣는다.
          </li>
        </ol>
      </div>

      <ErrorCorrelationViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          GBDT와 neural model의 error가 실제로 다르다면 ensemble이 이득일 수 있다. 하지만 평균 점수 두 개만 보고 고정 비율로 blending하면, 같은 row에서 함께 틀리는 모델 둘을 겹쳐 운영하는 셈이 될 수 있다.
        </p>
      </div>

      <ExplainedFormula
        question="두 모델의 평균 점수 외에 ensemble 가치가 있는지 무엇을 확인할까?"
        idea={
          <>
            Validation row마다 prediction error를 적고 두 error vector의 correlation을 본다. 같은 방향으로 함께 틀리면 평균을 내도 오류가 잘 상쇄되지 않지만, 상관이 낮거나 음수라면 서로 메워 줄 가능성이 있다.
          </>
        }
        formula={String.raw`\begin{aligned}
e_{m,i}&=y_i-\hat y_{m,i},\\
\rho_{e_A,e_B}
&=\frac{\operatorname{Cov}(e_A,e_B)}{\sigma_{e_A}\sigma_{e_B}}.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
\underbrace{e_{m,i}}_{\text{model m의 row i 오차}}&=y_i-\underbrace{\hat y_{m,i}}_{\text{out-of-fold 예측}},\\
\rho_{e_A,e_B}
&=\frac{\overbrace{\operatorname{Cov}(e_A,e_B)}^{\text{같은 row에서 함께 틀림}}}{\underbrace{\sigma_{e_A}\sigma_{e_B}}_{\text{오차 scale 제거}}}.
\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}
          \underbrace{e_{m,i}}_{\text{model m의 row i 오차}}\\[8pt]
          =y_i-\underbrace{\hat y_{m,i}}_{\text{out-of-fold 예측}},\\[18pt]
          \rho_{e_A,e_B}=\frac{\overbrace{\operatorname{Cov}(e_A,e_B)}^{\text{같은 row에서 함께 틀림}}}{\underbrace{\sigma_{e_A}\sigma_{e_B}}_{\text{오차 scale 제거}}}.
        \end{gathered}`}
        operations={[
          {
            expression: String.raw`y_i-\hat y_{m,i}`,
            annotation: [
              "training에 안 쓴 validation row마다",
              "두 model의 오차를 같은 단위로 기록",
            ],
          },
          {
            expression: String.raw`\operatorname{Cov}(e_A,e_B)`,
            annotation: [
              "같은 row에서 같은 방향으로 틀리면",
              "양수: 평균을 내도 잘 상쇄되지 않음",
            ],
          },
          {
            expression: String.raw`\frac{\operatorname{Cov}(e_A,e_B)}{\sigma_{e_A}\sigma_{e_B}}`,
            annotation: [
              "−1~1로 표준화한 오차 상관",
              "낮거나 음수면 ensemble 후보",
              "다만 blend gain 보장은 아님",
            ],
          },
        ]}
        terms={[
          {
            symbol: "e_m,i",
            name: "out-of-fold error",
            description:
              "Model m이 그 row를 training에서 보지 않은 채 낸 prediction error.",
          },
          {
            symbol: "Cov",
            name: "error covariance",
            description:
              "두 모델의 error가 같은 row에서 함께 움직이는 정도.",
          },
          {
            symbol: "σ_e",
            name: "error standard deviation",
            description:
              "각 model error의 scale을 표준화해 correlation이 −1과 1 사이에 오게 한다.",
          },
          {
            symbol: "ρ",
            name: "error correlation",
            description:
              "1에 가까울수록 같은 방향의 error가 반복된다는 진단값.",
          },
        ]}
        assumptions={[
          "두 error vector는 같은 untouched out-of-fold rows와 같은 target 단위에서 계산한다.",
          "Regression error correlation만 가지고 classification ranking·calibration의 ensemble gain까지 판정하지는 않는다.",
          "Blend weight는 별도 validation에서 고르고 최종 test는 마지막까지 남겨 둔다.",
        ]}
        interpretation="Error correlation이 낮다는 것은 ensemble 후보를 찾는 신호일 뿐 성능 보장은 아니다. 실제 blend gain과, 두 배가 될 수 있는 latency·memory·monitoring 비용을 함께 잰다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          TabPFN 같은 pretrained tabular model도 비교 후보로 목록에 오를 뿐, dataset이 작다고 저절로 정답이 되지는 않는다. 최종 선택은 동일한 entity·time split, feature artifact, tuning trial 또는 wall-clock, hardware, metric으로 만든 표 위에서 해야 한다.
        </p>
        <p>
          평균과 seed 분산, worst group, calibration, peak memory, single-row·batch latency를 함께 남기면 선택의 근거가 구조 이름 대신 재현할 수 있는 증거 위에 선다.
        </p>
      </div>
    </section>
  );
}
