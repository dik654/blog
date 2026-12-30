import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import FTTransformerViz from "./viz/FTTransformerViz";

export default function FTTransformer() {
  return (
    <section
      id="ft-transformer"
      data-teach-level="2"
      className="mb-16 scroll-mt-20"
    >
      <h2 className="mb-6 text-2xl font-bold">
        FT-Transformer는 column마다 값과 정체성을 token 하나에 담는다
      </h2>
      <div className="not-prose my-8">
        <FTTransformerViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          숫자 42만 보고는 나이인지 계좌 잔액인지 알 수 없다. 그래서 feature tokenizer는 numerical column마다 따로 방향 vector와 bias를 두고, scalar 값을 d차원 token으로 펼친다.
        </p>
        <p>
          Categorical column이라면 그 column 전용 lookup table에서 category row를 고른다. 같은 category ID나 같은 숫자라도 column이 다르면 representation이 달라지는 것은 이 때문이다.
        </p>
        <p>
          이 token들 앞에 learned [CLS] token을 붙여 Transformer layer를 통과시키면, feature마다 같은 row의 다른 feature를 조건부로 읽을 수 있게 된다. 마지막 [CLS] representation은 row 전체의 summary가 되어 classification이나 regression head로 넘어간다.
        </p>
      </div>

      <ExplainedFormula
        question="Numerical scalar 하나를 column 정체성이 보존된 d차원 token으로 어떻게 바꿀까?"
        idea={
          <>
            j번째 numerical column의 전용 direction vector wⱼ를 scalar xᵢⱼ만큼 늘린 뒤 feature bias bⱼ를 더한다. 값의 크기와 column identity가 함께 학습 가능한 vector가 되는 계산이다.
          </>
        }
        formula={String.raw`T^{(\mathrm{num})}_{i,j}=b_j+x^{(\mathrm{num})}_{i,j}w_j\in\mathbb R^d`}
        annotatedFormula={String.raw`\underbrace{T^{(\mathrm{num})}_{i,j}}_{\text{column j의 token}}=\underbrace{b_j}_{\text{column 정체성}}+\underbrace{x^{(\mathrm{num})}_{i,j}}_{\text{값의 크기}}\;\underbrace{w_j}_{\text{column 전용 방향}}\in\mathbb R^d`}
        mobileFormula={String.raw`\begin{gathered}
          \underbrace{T^{(\mathrm{num})}_{i,j}}_{\text{column j의 token}}=\underbrace{b_j}_{\text{column 정체성}}\\[9pt]
          {}+\underbrace{x^{(\mathrm{num})}_{i,j}}_{\text{값의 크기}}\quad\underbrace{w_j}_{\text{column 전용 방향}}\\[8pt]
          \in\mathbb R^d
        \end{gathered}`}
        operations={[
          {
            expression: String.raw`x^{(\mathrm{num})}_{i,j}w_j`,
            annotation: [
              "값 42만으론 나이인지 잔액인지 모름",
              "column마다 다른 방향 w_j를",
              "값만큼 늘려 크기와 정체성을 함께 담음",
            ],
          },
          {
            expression: String.raw`b_j`,
            annotation: [
              "값이 0이어도 어느 column인지",
              "남기는 d차원 기준 vector",
            ],
          },
        ]}
        terms={[
          {
            symbol: "x_i,j",
            name: "numerical value",
            description:
              "i번째 row의 j번째 수치형 scalar. 단위와 missing 처리는 schema contract가 정한다.",
          },
          {
            symbol: "w_j",
            name: "feature direction",
            description:
              "j번째 column 값이 token space에서 움직이는 고유한 d차원 방향.",
          },
          {
            symbol: "b_j",
            name: "feature bias",
            description:
              "값이 0이어도 column의 정체성이 남게 하는 d차원 기준 vector.",
          },
          {
            symbol: "T_i,j",
            name: "feature token",
            description:
              "Transformer가 한 위치로 처리하는 d차원 representation.",
          },
        ]}
        assumptions={[
          "Numerical scaling과 missing indicator 정책은 training fold에서 정해 serving까지 고정한다.",
          "w_j와 b_j는 column마다 다르며, numerical feature들이 한 방향을 공유하지 않는다.",
          "Token dimension d를 바꾸면 representation capacity와 memory·compute가 함께 바뀐다.",
        ]}
        interpretation="Tokenizer는 scalar를 그대로 복사하지 않고 feature마다 d차원 공간에 affine line 하나를 만든다. Column 이름에 해당하는 정체성이 이 단계에서 parameter에 들어간다."
      />

      <ExplainedFormula
        question="Categorical 값과 numerical token을 어떻게 하나의 row token matrix로 모을까?"
        idea={
          <>
            Categorical column은 큰 one-hot vector를 그대로 들고 다니지 않고, column 전용 embedding table에서 해당 category vector를 lookup한다. 모든 feature token과 [CLS]를 위아래로 쌓으면 Transformer input이 된다.
          </>
        }
        formula={String.raw`\begin{aligned}
T^{(\mathrm{cat})}_{i,j}&=b_j+E_j[c_{i,j}],\\
T_i&=\operatorname{stack}\!\left([\mathrm{CLS}],T_{i,1},\ldots,T_{i,k}\right),\\
T_i&\in\mathbb R^{(k+1)\times d}.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
T^{(\mathrm{cat})}_{i,j}&=b_j+\underbrace{E_j[c_{i,j}]}_{\text{category vector 조회}},\\
T_i&=\operatorname{stack}\!\left(\underbrace{[\mathrm{CLS}]}_{\text{row 요약 자리}},\underbrace{T_{i,1},\ldots,T_{i,k}}_{\text{feature token k개}}\right),\\
T_i&\in\underbrace{\mathbb R^{(k+1)\times d}}_{\text{Transformer 입력}}.
\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}
          T^{(\mathrm{cat})}_{i,j}=b_j+\underbrace{E_j[c_{i,j}]}_{\text{category vector 조회}},\\[10pt]
          T_i=\operatorname{stack}\!\left(\begin{gathered}\underbrace{[\mathrm{CLS}]}_{\text{row 요약 자리}},\\[8pt]
          \underbrace{T_{i,1},\ldots,T_{i,k}}_{\text{feature token k개}}\end{gathered}\right),\\[10pt]
          T_i\in\underbrace{\mathbb R^{(k+1)\times d}}_{\text{Transformer 입력}}.
        \end{gathered}`}
        operations={[
          {
            expression: String.raw`E_j[c_{i,j}]`,
            annotation: [
              "큰 one-hot 대신 column j 전용",
              "embedding table에서 해당 category의",
              "d차원 vector를 lookup",
            ],
          },
          {
            expression: String.raw`\operatorname{stack}\!\left([\mathrm{CLS}],T_{i,1},\ldots,T_{i,k}\right)`,
            annotation: [
              "모든 feature token을 같은 shape로 쌓고",
              "[CLS]를 더해 k+1개 위치",
              "attention pair 수는 (k+1)²로 증가",
            ],
          },
        ]}
        terms={[
          {
            symbol: "c_i,j",
            name: "category index",
            description:
              "j번째 column vocabulary에서 현재 category를 가리키는 discrete ID.",
          },
          {
            symbol: "E_j",
            name: "column embedding table",
            description:
              "j번째 categorical column의 category마다 d차원 vector를 저장한다.",
          },
          {
            symbol: "k+1",
            name: "sequence length",
            description:
              "Feature token k개에 row summary를 맡는 [CLS] token 하나를 더한 길이.",
          },
          {
            symbol: "d",
            name: "token dimension",
            description:
              "서로 다른 모든 feature가 맞춰지는 공통 representation width.",
          },
        ]}
        assumptions={[
          "Unknown·rare·missing category의 vocabulary mapping은 artifact에 들어 있다.",
          "Table column은 원래 sequence가 아니므로 시간 순서 같은 의미를 멋대로 붙이지 않는다.",
          "Feature 수 k가 늘수록 dense self-attention의 pair 수는 (k+1)²로 늘어난다.",
        ]}
        interpretation="Feature tokenizer가 성격이 다른 column들을 같은 shape로 맞춰 놓아야 self-attention이 feature 사이의 interaction을 계산할 수 있다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>비교할 때는 representation 비용까지 넣는다</h3>
        <p>
          Token 수는 feature 수에 비례하지만 dense attention score 수는 대략 feature 수의 제곱으로 늘어난다. 자세한 Q·K·V 계산은{" "}
          <Link to="/cs/ai/attention-theory#self-attention">attention 글</Link>
          에서 다룬다. 여기서 중요한 것은 attention이 row 하나 안의 interaction을 학습한다는 점이며, weight 하나가 곧 causal feature importance라는 뜻은 아니다.
        </p>
        <p>
          고 cardinality embedding에는 parameter와 unknown category 정책이 필요하고, cutoff를 지키는 aggregation과 leakage-free encoding도 모델 바깥에 남는다. “attention이 interaction을 알아서 찾는다”고 해서 미래 정보가 섞인 column까지 허용할 수는 없다.
        </p>

        <div
          id="paper-ft-transformer"
          className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
        >
          <p className="text-xs font-bold text-primary">
            논문 읽기 · 강한 baseline과 FT-Transformer
          </p>
          <p className="mt-2 text-sm font-semibold">
            Revisiting Deep Learning Models for Tabular Data
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Gorishniy 등은 논문마다 dataset과 protocol이 달라 비교가 불분명하다는 문제를 제기한 뒤, 강한 ResNet baseline과 FT-Transformer를 같은 benchmark에 올렸다. 저자들의 결론도 GBDT와 딥러닝 가운데 늘 앞서는 해법은 없다는 것이다. FT-Transformer가 보인 경쟁력 역시 모든 dataset·예산·serving 조건에서 이긴다는 뜻은 아니다.
          </p>
          <a
            className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
            href="https://arxiv.org/abs/2106.11959"
            target="_blank"
            rel="noreferrer"
          >
            원 논문의 tokenizer·비교 protocol·한계 보기
          </a>
        </div>
      </div>
    </section>
  );
}
