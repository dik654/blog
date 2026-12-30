import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { START, FIVE, REPLAY, CHOOSE } from "./training-memory-budget/viz/sections.shorts";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ActivationCheckpointViz from "./training-memory-budget/viz/ActivationCheckpointViz";
import CheckpointIntervalViz from "./training-memory-budget/viz/CheckpointIntervalViz";
import TrainingMemoryBudgetViz from "./training-memory-budget/viz/TrainingMemoryBudgetViz";
import ZeroShardingViz from "./training-memory-budget/viz/ZeroShardingViz";

const stateRows = [
  ["계산용 가중치", "BF16·FP16 weight", "2B × 1,000", "2,000B"],
  ["이번 수정 방향", "BF16·FP16 gradient", "2B × 1,000", "2,000B"],
  ["정밀한 가중치 원본", "FP32 master weight", "4B × 1,000", "4,000B"],
  ["방향의 이동평균", "FP32 first moment m", "4B × 1,000", "4,000B"],
  ["제곱 크기의 이동평균", "FP32 second moment v", "4B × 1,000", "4,000B"],
] as const;

const choiceRows = [
  {
    symptom: "배치나 문장을 키울 때만 메모리 사용량이 크게 뛴다.",
    cause: "저장한 활성값이 공간을 많이 차지할 수 있다.",
    action: "배치 크기나 문장 길이를 줄여 보고 활성값 체크포인팅도 고려한다.",
  },
  {
    symptom: "입력을 줄여도 큰 모델을 처음부터 올릴 수 없다.",
    cause: "가중치·기울기·옵티마이저 상태가 병목일 가능성이 크다.",
    action: "ZeRO/FSDP 분할이나 정밀도 변경, CPU·NVMe로 내리는 방법을 검토한다.",
  },
  {
    symptom: "여러 GPU에 같은 값이 거듭 저장된다.",
    cause: "자료 병렬로 복제하면서 모델 상태가 중복된다.",
    action: "선택한 분할 단계가 어디까지 나눠 맡기는지 확인한다.",
  },
  {
    symptom: "실제 최고 사용량이 계산한 값보다 크다.",
    cause: "계산에 임시 작업 공간과 통신 버퍼, 메모리 조각이 빠졌다.",
    action: "실행 시점별 할당량을 측정해 여유 공간을 따로 둔다.",
  },
] as const;

export default function TrainingMemoryBudgetArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">모델 파일이 2,000바이트인데 학습에는 왜 더 많은 공간이 필요할까?</h2>
        <ShortExplainer spec={START} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">매개변수 1,000개를 BF16 파일로 저장하면 2,000바이트다. 같은 모델을 이 글에서 가정한 혼합 정밀도 Adam으로 학습하면 매개변수와 관련된 값만 16,000바이트를 차지한다. 여기에 입력 크기와 층 수에 따라 달라지는 활성값도 담아야 한다.</p>
          <p>같은 숫자를 왜 여러 벌 둘까? 활성값을 셀 때는 왜 매개변수와 다른 계산식이 필요할까? 중간에 버린 값이 있어도 같은 기울기를 구할 수 있을까? GPU 여러 장에 나눠 담으면 어떤 항목이 줄어들까? 아래의 작은 모델 하나로 네 가지를 차례로 확인해 보자.</p>
        </div>
        <div className="not-prose mt-7 grid gap-3 sm:grid-cols-2">
          {[
            ["고정 사례", "매개변수 1,000개 · 혼합 정밀도 Adam"],
            ["작은 입력", "자료 2개 · 토큰 4개 · 폭 8"],
            ["계산 깊이", "같은 크기의 출력을 내는 층 9개"],
            ["계산 단위", "BF16·FP16 2B · FP32 4B"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-border/75 p-4">
              <p className="text-xs font-semibold text-primary">{label}</p>
              <p className="mt-1 text-sm font-bold">{value}</p>
            </div>
          ))}
        </div>
        <ContentBoundary article="training-memory-budget" />
      </section>

      <section id="tiny-ledger" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 가중치 2,000바이트가 학습 중 모델 상태 16,000바이트가 되는 과정</h2>
        <TrainingMemoryBudgetViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>처음 2,000바이트에는 순방향 계산에 쓸 가중치가 들어 있다. 역방향 계산을 시작하면 같은 1,000개 자리에 기울기 2,000바이트가 더 생긴다. Adam이 작은 수정값을 잃지 않으려면 이 구성에서는 FP32 원본이 필요하다. 최근의 방향과 크기를 기억하는 통계 두 벌까지 합치면 각각 4,000바이트인 값이 세 벌 더 붙는다.</p>
          <p>다섯 줄을 더해 얻은 16,000바이트는 모든 환경에 통하는 상수가 아니다. <strong>FP16·BF16 가중치와 기울기, FP32 master weight, FP32 Adam 통계 두 벌</strong>을 함께 둔다는 가정에서만 이 합계가 나온다.</p>
        </div>

        <div className="not-prose grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {stateRows.map(([meaning, term, arithmetic, total]) => (
            <div
              key={term}
              className="min-w-0 rounded-lg border border-border/75 p-3"
            >
              <p className="text-xs font-bold text-primary">{meaning}</p>
              <p className="mt-2 break-words text-xs font-semibold">{term}</p>
              <p className="mt-3 font-mono text-xs text-muted-foreground">
                {arithmetic}
              </p>
              <p className="mt-1 font-mono text-sm font-bold">{total}</p>
            </div>
          ))}
        </div>

        <ExplainedFormula
          question="매개변수 1,000개를 학습할 때 모델 상태에 왜 16,000바이트가 들까?"
          idea={
            <>매개변수 하나에 딸린 다섯 값의 크기부터 더해 보자. 매개변수 1,000개에 같은 묶음이 하나씩 필요하므로 그 합에 1,000을 곱한다.</>
          }
          formula={String.raw`M_{\text{state}}=P\times16\ \text{B}=1{,}000\times16\ \text{B}=16{,}000\ \text{B}`}
          annotatedFormula={String.raw`M_{\text{state}}=\underbrace{P}_{\text{매개변수 수}}\times\underbrace{16\ \text{B}}_{\text{다섯 값의 크기 합}}`} mobileFormula={String.raw`M_{\text{state}}=\underbrace{P}_{\substack{\text{매개변수}\\[2pt]\text{수}}}\times\underbrace{16\ \text{B}}_{\substack{\text{다섯 값의}\\[2pt]\text{크기 합}}}`}
          operations={[
            {
              expression: String.raw`2+2=4\ \text{B}`,
              annotation: ["계산용 가중치와 기울기가", "각각 2바이트를 쓴다."],
            },
            {
              expression: String.raw`4+4+4=12\ \text{B}`,
              annotation: ["FP32 원본과 m·v가", "각각 4바이트씩 차지한다."],
            },
            {
              expression: String.raw`4+12=16\ \text{B}`,
              annotation: ["한 매개변수 자리에 붙는", "다섯 값을 더한 크기다."],
            },
            {
              expression: String.raw`1{,}000\times16\ \text{B}=16{,}000\ \text{B}`,
              annotation: [
                "같은 다섯 값 묶음이",
                "매개변수 1,000개마다 필요하다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: "P",
              name: "매개변수 수",
              description: "학습 도중 값이 바뀌는 숫자의 개수다.",
            },
            {
              symbol: String.raw`M_{\text{state}}`,
              name: "모델 상태 메모리",
              description: "활성값을 뺀 다섯 항목의 합이다.",
            },
          ]}
          assumptions={[
            "가중치와 기울기는 각각 2바이트, master weight와 Adam의 m·v는 각각 4바이트로 둔다.",
            "활성값과 임시 작업 공간, 통신 버퍼, 메모리 조각은 아직 포함하지 않았다.",
            "구현에 따라 master weight를 따로 두지 않기도 하고 기울기와 상태의 자료형이 달라지기도 한다.",
          ]}
          interpretation="이 구성에서 모델 상태는 16,000B를 차지한다. 십진 단위로 16.0kB, 이진 단위로는 15.625KiB다. 실제 GPU의 최고 사용량은 이보다 크다."
        />
      </section>

      <section id="why-five" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 다섯 벌을 언제, 어디에 쓸까?</h2>
        <ShortExplainer spec={FIVE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>지금 답을 만드는 데 쓰는 값이 계산용 가중치다. 기울기는 이번 미니배치를 보고 그 값을 어느 방향으로 얼마나 고칠지 알려 준다. 영구히 남겨 둘 기록은 아니지만 역방향 계산이 끝나고 Adam이 가중치를 고칠 때까지는 둘이 함께 메모리를 차지한다. 최고 사용량을 셀 때 기울기를 포함하는 이유다.</p>
          <p>정밀한 가중치 원본을 <strong>master weight</strong>라고 부른다. 정밀도가 낮은 가중치에 작은 수정값을 바로 더하면 반올림으로 사라질 수 있어 여기서는 FP32 원본을 따로 둔다. 최근 기울기의 부호를 살려 평균한 값이 <strong>첫 번째 모멘트(first moment, m)</strong>다. 기울기를 제곱한 뒤 평균하면 <strong>두 번째 모멘트(second moment, v)</strong>가 된다. Adam은 m으로 방향의 흔들림을 줄이고 v로 좌표마다 수정 폭을 조절한다.</p>
          <p>옵티마이저가 바뀌면 남겨 둘 값도 달라진다. 모멘텀 없는 SGD에는 m과 v가 없고, FP32만 쓰는 학습에서는 계산용 가중치와 master weight를 따로 두지 않는 경우가 흔하다. 실제 런타임에서 어떤 텐서를 무슨 자료형으로 보관하는지 먼저 살핀 뒤 각각을 바이트로 환산해 보자.</p>
        </div>
      </section>

      <section
        id="activation-shape"
        data-teach-level="4"
        className="scroll-mt-20"
      >
        <h2 className="mb-6 text-2xl font-bold">3. 층마다 저장하는 활성값은 얼마나 클까?</h2>
        <ActivationCheckpointViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>순방향 계산에서 나온 중간 출력을 <strong>활성값(activation)</strong>이라 부른다. 역방향 계산에서 가중치의 기울기를 구하려면 각 층의 입력을 다시 써야 한다. 기본 실행에서는 그때까지 필요한 활성값을 남겨 둔다.</p>
          <p>자료 2개에 토큰이 각각 4개씩 있고 토큰 하나를 숫자 8개로 나타낸다. 층 출력 하나에 담긴 숫자는 <code>2×4×8=64개</code>다. BF16 값 하나가 2바이트이므로 한 층의 출력은 <code>64×2B=128B</code>를 차지한다. 같은 크기의 출력을 9개 층에서 모두 저장하면 <code>9×128B=1,152B</code>가 필요하다.</p>
        </div>

        <ExplainedFormula
          question="작은 입력에서 한 층의 출력은 왜 128바이트일까?"
          idea={
            <>자료 수와 자료당 토큰 수, 토큰당 숫자 수를 곱해 전체 숫자를 센다. 마지막으로 숫자 하나가 차지하는 바이트 수를 곱하면 된다.</>
          }
          formula={String.raw`M_{\text{output}}=(B S H)\times b=64\times2\ \text{B}=128\ \text{B}`}
          annotatedFormula={String.raw`M_{\text{output}}=\underbrace{B S H}_{\text{출력값 64개}}\times\underbrace{b}_{\text{값마다 2B}}`}
          operations={[
            {
              expression: "2×4=8 tokens",
              annotation: ["자료가 2개이고", "자료마다 토큰이 4개씩이다."],
            },
            {
              expression: "8×8=64 values",
              annotation: [
                "토큰이 모두 8개다.",
                "하나당 숫자 8개를 담는다.",
              ],
            },
            {
              expression: "64×2B=128B",
              annotation: ["BF16 숫자 하나가", "2바이트를 차지한다."],
            },
          ]}
          terms={[
            {
              symbol: "B",
              name: "배치 크기",
              description: "한 번에 처리하는 자료의 개수다.",
            },
            {
              symbol: "S",
              name: "문장 길이",
              description: "자료 하나에 들어가는 토큰 수를 뜻한다.",
            },
            {
              symbol: "H",
              name: "은닉 폭",
              description: "토큰 하나를 나타내는 숫자의 개수다.",
            },
            {
              symbol: "b",
              name: "값의 바이트",
              description: "숫자 하나를 저장하는 데 드는 바이트 수다.",
            },
          ]}
          assumptions={[
            "모든 층이 B×S×H 모양의 출력 하나씩만 저장한다고 가정해 계산을 단순화했다.",
            "실제 Transformer 층에서는 attention과 MLP가 여러 중간 텐서를 저장하므로 계수가 더 커진다.",
          ]}
          interpretation="모델 상태 16,000B와 활성값 1,152B를 합하면 교육용 하한은 17,152B다. 임시 작업 공간은 여전히 빠져 있다."
        />

        <AlgorithmBlock
          title="작은 사례로 학습 메모리 하한 계산하기"
          input={[
            "P=1,000; state_bytes=[2,2,4,4,4]",
            "B=2; S=4; H=8; value_bytes=2; layers=9",
          ]}
          steps={[
            {
              code: "weight = P × 2B = 2,000B",
              note: "매개변수마다 계산용 가중치가 하나씩 필요해 P를 곱한다.",
            },
            {
              code: "gradient = P × 2B = 2,000B",
              note: "같은 P개 자리에 이번 수정 방향도 하나씩 기록한다.",
            },
            {
              code: "adam = P × (4B + 4B + 4B) = 12,000B",
              note: "FP32 원본·m·v가 각각 P개이므로 세 항의 크기를 먼저 더한다.",
            },
            {
              code: "model_state = weight + gradient + adam = 16,000B",
              note: "여기까지 센 모델 상태는 입력 크기와 무관하다.",
            },
            {
              code: "values_per_output = B × S × H = 64",
              note: "자료 수와 토큰 수, 토큰당 숫자 수를 곱하면 층 출력의 원소 수가 나온다.",
            },
            {
              code: "one_output = 64 × 2B = 128B",
              note: "원소 수에 값 하나의 크기를 곱해 바이트로 환산한다.",
            },
            {
              code: "saved_outputs = layers × one_output = 9 × 128B = 1,152B",
              note: "아홉 층에서 출력 하나씩을 모두 저장한다고 단순화했다.",
            },
            {
              code: "lower_bound = 16,000B + 1,152B = 17,152B",
              note: "같은 시점에 메모리에 올라온 모델 상태와 활성값을 더한다.",
            },
          ]}
          output="교육용 하한 17,152B; workspace·통신 buffer·allocator 여유는 별도"
        />
      </section>

      <section id="checkpointing" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 활성값을 버렸다가 역방향 계산 직전에 다시 만드는 체크포인팅</h2>
        <CheckpointIntervalViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>아홉 출력을 모두 저장하는 대신 세 층마다 시작값 <code>x₀·x₃·x₆</code>만 남겨 보자. 각 구간 안에 있는 <code>x₁, x₂</code>와 <code>x₄, x₅</code>, <code>x₇, x₈</code>은 순방향 계산을 마치고 버린다.</p>
          <p>마지막 세 층의 기울기를 구할 때 <code>x₆</code>에서 세 층을 다시 실행하면 <code>x₇·x₈·x₉</code>을 복원할 수 있다. 이렇게 재계산으로 저장 공간을 줄이는 방법이 <strong>활성값 체크포인팅(activation checkpointing)</strong>이다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>간격을 <code>k</code>로 잡으면 입력 <code>x₀</code>을 포함해 기준점 약 <code>n/k</code>개를 남기고 복원 중에 최대 <code>k</code>개를 더 쓴다. <code>k=1</code>이면 <code>9+1=10</code>개로 아홉 출력을 저장할 때보다 하나 많다. 합 <code>n/k+k</code>는 <code>k≈√n</code>에서 가장 작아져 저장 칸 수는 <code>O(√n)</code>이 된다. 단순 연쇄 구조에서 모든 구간을 한 번씩 복원하는 데는 순방향 계산 약 한 번이 더 든다.</p>
        </div>

        <ExplainedFormula
          question="체크포인트 간격은 왜 √n 근처가 좋을까?"
          idea={
            <>간격이 넓어질수록 계속 보관할 기준점은 줄어드는 반면 한 번에 복원할 값은 늘어난다. 두 개수가 같아지는 지점을 찾아보자.</>
          }
          formula={String.raw`S(k)\approx\frac{n}{k}+k,\qquad k=\sqrt n\Rightarrow S(k)\approx2\sqrt n`}
          annotatedFormula={String.raw`S\approx\underbrace{\frac{n}{k}}_{\text{기준점 수}}+\underbrace{k}_{\text{복원 값 수}}`}
          operations={[
            {
              expression: String.raw`n/k=k`,
              annotation: ["두 장부가 같은 크기가 되는", "균형점을 찾는다."],
            },
            {
              expression: String.raw`k^2=n\Rightarrow k=\sqrt n`,
              annotation: [
                "간격 k와 기준점 수 n/k가",
                "모두 √n에 가까워진다.",
              ],
            },
            {
              expression: String.raw`\begin{gathered}n=9\Rightarrow k=3,\\[4pt]S\approx3+3=6\end{gathered}`,
              annotation: [
                "작은 사례에서는 기준점 3개와",
                "복원한 값 3개를 더한다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: "n",
              name: "층 수",
              description: "연쇄 계산을 이루는 층의 개수다.",
            },
            {
              symbol: "k",
              name: "체크포인트 간격",
              description: "한 기준점에서 다음 기준점까지 다시 실행할 층 수다.",
            },
            {
              symbol: "S(k)",
              name: "저장 슬롯 근사",
              description:
                "단순화한 모형에서 동시에 보관하는 층 출력 수의 최고치다.",
            },
          ]}
          assumptions={[
            "모든 층의 계산량과 활성값 크기가 같은 연쇄 구조에서 층마다 출력 하나만 세는 교육용 근사다.",
            "분기, attention 중간 텐서, RNG 상태와 프레임워크 내부 저장값에 따라 실제 최고치는 달라진다.",
          ]}
          interpretation="아홉 층 사례에서는 출력 슬롯 9개가 약 6개로 줄어든다. n이 커질수록 차이가 벌어진다. 이렇게 메모리를 절약한 만큼 각 구간을 다시 계산해야 한다."
        />

        <AlgorithmBlock
          title="세 층마다 기준점을 남겨 같은 기울기를 구하는 과정"
          input={[
            "layers=[L1,…,L9]; checkpoint_interval=3",
            "saved=[x0]; x0=input",
          ]}
          steps={[
            {
              code: "x3 = L3(L2(L1(x0))); save(x3)",
              note: "다음 계산에 쓴 x₁·x₂는 버리고 세 번째 경계만 남긴다.",
            },
            {
              code: "x6 = L6(L5(L4(x3))); save(x6)",
              note: "두 번째 구간도 시작값 x₃과 끝 기준점 x₆만 보관한다.",
            },
            {
              code: "x9 = L9(L8(L7(x6))); loss = score(x9)",
              note: "마지막 출력으로 손실을 구한다. 중간에 쓴 x₇·x₈은 남겨 두지 않는다.",
            },
            {
              code: "replay x6 → x7 → x8 → x9",
              note: "L7~L9의 기울기가 필요해지면 같은 구간을 순방향으로 다시 실행한다.",
            },
            {
              code: "backward L9 → L8 → L7; discard(x7,x8,x9)",
              note: "지금 구간의 기울기를 구하고 나면 복원한 값은 버린다.",
            },
            {
              code: "repeat replay-and-backward for L4~L6, then L1~L3",
              note: "남겨 둔 x₃과 x₀이 차례로 다음 구간의 시작점이 된다.",
            },
          ]}
          output="모든 매개변수의 기울기; 단순 슬롯 최고치 약 6개"
          repeatUntil="L1의 기울기까지 계산할 때까지"
        />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>체크포인팅을 적용해도 가중치·기울기·Adam 상태에 쓰는 16,000바이트는 줄지 않는다. 줄어드는 항목은 활성값뿐이다. 다시 실행한 순방향 계산이 원래와 다른 값을 내면 기울기도 달라질 수 있다. 무작위 연산의 상태와 외부에서 바뀌는 값을 실행 중에 어떻게 다루는지도 확인해야 한다.</p>
        </div>
      </section>

      <section id="scale-out" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 매개변수를 1,000개에서 75억 개로 늘리면?</h2>
        <ZeroShardingViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>매개변수가 <code>7.5×10⁹</code>개로 늘어도 하나에 필요한 값은 같다. 모델 상태는 <code>16B×7.5×10⁹=120×10⁹B</code>다. 십진 단위로 120GB, 이진 단위로는 약 111.76GiB에 해당한다. 입력이 한 토큰뿐이어도 모델 상태를 먼저 담아야 하고, 활성값과 임시 공간은 별도로 필요하다.</p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>자료 병렬로 GPU 네 장에 같은 학습기를 복제하면 각 GPU가 매개변수마다 16바이트를 모두 보관할 수 있다. <strong>ZeRO</strong>는 이렇게 중복되는 값을 단계별로 나눈다. 아래에서는 다시 1,000개 사례로 돌아가 GPU 네 장에 고르게 나눈 이상적인 모델 상태를 센다. 통신 버퍼와 값을 한꺼번에 모으는 순간에 필요한 공간은 포함하지 않았다.</p>
        </div>

        <div className="not-prose grid gap-3 md:grid-cols-2">
          {[
            [
              "분할 없음",
              "2,000 + 2,000 + 12,000",
              "GPU당 16,000B",
              "모든 상태를 네 GPU가 각각 보관",
            ],
            [
              "ZeRO 1단계",
              "2,000 + 2,000 + 12,000÷4",
              "GPU당 7,000B",
              "Adam 상태만 네 곳에 나눔",
            ],
            [
              "ZeRO 2단계",
              "2,000 + 2,000÷4 + 12,000÷4",
              "GPU당 5,500B",
              "기울기와 Adam 상태를 나눔",
            ],
            [
              "ZeRO 3단계",
              "(2,000 + 2,000 + 12,000)÷4",
              "GPU당 4,000B",
              "가중치까지 모든 모델 상태를 나눔",
            ],
          ].map(([title, arithmetic, result, meaning]) => (
            <div key={title} className="rounded-xl border border-border/75 p-4">
              <p className="text-sm font-bold text-primary">{title}</p>
              <p className="mt-3 break-words font-mono text-xs">{arithmetic}</p>
              <p className="mt-1 font-mono text-base font-bold">{result}</p>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">
                {meaning}
              </p>
            </div>
          ))}
        </div>

        <div
          id="paper-zero"
          className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4"
        >
          <p className="text-xs font-bold text-primary">원 논문의 적용 범위</p>
          <h3 className="mt-2 text-base font-bold">ZeRO는 자료 병렬 작업자들이 중복해서 보관하는 모델 상태를 나눈다</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Rajbhandari 등은 혼합 정밀도 학습의 모델 상태를 <code className="mx-1">(2+2+K)Ψ</code>로 나타냈다. Adam에서 <code className="mx-1">K=12</code>를 대입해 매개변수 75억 개에 120GB가 든다고 계산했다. 논문에 나온 구성에서 활성값과 임시 버퍼를 뺀 수치다. 모든 옵티마이저와 구현이 매개변수당 16바이트를 쓴다는 뜻은 아니다.</p>
          <a
            href="https://arxiv.org/abs/1910.02054"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex text-sm font-semibold text-primary underline underline-offset-4"
          >
            ZeRO 원 논문 보기
          </a>
        </div>
      </section>

      <section id="real-code" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. PyTorch가 구간 입력을 남기고 다시 실행하는 곳</h2>
        <ShortExplainer spec={REPLAY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p><code>nn.Sequential</code>에 블록 아홉 개가 있다면 다음 코드로 세 구간을 만들 수 있다. <code>segments=3</code>은 모델을 나눌 구간 수다. 이 값으로 메모리 크기를 직접 지정할 수는 없다.</p>
        </div>
        <pre className="not-prose my-6 overflow-x-auto rounded-xl border border-border/70 bg-muted/30 p-4 text-xs leading-6">
          <code>{`from torch.utils.checkpoint import checkpoint_sequential

# blocks에는 L1부터 L9까지 순서대로 들어 있다.
y = checkpoint_sequential(
    functions=blocks,
    segments=3,
    input=x,
    use_reentrant=False,
)
loss = criterion(y, target)
loss.backward()`}</code>
        </pre>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>여기서 확인한 PyTorch 소스는 전체 함수를 세 구간으로 나눈 뒤 마지막을 제외한 각 구간을 <code>checkpoint(...)</code>로 감싼다. 구간 입력은 남겨 두고 역방향 계산 때 필요한 내부 활성값을 다시 만든다. 이 예의 <code>use_reentrant=False</code> 설정에서는 기본적으로 <a href="https://github.com/pytorch/pytorch/blob/8ed12848bd2b7baba59d5dd8056d861173cd7702/torch/utils/checkpoint.py#L486-L490" target="_blank" rel="noreferrer">필요한 중간값을 모두 구하는 시점</a>에 재계산을 멈춘다.</p>
          <p>마지막 구간은 보통 방식으로 실행한다. 앞의 그림에서는 기준점 세 칸과 복원용 세 칸을 써서 원리를 설명했다. 이 여섯 칸이 실제 최고 사용량과 일치하는지는 실행 중에 측정해야 알 수 있다.</p>
        </div>

        <div
          id="source-pytorch-checkpoint"
          className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4"
        >
          <p className="text-xs font-bold text-primary">
            고정 커밋의 공식 소스
          </p>
          <h3 className="mt-2 text-base font-bold">checkpoint_sequential이 구간 입력을 저장하고 내부 함수를 다시 부르는 방식</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">2026-12-26에 다시 확인한 PyTorch 커밋 <code className="mx-1">8ed12848</code>의 715~804줄에서 순차 모델을 어떻게 나누는지, <code>use_reentrant</code>를 어떻게 전달하는지 읽을 수 있다. 이 소스가 다른 계산 그래프의 최적 구간 수나 실제 절약량까지 보장하지는 않는다.</p>
          <a
            href="https://github.com/pytorch/pytorch/blob/8ed12848bd2b7baba59d5dd8056d861173cd7702/torch/utils/checkpoint.py#L715-L804"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex text-sm font-semibold text-primary underline underline-offset-4"
          >
            PyTorch 체크포인팅 고정 소스 보기
          </a>
        </div>

        <div
          id="paper-gradient-checkpointing"
          className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4"
        >
          <p className="text-xs font-bold text-primary">원 논문의 적용 범위</p>
          <h3 className="mt-2 text-base font-bold">다시 계산하는 시간과 맞바꾼 부분선형 메모리</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Chen 등은 n층 계산을 O(√n) 메모리로 학습하는 방법을 제시했다. ImageNet에서 1,000층 잔차 신경망을 학습할 때 메모리 사용량이 48GB에서 7GB로 줄었다. 저자들은 실행 시간도 따로 쟀다. <a href="https://arxiv.org/pdf/1604.06174#page=10" target="_blank" rel="noreferrer">논문의 그림 7</a>을 보면 Titan X 한 장에서 배치 20개를 처리하는 시간이 기존 방식보다 약 30% 늘었다. 해당 구조와 장치에서 얻은 수치이므로 모든 Transformer와 런타임에 같은 비율을 적용할 수는 없다.</p>
          <a
            href="https://arxiv.org/abs/1604.06174"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex text-sm font-semibold text-primary underline underline-offset-4"
          >
            부분선형 메모리 원 논문 보기
          </a>
        </div>
      </section>

      <section id="decision" data-teach-level="8" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 사용량이 늘어난 항목부터 찾아보자</h2>
        <ShortExplainer spec={CHOOSE} />
        <div className="not-prose grid gap-3 md:grid-cols-2">
          {choiceRows.map((row) => (
            <div
              key={row.symptom}
              className="rounded-xl border border-border/75 p-4"
            >
              <p className="text-sm font-bold">{row.symptom}</p>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">
                <span className="font-semibold text-foreground">
                  가능한 원인
                </span>{" "}
                {row.cause}
              </p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                <span className="font-semibold text-foreground">
                  확인할 방법
                </span>{" "}
                {row.action}
              </p>
            </div>
          ))}
        </div>
        <div className="prose prose-neutral mt-7 max-w-none dark:prose-invert">
          <p>체크포인팅으로 저장할 활성값을 줄이면 다시 계산할 일이 늘어난다. ZeRO나 FSDP로 모델 상태를 나눌 때는 분할 방식에 따라 통신량이 달라진다. CPU·NVMe로 값을 내리려면 전송 시간과 다른 장치의 용량을 더 써야 한다. 어느 방법이든 공간을 아끼는 데는 다른 비용이 든다. 목표 배치와 문장 길이에서 실행 시점별 메모리와 학습 한 번에 걸리는 시간, 통신량을 함께 재고 방법을 고른다.</p>
          <p>저정밀도 기본 모델과 어댑터를 나눠 세는 예는 <Link to="/cs/ai/lora-finetuning#qlora">QLoRA 메모리 계산</Link>에서 다룬다. 어떤 값을 저장하고 무엇을 다시 계산할지 정하는 일반 원리는 <Link to="/cs/ai/reverse-mode-autodiff#save-recompute">역방향 자동 미분</Link>으로 이어진다. 실제 혼합 정밀도 반복문은 <Link to="/cs/ai/training-pipeline#loop">PyTorch 학습 파이프라인</Link>에서 확인할 수 있다.</p>
        </div>
      </section>

      <section
        id="prediction-questions"
        data-teach-level="9"
        className="scroll-mt-20"
      >
        <h2 className="mb-6 text-2xl font-bold">8. 조건을 바꾸면 메모리 사용량은 어떻게 달라질까?</h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>매개변수 수를 유지한 채 배치를 2에서 4로 늘린다. 모델 상태 16,000바이트와 활성값 1,152바이트 중 어느 쪽이 바뀔까? 그 크기가 정확히 두 배가 되는 이유는 무엇일까? (답 3절)</p>
          <p>아홉 층 사례에서 체크포인트 간격을 1로 잡으면 기준점 수와 재계산량은 각각 어떻게 바뀔까? 간격 3일 때와 비교해 어느 항목이 커지는지 찾아보자. (답 4절)</p>
          <p>GPU 네 장에 ZeRO 3단계를 적용한 뒤에도 활성값 체크포인팅이 따로 필요한 경우는 언제일까? 두 기법이 각각 줄이는 메모리를 구분해 보자. (답 4·5·7절)</p>
        </div>
      </section>
    </div>
  );
}
