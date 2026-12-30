import ShortExplainer from "@/components/viz/ShortExplainer";
import { TD_TABNET } from "./viz/section-flows.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import TabNetViz from "./viz/TabNetViz";
import TabNetPriorViz from "./viz/TabNetPriorViz";

export default function TabNet() {
  return (
    <section id="tabnet" data-teach-level="1" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        TabNet은 row 하나를 여러 번 보면서 step마다 쓸 feature를 고른다
      </h2>
      <ShortExplainer spec={TD_TABNET} />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          대출 심사 row라면 첫 step은 소득과 부채에, 두 번째 step은 연체 이력과 직업에 집중할 수 있다. 고객이 바뀌면 mask도 달라지므로, TabNet의 선택은 dataset 전체에 고정한 feature subset이 아니라 <em>instance-wise</em> selection이다. 고른 값은 feature transformer를 거쳐 일부는 이번 decision에, 일부는 다음 mask 계산에 쓰인다.
        </p>
        <p>
          Attentive transformer의 score에 이전 step의 사용 이력을 담은 prior를 곱하면, sparsemax가 이를 합이 1인 mask로 바꾼다. Softmax와 달리 일부 좌표를 정확히 0으로 만들 수 있어서 이번 step의 계산 경로가 희소해진다.
        </p>
      </div>

      <ExplainedFormula
        question="TabNet은 이미 본 feature와 아직 보지 않은 feature를 다음 step의 mask에 어떻게 반영할까?"
        idea={
          <>
            직전 step의 context a⁽ˢ⁻¹⁾에서 feature score를 만들고, prior P⁽ˢ⁻¹⁾를 곱한 다음 sparsemax로 mask를 만든다. Mask를 row의 feature 값에 element-wise로 곱하면 이번 step이 읽을 입력이 정해진다.
          </>
        }
        formula={String.raw`\begin{aligned}
u^{(s)}&=P^{(s-1)}\odot h_s(a^{(s-1)}),\\
M^{(s)}&=\operatorname{sparsemax}\!\left(u^{(s)}\right),\\
x^{(s)}&=M^{(s)}\odot x.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
u^{(s)}&=\underbrace{P^{(s-1)}}_{\text{앞서 쓴 이력}}\odot\underbrace{h_s(a^{(s-1)})}_{\text{직전 context의 score}},\\
M^{(s)}&=\underbrace{\operatorname{sparsemax}\!\left(u^{(s)}\right)}_{\text{합 1, 일부는 정확히 0}},\\
x^{(s)}&=\underbrace{M^{(s)}\odot x}_{\text{이번 step이 읽을 입력}}.
\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}
          u^{(s)}=\underbrace{P^{(s-1)}}_{\text{앞서 쓴 이력}}\\[7pt]
          {}\odot\underbrace{h_s(a^{(s-1)})}_{\text{직전 context의 score}},\\[10pt]
          M^{(s)}=\underbrace{\operatorname{sparsemax}\!\left(u^{(s)}\right)}_{\text{합 1, 일부는 정확히 0}},\\[10pt]
          x^{(s)}=\underbrace{M^{(s)}\odot x}_{\text{이번 step이 읽을 입력}}.
        \end{gathered}`}
        operations={[
          {
            expression: String.raw`P^{(s-1)}\odot h_s(a^{(s-1)})`,
            annotation: [
              "직전 step 결과로 feature별 score를 내고",
              "이미 많이 쓴 feature는 prior로 낮춤",
            ],
          },
          {
            expression: String.raw`\operatorname{sparsemax}\!\left(u^{(s)}\right)`,
            annotation: [
              "softmax와 달리 일부 좌표를 정확히 0",
              "으로 만들어 계산 경로가 희소해짐",
            ],
          },
          {
            expression: String.raw`M^{(s)}\odot x`,
            annotation: [
              "mask가 0인 feature는 이번 step 입력에서",
              "제거, 그래도 mask 값을 곧바로",
              "원인 효과로 읽지는 않는다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "s",
            name: "decision step",
            description: "row 하나를 고르고 처리하는 일을 반복하는 순서.",
          },
          {
            symbol: "h_s(a^(s−1))",
            name: "attentive score",
            description:
              "이전 step의 처리 결과에서 이번의 feature별 선택 score를 만드는 학습 함수.",
          },
          {
            symbol: "P^(s−1)",
            name: "prior scale",
            description:
              "앞선 step에서 feature를 얼마나 썼는지를 현재 score에 반영하는 row별 장부.",
          },
          {
            symbol: "M^(s)",
            name: "sparse mask",
            description:
              "Feature 방향의 합이 1이고 일부 값은 정확히 0이 될 수 있는 선택 weight.",
          },
          {
            symbol: "⊙",
            name: "element-wise product",
            description: "같은 위치의 feature와 mask weight끼리만 곱한다.",
          },
        ]}
        assumptions={[
          "Input column 순서와 preprocessing artifact는 고정돼 있다.",
          "Sparsemax mask는 학습된 model과 현재 row에 따라 정해진다.",
          "논문의 prior는 P⁽⁰⁾=1에서 시작하며, relaxation γ가 feature를 다시 쓰는 정도를 조절한다.",
        ]}
        interpretation="Mask가 0인 feature는 이번 step의 입력에서 빠진다. 하지만 뒤에 nonlinear block이 있고 서로 상관된 feature도 있으니 mask 숫자를 곧장 원인 효과로 읽을 수는 없다."
      />

      <TabNetPriorViz />

      <ExplainedFormula
        question="Relaxation parameter γ는 이미 선택한 feature의 재사용 가능성을 어떻게 바꿀까?"
        idea={
          <>
            Step이 끝날 때마다 prior를 (γ−현재 mask)만큼 갱신한다. γ=1이면 크게 고른 feature의 다음 prior가 많이 줄고, γ가 더 크면 여러 step에서 같은 feature를 다시 쓸 여지가 생긴다.
          </>
        }
        formula={String.raw`\begin{aligned}
P^{(0)}&=\mathbf 1,\\
P^{(s)}&=P^{(s-1)}\odot\left(\gamma-M^{(s)}\right).
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
P^{(0)}&=\underbrace{\mathbf 1}_{\text{모든 feature 동일 출발}},\\
P^{(s)}&=\underbrace{P^{(s-1)}}_{\text{지금까지 남은 prior}}\odot\underbrace{\left(\gamma-M^{(s)}\right)}_{\text{이번에 쓴 만큼 깎음}}.
\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}
          P^{(0)}=\underbrace{\mathbf 1}_{\text{모든 feature 동일 출발}},\\[10pt]
          P^{(s)}=\underbrace{P^{(s-1)}}_{\text{지금까지 남은 prior}}\\[7pt]
          {}\odot\underbrace{\left(\gamma-M^{(s)}\right)}_{\text{이번에 쓴 만큼 깎음}}.
        \end{gathered}`}
        operations={[
          {
            expression: String.raw`\mathbf 1`,
            annotation: [
              "첫 step에서는 사용 가능한 feature가",
              "모두 같은 prior 1에서 시작",
            ],
          },
          {
            expression: String.raw`\left(\gamma-M^{(s)}\right)`,
            annotation: [
              "γ=1이면 크게 고른 feature의 다음",
              "prior가 크게 줄어든다",
              "γ가 크면 다시 쓸 여지가 생김",
            ],
          },
        ]}
        terms={[
          {
            symbol: "γ",
            name: "relaxation parameter",
            description:
              "Feature를 여러 decision step에서 다시 고를 수 있는 정도를 조절한다.",
          },
          {
            symbol: "P^(0)=1",
            name: "initial prior",
            description:
              "첫 step에서는 쓸 수 있는 모든 feature에 같은 시작 prior를 준다.",
          },
          {
            symbol: "γ−M^(s)",
            name: "reuse factor",
            description:
              "이번 step에서 크게 고른 feature는 다음 prior가 상대적으로 낮아진다.",
          },
        ]}
        assumptions={[
          "γ는 1 이상인 relaxation parameter로 쓴다.",
          "Unavailable 또는 masked input은 initial prior에서 따로 뺄 수 있다.",
          "Step 수와 γ는 서로 영향을 주고받으므로 따로따로 성능을 올리는 손잡이로 읽지 않는다.",
        ]}
        interpretation="Prior는 고정된 feature importance가 아니라 다음 선택을 다양하게 만드는 내부 상태다. γ를 키운다고 일반화 성능이 계속 좋아지는 것은 아니다."
      />

      <div className="not-prose my-8">
        <TabNetViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>사전학습과 해석성은 서로 다른 claim이다</h3>
        <p>
          원 논문은 일부 column을 가리고 나머지 column으로 되살리는 self-supervised pretraining도 제안한다. Unlabeled row가 많고 pretrain과 downstream population의 schema·분포까지 맞을 때 representation을 먼저 배우는 방식이다. 이득은 두 조건이 함께 서야만 생기며, label 없는 data가 많다는 것 하나로는 따라오지 않는다.
        </p>
        <p>
          Mask는 모델이 실제로 지나간 계산 경로를 관찰한 값일 뿐 causal effect는 아니다. Feature 하나를 바꾸면 현실에서는 함께 움직여야 하는 column이 있을 수 있고, correlated proxy가 그 자리를 대신하기도 한다. 그래서 mask visualization은 ablation·permutation·domain review를 시작하는 진단 자료로 쓴다.
        </p>

        <div
          id="paper-tabnet"
          className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
        >
          <p className="text-xs font-bold text-primary">
            논문 읽기 · Sequential attention과 masked pretraining
          </p>
          <p className="mt-2 text-sm font-semibold">
            TabNet: Attentive Interpretable Tabular Learning
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Arik과 Pfister는 row별 sparse feature selection을 여러 decision step에 결합하고 masked-column reconstruction을 제안했다. 논문의 정확도와 사전학습 이득은 그들이 쓴 dataset·split·hyperparameter 조건에서 나온 결과일 뿐이다. mask를 causal explanation으로, TabNet을 모든 tabular task의 정답으로 읽는다면 논문이 주장한 범위를 넘는다.
          </p>
          <a
            className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
            href="https://arxiv.org/abs/1908.07442"
            target="_blank"
            rel="noreferrer"
          >
            원 논문의 architecture·mask·실험 범위 보기
          </a>
        </div>
      </div>
    </section>
  );
}
