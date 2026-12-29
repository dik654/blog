import ExplainedFormula from "@/components/ui/explained-formula";
import ModernCometViz from "./viz/ModernCometViz";
import RateCurvesViz from "./viz/RateCurvesViz";

export default function CometArchitecture() {
  return (
    <section id="comet-architecture" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 break-keep text-2xl font-bold">원금의 부호로 공급과 차입을 어떻게 구분할까?</h2>
      <ModernCometViz mode="principal" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p><code>userBasic.principal</code>이 양수이면 기준 자산을 공급한 상태이고 음수이면 빌린 상태다. 원금에 공급 계수나 차입 계수를 적용해 현재 잔액을 구한다. 잔액이 음수일 때 기준 자산을 넣으면 먼저 빚을 갚는다. 0을 넘고 남은 금액만 새 공급액이 된다.</p>
      </div>

      <ExplainedFormula
        question="원금 하나로 현재 공급액과 부채를 어떻게 구할까?"
        idea="부호에 따라 계수를 골라 원금의 절댓값에 곱한다. 현재 잔액에서 원금을 역산할 때 공급량은 내리고 차입량은 올려 부채가 실제보다 작게 기록되는 일을 막는다."
        formula={String.raw`V(p)=\begin{cases}pI_s/I_0&p\ge0\\-(-p)I_b/I_0&p<0\end{cases}`}
        mobileFormula={String.raw`V(p)=\begin{cases}\dfrac{pI_s}{I_0}&p\ge0\\[5pt]-\dfrac{(-p)I_b}{I_0}&p<0\end{cases}`}
        annotatedFormula={String.raw`V(\underbrace{p}_{\text{원금}})=\begin{cases}\underbrace{pI_s/I_0}_{\text{현재 공급액}}&p\ge0\\\underbrace{-(-p)I_b/I_0}_{\text{차입 잔액}}&p<0\end{cases}`}
        operations={[
          { expression: String.raw`pI_s/I_0`, annotation: ["양수 원금에 공급 계수를 적용한다.", "배율 1, p=1,000, I_s=1.05로 두면", "현재 공급량은 1,050이다."] },
          { expression: String.raw`-(-p)I_b/I_0`, annotation: ["음수 원금의 절댓값에 차입 계수를 곱하고", "결과를 다시 음수로 표시한다.", "p=−500, I_b=1.08이면 −540이다."] },
        ]}
        terms={[
          { symbol: "p", name: "부호 있는 원금", description: "양수는 기준 자산의 공급, 음수는 차입을 나타낸다." },
          { symbol: "I_s,I_b", name: "기준 자산 계수", description: "공급과 차입에 각각 쌓이는 uint64 형식의 계수다." },
          { symbol: "I_0", name: "계수 배율", description: "원금과 현재 잔액을 연결하는 BASE_INDEX_SCALE이다." },
        ]}
        assumptions={["원금과 계수, 기준 자산 소수 자릿수는 같은 Comet 시장의 값을 쓴다.", "원금으로 되돌릴 때 공급은 내리고 차입은 올린다."]}
        interpretation="배율을 1로 두면 p=1,000, I_s=1.05에서 공급액은 1,050이고 p=−500, I_b=1.08에서 차입 잔액은 −540이다. 차입 원금을 내림하면 작은 부채가 사라질 수 있어 코드에서는 올림한다."
      />
      <ModernCometViz mode="rate" />
      <RateCurvesViz />
      <ExplainedFormula
        question="같은 사용률에서 공급 이율과 차입 이율은 왜 다를까?"
        idea="두 곡선은 사용률 U를 공유하지만 기본 이율과 기울기가 바뀌는 지점, 그 전후의 기울기를 따로 정한다. Aave처럼 차입 이율×U×(1−프로토콜 몫)으로 공급 이율을 구하면 실제 곡선과 달라진다."
        formula={String.raw`U=\frac{B}{S},\qquad r_j(U)=\begin{cases}b_j+m_{j,L}U&U\le K_j\\b_j+m_{j,L}K_j+m_{j,H}(U-K_j)&U>K_j\end{cases}`}
        mobileFormula={String.raw`\begin{aligned}
& U=\frac{B}{S}\\[3pt]
& U\le K_j:\\
&\quad r_j(U)=b_j+m_{j,L}U\\[3pt]
& U>K_j:\\
&\quad r_j(U)=b_j+m_{j,L}K_j\\
&\qquad\quad{}+m_{j,H}(U-K_j)
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
U&=\underbrace{\frac{B}{S}}_{\text{빌려 간 비율}}\\
r_j(U)&=\begin{cases}\underbrace{b_j+m_{j,L}U}_{\text{기준점 이하}}& U\le K_j\\b_j+m_{j,L}K_j+\underbrace{m_{j,H}(U-K_j)}_{\text{기준점 초과분}}& U>K_j\end{cases}
\end{aligned}`}
        operations={[
          { expression: String.raw`\frac{B}{S}`, annotation: ["현재 계수를 반영한 총차입액을", "총공급액으로 나누면 사용률이다.", "S=0이면 0을 반환한다."] },
          { expression: String.raw`b_j+m_{j,L}U`, annotation: ["공급과 차입은 각자의 기본 이율에", "U에 첫 기울기를 곱한 값을 더한다."] },
          { expression: String.raw`m_{j,H}(U-K_j)`, annotation: ["기준점 K의 초과분에만 두 번째 기울기를 쓴다.", "U=90%, K=80%에서 공급 이율은", "1%+3%·0.8+20%·0.1=5.4%이고 차입 이율은 16%다."] },
        ]}
        terms={[
          { symbol: "B,S", name: "현재 가치 합계", description: "기준 자산의 총차입 원금과 총공급 원금에 각각 현재 계수를 적용한 값이다." },
          { symbol: "j", name: "공급·차입 모형", description: "공급과 차입 중 어느 쪽의 설정을 쓸지 정한다." },
          { symbol: "K_j", name: "기울기가 바뀌는 지점", description: "이 사용률을 넘는 부분에 두 번째 기울기를 적용한다." },
        ]}
        assumptions={["S=0이면 코드에서 사용률 0을 반환한다.", "이율은 배율 1e18의 초당 값이다. 연율(APR)로 바꿀 때는 1년의 초 수와 배포 설정을 맞춘다."]}
        interpretation="사용률 U=90%를 가정하자. 공급의 기본 이율 1%, 첫 기울기 3%, 기준점 80%, 두 번째 기울기 20%를 적용하면 5.4%다. 차입에 각각 2%, 5%, 80%, 100%를 적용하면 16%가 나온다. 한쪽 금리에서 일정한 차이로 다른 쪽을 역산할 수 없다."
      />
    </section>
  );
}
