import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import DezeroExecutionPathViz from "../shared/DezeroExecutionPathViz";

export default function Overview() {
  return (
    <section id="overview" data-teach-level="S" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">상태 있는 레이어의 계약은 시간과 실행 모드까지</h2>
      <DezeroExecutionPathViz current="advanced" />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          일반적인 feed-forward layer는 현재 입력만으로 출력을 만들지만, RNN과 LSTM은 이전 시점의 상태까지 쓴다. 그래서 forward 식만 구현해서는 모자란다. 시퀀스가 시작될 때 상태를 초기화하는 시점과 truncated BPTT에서 그래프를 끊는 경계까지 정해야 한다.
        </p>
        <p>
          RNN과 LSTM의 상태 경로를 먼저 견준 뒤 LayerNorm, dropout, embedding으로 범위를 넓힌다. 서로 다른 기능처럼 보여도 forward에서 만든 정보나 실행 모드를 backward와 다음 호출에 안전하게 넘겨야 한다는 점은 똑같다.
        </p>
        <p>
          고정 예제는 hidden dimension 1인 짧은 sequence다. 첫 chunk의 마지막 cell state를 다음 chunk로 넘기되 graph는 detach하고, 독립 sample이 시작되면 hidden·cell state를 모두 0으로 reset한다. 같은 input을 train mode와 eval mode로 돌려 dropout mask만 달라지는지, checkpoint 뒤 RNG와 state가 같은지도 함께 본다.
        </p>
      </div>
      <ContentBoundary article="dezero-advanced" />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          먼저 시퀀스 모델의 gradient 경로를 이해하고 LSTM cell을 구현한 다음, feature 축 정규화와 train/eval 분기를 더한다. 기능마다 앞 글에서 만든 파라미터 순회와 자동 미분 계약을 그대로 다시 쓰기 때문에, 세 글을 차례로 읽으면 미니 프레임워크가 한 단계씩 자란다.
        </p>
        <p>
          Release에서는 분리한 네 gate와 fused projection의 forward·gradient를 같은 weight로 비교하고, batch·sequence 경계마다 reset·carry·detach receipt를 남긴다. Constant input LayerNorm, 반복 ID Embedding, dropout train/eval, checkpoint 직전·직후의 RNG는 negative fixture로 고정한다.
        </p>
        <p>
          shape와 finite 값, analytic/finite-difference gradient, continuous/resume 결과가 모두 허용 오차 안에 들어온 다음에야 새 implementation을 채택한다.
        </p>
      </div>

      <div id="paper-lstm" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">논문 읽기 · Long Short-Term Memory</p>
        <CitationBlock source="Hochreiter & Schmidhuber — Long Short-Term Memory" citeKey={1} type="paper" href="https://doi.org/10.1162/neco.1997.9.8.1735">
          <div className="space-y-2 font-sans text-sm leading-6">
            <p><strong>문제:</strong> Recurrent gradient가 시간이 지나며 사라지거나 불안정해지면 긴 지연을 배우기 어렵다.</p>
            <p><strong>핵심 아이디어·기여:</strong> Memory cell과 multiplicative gate로 저장하고 내보내는 정보와 error flow를 다루는 구조를 제안한다.</p>
            <p><strong>전제·조건:</strong> 원 논문의 cell 구조, task, 당시 학습 조건에 귀속되며, 요즘의 forget gate 변형과 완전히 같지는 않다.</p>
            <p><strong>근거 범위:</strong> Cell state와 gate로 장기 경로를 나누는 핵심 아이디어를 뒷받침한다.</p>
            <p><strong>비주장:</strong> LSTM이 모든 긴 sequence에서 vanishing gradient를 없앤다거나 Transformer보다 늘 낫다는 뜻은 아니다.</p>
          </div>
        </CitationBlock>
      </div>

      <div id="paper-layer-normalization" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">논문 읽기 · Layer Normalization</p>
        <CitationBlock source="Ba, Kiros & Hinton — Layer Normalization" citeKey={2} type="paper" href="https://arxiv.org/abs/1607.06450">
          <div className="space-y-2 font-sans text-sm leading-6">
            <p><strong>문제:</strong> Batch statistic에 기대지 않고 recurrent·small-batch model의 hidden activation scale을 안정시켜야 한다.</p>
            <p><strong>핵심 아이디어·기여:</strong> Sample 안 hidden units의 mean·variance로 정규화한 뒤 학습 가능한 gain·bias를 적용한다.</p>
            <p><strong>전제·조건:</strong> 논문의 architecture·axis 정의와 실험 조건이며, 이후 framework의 normalized_shape API는 따로 확인해야 한다.</p>
            <p><strong>근거 범위:</strong> BatchNorm과 구분되는 sample-wise feature normalization의 출처다.</p>
            <p><strong>비주장:</strong> LayerNorm이 모든 layer 위치에서 안정성이나 성능을 저절로 높인다는 뜻은 아니다.</p>
          </div>
        </CitationBlock>
      </div>

      <div id="paper-dropout" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">논문 읽기 · Dropout</p>
        <CitationBlock source="Srivastava et al. — Dropout" citeKey={3} type="paper" href="https://jmlr.org/papers/v15/srivastava14a.html">
          <div className="space-y-2 font-sans text-sm leading-6">
            <p><strong>문제:</strong> Unit들이 training example에 함께 적응해 overfitting하는 현상을 줄여야 한다.</p>
            <p><strong>핵심 아이디어·기여:</strong> Training 중에는 unit을 확률적으로 빼고 test time에는 network 전체를 쓰는 regularization을 제안한다.</p>
            <p><strong>전제·조건:</strong> 논문의 architecture·drop probability·dataset과 test-time approximation 조건이다.</p>
            <p><strong>근거 범위:</strong> Train/eval mode를 나누고 mask를 다시 쓰며 scaling해야 하는 이유를 설명한다.</p>
            <p><strong>비주장:</strong> Dropout이 normalization이나 data augmentation을 대신한다거나 모든 modern architecture에 필요하다는 뜻은 아니다.</p>
          </div>
        </CitationBlock>
      </div>
    </section>
  );
}
