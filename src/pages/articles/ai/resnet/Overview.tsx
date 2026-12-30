import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import DegradationViz from "./viz/DegradationViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        층을 더 쌓았는데 학습 오차도 커졌다
      </h2>

      <DegradationViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          추가한 layer가 identity mapping을 구현하면 더 깊은 network는 적어도
          얕은 network의 함수를 포함할 수 있다.
        </p>
        <p className="leading-8">
          그런데 원 ResNet 논문은 BatchNorm과 ReLU를 쓴 plain CNN에서도 depth를
          늘리자 test error뿐 아니라 training error까지 함께 나빠지는{" "}
          <strong>degradation problem</strong>을 관찰했다. train error는 낮은데
          test error만 높아지는 overfitting과는 다른 현상이다.
        </p>
        <p className="leading-8">
          Vanishing gradient는 깊은 network의 중요한 위험이지만, 이 관찰을 그것
          하나로 설명하기에는 좁다.
        </p>
        <p className="leading-8">
          ResNet이 내놓은 핵심 제안은 원하는 mapping 전체를 바로 배우는 대신
          입력에서 필요한 변화, 즉 residual을 배우도록 parameterization을 바꾸는
          것이다.
        </p>
        <p className="leading-8">
          CNN의 합성곱과 수용 영역은
          <Link to="/cs/ai/cnn"> CNN 글</Link>에서 설명한다. 여기서는 잔차를
          매개변수로 표현하는 방법과 텐서의 모양, 기울기의 경로를 살핀다.
        </p>
      </div>

      <ContentBoundary article="resnet" />

      <ExplainedFormula
        question="전체 mapping H(x)를 배우는 문제를 residual F(x)로 어떻게 바꿀까?"
        idea={
          <>
            원하는 출력 H(x)에서 입력 x를 뺀 변화량을 F(x)로 정의한다.
            Residual branch가 0을 내면 block 전체가 곧바로 identity가 되므로,
            입력을 보존하는 해를 여러 nonlinear layer가 새로 구성할 필요가
            없다.
          </>
        }
        formula={String.raw`\begin{aligned}F(x)&=H(x)-x\\y=H(x)&=x+F(x)\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}F(x)&=\underbrace{H(x)-x}_{\text{입력 대비 변화량만}}\\y=H(x)&=\underbrace{x}_{\text{shortcut}}+\underbrace{F(x)}_{\text{conv branch가 더하는 update}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}F(x)=\underbrace{H(x)-x}_{\text{입력 대비 변화량만}}\\[8pt]y=H(x)\\[8pt]=\underbrace{x}_{\text{shortcut}}+\underbrace{F(x)}_{\substack{\text{conv branch가}\\[2pt]\text{더하는 update}}}\end{gathered}`}
        operations={[
          { expression: String.raw`H(x)-x`, annotation: ["block이 표현하려는 H(x)에서 입력 x를 빼면","conv·norm·activation이 배울 몫이","'입력에 얼마를 더할지'로 좁아진다."] },
          { expression: String.raw`x+F(x)`, annotation: ["shortcut으로 넘어온 x에 residual branch 출력을","element-wise로 더한다. F(x)=0이면 y=x라서","identity가 parameterization 안에 바로 들어 있다"] },
        ]}
        terms={[
          {
            symbol: "x",
            name: "block input",
            description:
              "앞 stage 또는 residual block에서 전달된 activation tensor이다.",
          },
          {
            symbol: "H(x)",
            name: "target mapping",
            description: "현재 block 전체가 표현하려는 mapping이다.",
          },
          {
            symbol: "F(x)",
            name: "residual branch",
            description:
              "Convolution·normalization·activation parameter가 입력에 더할 update이다.",
          },
          {
            symbol: "y",
            name: "block output",
            description:
              "Shortcut과 residual branch를 element-wise로 합친 다음 state이다.",
          },
        ]}
        assumptions={[
          "입력과 residual output의 shape가 같다고 놓았다. 다르면 projection shortcut이 필요하다.",
          "F=0이 optimization에서 항상 선택된다는 뜻이 아니라, identity가 parameterization에 직접 포함된다는 뜻이다.",
        ]}
        interpretation="ResNet이 작은 residual만 학습한다고 미리 보장하지는 않는다. 다만 identity가 좋은 해라면 residual branch를 0 근처로 두는 간단한 표현 경로가 열려 있다."
      />

      <div id="paper-resnet" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4">
        <p className="text-xs font-bold text-primary">논문 읽기 · 원형 ResNet</p>
        <p className="mt-2 text-sm font-semibold">Deep Residual Learning for Image Recognition</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          더 깊은 plain network의 training error가 나빠지는 degradation을 확인했고, identity shortcut과 residual mapping으로
          152-layer network를 학습했다. 보고된 결과가 유효한 범위는 ImageNet·CIFAR와 논문의 architecture·training recipe까지이고, 그
          밖에서 shortcut 하나가 모든 깊이의 optimization을 보장한다고 읽을 근거는 없다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://arxiv.org/abs/1512.03385" target="_blank" rel="noreferrer">원 논문의 degradation·block·평가 보기</a>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>깊이를 늘리는 것과 유효한 계산을 늘리는 것은 같지 않다</h3>
        <p className="leading-8">
          Residual connection은 더 깊은 network를 최적화하기 쉬운 쪽으로 바꾼다. 그렇다고 깊이가 자동으로 accuracy를 높인다는 보장까지 따라오지는 않는다.
        </p>
        <p className="leading-8">
          Data size, stage width, normalization, learning-rate schedule과 regularization이 함께 맞아야 하고 지나치게 깊은
          model은 latency와 activation memory를 늘리기도 한다. ResNet-18·50·101 같은 이름은 품질 서열이 아니라 compute·memory를 어떻게
          잡을지 고르는 선택지로 읽는다.
        </p>
      </div>
    </section>
  );
}
