import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import PositionSignalViz from "./viz/PositionSignalViz";
import SinusoidScaleViz from "./viz/SinusoidScaleViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { POSITION_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function InputEmbedding() {
  return (
    <section id="position-information" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        위치 신호가 계산 경로에 더하는 좌표
      </h2>

      <ShortExplainer spec={POSITION_HEAD_SHORT} />

      <PositionSignalViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Position 정보가 없는 self-attention은 permutation-equivariant 연산이다.
          입력 token을 함께 순열하면 같은 규칙 아래 출력 순서만 따라 바뀐다.
          문장에서 순서와 거리를 구분하려면 별도 신호가 필요하다.
        </p>
        <p className="leading-8">
          원 논문의 sinusoidal encoding과 learned absolute embedding은 입력 embedding에
          좌표를 더한다. RoPE는 Q·K를 회전시키고 ALiBi 계열은 attention score에
          거리 bias를 더한다.
        </p>
        <p>
          예를 들어 <code>개가 사람을 문다</code>와 <code>사람이 개를 문다</code>는
          비슷한 token 집합을 갖지만 역할은 반대다. Position 신호가 없다면
          self-attention은 입력 token과 출력을 함께 재배열하는 데 그쳐, 어느
          token이 먼저 왔는지를 별도로 표시하지 못한다. Position 신호는 token의
          의미를 대신하는 것이 아니라 이 순서 구분에 필요한 좌표를 추가한다.
        </p>
      </div>

      <SinusoidScaleViz />

      <ExplainedFormula
        question="Sinusoidal encoding은 하나의 position을 여러 시간 척도로 어떻게 표현하는가?"
        idea={
          <>
            Feature 차원을 두 개씩 묶어 같은 주파수의 sin과 cos를 배치한다.
            차원 index가 커질수록 파장이 길어져 가까운 순서와 먼 순서를 서로
            다른 척도로 표시한다.
          </>
        }
        formula={String.raw`\begin{aligned}PE(pos,2i)&=\sin(pos/10000^{2i/d})\\PE(pos,2i+1)&=\cos(pos/10000^{2i/d})\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}PE(pos,2i)&=\underbrace{\sin(pos/10000^{2i/d})}_{\text{짝수 차원: sin 좌표}}\\PE(pos,2i+1)&=\underbrace{\cos(pos/10000^{2i/d})}_{\text{홀수 차원: 같은 주파수 cos}}\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}
          PE(pos,2i)\\[2pt]
          =\underbrace{\sin(pos/10000^{2i/d})}_{\text{짝수 차원: sin 좌표}}\\[11pt]
          PE(pos,2i+1)\\[2pt]
          =\underbrace{\cos(pos/10000^{2i/d})}_{\text{홀수 차원: 같은 주파수 cos}}
        \end{gathered}`}
        operations={[
          { expression: String.raw`\sin(pos/10000^{2i/d})`, annotation: ["2i번 차원은 position을 10000^(2i/d)로","나눈 각도의 sin을 쓴다"] },
          { expression: String.raw`\cos(pos/10000^{2i/d})`, annotation: ["바로 옆 2i+1번 차원은 같은 각도의 cos","sin·cos 쌍이라 offset을 회전처럼 표현"] },
          { expression: String.raw`10000^{2i/d}`, annotation: ["i=0이면 분모 1이라 가장 빨리 변하고","i가 d/2에 가까울수록 분모가 10000에","다가가 먼 순서를 느리게 표시한다"] },
        ]}
        terms={[
          {
            symbol: "pos",
            name: "token position",
            description: "Sequence 안에서 현재 token이 놓인 정수 위치이다.",
          },
          {
            symbol: "i",
            name: "frequency pair index",
            description:
              "2i와 2i+1 두 feature가 같은 주파수의 sin·cos pair를 이룬다.",
          },
          {
            symbol: "d",
            name: "model dimension",
            description:
              "Position vector가 token embedding과 더해질 수 있도록 맞춘 폭이다.",
          },
          {
            symbol: "10000^{2i/d}",
            name: "wavelength scale",
            description:
              "Dimension에 따라 변화 속도를 기하급수적으로 다르게 만든다.",
          },
        ]}
        assumptions={[
          "원 논문의 fixed absolute sinusoidal encoding을 설명한 식이다.",
          "계산 가능한 position 범위와 model이 학습 길이 밖에서 일반화하는 범위는 같지 않다.",
        ]}
        interpretation="Sin·cos pair는 relative offset을 선형 결합으로 표현할 단서를 준다. 그러나 긴 context 성능은 position formula 하나가 아니라 attention pattern·training length·scaling recipe가 함께 결정한다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          따라서 “context window 128k”라는 설정값만 보고 128k 전체에서 retrieval
          품질이 유지된다고 결론 내리지 않는다. 학습 길이, position scaling,
          attention layer 구성과 lost in the middle 평가를 함께 봐야 한다.
          RoPE의 relative phase와 YaRN 확장 수식은{" "}
          <Link to="/cs/ai/yarn-rope-extension">RoPE와 YaRN을 설명한 글</Link>
          에서 이어진다.
        </p>
      </div>
    </section>
  );
}
