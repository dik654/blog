import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import TransformerViz from "./viz/TransformerViz";
import MaskedMeanViz from "./viz/MaskedMeanViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SMT_MASK } from "./viz/section-flows.shorts";

export default function Transformer() {
  return (
    <section
      id="transformer"
      className="mb-16 scroll-mt-20"
      data-teach-level="3"
    >
      <h2 className="mb-6 text-2xl font-bold">
        Attention mask를 정하는 것은 모델 이름이 아니라 예측 질문
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={SMT_MASK} />
      </div>

      <div className="not-prose my-8">
        <TransformerViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Cutoff 이전 history 전체를 보고 “앞으로 24시간 안에 구매할까?”를 한 번
          예측한다면, 입력 안의 과거 event끼리 양방향으로 읽어도 미래 누출이
          아니다. 반면 각 위치에서 다음 event를 맞히는 objective라면 현재 위치보다
          오른쪽 token을 가려야 한다. 어느 경우든 PAD와 cutoff 뒤 event는 보이면
          안 된다.
        </p>
        <p>
          Q·K·V와 scaled dot-product 계산은{" "}
          <Link to="/cs/ai/attention-theory#self-attention">
            attention 글
          </Link>
          에, residual·normalization·FFN까지 포함한 block은{" "}
          <Link to="/cs/ai/transformer-architecture">Transformer 구조 글</Link>에
          있다. 여기서는 event prediction에 필요한 visibility contract만 정한다.
        </p>
      </div>

      <ExplainedFormula
        question="Query 위치 q가 key 위치 k를 읽을 수 있는지 어떻게 숫자로 표현할까?"
        idea={
          <>
            읽을 수 있는 위치에는 0을, 가려야 할 위치에는 −∞를 더한다. Softmax를
            지나면 −∞ 위치의 확률이 0이 되어 정보가 흐르지 않는다.
          </>
        }
        formula={String.raw`\begin{aligned}A_{\mathrm{whole}}(q,k)&=\mathbf 1[k\le L],\\A_{\mathrm{next}}(q,k)&=\mathbf 1[k\le L,\ k\le q],\\M_{qk}&=\begin{cases}0,&A(q,k)=1,\\-\infty,&A(q,k)=0.\end{cases}\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\underbrace{A_{\mathrm{whole}}(q,k)}_{\text{history 전체 요약}}&=\mathbf 1[\underbrace{k\le L}_{\text{PAD가 아님}}],\\\underbrace{A_{\mathrm{next}}(q,k)}_{\text{다음 event 예측}}&=\mathbf 1[k\le L,\ \underbrace{k\le q}_{\text{미래 token 금지}}],\\\underbrace{M_{qk}}_{\text{score에 더할 값}}&=\begin{cases}0,&A(q,k)=1,\\-\infty,&A(q,k)=0.\end{cases}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\underbrace{A_{\mathrm{whole}}(q,k)}_{\text{history 전체 요약}}=\mathbf 1[\underbrace{k\le L}_{\text{PAD가 아님}}],\\[9pt]\underbrace{A_{\mathrm{next}}(q,k)}_{\text{다음 event 예측}}\\[8pt]=\mathbf 1[k\le L,\ \underbrace{k\le q}_{\text{미래 token 금지}}],\\[9pt]\underbrace{M_{qk}}_{\text{score에 더할 값}}\\[8pt]=\begin{cases}0,&A(q,k)=1,\\[2pt]{}-\infty,&A(q,k)=0.\end{cases}\end{gathered}`}
        operations={[
          {
            expression: String.raw`\mathbf 1[k\le L]`,
            annotation: [
              '"24시간 안에 구매할까?"처럼 한 번 예측',
              "과거 event끼리는 양방향으로 읽어도",
              "누출이 아니고 PAD만 가린다",
            ],
          },
          {
            expression: String.raw`k\le q`,
            annotation: [
              "위치마다 다음 event를 맞힌다면",
              "현재보다 오른쪽 token을 가린다",
            ],
          },
          {
            expression: String.raw`-\infty`,
            annotation: [
              "softmax 전에 −∞를 더하면",
              "그 위치 확률이 0이 되어",
              "정보가 흐르지 않는다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "q,k",
            name: "query·key position",
            description:
              "현재 출력을 만드는 위치와 참조하려는 event 위치다.",
          },
          {
            symbol: "L",
            name: "valid length",
            description: "PAD를 뺀 실제 event 수다.",
          },
          {
            symbol: "sequence-level",
            name: "whole-history objective",
            description:
              "Cutoff 이전 전체 history를 한 번에 요약해 미래 label 하나를 맞히는 경우다.",
          },
          {
            symbol: "k≤q",
            name: "causal condition",
            description:
              "다음-event 학습에서 현재보다 오른쪽인 미래 token을 읽지 못하게 한다.",
          },
        ]}
        assumptions={[
          "모든 token은 같은 cutoff 이전의 available history에서 만들었다.",
          "Mask는 attention score에 softmax 전에 더한다.",
          "Loss mask와 attention mask는 별개이며 PAD target도 loss에서 뺀다.",
        ]}
        interpretation="Bidirectional과 causal 중 어느 쪽이 더 좋은지를 고르는 문제가 아니다. 예측 시점에 허용된 정보 경로를 그대로 구현하는 문제다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>
          여러 event hidden state를 sample representation 하나로
        </h3>
        <p>
          Sequence-level target에는 [CLS], 마지막 유효 token, masked mean 같은 pooling이
          필요하다. 마지막 token은 최근 상태를 강조하고 mean은 모든 위치를 고르게
          모으며, [CLS]는 attention으로 필요한 정보를 학습해 모은다. 어느 방식이
          맞는지는 target의 evidence가 어디에 놓이는지에 달려 있다.
        </p>
      </div>

      <div className="not-prose my-8">
        <MaskedMeanViz />
      </div>

      <ExplainedFormula
        question="길이가 서로 다른 sequence를 평균낼 때 PAD를 어떻게 제외할까?"
        idea={
          <>
            실제 event에는 mask 1, PAD에는 0을 곱한 뒤 실제 event 수 L로만 나눈다.
            Tensor의 고정 길이 T와 sample의 유효 길이 L을 구분하는 것이 핵심이다.
          </>
        }
        formula={String.raw`h_{\mathrm{seq}}=\frac{1}{L}\sum_{j=1}^{T}m_jh_j,\qquad L=\sum_{j=1}^{T}m_j`}
        annotatedFormula={String.raw`\underbrace{h_{\mathrm{seq}}}_{\text{sample 표현 하나}}=\underbrace{\frac{1}{L}}_{\text{실제 event 수로}}\sum_{j=1}^{T}\underbrace{m_jh_j}_{\text{PAD는 0으로}},\qquad \underbrace{L=\sum_{j=1}^{T}m_j}_{\text{T가 아닌 유효 길이}}`} mobileFormula={String.raw`\begin{gathered}\underbrace{h_{\mathrm{seq}}}_{\text{sample 표현 하나}}\\[8pt]=\underbrace{\frac{1}{L}}_{\text{실제 event 수로}}\sum_{j=1}^{T}\underbrace{m_jh_j}_{\text{PAD는 0으로}},\\[8pt]\underbrace{L=\sum_{j=1}^{T}m_j}_{\text{T가 아닌 유효 길이}}\end{gathered}`}
        operations={[
          {
            expression: String.raw`m_jh_j`,
            annotation: [
              "실제 event면 mask 1, PAD면 0을 곱해",
              "padding 위치 hidden state를 지운다",
            ],
          },
          {
            expression: String.raw`L=\sum_{j=1}^{T}m_j`,
            annotation: [
              "batch 고정 길이 T 대신 유효 event 수",
              "T로 나누면 짧은 sequence일수록",
              "표현이 작아지는 길이 편향",
            ],
          },
        ]}
        terms={[
          {
            symbol: "h_j",
            name: "event hidden state",
            description: "Transformer를 지난 j번째 위치의 d차원 표현이다.",
          },
          {
            symbol: "m_j",
            name: "valid-token mask",
            description: "실제 event면 1, PAD면 0이다.",
          },
          {
            symbol: "T",
            name: "padded length",
            description: "Batch tensor가 공유하는 고정 길이다.",
          },
          {
            symbol: "L",
            name: "valid length",
            description: "이 sample에 실제로 존재하는 event 수다.",
          },
        ]}
        assumptions={[
          "L>0인 sample만 평균을 정의하거나 empty-history용 별도 token을 둔다.",
          "Padding 위치의 hidden state가 어떤 값이더라도 mask로 완전히 뺀다.",
          "Mean pooling을 CLS·last-valid와 같은 validation protocol에서 비교한다.",
        ]}
        interpretation="PAD를 분모 T에 넣으면 짧은 sequence일수록 representation 크기가 작아지는 길이 편향이 생긴다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>
          순서가 실제 성능을 만들었는지 보는 order-shuffle intervention
        </h3>
        <p>
          Sequence model이 flat baseline보다 좋아도 순서 덕분이라고 단정할 수는 없다.
          Parameter 수가 더 많거나 event embedding만으로 좋아졌을 수도 있기
          때문이다. Validation sample 안에서 event multiset과 길이는 그대로 두고
          순서만 섞어 같은 model을 평가하면 order signal에 기댄 정도를 떼어 볼 수
          있다.
        </p>
      </div>

      <ExplainedFormula
        question="모델이 event 순서를 실제로 사용했는지 어떤 차이로 측정할까?"
        idea={
          <>
            원래 순서의 metric에서, entity 안의 순서만 무작위로 바꾼 metric을 뺀다.
            다른 정보는 그대로이므로 감소 폭이 클수록 배운 예측 신호가 순서에
            기댔다는 증거다.
          </>
        }
        formula={String.raw`\begin{aligned}m_{\mathrm{original}}&=\operatorname{Metric}(D),\\m_{\mathrm{shuffle}}&=\mathbb E_{\pi}[\operatorname{Metric}(D^{\pi})],\\\Delta_{\mathrm{order}}&=m_{\mathrm{original}}-m_{\mathrm{shuffle}}.\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}m_{\mathrm{original}}&=\underbrace{\operatorname{Metric}(D)}_{\text{원래 순서 validation}},\\m_{\mathrm{shuffle}}&=\underbrace{\mathbb E_{\pi}}_{\text{여러 shuffle 평균}}[\operatorname{Metric}(\underbrace{D^{\pi}}_{\text{entity 안 순서만 섞음}})],\\\underbrace{\Delta_{\mathrm{order}}}_{\text{순서 의존도}}&=m_{\mathrm{original}}-m_{\mathrm{shuffle}}.\end{aligned}`} mobileFormula={String.raw`\begin{gathered}m_{\mathrm{original}}=\underbrace{\operatorname{Metric}(D)}_{\text{원래 순서 validation}},\\[9pt]m_{\mathrm{shuffle}}=\underbrace{\mathbb E_{\pi}}_{\substack{\text{여러 shuffle}\\[2pt]\text{평균}}}\\[8pt][\operatorname{Metric}(\underbrace{D^{\pi}}_{\substack{\text{entity 안}\\[2pt]\text{순서만 섞음}}})],\\[9pt]\underbrace{\Delta_{\mathrm{order}}}_{\text{순서 의존도}}\\[8pt]=m_{\mathrm{original}}-m_{\mathrm{shuffle}}.\end{gathered}`}
        operations={[
          {
            expression: String.raw`\mathbb E_{\pi}[\operatorname{Metric}(D^{\pi})]`,
            annotation: [
              "entity·cutoff·event 구성은 그대로 두고",
              "순서만 바꾼 결과를 여러 번 평균해",
              "우연한 permutation 하나를 피함",
            ],
          },
          {
            expression: String.raw`m_{\mathrm{original}}-m_{\mathrm{shuffle}}`,
            annotation: [
              "클수록 예측이 순서에 의존했다는 증거",
              "0에 가까우면 count·embedding만",
              "썼을 가능성을 점검한다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "π",
            name: "within-entity permutation",
            description:
              "Entity·cutoff·event multiset은 유지하고 유효 event의 순서만 바꾸는 permutation이다.",
          },
          {
            symbol: "E_π",
            name: "shuffle average",
            description:
              "한 번의 우연한 permutation 대신 여러 shuffle 결과를 평균한다.",
          },
          {
            symbol: "Δ_order",
            name: "order dependence",
            description: "클수록 원래 순서가 metric에 기여했다는 진단값이다.",
          },
        ]}
        assumptions={[
          "Higher-is-better metric을 쓴다. Loss라면 뺄셈 방향을 반대로 한다.",
          "Time delta까지 섞을지 event와 함께 이동할지 intervention 질문에 맞춰 밝힌다.",
          "Shuffle은 validation에서만 수행하며 새로운 model 선택에 썼다면 최종 test는 따로 남겨 둔다.",
        ]}
        interpretation="Δ_order가 0에 가깝다면 비싼 sequence path가 순서가 아니라 count·embedding 같은 신호만 썼을 가능성을 점검한다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Dense attention은 길이가 늘수록 메모리·연산이 빠르게 늘어나므로 max length,
          batch, hidden width를 latency budget 안에서 함께 비교한다. Ensemble 비용은
          flat GBDT와 sequence model의 out-of-fold error가 실제로 다를 때만 검토한다.
        </p>
        <div className="not-prose my-8 border-l border-primary/50 pl-4">
          <p className="text-xs font-bold text-primary">
            논문 따라 읽기 · Attention Is All You Need
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            원 논문은 sequence transduction에서 self-attention, position encoding과
            decoder causal mask를 제안했다. Event table에 어떤 cutoff·pooling이
            맞는지는 논문이 알아서 정해 주지 않으니, 여기서 세운 sample contract로
            따로 검증해야 한다.
          </p>
          <Link
            className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
            to="/cs/ai/transformer-architecture#paper-transformer"
          >
            Transformer 글의 핵심 아이디어와 근거 범위 보기
          </Link>
        </div>
      </div>
    </section>
  );
}
