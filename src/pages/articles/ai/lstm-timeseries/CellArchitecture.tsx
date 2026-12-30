import ExplainedFormula from "@/components/ui/explained-formula";
import TensorContractViz from "./viz/TensorContractViz";
import HorizonStrategyViz from "./viz/HorizonStrategyViz";
import OutputReadViz from "./viz/OutputReadViz";
import StateLifetimeViz from "./viz/StateLifetimeViz";

export default function CellArchitecture() {
  return (
    <section id="cell-architecture" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">텐서의 모양과 상태를 유지할 기간을 함께 정한다</h2>
      <TensorContractViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          PyTorch에서 <code>batch_first=true</code>로 설정하면 입력의 축은 보통 <code>[B, L, F]</code> 순서다. 이때도 은닉 상태와 셀 상태의 기본 순서는 <code>[layers × directions, B, hidden]</code>이다.
        </p>
        <p className="leading-7">
          축이 맞아도 배치에 서로 다른 설비나 고객이 섞여 있다면 주의해야 한다. 한 표본의 마지막 상태를 다른 표본에 넘기지 않는다. 상태를 유지하며 연속으로 예측할 때는 대상이나 세션이 바뀌는 지점에서 상태를 초기화한다.
        </p>
      </div>
      <OutputReadViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p><a href="https://docs.pytorch.org/docs/stable/generated/torch.nn.LSTM.html" target="_blank" rel="noreferrer">PyTorch LSTM 공식 문서</a>는 output과 마지막 <code>(h_n, c_n)</code>을 별도로 반환한다. 모든 step의 output이 필요한 sequence labeling과 마지막 state만 forecast head에 넘기는 many-to-one 구성을 구분해야 한다. 양방향 LSTM으로 시점 k를 읽을 때 k 뒤의 관측까지 섞이면 k 시점의 온라인 예측에서 미래 정보가 샌다. 예측 시점까지 관측한 입력 구간 안에서만 양방향으로 읽는 경우와 구분한다.</p>
      </div>
      <div id="paper-pytorch-lstm" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">공식 문서 읽기 · Tensor와 state shape</p>
        <p className="mt-2 text-sm font-semibold">torch.nn.LSTM API contract</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          PyTorch 문서는 입력과 출력, 은닉 상태와 셀 상태를 담은 텐서의 축을 정의한다. <code>batch_first</code>와 처리 방향, 투영 설정에 따라 각 축의 크기나 순서가 어떻게 바뀌는지도 설명한다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          대상별로 언제 상태를 초기화하고 어느 시점까지의 특성을 예측에 쓸지는 사용자가 정한다. 특정 PyTorch 버전의 축 규칙을 다른 프레임워크나 직접 만든 커널에 그대로 적용할 수 없다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://docs.pytorch.org/docs/stable/generated/torch.nn.LSTM.html" target="_blank" rel="noreferrer">공식 API의 입력·출력·state shape 보기</a>
      </div>
      <HorizonStrategyViz />
      <ExplainedFormula
        question="마지막 LSTM state에서 H개 미래 값을 한 번에 어떻게 출력할까?"
        idea={<>Direct multi-output head는 마지막 hidden state를 H×Dᵧ개의 값으로 투영한 뒤 horizon 축으로 reshape한다. Recursive decoder와 달리 앞선 예측을 다음 입력으로 되먹이지 않는다.</>}
        formula={String.raw`\begin{aligned}\mathbf h_t&=\operatorname{LSTM}(X_t)\\\widehat Y_t&=\operatorname{reshape}(W_o\mathbf h_t+\mathbf b_o)\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\mathbf h_t&=\underbrace{\operatorname{LSTM}(X_t)}_{\text{window 마지막 hidden state}}\\\widehat Y_t&=\operatorname{reshape}(\underbrace{W_o\mathbf h_t+\mathbf b_o}_{H\times D_y\text{개 값으로 투영}})\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\mathbf h_t=\underbrace{\operatorname{LSTM}(X_t)}_{\text{window 마지막 hidden state}}\\[8pt]\widehat Y_t=\operatorname{reshape}(\underbrace{W_o\mathbf h_t+\mathbf b_o}_{\substack{H\times D_y\\[2pt]\text{개 값으로 투영}}})\end{gathered}`}
        operations={[
          { expression: String.raw`\operatorname{LSTM}(X_t)`, annotation: ["L step input window를 끝까지 읽은 마지막","hidden state 하나를 forecast state로 쓴다."] },
          { expression: String.raw`\operatorname{reshape}(W_o\mathbf h_t+\mathbf b_o)`, annotation: ["head가 그 state를 H×D_y개 값으로 한 번에","투영한 뒤 horizon 축으로 reshape한다.","앞 예측을 다음 입력으로 되먹이지 않는다"] },
        ]}
        terms={[
          { symbol: "\\mathbf h_t", name: "forecast state", description: "Input window 마지막 step에서 읽은 요약 표현이다." },
          { symbol: "W_o,\\mathbf b_o", name: "forecast head", description: "Hidden representation을 모든 horizon·target 출력으로 바꾸는 학습 parameter다." },
          { symbol: "\\widehat Y_t", name: "multi-horizon forecast", description: "한 origin에서 동시에 만든 H×Dᵧ 예측이다." },
        ]}
        assumptions={["출력 horizon H가 학습·serving 계약에 고정되어 있다.", "각 horizon의 loss weight와 scale을 별도로 정할 수 있다."]}
        interpretation="Direct 방식은 horizon을 병렬로 예측해 exposure bias를 줄이지만 임의 길이로 늘릴 수 없다. Recursive 방식은 유연한 대신 training의 teacher-forced prefix와 inference의 model-generated prefix 차이, 그리고 오차 누적을 backtest에서 그대로 재현해야 한다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>상태를 유지하는 서비스는 누구의 상태인지와 버전을 함께 저장한다</h3>
      </div>
      <StateLifetimeViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          이전 상태를 이어 쓰는 온라인 LSTM은 <code>entity_id</code>와 세션을 키로 삼는다. 이 키에 은닉 상태와 셀 상태, 모델 버전, 마지막 사건 시각을 함께 저장한다.
        </p>
        <p>
          다른 복제본으로 옮길 때는 같은 버전의 상태를 한 번만 넘긴다. 세션이 끝나거나 관측이 오랫동안 끊긴 뒤에는 상태를 초기화한다. 모델을 교체하거나 대상이 바뀐 때도 마찬가지다.
        </p>
        <p>
          시험에서는 A의 상태를 B에 넘기거나 이전 모델 버전의 상태를 읽어 본다. 이동 중 상태를 두 번 넘기거나 빠뜨리는 경우도 재현한다. 각각에서 잘못된 출력을 막고 감사 기록에 예상한 실패 사유를 남겼는지 확인한다.
        </p>
      </div>
    </section>
  );
}
