import ExplainedFormula from "@/components/ui/explained-formula";
import OrderViz from "./viz/OrderViz";
export default function Order() {
  return (
    <section id="order" className="mb-16 scroll-mt-20">
      <h2 className="mb-4 text-2xl font-bold">단계 순서</h2>
      <div className="not-prose my-8">
        <OrderViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          압축 단계는 순서가 바뀌면 실행 결과도 달라질 수 있다. 구조를 바꾼 뒤라면 activation 통계와 engine을 다시 만들어야 한다.
        </p>
        <p>
          Distillation은 student architecture와 behavior 분포를 만들고, structured pruning은 tensor shape와 activation을 바꾼다. 이 둘보다 quantization scale을 먼저 맞추면, 뒤 단계가 새로 만든 tensor에는 앞서 잰 통계가 맞지 않을 수 있다.
        </p>
        <p>
          흔히 출발점으로 삼는 순서는 student·structure 결정 → recovery → final graph calibration → quantization → engine build다.
        </p>
        <p>
          다만 공동 학습이나 hardware 제약 때문에 다른 순서가 나을 수 있어 이것을 규칙이라고 잘라 말하지는 않는다. 작은 factorial pilot에서 순서를 비교하고, stage마다 input hash, output hash, data manifest, quality·runtime 측정 기록을 남긴다.
        </p>
      </div>
      <ExplainedFormula
        question="A→B와 B→A의 결과가 다른 순서 효과는 어떻게 잴까?"
        idea={
          <>
            같은 baseline과 budget에서 두 순서의 최종 metric 차이를 그대로 계산한다. 차이가 측정 불확실성보다 크면 그 workload에서는 두 stage의 순서를 바꿔도 된다고 볼 수 없다.
          </>
        }
        formula={String.raw`\begin{aligned}
m_{AB}&=m(B(A(\theta_0))),\\
m_{BA}&=m(A(B(\theta_0))),\\
\Delta_{\mathrm{order}}(m)&=m_{AB}-m_{BA}.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
m_{AB}&=\underbrace{m(B(A(\theta_0))),}_{\text{A 먼저, B 나중 metric}}\\
m_{BA}&=\underbrace{m(A(B(\theta_0))),}_{\text{B 먼저, A 나중 metric}}\\
\Delta_{\mathrm{order}}(m)&=\underbrace{m_{AB}-m_{BA}.}_{\text{순서 효과}}
\end{aligned}`}
        operations={[
          { expression: String.raw`m(B(A(\theta_0))),`, annotation: ["같은 frozen baseline θ0에 A(예: pruning)를","먼저, B(예: quantization)를 나중에 적용한","artifact에서 쌍으로 잰 metric이다."] },
          { expression: String.raw`m(A(B(\theta_0))),`, annotation: ["같은 θ0에 B를 먼저, A를 나중에 적용하되","sparsity·bit·recovery compute 예산은 똑같이 둔다."] },
          { expression: String.raw`m_{AB}-m_{BA}.`, annotation: ["두 순서의 최종 metric 차이가 순서 효과다.","quality .82 대 .79면 .03이고, run noise가","이보다 큰지 확인하기 전에는 순서를 확정하지 않는다"] },
        ]}
        terms={[
          {
            symbol: "theta_0",
            name: "frozen baseline",
            description: "두 순서가 함께 출발하는 model revision이다.",
          },
          {
            symbol: "A,B",
            name: "compression stages",
            description:
              "비교하려는 두 변환이다. 예컨대 structured pruning과 quantization이다.",
          },
          {
            symbol: "m",
            name: "paired metric",
            description:
              "같은 test item과 runtime 조건에서 잰 quality loss, memory, latency다.",
          },
          {
            symbol: "Delta_order",
            name: "order effect",
            description: "두 최종 artifact의 metric 차이다.",
          },
        ]}
        assumptions={[
          "두 순서의 target sparsity·bit, recovery compute, calibration sample 수, tuning budget을 맞춘다.",
          "Metric의 부호를 고정하고, paired item과 반복 run의 uncertainty와 함께 읽는다.",
          "A나 B가 바뀐 artifact shape를 지원하지 못해 실패한 것도 순서 효과의 운영 결과로 적는다.",
        ]}
        interpretation="A→B의 quality가 .82이고 B→A가 .79라면 higher-is-better metric의 order effect는 .03이다. 단일 seed·run의 noise가 .03보다 큰지 확인하기 전에는 순서를 확정하지 않는다."
      />
    </section>
  );
}
