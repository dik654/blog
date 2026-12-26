import ContentBoundary from "@/components/articles/content-boundary";
import TransformerBlockViz from "./viz/TransformerBlockViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Transformer의 출발점은 attention이 아니라 sequence 계산 경로를 바꾼
        것이다
      </h2>

      <TransformerBlockViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          RNN은 앞 time step의 state가 준비되어야 다음 token을 처리할 수 있다.
          Transformer는 학습할 때 sequence의 모든 위치를 행렬로 놓고 attention으로
          필요한 위치의 정보를 직접 모은다.
        </p>
        <p className="leading-8">
          이 구조는 token 사이 path length를 줄이고 sequence 축 병렬화를 가능하게
          한다. 다만 standard full attention은 길이 n에 대해 score matrix가
          n×n이라 긴 context의 비용이 커진다.
        </p>
        <p className="leading-8">
          한 block을 attention 하나로 이해하면 절반만 본 셈이다. Attention은
          <strong> token 축</strong>을 섞고, FFN은 각 위치의
          <strong> feature 축</strong>을 섞으며, residual과 normalization은 두
          update가 반복해서 쌓이는 경로를 만든다.
          Encoder-only·decoder-only·encoder–decoder가 다른 이유는 이 block을 버려서가
          아니라 어떤 source를 읽고 어느 위치를 가리느냐가 다르기 때문이다.
        </p>

        <h3 id="decoder-only" className="scroll-mt-20">
          Decoder-only Transformer가 오늘날 LLM의 표준 architecture다
        </h3>
        <p className="leading-8">
          Decoder-only Transformer는 encoder 없이 causal self-attention만 쌓는다. 지금까지 나온 token만 보고 다음 token 확률을 내는
          구조이다. 이 next-token 예측 목적함수로 학습하는 model을 autoregressive language model이라 부르며, GPT 계열을 비롯한 오늘날 대부분의
          대규모 언어모델이 이 architecture를 쓴다.
        </p>
        <p className="leading-8">
          한 번의 대규모 corpus 학습을 여러 downstream task에 재사용하는 model을 foundation model이라 하고, 그중 언어를 다루는 것을 특히
          LLM(Large Language Model)이라 한다. 세 이름은 서로 다른 architecture가 아니다. 같은 decoder-only causal
          구조·next-token objective·범용 재사용 방식을 세 관점에서 가리킨 이름이다.
        </p>
        <p className="leading-8">
          작은 예로 vocabulary가 128,000개이고 입력이 [BOS, 나는, 밥을] 세 token이라면, decoder-only model은 causal mask 아래에서 각 위치가 자기
          이전 token만 보고 다음 token 확률분포를 낸다. 3번째 위치의 조건은 BOS·나는·밥을뿐이고, encoder가 미리 처리해 둔 별도 source sequence는
          존재하지 않는다.
        </p>
      </div>

      <ContentBoundary article="transformer-architecture" />

      <div
        id="paper-transformer"
        className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4"
      >
        <p className="text-xs font-bold text-primary">논문 해설 · Attention Is All You Need</p>
        <h3 className="mt-2 text-base font-bold">Recurrence 없는 sequence 경로를 만들었다</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          원 논문은 encoder–decoder machine translation에서 self-attention과 cross-attention, position-wise
          FFN·residual·normalization을 결합해 recurrence와 convolution 없이 sequence를 처리했다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          WMT 2014 번역과 constituency parsing 결과가 뒷받침하는 범위는 그 architecture와 training recipe까지이다.
          모든 sequence task와 decoder-only LLM에서 원 구성이 그대로 최선일지는 여기서 정해지지 않는다.
        </p>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>이 글은 block을 외우는 대신 실행 계약을 따라간다</h3>
        <p className="leading-8">
          먼저 문자열이 아니라 token ID와 mask에서 시작해 위치 신호를 넣는다. 그다음 Q·K·V의 source와 visibility를 고정한 뒤
          attention·FFN·residual·norm을 지나 logits와 loss로 나간다.
        </p>
        <p className="leading-8">
          마지막에는 같은 architecture라도 결과를 바꾸는 training recipe와 scaling law의 적용 범위를 따로 떼어 본다.
          Attention score의 상세 유도와 tokenizer algorithm은 각 정본 글에서 이어진다.
        </p>
      </div>
    </section>
  );
}
